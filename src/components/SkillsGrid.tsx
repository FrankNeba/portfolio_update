"use client";

import { motion, useReducedMotion } from "framer-motion";

type SkillGroup = { category: string; items: string[] };

export default function SkillsGrid({ groups }: { groups: SkillGroup[] }) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group, i) => (
        <motion.div
          key={group.category}
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.45,
            delay: i * 0.06,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="rounded-xl border border-border bg-paper-raised p-6 transition-colors hover:border-accent/40"
        >
          <div className="flex items-center justify-between border-b border-border pb-3">
            <h3 className="font-display text-sm font-semibold">{group.category}</h3>
            <span className="font-mono text-xs text-ink-soft">
              {String(group.items.length).padStart(2, "0")}
            </span>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-md border border-border bg-paper-subtle/50 px-2.5 py-1 font-mono text-xs text-ink transition-colors hover:border-accent/50 hover:text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
