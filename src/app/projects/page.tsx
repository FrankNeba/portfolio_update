import { Metadata } from 'next'
import { ProjectsPage } from './projects-page'

export const metadata: Metadata = {
  title: 'Projects - Frank Neba',
  description: 'Explore my portfolio of web applications, mobile apps, and AI projects. See the technologies and solutions I\'ve built.',
}

export default function Projects() {
  return <ProjectsPage />
}