type SkillGroup = { category: string; items: string[] };

export default function SkillsGrid({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <div
          key={group.category}
          className="rounded-xl border border-border bg-paper-raised p-6"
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
                className="rounded-md border border-border bg-paper-subtle/50 px-2.5 py-1 font-mono text-xs text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
