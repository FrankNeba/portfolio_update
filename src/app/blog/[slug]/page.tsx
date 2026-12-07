import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import MarkdownContent from "@/components/MarkdownContent";
import ShareButton from "@/components/ShareButton";
import BlogEngagement from "@/components/BlogEngagement";
import BlogComments from "@/components/BlogComments";
import { getPostBySlug, getPublicComments } from "@/lib/blog";
import { SITE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  const ogImage = post.coverImage
    ? absoluteUrl(post.coverImage)
    : absoluteUrl(SITE.ogImage);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: absoluteUrl(`/blog/${post.slug}/`) },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      siteName: SITE.name,
      url: absoluteUrl(`/blog/${post.slug}/`),
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      creator: SITE.twitterHandle,
      images: [ogImage],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const comments = await getPublicComments(post.id);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: post.author },
    url: absoluteUrl(`/blog/${post.slug}/`),
  };

  const words = post.body.trim().split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.round(words / 200));

  return (
    <article className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      <Link
        href="/blog/"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-soft transition-colors hover:text-accent"
      >
        <ArrowLeft size={14} />
        All articles
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-paper-subtle/50 px-2.5 py-0.5 font-mono text-[11px] text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>
        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-soft">
          {post.excerpt}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-soft">
            <span className="font-medium text-ink">{post.author}</span>
            <span>&middot;</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span>&middot;</span>
            <span>{readingMinutes} min read</span>
          </div>
          <ShareButton
            title={post.title}
            url={absoluteUrl(`/blog/${post.slug}/`)}
            excerpt={post.excerpt}
          />
        </div>

        <div className="mt-5">
          <BlogEngagement
            slug={post.slug}
            initialViews={post.views}
            initialLikes={post.likes}
            commentCount={comments.length}
          />
        </div>
      </header>

      {post.coverImage && (
        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-paper-raised">
          <img
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      <div className="mt-10 rounded-xl border border-border bg-paper-raised p-6 sm:p-10">
        <MarkdownContent body={post.body} />
      </div>

      <footer className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-paper-raised p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-base font-semibold">Found this useful?</p>
          <p className="mt-1 text-sm text-ink-soft">
            Like, comment, or share this article with your network.
          </p>
        </div>
        <ShareButton
          title={post.title}
          url={absoluteUrl(`/blog/${post.slug}/`)}
          excerpt={post.excerpt}
        />
      </footer>

      <BlogComments slug={post.slug} initialComments={comments} />
    </article>
  );
}
