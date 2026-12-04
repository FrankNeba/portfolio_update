import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-5 py-28 sm:px-8">
      <p className="font-display text-sm text-accent">404</p>
      <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
        The page you&apos;re looking for may have moved or never existed. Head back
        home and try again.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md border border-ink bg-ink px-5 py-3 text-sm font-medium text-paper"
      >
        Back to home
        <ArrowUpRight size={15} strokeWidth={2} />
      </Link>
    </div>
  );
}
