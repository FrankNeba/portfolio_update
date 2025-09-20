export interface Blog {
  id: string
  title: string
  excerpt: string
  content: string
  image?: string
  published: boolean
  createdAt: Date
  updatedAt: Date
  tags: string[]
}

export interface Project {
  id: string
  title: string
  description: string
  image?: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Contact {
  id: string
  name: string
  email: string
  message: string
  createdAt: Date
}

export interface Service {
  title: string
  description: string
  icon: string
  features: string[]
}