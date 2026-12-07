"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export type Project = {
  slug: string;
  name: string;
  category?: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  description?: string;
  image?: string;
  highlights: string[];
  tech: string[];
  featured?: boolean;
  links?: { live?: string; github?: string };
};

export default function ProjectCard({
  project,
  expanded = false,
}: {
  project: Project;
  expanded?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const {
    name,
    category,
    role,
    period,
    status,
    summary,
    description,
    image,
    highlights,
    tech,
    links,
  } = project;
  const isLive = status.toLowerCase() === "live";

  return (
    <motion.article
      whileHover={prefersReduced ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-paper-raised p-6 transition-colors hover:border-accent/55"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
      />

      <div>
        {image && (
          <div className="mb-5 overflow-hidden rounded-lg border border-border bg-paper-subtle/50">
            <img
              src={image}
              alt={`${name} preview`}
              loading="lazy"
              className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        )}

        <div className="flex items-start justify-between gap-3">
          <div>
            {category && (
              <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
                {category}
              </p>
            )}
            <h3 className="font-display text-lg font-semibold tracking-tight">{name}</h3>
            <p className="mt-1 text-sm text-ink-soft">
              {role} &middot; <span className="font-mono text-xs">{period}</span>
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${
              isLive
                ? "border-accent/30 bg-accent-soft text-accent"
                : "border-border bg-paper-subtle/60 text-ink-soft"
            }`}
          >
            {status}
          </span>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
          {expanded && description ? description : summary}
        </p>

        {expanded && highlights?.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-border pt-4">
            {highlights.map((h) => (
              <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-paper-subtle/50 px-2 py-0.5 font-mono text-[11px] text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>

        {(links?.live || links?.github) && (
          <div className="flex gap-3 text-sm font-medium text-accent">
            {links?.live && (
              <a
                href={links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Visit
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
            {links?.github && (
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                Code
                <ArrowUpRight
                  size={13}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}
