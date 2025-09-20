import { Metadata } from 'next'
import { BlogPage } from './blog-page'

export const metadata: Metadata = {
  title: 'Blog - Frank Neba',
  description: 'Read my latest thoughts on web development, AI, machine learning, and technology trends. Tutorials, insights, and technical guides.',
}

export default function Blog() {
  return <BlogPage />
}