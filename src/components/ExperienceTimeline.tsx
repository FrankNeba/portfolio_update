type ExperienceItem = {
  id: string;
  role: string;
  org: string;
  period: string;
  type: string;
  current?: boolean;
  summary: string;
  highlights: string[];
};

export default function ExperienceTimeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative border-l border-border pl-7 sm:pl-8">
      {items.map((item) => (
        <li key={item.id} className="mb-10 last:mb-0">
          <span
            className={`absolute -left-[6.5px] mt-1.5 h-3 w-3 rounded-full border-2 ${
              item.current ? "border-accent bg-accent" : "border-border bg-paper"
            }`}
          />
          <div className="rounded-xl border border-border bg-paper-raised p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-lg font-semibold tracking-tight">
                {item.role} <span className="font-normal text-ink-soft">&middot; {item.org}</span>
              </h3>
              <span className="font-mono text-xs text-ink-soft">{item.period}</span>
            </div>

            <div className="mt-2 flex items-center gap-2">
              <span className="rounded border border-border bg-paper-subtle/60 px-2 py-0.5 font-mono text-[11px] text-ink-soft">
                {item.type}
              </span>
              {item.current && (
                <span className="rounded-full border border-accent/35 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                  Current
                </span>
              )}
            </div>

            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
              {item.summary}
            </p>

            <ul className="mt-3 space-y-1.5">
              {item.highlights.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm leading-relaxed text-ink-soft">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
