// src/app/page.tsx
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Services } from '@/components/sections/services'
import { ProjectsPreview } from '@/components/sections/projects-preview'
import { BlogPreview } from '@/components/sections/blog-preview'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ProjectsPreview />
      <BlogPreview />
      <Contact />
    </>
  )
}

/*
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Services } from '@/components/sections/services'
import { ProjectsPreview } from '@/components/sections/projects-preview'
import { BlogPreview } from '@/components/sections/blog-preview'
import { Contact } from '@/components/sections/contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <ProjectsPreview />
      <BlogPreview />
      <Contact />
    </>
  )
}
*/