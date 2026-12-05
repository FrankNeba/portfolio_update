import Link from "next/link";
import { ArrowUpRight, MapPin, GraduationCap } from "lucide-react";
import profile from "@/data/profile.json";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import SpecCard from "./SpecCard";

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
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-65" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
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
                  className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-all hover:-translate-y-0.5 hover:opacity-95"
                >
                  View projects
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-paper-raised px-5 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent"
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
                      <CountUp value={stat.value} />
                    </dd>
                    <dd className="mt-1 text-xs leading-snug text-ink-soft">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <SpecCard />
        </div>
      </div>
    </section>
  );
}
