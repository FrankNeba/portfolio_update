"use client";

import { useState } from "react";
import { MessageSquare, Send } from "lucide-react";

type CommentItem = {
  id: number;
  name: string;
  comment: string;
  createdAt: string;
};

function formatCommentDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function BlogComments({
  slug,
  initialComments,
}: {
  slug: string;
  initialComments: CommentItem[];
}) {
  const [comments, setComments] = useState<CommentItem[]>(initialComments);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setSubmitting(true);

    try {
      const res = await fetch(`/api/blog/${encodeURIComponent(slug)}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, comment }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not post your comment.");
        return;
      }
      if (data.comment) {
        setComments((prev) => [data.comment, ...prev]);
      }
      setName("");
      setEmail("");
      setComment("");
      setSuccess(true);
    } catch {
      setError("Network error while posting comment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="comments" className="mt-12 border-t border-border pt-10">
      <div className="flex items-center gap-2.5">
        <MessageSquare size={18} className="text-accent" />
        <h2 className="font-display text-2xl font-semibold tracking-tight">
          Discussion ({comments.length})
        </h2>
      </div>
      <p className="mt-2 text-sm text-ink-soft">
        Share your thoughts or questions below. Your email is kept private and never displayed.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-6 rounded-xl border border-border bg-paper-raised p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-ink-soft">Name</span>
            <input
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            />
          </label>
          <label className="block text-sm">
            <span className="text-ink-soft">Email</span>
            <input
              type="email"
              required
              maxLength={200}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            />
          </label>
        </div>

        <label className="mt-4 block text-sm">
          <span className="text-ink-soft">Comment</span>
          <textarea
            required
            rows={4}
            minLength={3}
            maxLength={2000}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your comment..."
            className="mt-1.5 w-full resize-y rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
          />
        </label>

        {error && (
          <p className="mt-3 text-sm text-danger" role="alert">
            {error}
          </p>
        )}
        {success && (
          <p className="mt-3 text-sm text-accent" role="status">
            Comment posted!
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? "Posting..." : "Post comment"}
          <Send size={14} />
        </button>
      </form>

      <div className="mt-8 space-y-4">
        {comments.length === 0 ? (
          <p className="rounded-xl border border-border bg-paper-raised p-6 text-sm text-ink-soft">
            No comments yet. Be the first to share your thoughts.
          </p>
        ) : (
          comments.map((c) => (
            <div
              key={c.id}
              className="rounded-xl border border-border bg-paper-raised p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-display text-sm font-semibold text-ink">{c.name}</p>
                <time
                  dateTime={c.createdAt}
                  className="font-mono text-xs text-ink-soft"
                >
                  {formatCommentDate(c.createdAt)}
                </time>
              </div>
              <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
                {c.comment}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
