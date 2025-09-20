"use client"

import { motion } from "framer-motion"
import { Monitor, Smartphone, Brain, Settings } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    title: "Web Development",
    description: "Custom web applications built with modern frameworks and best practices.",
    icon: Monitor,
    features: [
      "Responsive Design",
      "SEO Optimization",
      "Performance Optimization",
      "Modern UI/UX",
    ],
  },
  {
    title: "Mobile Development",
    description: "Cross-platform mobile apps that deliver native-like experiences.",
    icon: Smartphone,
    features: [
      "React Native",
      "iOS & Android",
      "App Store Deployment",
      "Push Notifications",
    ],
  },
  {
    title: "AI & Machine Learning",
    description: "Intelligent solutions powered by cutting-edge AI technologies.",
    icon: Brain,
    features: [
      "Custom ML Models",
      "Natural Language Processing",
      "Computer Vision",
      "Data Analysis",
    ],
  },
  {
    title: "Technical Consulting",
    description: "Strategic guidance to help your business leverage technology effectively.",
    icon: Settings,
    features: [
      "Architecture Design",
      "Technology Stack Selection",
      "Performance Audits",
      "Team Training",
    ],
  },
]

export function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive digital solutions tailored to help your business thrive in the digital age.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full glass-effect border-border/50 hover-lift group">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}