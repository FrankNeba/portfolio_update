import { NextResponse } from "next/server";
import { ensureSchema, getPool } from "@/lib/db";

export async function POST(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    await ensureSchema();
    const pool = getPool();
    const { rows } = await pool.query<{ views: number }>(
      `UPDATE blog_posts SET views = views + 1 WHERE slug = $1 AND published = TRUE RETURNING views`,
      [slug]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json({ views: rows[0].views });
  } catch (err) {
    console.error("Error incrementing view:", err);
    return NextResponse.json({ error: "Failed to record view" }, { status: 500 });
  }
}
