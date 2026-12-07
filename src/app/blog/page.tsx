import type { Metadata } from "next";
import BlogSearch from "@/components/BlogSearch";
import { getAllPostsMeta } from "@/lib/blog";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering notes on marketplaces, education platforms, backend architecture, and practical software by Ngwa Frank Neba.",
  alternates: { canonical: absoluteUrl("/blog/") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/blog/"),
    title: `Blog | ${SITE.name}`,
    description:
      "Engineering notes on marketplaces, education platforms, and backend architecture by Ngwa Frank Neba.",
    siteName: SITE.name,
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `Blog | ${SITE.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${SITE.name}`,
    description:
      "Engineering notes on marketplaces, education platforms, and backend architecture by Ngwa Frank Neba.",
    images: [absoluteUrl(SITE.ogImage)],
  },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getAllPostsMeta();

  return (
    <div className="w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          Writing / Notes
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Blog
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
          Notes on the systems, architecture trade-offs, and lessons behind the products I build.
        </p>
      </div>

      <div className="mt-10">
        <BlogSearch posts={posts} />
      </div>
    </div>
  );
}
