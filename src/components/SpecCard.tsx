"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Terminal } from "lucide-react";

const SPEC_ROWS = [
  { label: "Primary Stack", value: "Django · Python · DRF · PostgreSQL" },
  { label: "Web & Mobile", value: "Next.js · React · React Native · Expo" },
  { label: "AI & Search", value: "PyTorch · RAG · LangChain · Ollama" },
  { label: "Infrastructure", value: "Ubuntu Linux · Docker · Redis · Nginx" },
  { label: "Ventures", value: "Founder @ Nebcode & DIGETECH · CEO @ KASH" },
  { label: "Leadership", value: "Backend Lead @ GDG UBa · CS Teacher @ PCHS" },
];

export default function SpecCard() {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const prefersReduced = useReducedMotion();

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y, active: true });
  }

  return (
    <motion.aside
      aria-label="Engineering profile summary"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-xl border border-border bg-paper-raised shadow-sm transition-colors hover:border-accent/40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, var(--accent-soft), transparent 70%)`,
        }}
      />

      <div className="relative flex items-center justify-between border-b border-border bg-paper-subtle/60 px-5 py-3.5">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-soft">
          <Terminal size={14} className="text-accent" />
          <span>engineer.spec.json</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="rounded border border-border bg-paper-raised px-2 py-0.5 font-mono text-[11px] text-ink-soft">
            BEng &apos;27
          </span>
        </div>
      </div>

      <div className="relative divide-y divide-border px-5">
        {SPEC_ROWS.map((row, i) => (
          <motion.div
            key={row.label}
            initial={prefersReduced ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.22 + i * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="py-3.5 transition-transform duration-200 hover:translate-x-1"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
              {row.label}
            </p>
            <p className="mt-1 text-sm font-medium text-ink">{row.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="relative flex items-center justify-between border-t border-border bg-paper-subtle/40 px-5 py-3 font-mono text-xs text-ink-soft">
        <span>Ubuntu · Python 3.10 · Node 20</span>
        <Link href="/contact/" className="text-accent transition-transform hover:translate-x-0.5 hover:underline">
          collaborate &rarr;
        </Link>
      </div>
    </motion.aside>
  );
}
