"use client";

import { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";

export default function ShareButton({
  title,
  url,
  excerpt,
}: {
  title: string;
  url: string;
  excerpt: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  }

  async function handleNativeShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, text: excerpt, url });
        return;
      } catch {
        // User cancelled or native share failed; fall back to copy
      }
    }
    await handleCopy();
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedWhatsApp = encodeURIComponent(`${title}\n${url}`);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleNativeShare}
        className="inline-flex items-center gap-1.5 rounded-md border border-accent/35 bg-accent-soft px-3 py-1.5 font-mono text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-accent-ink"
      >
        <Share2 size={13} />
        Share
      </button>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-md border border-border bg-paper-raised px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:border-accent/50 hover:text-ink"
      >
        {copied ? (
          <>
            <Check size={13} className="text-accent" />
            Copied
          </>
        ) : (
          <>
            <Copy size={13} />
            Copy link
          </>
        )}
      </button>

      <a
        href={`https://x.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-md border border-border bg-paper-raised px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:border-accent/50 hover:text-ink"
      >
        X
      </a>

      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-md border border-border bg-paper-raised px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:border-accent/50 hover:text-ink"
      >
        LinkedIn
      </a>

      <a
        href={`https://wa.me/?text=${encodedWhatsApp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-md border border-border bg-paper-raised px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:border-accent/50 hover:text-ink"
      >
        WhatsApp
      </a>
    </div>
  );
}
