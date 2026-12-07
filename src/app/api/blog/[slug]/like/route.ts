import { NextResponse } from "next/server";
import { ensureSchema, getPool } from "@/lib/db";

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const body = await req.json().catch(() => ({}));
    const action = body?.action === "unlike" ? "unlike" : "like";
    const delta = action === "unlike" ? -1 : 1;

    await ensureSchema();
    const pool = getPool();
    const { rows } = await pool.query<{ likes: number }>(
      `UPDATE blog_posts
       SET likes = GREATEST(0, likes + $2)
       WHERE slug = $1 AND published = TRUE
       RETURNING likes`,
      [slug, delta]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json({ likes: rows[0].likes });
  } catch (err) {
    console.error("Error updating like:", err);
    return NextResponse.json({ error: "Failed to update like" }, { status: 500 });
  }
}
