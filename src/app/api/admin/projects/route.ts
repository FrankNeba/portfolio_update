import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { ensureSchema, getPool } from "@/lib/db";
import { getAllProjects } from "@/lib/projects";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const projects = await getAllProjects();
    return NextResponse.json({ projects });
  } catch (err) {
    console.error("Admin projects GET error:", err);
    return NextResponse.json({ error: "Failed to load projects" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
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
    const { rows } = await pool.query<{ id: number }>(
      `INSERT INTO projects (
        slug, name, category, role, period, status, summary, description,
        image, highlights, tech, featured, live_url, github_url, sort_order
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING id`,
      [
        slug, name, category, role, period, status, summary, description,
        image, highlights, tech, featured, liveUrl, githubUrl, sortOrder,
      ]
    );

    return NextResponse.json({ id: rows[0].id, slug }, { status: 201 });
  } catch (err) {
    console.error("Admin projects POST error:", err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
