import { NextResponse } from "next/server";
import { ensureSchema, getPool } from "@/lib/db";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    await ensureSchema();
    const pool = getPool();
    const { rows } = await pool.query<{
      id: number;
      name: string;
      comment: string;
      created_at: Date;
    }>(
      `SELECT c.id, c.name, c.comment, c.created_at
       FROM blog_comments c
       JOIN blog_posts p ON p.id = c.post_id
       WHERE p.slug = $1 AND p.published = TRUE AND c.approved = TRUE
       ORDER BY c.created_at DESC`,
      [slug]
    );
    return NextResponse.json({
      comments: rows.map((r) => ({
        id: r.id,
        name: r.name,
        comment: r.comment,
        createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
      })),
    });
  } catch (err) {
    console.error("Error fetching comments:", err);
    return NextResponse.json({ error: "Failed to load comments" }, { status: 500 });
  }
}

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const body = await req.json();

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const comment = typeof body?.comment === "string" ? body.comment.trim() : "";

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { error: "Name must be between 2 and 100 characters." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }
    if (comment.length < 3 || comment.length > 2000) {
      return NextResponse.json(
        { error: "Comment must be between 3 and 2000 characters." },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();

    const postRes = await pool.query<{ id: number }>(
      `SELECT id FROM blog_posts WHERE slug = $1 AND published = TRUE LIMIT 1`,
      [slug]
    );
    if (postRes.rows.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const { rows } = await pool.query<{
      id: number;
      name: string;
      comment: string;
      created_at: Date;
    }>(
      `INSERT INTO blog_comments (post_id, name, email, comment)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, comment, created_at`,
      [postRes.rows[0].id, name, email, comment]
    );

    const created = rows[0];
    return NextResponse.json(
      {
        comment: {
          id: created.id,
          name: created.name,
          comment: created.comment,
          createdAt:
            created.created_at instanceof Date
              ? created.created_at.toISOString()
              : String(created.created_at),
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error creating comment:", err);
    return NextResponse.json({ error: "Failed to post comment" }, { status: 500 });
  }
}
