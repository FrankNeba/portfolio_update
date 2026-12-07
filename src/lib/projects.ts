import { ensureSchema, getPool } from "./db";
import type { Project } from "@/components/ProjectCard";

export type AdminProject = Project & {
  id: number;
  sortOrder: number;
};

type ProjectRow = {
  id: number;
  slug: string;
  name: string;
  category: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  description: string | null;
  image: string | null;
  highlights: string[];
  tech: string[];
  featured: boolean;
  live_url: string | null;
  github_url: string | null;
  sort_order: number;
};

function mapRow(r: ProjectRow): AdminProject {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    category: r.category,
    role: r.role,
    period: r.period,
    status: r.status,
    summary: r.summary,
    description: r.description || undefined,
    image: r.image || undefined,
    highlights: Array.isArray(r.highlights) ? r.highlights : [],
    tech: Array.isArray(r.tech) ? r.tech : [],
    featured: Boolean(r.featured),
    sortOrder: Number(r.sort_order || 0),
    links: {
      ...(r.live_url ? { live: r.live_url } : {}),
      ...(r.github_url ? { github: r.github_url } : {}),
    },
  };
}

export async function getAllProjects(): Promise<AdminProject[]> {
  await ensureSchema();
  const pool = getPool();
  const { rows } = await pool.query<ProjectRow>(
    `SELECT
      id, slug, name, category, role, period, status, summary, description,
      image, highlights, tech, featured, live_url, github_url, sort_order
     FROM projects
     ORDER BY sort_order ASC, id ASC`
  );
  return rows.map(mapRow);
}
