import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  eyebrow,
  title,
  description,
  action,
  children,
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="w-full border-t border-border px-5 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wider text-accent">
                {eyebrow}
              </p>
            )}
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
            {description && (
              <p className="mt-3 text-base leading-relaxed text-ink-soft">{description}</p>
            )}
          </div>
          {action}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-10">{children}</div>
      </Reveal>
    </section>
  );
}
