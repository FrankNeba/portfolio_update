"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, Tag, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

const allBlogs = [
  {
    id: "1",
    title: "Building Scalable React Applications with Next.js 14",
    excerpt: "Learn how to leverage the latest features in Next.js 14 to build performant and scalable React applications with server components and improved routing.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-15"),
    readTime: "8 min read",
    tags: ["React", "Next.js", "Performance", "Web Development"],
    published: true,
  },
  {
    id: "2",
    title: "Machine Learning in Web Development: A Practical Guide",
    excerpt: "Discover how to integrate machine learning models into your web applications using TensorFlow.js and Python backends for intelligent user experiences.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-10"),
    readTime: "12 min read",
    tags: ["AI/ML", "TensorFlow", "Python", "Web Development"],
    published: true,
  },
  {
    id: "3",
    title: "The Future of Mobile Development: React Native vs Flutter",
    excerpt: "An in-depth comparison of React Native and Flutter, helping you choose the right cross-platform framework for your next mobile project.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-05"),
    readTime: "10 min read",
    tags: ["Mobile", "React Native", "Flutter", "Cross-platform"],
    published: true,
  },
  {
    id: "4",
    title: "Advancements in AI: How Generative Models are Changing the World",
    excerpt: "Explore the latest breakthroughs in generative AI, from text-to-image models to natural language processing innovations that are reshaping industries.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1612831455546-1e2b5f8c0d88?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-12"),
    readTime: "9 min read",
    tags: ["AI/ML", "Generative AI", "Deep Learning"],
    published: true,
  },
  {
    id: "5",
    title: "Modern Software Development Practices for Scalable Applications",
    excerpt: "A comprehensive guide to modern software development methodologies, including Agile, DevOps, and microservices architecture, to build scalable applications.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1581090700227-2bff75f0f7f1?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-08"),
    readTime: "11 min read",
    tags: ["Software Development", "Agile", "DevOps", "Microservices"],
    published: true,
  },
  {
    id: "6",
    title: "Crafting the Perfect CV: Tips for Developers",
    excerpt: "Learn how to create a compelling CV as a developer, highlighting your projects, skills, and experiences to land your dream job in tech.",
    content: "Full article content...",
    image: "https://images.unsplash.com/photo-1581091012184-5c1c3d23030d?w=600&h=400&fit=crop",
    createdAt: new Date("2024-01-03"),
    readTime: "7 min read",
    tags: ["Career", "CV Writing", "Developers", "Job Search"],
    published: true,
  },
]


const allTags = Array.from(new Set(allBlogs.flatMap(blog => blog.tags)))

export function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTag, setSelectedTag] = useState("")
  const [filteredBlogs, setFilteredBlogs] = useState(allBlogs)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    filterBlogs(term, selectedTag)
  }

  const handleTagFilter = (tag: string) => {
    const newTag = selectedTag === tag ? "" : tag
    setSelectedTag(newTag)
    filterBlogs(searchTerm, newTag)
  }

  const filterBlogs = (search: string, tag: string) => {
    let filtered = allBlogs

    if (search) {
      filtered = filtered.filter(blog =>
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        blog.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
      )
    }

    if (tag) {
      filtered = filtered.filter(blog => blog.tags.includes(tag))
    }

    setFilteredBlogs(filtered)
  }

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(date)
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Insights, tutorials, and thoughts on web development, AI, and the latest technology trends.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {allTags.map((tag) => (
              <Button
                key={tag}
                variant={selectedTag === tag ? "default" : "outline"}
                size="sm"
                onClick={() => handleTagFilter(tag)}
              >
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={`/blog/${blog.id}`}>
                <Card className="group overflow-hidden glass-effect border-border/50 hover-lift h-full cursor-pointer">
                  <div className="relative overflow-hidden">
                    <Image
                      src={blog.image}
                      alt={blog.title}
                      width={600}
                      height={400}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center justify-between text-white text-sm">
                        <div className="flex items-center space-x-2">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(blog.createdAt)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>{blog.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardHeader>
                    <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
                      {blog.title}
                    </h3>
                  </CardHeader>
                  <CardContent className="pt-0 flex-1 flex flex-col">
                    <p className="text-muted-foreground text-sm mb-4 flex-1 line-clamp-3">
                      {blog.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {blog.tags.slice(0, 3).map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {blog.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{blog.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No articles found matching your criteria.
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchTerm("")
                setSelectedTag("")
                setFilteredBlogs(allBlogs)
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}