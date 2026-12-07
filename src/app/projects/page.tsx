import type { Metadata } from "next";
import ProjectsFilter from "@/components/ProjectsFilter";
import Reveal from "@/components/Reveal";
import { getAllProjects } from "@/lib/projects";
import { SITE, absoluteUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Software products, team engineering work, AI systems, and hardware projects by Ngwa Frank Neba, including Nebcode, KASH Marketplace, Deligon, Mentoraura, and Toxicity Sentinel.",
  alternates: { canonical: absoluteUrl("/projects/") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/projects/"),
    title: `Projects | ${SITE.name}`,
    description:
      "Software products, team engineering work, AI systems, and hardware projects by Ngwa Frank Neba.",
    siteName: SITE.name,
    images: [
      {
        url: absoluteUrl(SITE.ogImage),
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `Projects | ${SITE.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${SITE.name}`,
    description:
      "Software products, team engineering work, AI systems, and hardware projects by Ngwa Frank Neba.",
    images: [absoluteUrl(SITE.ogImage)],
  },
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="w-full px-5 py-16 sm:px-8 sm:py-20 lg:px-12 xl:px-16">
      <Reveal>
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Portfolio / Projects
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Projects
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            Founded products, client platforms, machine learning systems, and computer engineering
            hardware builds.
          </p>
        </div>
      </Reveal>

      <ProjectsFilter projects={projects} />
    </div>
  );
}
