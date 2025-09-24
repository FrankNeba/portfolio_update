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

1. Automatic Code Splitting: Only load the JavaScript needed for each page
2. Image Optimization: Built-in image optimization with the Image component
3. Font Optimization: Automatic font optimization with next/font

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

1. Image Classification: Identify objects in user-uploaded images
2. Text Analysis: Sentiment analysis and content moderation
3. Recommendation Systems: Personalized content suggestions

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
    {
    id: "4",
    title: "Advancements in AI: How Generative Models are Changing the World",
    excerpt: "Explore the latest breakthroughs in generative AI, from text-to-image models to NLP innovations reshaping industries.",
    content: `
# Advancements in AI: How Generative Models are Changing the World

Generative AI is transforming the tech landscape, from creating realistic images to writing coherent text and code. In this article, we explore the key advancements and practical applications of generative AI.

## What is Generative AI?

Generative AI refers to models that can generate new content, whether text, images, audio, or code, based on training data. Examples include GPT, DALL·E, and Stable Diffusion.

### Popular Generative Models

- GPT-4: Advanced natural language generation.
- DALL·E 3: Text-to-image synthesis.
- Stable Diffusion: Open-source image generation.

## Applications

1. Content Creation
   - Automatically generate marketing copy, blog posts, or social media content.
2. Art and Design
   - AI-assisted graphic design, concept art, and illustration.
3. Code Generation
   - Generate code snippets or entire programs based on prompts.
4. Healthcare and Science
   - Drug discovery simulations and scientific data modeling.

## Implementing Generative AI

You can use APIs to integrate generative AI into your apps. For example, with OpenAI's API:

\`\`\`javascript
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const response = await client.chat.completions.create({
  model: "gpt-4",
  messages: [{ role: "user", content: "Write a short story about AI in healthcare." }],
});

console.log(response.choices[0].message.content);
\`\`\`

## Ethical Considerations

- Bias in AI-generated content
- Copyright and ownership of AI outputs
- Responsible usage and transparency

## Conclusion

Generative AI is no longer futuristic—it is reshaping industries, enabling new creative possibilities, and providing developers with powerful tools to innovate.
    `,
    image: "https://images.unsplash.com/photo-1612831455546-1e2b5f8c0d88?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-12"),
    readTime: "12 min read",
    tags: ["AI/ML", "Generative AI", "Deep Learning"],
    published: true,
  },
  {
    id: "5",
    title: "Modern Software Development Practices for Scalable Applications",
    excerpt: "A comprehensive guide to modern software development methodologies for building scalable applications.",
    content: `
# Modern Software Development Practices for Scalable Applications

Scalable applications require not only strong code but also disciplined development practices. This guide covers methodologies and strategies to ensure your software can grow reliably.

## Agile and Scrum

Agile development emphasizes iterative progress, collaboration, and adaptability.

### Key Practices

- Daily Stand-ups: Team syncs to discuss progress and blockers.
- Sprint Planning: Plan work in manageable time-boxed intervals.
- Retrospectives: Reflect on what went well and areas for improvement.

## DevOps and CI/CD

Continuous Integration and Continuous Deployment (CI/CD) help automate testing and delivery.

\`\`\`yaml
# Example GitHub Actions workflow for CI/CD
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install dependencies
        run: npm install
      - name: Run tests
        run: npm test
\`\`\`

### Benefits

- Faster deployment cycles
- Reduced integration issues
- Greater confidence in production releases

## Microservices Architecture

Breaking applications into modular services allows better scalability and maintainability.

### Advantages

- Independent deployment of services
- Easier scaling of high-demand components
- Improved fault isolation

## Best Practices

1. Write clean, maintainable code
2. Include automated tests
3. Use monitoring and logging
4. Document architecture and APIs

## Conclusion

Following modern software development practices ensures that your applications are robust, maintainable, and ready to scale as your user base grows.
    `,
    image: "https://images.unsplash.com/photo-1581090700227-2bff75f0f7f1?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-08"),
    readTime: "12 min read",
    tags: ["Software Development", "Agile", "DevOps", "Microservices"],
    published: true,
  },
  {
    id: "6",
    title: "Crafting the Perfect CV: Tips for Developers",
    excerpt: "Learn how to create a compelling CV as a developer, highlighting your projects, skills, and experiences.",
    content: `
# Crafting the Perfect CV: Tips for Developers

A strong CV is crucial for landing your dream job in tech. This guide provides actionable tips to make your CV stand out.

## Key Sections of a Developer CV

1. Personal Information
   - Name, contact info, LinkedIn/GitHub links
2. Summary
   - Brief statement of skills, experience, and goals
3. Technical Skills
   - Programming languages, frameworks, tools
4. Projects
   - Include 3-5 key projects with descriptions and technologies
5. Work Experience
   - Highlight relevant roles, responsibilities, and achievements
6. Education
   - Degrees, certifications, relevant coursework

## Tips for an Effective CV

- Keep it concise (1-2 pages)
- Use clear headings and bullet points
- Tailor CV for each job
- Quantify achievements where possible (e.g., improved performance by 30%)

## Example Project Entry

\`\`\`markdown
### Real-time Chat Application
- Built with React, Next.js, and Socket.io
- Implemented authentication and real-time messaging
- Achieved 100+ concurrent users without performance issues
\`\`\`

## Common Mistakes to Avoid

- Including irrelevant personal info
- Typos and grammatical errors
- Overloading with too much detail

## Conclusion

A well-crafted CV effectively showcases your skills and experiences, helping you secure interviews and your next opportunity in the tech industry.
    `,
    image: "https://images.unsplash.com/photo-1581091012184-5c1c3d23030d?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-03"),
    readTime: "10 min read",
    tags: ["Career", "CV Writing", "Developers", "Job Search"],
    published: true,
  }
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