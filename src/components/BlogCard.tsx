import Link from "next/link";
import { ArrowUpRight, Eye, Heart } from "lucide-react";
import profile from "@/data/profile.json";

export type BlogCardMeta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  views?: number;
  likes?: number;
  commentCount?: number;
  readingMinutes: number;
  previewText?: string;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogCard({ post }: { post: BlogCardMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex h-full flex-col justify-between rounded-xl border border-border bg-paper-raised p-6 transition-colors hover:border-accent/55"
    >
      <div>
        {post.coverImage ? (
          <div className="mb-5 overflow-hidden rounded-lg border border-border">
            <img
              src={post.coverImage}
              alt={post.coverAlt || post.title}
              className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="relative mb-5 flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-lg border border-border bg-paper-subtle/60">
            <div
              aria-hidden="true"
              className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-60"
            />
            <div className="relative flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-accent/45 bg-paper-raised font-display text-lg font-bold tracking-tight text-accent shadow-sm transition-transform duration-300 group-hover:scale-105">
                {profile.initials}
              </span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2 font-mono text-xs text-ink-soft">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span>&middot;</span>
          <span>{post.readingMinutes} min read</span>
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight group-hover:text-accent">
          {post.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          {post.previewText || post.excerpt}
        </p>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {post.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-paper-subtle/50 px-2 py-0.5 font-mono text-[11px] text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] text-ink-soft">
          {typeof post.views === "number" && (
            <span className="inline-flex items-center gap-1">
              <Eye size={12} />
              {post.views}
            </span>
          )}
          {typeof post.likes === "number" && (
            <span className="inline-flex items-center gap-1">
              <Heart size={12} />
              {post.likes}
            </span>
          )}
          <span className="inline-flex items-center gap-1 font-sans text-sm font-medium text-accent opacity-80 transition-opacity group-hover:opacity-100">
            Read
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </Link>
  );
}
