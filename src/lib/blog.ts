import fs from "node:fs";
import path from "node:path";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  author: string;
  coverImage?: string;
  coverAlt?: string;
  body: string;
};

export type BlogPostMeta = Omit<BlogPost, "body"> & {
  readingMinutes: number;
  previewText: string;
};

const POSTS_DIR = path.join(process.cwd(), "src", "data", "blog-posts");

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

function loadAllPosts(): BlogPost[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".json"));
  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
    return JSON.parse(raw) as BlogPost;
  });
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

let cache: BlogPost[] | null = null;
function getAll(): BlogPost[] {
  if (!cache) cache = loadAllPosts();
  return cache;
}

export function getAllPostsMeta(): BlogPostMeta[] {
  return getAll().map(({ body, ...meta }) => ({
    ...meta,
    readingMinutes: wordsToMinutes(body),
    previewText: extractPreview(body),
  }));
}

export function getAllSlugs(): string[] {
  return getAll().map((p) => p.slug);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAll().find((p) => p.slug === slug);
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  getAll().forEach((p) => p.tags.forEach((t) => tags.add(t)));
  return Array.from(tags).sort();
}

export function getRecentPosts(count = 3): BlogPostMeta[] {
  return getAllPostsMeta().slice(0, count);
}
