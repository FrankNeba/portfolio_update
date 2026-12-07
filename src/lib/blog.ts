import { ensureSchema, getPool } from "./db";

export type BlogPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  author: string;
  coverImage?: string;
  coverAlt?: string;
  published: boolean;
  views: number;
  likes: number;
  commentCount: number;
  body: string;
};

export type BlogPostMeta = Omit<BlogPost, "body"> & {
  readingMinutes: number;
  previewText: string;
};

export type PublicComment = {
  id: number;
  name: string;
  comment: string;
  createdAt: string;
};

function wordsToMinutes(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function extractPreview(body: string, maxLen = 175): string {
  const plain = body
    .replace(/^#+\s+/gm, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~>-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLen) return plain;
  const sliced = plain.slice(0, maxLen).replace(/\s+\S*$/, "");
  return `${sliced}...`;
}

type PostRow = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  tags: string[];
  author: string;
  cover_image: string | null;
  cover_alt: string | null;
  published: boolean;
  views: number;
  likes: number;
  published_at: Date | string;
  comment_count?: string | number;
};

function formatDateValue(val: Date | string): string {
  if (val instanceof Date) {
    return val.toISOString().slice(0, 10);
  }
  return String(val).slice(0, 10);
}

function mapRowToPost(row: PostRow): BlogPost {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    tags: Array.isArray(row.tags) ? row.tags : [],
    author: row.author,
    coverImage: row.cover_image || undefined,
    coverAlt: row.cover_alt || undefined,
    published: row.published,
    views: Number(row.views || 0),
    likes: Number(row.likes || 0),
    commentCount: Number(row.comment_count || 0),
    date: formatDateValue(row.published_at),
  };
}

export async function getAllPostsMeta(includeUnpublished = false): Promise<BlogPostMeta[]> {
  await ensureSchema();
  const pool = getPool();
  const where = includeUnpublished ? "" : "WHERE p.published = TRUE";
  const { rows } = await pool.query<PostRow>(`
    SELECT
      p.id, p.slug, p.title, p.excerpt, p.body, p.tags, p.author,
      p.cover_image, p.cover_alt, p.published, p.views, p.likes, p.published_at,
      COUNT(c.id) FILTER (WHERE c.approved = TRUE) AS comment_count
    FROM blog_posts p
    LEFT JOIN blog_comments c ON c.post_id = p.id
    ${where}
    GROUP BY p.id
    ORDER BY p.published_at DESC, p.id DESC
  `);

  return rows.map((row) => {
    const post = mapRowToPost(row);
    const { body, ...meta } = post;
    return {
      ...meta,
      readingMinutes: wordsToMinutes(body),
      previewText: extractPreview(body),
    };
  });
}

export async function getAllSlugs(): Promise<string[]> {
  await ensureSchema();
  const pool = getPool();
  const { rows } = await pool.query<{ slug: string }>(
    `SELECT slug FROM blog_posts WHERE published = TRUE ORDER BY published_at DESC`
  );
  return rows.map((r) => r.slug);
}

export async function getPostBySlug(
  slug: string,
  includeUnpublished = false
): Promise<BlogPost | undefined> {
  await ensureSchema();
  const pool = getPool();
  const whereClause = includeUnpublished ? "p.slug = $1" : "p.slug = $1 AND p.published = TRUE";
  const { rows } = await pool.query<PostRow>(
    `
    SELECT
      p.id, p.slug, p.title, p.excerpt, p.body, p.tags, p.author,
      p.cover_image, p.cover_alt, p.published, p.views, p.likes, p.published_at,
      COUNT(c.id) FILTER (WHERE c.approved = TRUE) AS comment_count
    FROM blog_posts p
    LEFT JOIN blog_comments c ON c.post_id = p.id
    WHERE ${whereClause}
    GROUP BY p.id
    LIMIT 1
    `,
    [slug]
  );
  if (rows.length === 0) return undefined;
  return mapRowToPost(rows[0]);
}

export async function getAllTags(): Promise<string[]> {
  const posts = await getAllPostsMeta();
  const tags = new Set<string>();
  posts.forEach((p) => p.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export async function getRecentPosts(count = 3): Promise<BlogPostMeta[]> {
  const posts = await getAllPostsMeta();
  return posts.slice(0, count);
}

export async function getPublicComments(postId: number): Promise<PublicComment[]> {
  await ensureSchema();
  const pool = getPool();
  const { rows } = await pool.query<{
    id: number;
    name: string;
    comment: string;
    created_at: Date;
  }>(
    `
    SELECT id, name, comment, created_at
    FROM blog_comments
    WHERE post_id = $1 AND approved = TRUE
    ORDER BY created_at DESC
    `,
    [postId]
  );

  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    comment: r.comment,
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
  }));
}
