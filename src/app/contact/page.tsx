import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Ngwa Frank Neba for backend engineering, full-stack development, AI projects, or technical collaboration.",
  alternates: { canonical: absoluteUrl("/contact/") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/contact/"),
    title: `Contact | ${SITE.name}`,
    description:
      "Get in touch with Ngwa Frank Neba for backend engineering, full-stack development, or AI projects.",
    siteName: SITE.name,
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `Contact | ${SITE.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact | ${SITE.name}`,
    description:
      "Get in touch with Ngwa Frank Neba for backend engineering, full-stack development, or AI projects.",
    images: [absoluteUrl(SITE.ogImage)],
  },
};

export default function ContactPage() {
  return (
    <div className="w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          Contact
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          Let&apos;s talk
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
          Whether it is a backend role, a full-stack build, or a technical collaboration, I read
          every message myself.
        </p>
      </div>

      <div className="mt-12">
        <ContactSection />
      </div>
    </div>
  );
}
