import { Pool } from "pg";
import https from "node:https";

type QueryResult<T> = { rows: T[]; rowCount: number };

type DbClient = {
  query: <T = Record<string, unknown>>(
    text: string,
    params?: unknown[]
  ) => Promise<QueryResult<T>>;
};

declare global {
  var __pgPool: Pool | undefined;
  var __schemaReady: Promise<void> | undefined;
}

function getNeonHttpEndpoint(connectionString: string): string | null {
  try {
    const u = new URL(connectionString);
    if (u.hostname.endsWith(".neon.tech")) {
      return `https://${u.hostname}/sql`;
    }
  } catch {
    // Fallback to pg Pool
  }
  return null;
}

export function getPool(): DbClient {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is not set");
  }

  const neonEndpoint = getNeonHttpEndpoint(connectionString);
  if (neonEndpoint) {
    const endpointUrl = new URL(neonEndpoint);
    return {
      async query<T = Record<string, unknown>>(
        text: string,
        params: unknown[] = []
      ): Promise<QueryResult<T>> {
        const payload = JSON.stringify({ query: text, params });
        const { status, body } = await new Promise<{ status: number; body: string }>(
          (resolve, reject) => {
            const req = https.request(
              {
                hostname: endpointUrl.hostname,
                port: 443,
                path: endpointUrl.pathname,
                method: "POST",
                family: 4,
                timeout: 20000,
                headers: {
                  "Content-Type": "application/json",
                  "Content-Length": Buffer.byteLength(payload),
                  "Neon-Connection-String": connectionString,
                },
              },
              (res) => {
                const chunks: Buffer[] = [];
                res.on("data", (c) => chunks.push(c));
                res.on("end", () =>
                  resolve({
                    status: res.statusCode ?? 500,
                    body: Buffer.concat(chunks).toString("utf8"),
                  })
                );
              }
            );
            req.on("timeout", () => {
              req.destroy(new Error("Neon SQL request timed out"));
            });
            req.on("error", reject);
            req.write(payload);
            req.end();
          }
        );

        if (status < 200 || status >= 300) {
          throw new Error(`Neon SQL error (${status}): ${body}`);
        }

        const data = JSON.parse(body) as {
          rows?: T[];
          rowCount?: number;
        };
        return {
          rows: data.rows ?? [],
          rowCount: data.rowCount ?? (data.rows?.length ?? 0),
        };
      },
    };
  }

  if (!globalThis.__pgPool) {
    globalThis.__pgPool = new Pool({
      connectionString,
      max: 10,
      idleTimeoutMillis: 30000,
    });
  }
  return globalThis.__pgPool;
}

export async function ensureSchema(): Promise<void> {
  if (!globalThis.__schemaReady) {
    globalThis.__schemaReady = (async () => {
      const db = getPool();
      const statements = [
        `CREATE TABLE IF NOT EXISTS blog_posts (
          id SERIAL PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          title TEXT NOT NULL,
          excerpt TEXT NOT NULL,
          body TEXT NOT NULL,
          tags TEXT[] NOT NULL DEFAULT '{}',
          author TEXT NOT NULL DEFAULT 'Ngwa Frank Neba',
          cover_image TEXT,
          cover_alt TEXT,
          published BOOLEAN NOT NULL DEFAULT TRUE,
          views INTEGER NOT NULL DEFAULT 0,
          likes INTEGER NOT NULL DEFAULT 0,
          published_at DATE NOT NULL DEFAULT CURRENT_DATE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`,
        `CREATE TABLE IF NOT EXISTS blog_comments (
          id SERIAL PRIMARY KEY,
          post_id INTEGER NOT NULL REFERENCES blog_posts(id) ON DELETE CASCADE,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          comment TEXT NOT NULL,
          approved BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`,
        `CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug)`,
        `CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published, published_at DESC)`,
        `CREATE INDEX IF NOT EXISTS idx_blog_comments_post_id ON blog_comments(post_id, created_at DESC)`,
        `CREATE TABLE IF NOT EXISTS projects (
          id SERIAL PRIMARY KEY,
          slug TEXT UNIQUE NOT NULL,
          name TEXT NOT NULL,
          category TEXT NOT NULL DEFAULT 'Products',
          role TEXT NOT NULL,
          period TEXT NOT NULL,
          status TEXT NOT NULL,
          summary TEXT NOT NULL,
          description TEXT,
          image TEXT,
          highlights TEXT[] NOT NULL DEFAULT '{}',
          tech TEXT[] NOT NULL DEFAULT '{}',
          featured BOOLEAN NOT NULL DEFAULT FALSE,
          live_url TEXT,
          github_url TEXT,
          sort_order INTEGER NOT NULL DEFAULT 0,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )`,
        `CREATE INDEX IF NOT EXISTS idx_projects_sort ON projects(sort_order ASC, id ASC)`,
      ];
      for (const sql of statements) {
        await db.query(sql);
      }
    })().catch((err) => {
      globalThis.__schemaReady = undefined;
      throw err;
    });
  }
  return globalThis.__schemaReady;
}
