import { Metadata } from 'next'
import { notFound } from 'next/navigation'
// import { BlogPostPage } from './blog-post-page'
import { BlogPostPage } from './blog-post.page'

// This would typically fetch from your database
const getBlogPost = async (id: string) => {
  const blogs = [
    {
      id: "1",
      title: "Building Scalable React Applications with Next.js 14",
      excerpt: "Learn how to leverage the latest features in Next.js 14 to build performant and scalable React applications.",
      content: `
# Building Scalable React Applications with Next.js 14

Next.js 14 brings revolutionary changes to the React ecosystem with its new App Router, Server Components, and enhanced performance optimizations. In this comprehensive guide, we'll explore how to build scalable applications using these cutting-edge features.

## What's New in Next.js 14

The latest version of Next.js introduces several groundbreaking features:

### 1. Enhanced App Router
The App Router has been refined with better performance and developer experience improvements.

### 2. Server Components by Default
React Server Components are now the default rendering method, providing better performance and SEO.

### 3. Improved Bundling
Turbopack integration brings faster build times and better optimization.

## Building Your First Next.js 14 Application

Let's walk through creating a scalable React application using Next.js 14's latest features.

### Setting Up Your Project

\`\`\`bash
npx create-next-app@latest my-nextjs14-app --typescript --tailwind --eslint --app
\`\`\`

### Project Structure

With the new App Router, your project structure will look like this:

\`\`\`
src/
  app/
    layout.tsx
    page.tsx
    blog/
      page.tsx
      [id]/
        page.tsx
  components/
  lib/
\`\`\`

## Performance Optimizations

Next.js 14 comes with several built-in optimizations:

1. **Automatic Code Splitting**: Only load the JavaScript needed for each page
2. **Image Optimization**: Built-in image optimization with the Image component
3. **Font Optimization**: Automatic font optimization with next/font

## Conclusion

Next.js 14 represents a significant step forward in React development, offering improved performance, better developer experience, and powerful new features that make building scalable applications easier than ever.
      `,
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop",
      createdAt: new Date("2024-01-15"),
      readTime: "8 min read",
      tags: ["React", "Next.js", "Performance", "Web Development"],
      published: true,
    },
    {
      id: "2",
      title: "Machine Learning in Web Development: A Practical Guide",
      excerpt: "Discover how to integrate machine learning models into your web applications using TensorFlow.js and Python backends.",
      content: `
# Machine Learning in Web Development: A Practical Guide

Machine learning is no longer confined to data science notebooks. Modern web developers can now integrate powerful ML capabilities directly into their applications.

## Getting Started with TensorFlow.js

TensorFlow.js brings machine learning to the browser and Node.js environments.

### Installation

\`\`\`bash
npm install @tensorflow/tfjs
\`\`\`

### Your First Model

\`\`\`javascript
import * as tf from '@tensorflow/tfjs';

// Create a simple model
const model = tf.sequential({
  layers: [
    tf.layers.dense({inputShape: [1], units: 1})
  ]
});
\`\`\`

## Practical Applications

1. **Image Classification**: Identify objects in user-uploaded images
2. **Text Analysis**: Sentiment analysis and content moderation
3. **Recommendation Systems**: Personalized content suggestions

## Conclusion

Integrating ML into web applications opens up exciting possibilities for creating intelligent, responsive user experiences.
      `,
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
      createdAt: new Date("2024-01-10"),
      readTime: "12 min read",
      tags: ["AI/ML", "TensorFlow", "Python", "Web Development"],
      published: true,
    },
    {
      id: "3",
      title: "The Future of Mobile Development: React Native vs Flutter",
      excerpt: "An in-depth comparison of React Native and Flutter, helping you choose the right framework for your next mobile project.",
      content: `
# The Future of Mobile Development: React Native vs Flutter

Cross-platform mobile development has evolved significantly. Let's compare the two leading frameworks.

## React Native

### Advantages
- JavaScript expertise transfer
- Large community and ecosystem
- Hot reloading for fast development

### Disadvantages
- Performance can be inconsistent
- Platform-specific code sometimes needed

## Flutter

### Advantages
- Consistent performance across platforms
- Rich UI components out of the box
- Growing rapidly in popularity

### Disadvantages
- Dart language learning curve
- Larger app size

## Making Your Choice

Consider your team's expertise, project requirements, and long-term maintenance when choosing between these frameworks.
      `,
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
      createdAt: new Date("2024-01-05"),
      readTime: "10 min read",
      tags: ["Mobile", "React Native", "Flutter", "Cross-platform"],
      published: true,
    },
  ]

  return blogs.find(blog => blog.id === id)
}

export async function generateMetadata(
  { params }: { params: { id: string } }
): Promise<Metadata> {
  const blog = await getBlogPost(params.id)

  if (!blog) {
    return {
      title: 'Blog Post Not Found',
    }
  }

  return {
    title: blog.title,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: [blog.image],
    },
  }
}

export default async function Page({ params }: { params: { id: string } }) {
  const blog = await getBlogPost(params.id)

  if (!blog) {
    notFound()
  }

  return <BlogPostPage blog={blog} />
}