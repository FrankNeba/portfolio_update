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
    const projectId = Number(id);
    if (!Number.isInteger(projectId)) {
      return NextResponse.json({ error: "Invalid project id" }, { status: 400 });
    }

    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const slug = typeof body?.slug === "string" ? body.slug.trim() : "";
    const category = typeof body?.category === "string" && body.category.trim() ? body.category.trim() : "Products";
    const role = typeof body?.role === "string" ? body.role.trim() : "";
    const period = typeof body?.period === "string" ? body.period.trim() : "";
    const status = typeof body?.status === "string" ? body.status.trim() : "Active";
    const summary = typeof body?.summary === "string" ? body.summary.trim() : "";
    const description = typeof body?.description === "string" && body.description.trim() ? body.description.trim() : null;
    const image = typeof body?.image === "string" && body.image.trim() ? body.image.trim() : null;
    const featured = Boolean(body?.featured);
    const sortOrder = Number.isFinite(Number(body?.sortOrder)) ? Number(body.sortOrder) : 0;
    const liveUrl = typeof body?.liveUrl === "string" && body.liveUrl.trim() ? body.liveUrl.trim() : null;
    const githubUrl = typeof body?.githubUrl === "string" && body.githubUrl.trim() ? body.githubUrl.trim() : null;
    const highlights: string[] = Array.isArray(body?.highlights)
      ? body.highlights.map((h: unknown) => String(h).trim()).filter(Boolean)
      : [];
    const tech: string[] = Array.isArray(body?.tech)
      ? body.tech.map((t: unknown) => String(t).trim()).filter(Boolean)
      : [];

    if (!name || !slug || !role || !period || !summary) {
      return NextResponse.json(
        { error: "Name, slug, role, period, and summary are required." },
        { status: 400 }
      );
    }

    await ensureSchema();
    const pool = getPool();
    const res = await pool.query(
      `UPDATE projects
       SET slug = $1, name = $2, category = $3, role = $4, period = $5,
           status = $6, summary = $7, description = $8, image = $9,
           highlights = $10, tech = $11, featured = $12, live_url = $13,
           github_url = $14, sort_order = $15, updated_at = NOW()
       WHERE id = $16`,
      [
        slug, name, category, role, period, status, summary, description,
        image, highlights, tech, featured, liveUrl, githubUrl, sortOrder, projectId,
      ]
    );

    if (res.rowCount === 0) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin projects PUT error:", err);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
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
    const projectId = Number(id);
    if (!Number.isInteger(projectId)) {
      return NextResponse.json({ error: "Invalid project id" }, { status: 400 });
    }

    const body = await req.json();
    await ensureSchema();
    const pool = getPool();

    if (typeof body?.image === "string") {
      await pool.query(
        `UPDATE projects SET image = $1, updated_at = NOW() WHERE id = $2`,
        [body.image.trim() || null, projectId]
      );
      return NextResponse.json({ ok: true });
    }

    if (typeof body?.featured === "boolean") {
      await pool.query(
        `UPDATE projects SET featured = $1, updated_at = NOW() WHERE id = $2`,
        [body.featured, projectId]
      );
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Nothing to update" }, { status: 400 });
  } catch (err) {
    console.error("Admin projects PATCH error:", err);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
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
    const projectId = Number(id);
    if (!Number.isInteger(projectId)) {
      return NextResponse.json({ error: "Invalid project id" }, { status: 400 });
    }

    await ensureSchema();
    const pool = getPool();
    await pool.query(`DELETE FROM projects WHERE id = $1`, [projectId]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Admin projects DELETE error:", err);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
