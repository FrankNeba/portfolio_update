import type { ReactElement } from "react";
import Link from "next/link";
import { Mail, X as XIcon } from "lucide-react";
import { GithubMark, LinkedinMark, FacebookMark } from "./SocialMarks";
import profile from "@/data/profile.json";
import socials from "@/data/socials.json";

const ICONS: Record<string, (props: { size?: number; className?: string }) => ReactElement> = {
  github: (p) => <GithubMark {...p} />,
  linkedin: (p) => <LinkedinMark {...p} />,
  twitter: (p) => <XIcon {...p} strokeWidth={1.75} />,
  facebook: (p) => <FacebookMark {...p} />,
  mail: (p) => <Mail {...p} strokeWidth={1.75} />,
};

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-paper-raised/50">
      <div className="w-full px-5 py-12 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold">{profile.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {profile.tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                <li><Link href="/" className="hover:text-accent">Home</Link></li>
                <li><Link href="/projects/" className="hover:text-accent">Projects</Link></li>
                <li><Link href="/blog/" className="hover:text-accent">Blog</Link></li>
                <li><Link href="/contact/" className="hover:text-accent">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
                Connect
              </p>
              <ul className="mt-3 flex gap-2.5">
                {socials.map((s) => {
                  const render = ICONS[s.icon] ?? ICONS.mail;
                  return (
                    <li key={s.name}>
                      <a
                        href={s.url}
                        target={s.url.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        aria-label={s.name}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-paper-raised text-ink-soft transition-colors hover:border-accent hover:text-accent"
                      >
                        {render({ size: 15 })}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 font-mono text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {profile.name}. All rights reserved.</p>
          <p>{profile.location} &middot; NAHPI, University of Bamenda</p>
        </div>
      </div>
    </footer>
  );
}
