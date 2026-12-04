"use client";

import type { ReactElement } from "react";
import { useState } from "react";
import { Mail, Send, X as XIcon } from "lucide-react";
import { GithubMark, LinkedinMark, FacebookMark } from "./SocialMarks";
import profile from "@/data/profile.json";
import socials from "@/data/socials.json";

const ICONS: Record<string, (props: { size?: number; className?: string; strokeWidth?: number }) => ReactElement> = {
  github: (p) => <GithubMark {...p} />,
  linkedin: (p) => <LinkedinMark {...p} />,
  twitter: (p) => <XIcon {...p} strokeWidth={p.strokeWidth ?? 1.75} />,
  facebook: (p) => <FacebookMark {...p} />,
  mail: (p) => <Mail {...p} strokeWidth={p.strokeWidth ?? 1.75} />,
};

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${name || "your site"}`);
    const body = encodeURIComponent(
      `${message}\n\nFrom:\n${name}\n${email}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <p className="text-[15px] leading-relaxed text-ink-soft">
          The fastest way to reach me is email. Share what you are building,
          the role you are hiring for, or how we can collaborate, and I will
          reply directly.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex items-center gap-2.5 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
        >
          <Mail size={16} strokeWidth={1.75} />
          {profile.email}
        </a>

        <div className="mt-10">
          <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
            Profiles
          </p>
          <ul className="mt-3 flex flex-wrap gap-2.5">
            {socials
              .filter((s) => s.icon !== "mail")
              .map((s) => {
                const render = ICONS[s.icon] ?? ICONS.mail;
                return (
                  <li key={s.name}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-border bg-paper-raised px-3.5 py-2 text-sm transition-colors hover:border-accent hover:text-accent"
                    >
                      {render({ size: 15 })}
                      {s.name}
                    </a>
                  </li>
                );
              })}
          </ul>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-paper-raised p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="text-ink-soft">Your name</span>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              placeholder="Jane Doe"
            />
          </label>
          <label className="block text-sm">
            <span className="text-ink-soft">Your email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              placeholder="jane@company.com"
            />
          </label>
        </div>

        <label className="mt-5 block text-sm">
          <span className="text-ink-soft">What are you working on?</span>
          <textarea
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mt-1.5 w-full resize-none rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            placeholder="Share a brief overview of your project, role, or timeline."
          />
        </label>

        <button
          type="submit"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-90"
        >
          Send message
          <Send size={14} strokeWidth={2} />
        </button>
        <p className="mt-3 text-xs text-ink-soft">
          This opens your email app with the message pre-filled. Nothing is stored on this site.
        </p>
      </form>
    </div>
  );
}
