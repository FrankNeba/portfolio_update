"use client";

import { useMemo, useState } from "react";
import Fuse from "fuse.js";
import { Search } from "lucide-react";
import BlogCard from "./BlogCard";
import Reveal from "./Reveal";

type Meta = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  readingMinutes: number;
};

export default function BlogSearch({ posts }: { posts: Meta[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const set = new Set<string>();
    posts.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [posts]);

  const fuse = useMemo(
    () =>
      new Fuse(posts, {
        keys: ["title", "excerpt", "tags"],
        threshold: 0.35,
      }),
    [posts]
  );

  const results = useMemo(() => {
    let base = query.trim() ? fuse.search(query).map((r) => r.item) : posts;
    if (activeTag) base = base.filter((p) => p.tags.includes(activeTag));
    return base;
  }, [query, activeTag, fuse, posts]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            strokeWidth={1.75}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="w-full rounded-md border border-border bg-transparent py-2.5 pl-10 pr-4 text-sm outline-none focus:border-accent"
          />
        </div>
      </div>

      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTag(null)}
            className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
              activeTag === null
                ? "border-accent text-accent"
                : "border-border text-ink-soft hover:text-ink"
            }`}
          >
            All topics
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag === activeTag ? null : tag)}
              className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                activeTag === tag
                  ? "border-accent text-accent"
                  : "border-border text-ink-soft hover:text-ink"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      {results.length === 0 ? (
        <p className="mt-12 text-sm text-ink-soft">
          No articles match &ldquo;{query}&rdquo;. Try a different search or clear the filter.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((post, i) => (
            <Reveal key={post.slug} delay={Math.min(i, 4) * 0.06}>
              <BlogCard post={post} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
