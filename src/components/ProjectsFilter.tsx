"use client";

import { useState } from "react";
import ProjectCard, { type Project } from "./ProjectCard";
import Reveal from "./Reveal";

export default function ProjectsFilter({ projects }: { projects: Project[] }) {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category || "Other")))];
  const [selected, setSelected] = useState("All");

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
              className={`rounded-md border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                active
                  ? "border-accent bg-accent text-accent-ink"
                  : "border-border bg-paper-raised text-ink-soft hover:border-accent/50 hover:text-ink"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((project, i) => (
          <Reveal key={project.slug} delay={Math.min(i, 4) * 0.05}>
            <ProjectCard project={project} expanded />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
