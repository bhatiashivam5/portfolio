"use client"

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    title: "Kotak FASTag Acquiring System - Real-Time Dashboard",
    description: "Engineered comprehensive dashboard monitoring 264+ toll plazas with real-time data visualization and analytics. Achieved 25% performance improvement through optimized data rendering and efficient state management.",
    image: "/project-1.jpg",
    technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Real-time APIs", "Data Visualization"],
    githubUrl: "https://github.com/shivam-bhatia",
    liveUrl: "#",
    featured: true
  },
  {
    title: "SBI FASTag Issuer Portal Suite",
    description: "Developed multi-portal system (Admin, Agent, Partner) with role-based access control for India's largest bank. Integrated secure payment gateways and KYC verification workflows handling thousands of daily transactions.",
    image: "/project-2.jpg",
    technologies: ["React.js", "Next.js", "TypeScript", "Redux", "Payment Integration", "KYC Workflows"],
    githubUrl: "https://github.com/shivam-bhatia",
    liveUrl: "#",
    featured: true
  },
  {
    title: "Movie List Mobile Application",
    description: "Built cross-platform mobile app with React Native featuring infinite scroll, dynamic filters, and smooth UX (rated 4.8/5). Optimized performance with lazy loading and memory management to efficiently handle 500+ movie objects.",
    image: "/project-3.jpg",
    technologies: ["React Native", "JavaScript", "Mobile UI", "Performance Optimization"],
    githubUrl: "https://github.com/shivam-bhatia/movie-app",
    liveUrl: "#",
    featured: false
  },
  {
    title: "IndiGo Aviation Enterprise Applications",
    description: "Developing enterprise-grade web applications for India's largest airline with server-side rendering and static site generation for optimal performance and SEO in aviation domain.",
    image: "/project-4.jpg",
    technologies: ["Next.js", "React.js", "SSR", "SSG", "Enterprise Architecture"],
    githubUrl: "https://github.com/shivam-bhatia",
    liveUrl: "#",
    featured: false
  },
  {
    title: "Jio Payments Bank FASTag Portal",
    description: "Developed scalable web application for Jio Payments Bank's FASTag issuer system with secure transactions and real-time processing capabilities.",
    image: "/project-5.jpg",
    technologies: ["React.js", "TypeScript", "Banking APIs", "Security"],
    githubUrl: "https://github.com/shivam-bhatia",
    liveUrl: "#",
    featured: false
  },
  {
    title: "Real Estate Vendor Management Platform",
    description: "Built responsive UI components for U.S.-based real estate platform including vendor profiles, unit creation, and service listings with focus on performance and user experience.",
    image: "/project-6.jpg",
    technologies: ["React.js", "Redux", "Figma to Code", "Responsive Design"],
    githubUrl: "https://github.com/shivam-bhatia",
    liveUrl: "#",
    featured: false
  }
]

export function ProjectsSection() {
  const featuredProjects = projects.filter(project => project.featured)
  const otherProjects = projects.filter(project => !project.featured)

  return (
    <section id="projects" className="py-16 md:py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto"
        >
          {/* Enhanced Section Header */}
          <div className="text-center mb-20">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="inline-block"
            >
              <h2 className="text-heading font-bold mb-6">
                Featured{" "}
                <span className="gradient-text">Projects</span>
                <motion.div
                  animate={{ rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                  className="inline-block ml-3"
                >
                  🚀
                </motion.div>
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-body-lg text-muted-foreground max-w-3xl mx-auto"
            >
              A showcase of my recent work and personal projects that demonstrate my skills and passion for development
            </motion.p>
          </div>

          {/* Enhanced Featured Projects */}
          <div className="grid lg:grid-cols-2 gap-10 mb-20">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 * index }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <div className="glass-card rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 h-full">
                  {/* Enhanced Project Image Placeholder */}
                  <div className="relative h-64 bg-gradient-to-br from-primary/20 via-purple-500/10 to-pink-500/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ 
                          scale: [1, 1.1, 1],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 6, repeat: Infinity }}
                        className="text-5xl opacity-30"
                      >
                        🚀
                      </motion.div>
                    </div>
                    
                    {/* Floating particles */}
                    <div className="absolute inset-0">
                      {[...Array(6)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-primary/30 rounded-full"
                          animate={{
                            x: [0, 100, 0],
                            y: [0, -50, 0],
                            opacity: [0, 1, 0]
                          }}
                          transition={{
                            duration: 4 + i,
                            repeat: Infinity,
                            delay: i * 0.5
                          }}
                          style={{
                            left: `${(i * 15) + 10}%`,
                            top: `${(i * 10) + 20}%`
                          }}
                        />
                      ))}
                    </div>
                    
                    <div className="absolute top-6 right-6">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="px-4 py-2 bg-gradient-to-r from-primary/80 to-purple-600/80 backdrop-blur-sm rounded-full text-white text-sm font-semibold"
                      >
                        Featured
                      </motion.div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <motion.h3
                      className="text-lg md:text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300"
                      whileHover={{ scale: 1.02 }}
                    >
                      {project.title}
                    </motion.h3>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <motion.div
                          key={tech}
                          whileHover={{ scale: 1.05 }}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20"
                        >
                          {tech}
                        </motion.div>
                      ))}
                      {project.technologies.length > 4 && (
                        <div className="px-3 py-1 bg-muted/50 text-muted-foreground rounded-full text-sm">
                          +{project.technologies.length - 4} more
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-4">
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="outline" size="sm" asChild className="glass-card border-primary/30 hover:bg-primary/10">
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      </motion.div>
                      <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <Button size="sm" asChild className="bg-gradient-to-r from-primary to-purple-600 hover:from-purple-600 hover:to-pink-600">
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Live Demo
                          </a>
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Enhanced Other Projects */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h3 className="text-subheading font-bold mb-4 gradient-text">Other Projects</h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Additional projects showcasing various technologies and approaches
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {otherProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="group"
                >
                  <div className="glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500 h-full">
                    <div className="relative h-40 bg-gradient-to-br from-muted/50 to-primary/10">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 4, repeat: Infinity, delay: index * 0.5 }}
                          className="text-3xl opacity-40"
                        >
                          💻
                        </motion.div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h4 className="text-lg font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span key={tech} className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="px-2 py-1 bg-muted/50 text-muted-foreground rounded text-xs">
                            +{project.technologies.length - 3}
                          </span>
                        )}
                      </div>
                      
                      <div className="flex gap-3">
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full" asChild>
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4" />
                            </a>
                          </Button>
                        </motion.div>
                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="flex-1">
                          <Button size="sm" className="w-full" asChild>
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Enhanced View More Projects CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="glass-card rounded-3xl p-12 max-w-2xl mx-auto">
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 6, repeat: Infinity }}
                className="text-5xl mb-6"
              >
                🔥
              </motion.div>
              <h4 className="text-lg md:text-xl font-bold mb-4 gradient-text">Want to see more of my work?</h4>
              <p className="text-muted-foreground mb-8 text-lg">
                Check out my GitHub for additional projects and open-source contributions
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="outline" size="lg" asChild className="glass-card hover:bg-primary/10 border-primary/30">
                  <a href="https://github.com/shivam-bhatia" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-3 h-5 w-5" />
                    View All Projects on GitHub
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}