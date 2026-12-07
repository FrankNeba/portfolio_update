import Link from "next/link";
import { ArrowUpRight, GraduationCap, Users } from "lucide-react";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import FocusAreas from "@/components/FocusAreas";
import ProjectCard from "@/components/ProjectCard";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsGrid from "@/components/SkillsGrid";
import BlogCard from "@/components/BlogCard";
import profile from "@/data/profile.json";
import experience from "@/data/experience.json";
import skills from "@/data/skills.json";
import { getRecentPosts } from "@/lib/blog";
import { getAllProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

export default async function Home() {
  const allProjects = await getAllProjects();
  const featuredProjects = allProjects.filter((p) => p.featured).slice(0, 3);
  const recentExperience = experience.slice(0, 11);
  const recentPosts = await getRecentPosts(3);

  return (
    <>
      <Hero />

      <Section
        eyebrow="01 / Capabilities"
        title="What I work on"
        description="Backend-first engineering paired with full-stack product delivery, applied AI, and Linux infrastructure."
      >
        <FocusAreas areas={profile.focusAreas} />
      </Section>

      <Section
        eyebrow="02 / Selected Work"
        title="Products and systems"
        description="Platforms, marketplaces, and machine learning systems built for education, commerce, and engineering teams."
        action={
          <Link
            href="/projects/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            All {allProjects.length} projects
            <ArrowUpRight size={14} />
          </Link>
        }
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="03 / Experience"
        title="Work and collaborations"
        description="Roles across software engineering, backend collaboration on Zigex, ML research, and community leadership."
        action={
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
          >
            Download resume
            <ArrowUpRight size={14} />
          </a>
        }
        
      >
        <ExperienceTimeline items={recentExperience} />
      </Section>

      <Section
        eyebrow="04 / Background"
        title="Education and community"
        description="Studying Computer Engineering while mentoring developers and building the local tech ecosystem."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-paper-raised p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-accent">
              <GraduationCap size={18} strokeWidth={1.75} />
              <span className="font-mono text-xs uppercase tracking-wider">Education</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold">
              {profile.education.degree}
            </h3>
            <p className="mt-1 text-sm font-medium text-ink-soft">
              {profile.education.institution}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-soft">
              {profile.education.period} &middot; {profile.education.location}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">
              {profile.education.focus}
            </p>
          </div>

          <div className="rounded-xl border border-border bg-paper-raised p-6 sm:p-8">
            <div className="flex items-center gap-2.5 text-accent">
              <Users size={18} strokeWidth={1.75} />
              <span className="font-mono text-xs uppercase tracking-wider">
                Community &amp; Teaching
              </span>
            </div>
            <div className="mt-4 space-y-4 divide-y divide-border">
              {profile.community.map((item) => (
                <div key={item.org} className="pt-4 first:pt-0">
                  <h3 className="font-display text-base font-semibold">
                    {item.role} <span className="font-normal text-ink-soft">&middot; {item.org}</span>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        eyebrow="05 / Stack"
        title="Technical toolbox"
        description="Technologies I use across backend APIs, web and mobile apps, AI pipelines, and Linux servers."
      >
        <SkillsGrid groups={skills} />
      </Section>

      {recentPosts.length > 0 && (
        <Section
          eyebrow="06 / Writing"
          title="From the blog"
          description="Notes on system architecture, marketplace trust, and shipping practical software."
          action={
            <Link
              href="/blog/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
            >
              All articles
              <ArrowUpRight size={14} />
            </Link>
          }
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </Section>
      )}

      <section className="w-full px-5 py-16 sm:px-8 sm:py-24 lg:px-12 xl:px-16">
        <div className="flex flex-col items-start justify-between gap-8 rounded-xl border border-accent/30 bg-ink px-8 py-12 text-paper sm:flex-row sm:items-center sm:px-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-paper/65">
              Available for collaboration
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Need a backend, full-stack, or AI engineer?
            </h2>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-paper/75">
              I work on backend systems, full-stack products, and applied AI tools. Tell me what
              you are building.
            </p>
          </div>
          <Link
            href="/contact/"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-paper px-5 py-3 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            Get in touch
            <ArrowUpRight size={15} strokeWidth={2} />
          </Link>
        </div>
      </section>
    </>
  );
}
