import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Meta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  coverImage?: string;
  coverAlt?: string;
  readingMinutes: number;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogCard({ post }: { post: Meta }) {
  return (
    <Link
      href={`/blog/${post.slug}/`}
      className="group flex h-full flex-col justify-between rounded-xl border border-border bg-paper-raised p-6 transition-colors hover:border-accent/55"
    >
      <div>
        {post.coverImage && (
          <div className="mb-4 overflow-hidden rounded-lg border border-border">
            <img
              src={post.coverImage}
              alt={post.coverAlt || post.title}
              className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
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
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.slice(0, 2).map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-paper-subtle/50 px-2 py-0.5 font-mono text-[11px] text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-accent opacity-80 transition-opacity group-hover:opacity-100">
          Read
          <ArrowUpRight size={13} />
        </span>
      </div>
    </Link>
  );
}
