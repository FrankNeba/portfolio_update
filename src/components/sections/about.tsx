"use client"

import { motion } from "framer-motion"
import { Code, Database, Smartphone, Brain } from "lucide-react"

const skills = [
  {
    category: "Frontend",
    icon: Code,
    technologies: ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS"],
  },
  {
    category: "Backend", 
    icon: Database,
    technologies: ["Django REST", "PostgreSQL", "Node.js", "Python", "API Design"],
  },
  {
    category: "Mobile",
    icon: Smartphone,
    technologies: ["React Native", "iOS", "Android", "Cross-platform", "App Store"],
  },
  {
    category: "AI/ML",
    icon: Brain,
    technologies: ["Machine Learning", "Deep Learning", "TensorFlow", "PyTorch", "NLP"],
  },
]

export function About() {
  return (
    <section id="about" className="section-padding bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate developer with a strong foundation in full-stack development 
            and artificial intelligence, dedicated to creating innovative solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold">Hi, I'm Frank!</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate Full Stack Developer and AI Engineer with over 4 years of experience 
                building scalable web applications and intelligent systems. My journey began with a 
                curiosity about how technology can solve real-world problems, and it has evolved into 
                a career focused on creating impactful digital solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in modern web technologies like React, Next.js, and Django, while also 
                exploring the frontiers of artificial intelligence and machine learning. When I'm not 
                coding, you'll find me contributing to open-source projects or learning about the 
                latest tech trends.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-primary mb-2">Experience</h4>
                <p className="text-2xl font-bold">4+ Years</p>
              </div>
              <div>
                <h4 className="font-semibold text-primary mb-2">Projects</h4>
                <p className="text-2xl font-bold">50+</p>
              </div>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-effect rounded-lg p-6 hover-lift"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <skill.icon className="h-6 w-6 text-primary" />
                  <h4 className="font-semibold">{skill.category}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skill.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}