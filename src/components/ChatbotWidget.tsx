"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, X, Sparkles, Send } from "lucide-react";

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
            className="mb-3 w-[min(340px,calc(100vw-2.5rem))] origin-bottom-right overflow-hidden rounded-xl border border-border bg-paper-raised shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-accent" strokeWidth={1.75} />
                <p className="text-sm font-medium">Ask about Frank</p>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
                className="text-ink-soft hover:text-ink"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-3 px-4 py-5">
              <p className="text-sm leading-relaxed text-ink-soft">
                This assistant isn&apos;t trained yet. Soon you&apos;ll be able to ask
                questions about my work, projects and experience and get answers
                straight from a model trained on it.
              </p>
              <p className="text-xs text-ink-soft">
                For now, use the contact page to reach me directly.
              </p>
            </div>

            <div className="flex items-center gap-2 border-t border-border px-3 py-3">
              <input
                type="text"
                disabled
                placeholder="Coming soon"
                className="w-full rounded-md border border-border bg-transparent px-3 py-2 text-sm text-ink-soft placeholder:text-ink-soft/70 disabled:cursor-not-allowed"
              />
              <button
                type="button"
                disabled
                aria-label="Send"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border text-ink-soft disabled:cursor-not-allowed"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={prefersReduced ? undefined : { scale: 1.06 }}
        whileTap={prefersReduced ? undefined : { scale: 0.94 }}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
        className="flex items-center justify-center rounded-full border border-ink bg-ink text-paper shadow-lg"
        style={{ height: 52, width: 52 }}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} strokeWidth={1.75} />}
      </motion.button>
    </div>
  );
}
