import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { ensureSchema, getPool } from "@/lib/db";

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const postId = Number(id);
    if (!Number.isInteger(postId)) {
      return NextResponse.json({ error: "Invalid post id" }, { status: 400 });
    }

    const body = await req.json();
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const slug = typeof body?.slug === "string" ? body.slug.trim().toLowerCase() : "";
    const excerpt = typeof body?.excerpt === "string" ? body.excerpt.trim() : "";
    const content = typeof body?.body === "string" ? body.body.trim() : "";
    const author = typeof body?.author === "string" && body.author.trim() ? body.author.trim() : "Ngwa Frank Neba";
    const coverImage = typeof body?.coverImage === "string" && body.coverImage.trim() ? body.coverImage.trim() : null;
    const coverAlt = typeof body?.coverAlt === "string" && body.coverAlt.trim() ? body.coverAlt.trim() : null;
    const published = typeof body?.published === "boolean" ? body.published : true;
    const date = typeof body?.date === "string" && body.date.trim() ? body.date.trim() : new Date().toISOString().slice(0, 10);
    const tags: string[] = Array.isArray(body?.tags)
      ? body.tags.map((t: unknown) => String(t).trim()).filter(Boolean)
      : [];

    if (!title || !slug || !excerpt || !content) {
      return NextResponse.json(
        { error: "Title, slug, excerpt, and body are required." },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const res = await pool.query(
      `UPDATE blog_posts
       SET slug = $1, title = $2, excerpt = $3, body = $4, tags = $5,
           author = $6, cover_image = $7, cover_alt = $8, published = $9,
           published_at = $10::date, updated_at = NOW()
       WHERE id = $11`,
      [slug, title, excerpt, content, tags, author, coverImage, coverAlt, published, date, postId]
    );

    if (res.rowCount === 0) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin PUT update error:", err);
    return NextResponse.json({ error: "Failed to update post" }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const postId = Number(id);
    const body = await req.json();
    if (!Number.isInteger(postId) || typeof body?.published !== "boolean") {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    await pool.query(
      `UPDATE blog_posts SET published = $1, updated_at = NOW() WHERE id = $2`,
      [body.published, postId]
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin PATCH error:", err);
    return NextResponse.json({ error: "Failed to toggle publish status" }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const postId = Number(id);
    if (!Number.isInteger(postId)) {
      return NextResponse.json({ error: "Invalid post id" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    await pool.query(`DELETE FROM blog_posts WHERE id = $1`, [postId]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin DELETE error:", err);
    return NextResponse.json({ error: "Failed to delete post" }, { status: 500 });
  }
}
