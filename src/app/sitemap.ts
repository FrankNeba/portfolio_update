import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { getAllSlugs } from "@/lib/blog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: new Date(), changeFrequency: "weekly", priority: 1.0 },
    { url: absoluteUrl("/projects/"), lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    { url: absoluteUrl("/blog/"), lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/contact/"), lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
  ];

  let postRoutes: MetadataRoute.Sitemap = [];
  try {
    const slugs = await getAllSlugs();
    postRoutes = slugs.map((slug) => ({
      url: absoluteUrl(`/blog/${slug}/`),
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    }));
  } catch {
    // Fallback if DB is unreachable at build time
  }

  return [...staticRoutes, ...postRoutes];
}

export const dynamic = "force-dynamic";
