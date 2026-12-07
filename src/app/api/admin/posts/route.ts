import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllPostsMeta } from "@/lib/blog";
import { ensureSchema, getPool } from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await ensureSchema();
    const pool = getPool();
    const posts = await getAllPostsMeta(true);

    const { rows: fullPosts } = await pool.query<{
      id: number;
      body: string;
    }>(`SELECT id, body FROM blog_posts`);
    const bodyMap = new Map(fullPosts.map((r) => [r.id, r.body]));

    const { rows: comments } = await pool.query<{
      id: number;
      post_id: number;
      name: string;
      email: string;
      comment: string;
      approved: boolean;
      created_at: Date | string;
      post_title: string;
      post_slug: string;
    }>(`
      SELECT
        c.id, c.post_id, c.name, c.email, c.comment, c.approved, c.created_at,
        p.title AS post_title, p.slug AS post_slug
      FROM blog_comments c
      JOIN blog_posts p ON p.id = c.post_id
      ORDER BY c.created_at DESC
      LIMIT 100
    `);

    const analytics = {
      totalPosts: posts.length,
      publishedPosts: posts.filter((p) => p.published).length,
      totalViews: posts.reduce((acc, p) => acc + p.views, 0),
      totalLikes: posts.reduce((acc, p) => acc + p.likes, 0),
      totalComments: comments.length,
    };

    return NextResponse.json({
      analytics,
      posts: posts.map((p) => ({ ...p, body: bodyMap.get(p.id) || "" })),
      comments: comments.map((c) => ({
        id: c.id,
        postId: c.post_id,
        name: c.name,
        email: c.email,
        comment: c.comment,
        approved: c.approved,
        createdAt: c.created_at instanceof Date ? c.created_at.toISOString() : String(c.created_at),
        postTitle: c.post_title,
        postSlug: c.post_slug,
      })),
    });
  } catch (err) {
    console.error("Admin GET error:", err);
    return NextResponse.json({ error: "Failed to load admin data" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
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
    const { rows } = await pool.query<{ id: number }>(
      `INSERT INTO blog_posts (slug, title, excerpt, body, tags, author, cover_image, cover_alt, published, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::date)
       RETURNING id`,
      [slug, title, excerpt, content, tags, author, coverImage, coverAlt, published, date]
    );

    return NextResponse.json({ id: rows[0].id, slug }, { status: 201 });
  } catch (err) {
    console.error("Admin POST create error:", err);
    return NextResponse.json({ error: "Failed to create post (slug may already exist)" }, { status: 500 });
  }
}
