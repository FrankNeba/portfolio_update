"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ProjectCard, { type Project } from "./ProjectCard";

export default function ProjectsFilter({ projects }: { projects: Project[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category || "Other")))];
  const [selected, setSelected] = useState("All");
  const prefersReduced = useReducedMotion();

  const filtered =
    selected === "All" ? projects : projects.filter((p) => (p.category || "Other") === selected);

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
        {categories.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`relative rounded-md border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                active
                  ? "border-accent text-accent-ink"
                  : "border-border bg-paper-raised text-ink-soft hover:border-accent/50 hover:text-ink"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-[5px] bg-accent"
                />
              )}
              {cat}
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout={!prefersReduced}
              initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 0.97 }}
              transition={{
                duration: 0.3,
                delay: Math.min(i, 4) * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ProjectCard project={project} expanded />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
