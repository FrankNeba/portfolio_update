import Link from "next/link";
import { ArrowUpRight, MapPin, GraduationCap, Terminal } from "lucide-react";
import profile from "@/data/profile.json";
import Reveal from "./Reveal";

const SPEC_ROWS = [
  { label: "Primary Stack", value: "Django · Python · DRF · PostgreSQL" },
  { label: "Web & Mobile", value: "Next.js · React · React Native · Expo" },
  { label: "AI & Search", value: "PyTorch · RAG · LangChain · Ollama" },
  { label: "Infrastructure", value: "Ubuntu Linux · Docker · Redis · Nginx" },
  { label: "Ventures", value: "Founder @ Nebcode & DIGETECH · CEO @ KASH" },
  { label: "Leadership", value: "Backend Lead @ GDG UBa · CS Teacher @ PCHS" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div className="relative w-full px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20 lg:px-12 xl:px-16">
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-xs font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {profile.availability}
              </div>

              <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.5rem]">
                {profile.name}
              </h1>
              <p className="mt-3 font-display text-xl font-medium text-ink-soft sm:text-2xl">
                {profile.headline}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft sm:text-[17px]">
                {profile.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-soft">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} strokeWidth={1.75} className="text-accent" />
                  {profile.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap size={15} strokeWidth={1.75} className="text-accent" />
                  NAHPI, University of Bamenda (2023 - 2027)
                </span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects/"
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
                >
                  View projects
                  <ArrowUpRight size={15} strokeWidth={2} />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-paper-raised px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
                >
                  Get in touch
                </Link>
                <a
                  href={profile.resumeUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-ink-soft transition-colors hover:text-ink"
                >
                  Resume PDF
                  <ArrowUpRight size={14} />
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-4">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
                      {stat.value}
                    </dd>
                    <dd className="mt-1 text-xs leading-snug text-ink-soft">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <aside
              aria-label="Engineering profile summary"
              className="rounded-xl border border-border bg-paper-raised shadow-sm"
            >
              <div className="flex items-center justify-between border-b border-border bg-paper-subtle/60 px-5 py-3.5">
                <div className="flex items-center gap-2 font-mono text-xs text-ink-soft">
                  <Terminal size={14} className="text-accent" />
                  <span>engineer.spec.json</span>
                </div>
                <span className="rounded border border-border bg-paper-raised px-2 py-0.5 font-mono text-[11px] text-ink-soft">
                  BEng &apos;27
                </span>
              </div>

              <div className="divide-y divide-border px-5">
                {SPEC_ROWS.map((row) => (
                  <div key={row.label} className="py-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                      {row.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink">{row.value}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-border bg-paper-subtle/40 px-5 py-3 font-mono text-xs text-ink-soft">
                <span>Ubuntu · Python 3.10 · Node 20</span>
                <Link href="/contact/" className="text-accent hover:underline">
                  collaborate &rarr;
                </Link>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
