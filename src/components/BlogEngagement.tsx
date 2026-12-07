"use client";

import { useEffect, useState } from "react";
import { Eye, Heart, MessageSquare } from "lucide-react";

export default function BlogEngagement({
  slug,
  initialViews,
  initialLikes,
  commentCount,
}: {
  slug: string;
  initialViews: number;
  initialLikes: number;
  commentCount: number;
}) {
  const [views, setViews] = useState(initialViews);
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    try {
      const storageKey = `nf_liked_${slug}`;
      if (localStorage.getItem(storageKey) === "1") {
        queueMicrotask(() => {
          if (active) setLiked(true);
        });
      }
      const viewKey = `nf_viewed_${slug}`;
      if (!sessionStorage.getItem(viewKey)) {
        sessionStorage.setItem(viewKey, "1");
        fetch(`/api/blog/${encodeURIComponent(slug)}/view`, { method: "POST" })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (active && d && typeof d.views === "number") setViews(d.views);
          })
          .catch(() => {});
      }
    } catch {
      // Ignore storage errors
    }
    return () => {
      active = false;
    };
  }, [slug]);

  async function toggleLike() {
    if (busy) return;
    setBusy(true);
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikes((prev) => Math.max(0, prev + (nextLiked ? 1 : -1)));

    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(slug)}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: nextLiked ? "like" : "unlike" }),
      });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.likes === "number") setLikes(data.likes);
        localStorage.setItem(`nf_liked_${slug}`, nextLiked ? "1" : "0");
      }
    } catch {
      // Revert on network error
      setLiked(!nextLiked);
      setLikes((prev) => Math.max(0, prev + (nextLiked ? -1 : 1)));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-1.5 rounded-md border border-border bg-paper-raised px-3 py-1.5 font-mono text-xs text-ink-soft">
        <Eye size={14} className="text-accent" />
        {views.toLocaleString()} {views === 1 ? "view" : "views"}
      </span>

      <button
        type="button"
        onClick={toggleLike}
        disabled={busy}
        aria-pressed={liked}
        className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
          liked
            ? "border-accent bg-accent text-accent-ink"
            : "border-border bg-paper-raised text-ink-soft hover:border-accent/50 hover:text-ink"
        }`}
      >
        <Heart size={14} className={liked ? "fill-current" : ""} />
        {likes.toLocaleString()} {likes === 1 ? "like" : "likes"}
      </button>

      <a
        href="#comments"
        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-paper-raised px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:border-accent/50 hover:text-ink"
      >
        <MessageSquare size={14} />
        {commentCount} {commentCount === 1 ? "comment" : "comments"}
      </a>
    </div>
  );
}
