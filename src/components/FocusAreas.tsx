import { Server, Layers, BrainCircuit, Terminal } from "lucide-react";

const ICONS = [Server, Layers, BrainCircuit, Terminal];

type FocusArea = { title: string; description: string };

export default function FocusAreas({ areas }: { areas: FocusArea[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {areas.map((area, i) => {
        const Icon = ICONS[i % ICONS.length];
        const num = String(i + 1).padStart(2, "0");
        return (
          <div
            key={area.title}
            className="group rounded-lg border border-border bg-paper-raised p-6 transition-colors hover:border-accent/50"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-accent-soft text-accent">
                <Icon size={18} strokeWidth={1.75} />
              </div>
              <span className="font-mono text-xs text-ink-soft">{num}</span>
            </div>
            <h3 className="mt-5 font-display text-base font-semibold">{area.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{area.description}</p>
          </div>
        );
      })}
    </div>
  );
}
