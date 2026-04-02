"use client"

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Code, Palette, Rocket, Users, Target, Award, TrendingUp, Heart } from 'lucide-react'

const highlights = [
  {
    icon: Code,
    title: "Clean Code",
    description: "Writing maintainable, scalable, and efficient code following industry best practices.",
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    icon: Palette,
    title: "UI/UX Focus",
    description: "Creating intuitive and beautiful user interfaces that provide excellent user experiences.",
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Optimizing applications for speed, accessibility, and search engine optimization.",
    color: "from-orange-500/20 to-red-500/20"
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively with cross-functional teams to deliver successful projects.",
    color: "from-green-500/20 to-teal-500/20"
  }
]

const stats = [
  { number: "4+", label: "Years Experience", icon: TrendingUp },
  { number: "15+", label: "Projects Delivered", icon: Target },
  { number: "8+", label: "Banking & Gov Clients", icon: Heart },
  { number: "20+", label: "Technologies", icon: Award }
]

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5" />
      
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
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
                About{" "}
                <span className="gradient-text">Me</span>
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                  className="inline-block ml-2"
                >
                  👋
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
              Frontend-focused developer with 4+ years of experience in React.js and Next.js, familiar with Node.js, backend development, and React Native
            </motion.p>
          </div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {stats.map((stat, index) => {
              const IconComponent = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center"
                >
                  <div className="glass-card rounded-2xl p-6 mb-4 group hover:shadow-2xl transition-all duration-300">
                    <div className="flex justify-center mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="text-2xl font-bold gradient-text mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-16 mb-20">
            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-3xl p-8">
                <h3 className="text-3xl font-semibold mb-8 gradient-text">My Story</h3>
                <div className="space-y-6 text-muted-foreground">
                  <p className="leading-relaxed">
                    I'm a frontend-focused developer with <strong>4+ years</strong> of experience building scalable,
                    high-performance web applications. My work spans aviation, banking, and government toll
                    management systems.
                  </p>
                  <p className="leading-relaxed">
                    My strongest experience is in <strong>React.js, Next.js, and TypeScript</strong>. I'm also familiar
                    with <strong>Node.js, backend development, and React Native</strong>, which helps me contribute across
                    both web and product-focused teams.
                  </p>
                  <p className="leading-relaxed">
                    I work on SSR and SSG applications, performance optimization, and accessible responsive interfaces.
                    I enjoy collaborating in Agile teams, mentoring teammates, and maintaining strong code quality.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Enhanced Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-3xl p-8">
                <h3 className="text-3xl font-semibold mb-8 gradient-text">What I Bring</h3>
                <div className="space-y-8">
                  {[
                    {
                      title: "Technical Excellence",
                      description: "Strong foundation in computer science principles and modern development practices"
                    },
                    {
                      title: "Problem Solving",
                      description: "Analytical mindset with the ability to break down complex problems into manageable solutions"
                    },
                    {
                      title: "Team Player",
                      description: "Excellent communication skills and experience working in agile development environments"
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start space-x-4"
                    >
                      <div className="w-4 h-4 bg-gradient-to-r from-primary to-purple-600 rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold mb-2 text-lg">{item.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Enhanced Highlights Grid */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon
              return (
                <motion.div
                  key={highlight.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="group"
                >
                  <div className="glass-card rounded-3xl p-8 h-full relative overflow-hidden hover:shadow-2xl transition-all duration-500">
                    {/* Background gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    <div className="relative z-10">
                      <div className="mb-6 flex justify-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <IconComponent className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <h4 className="font-bold text-xl mb-4 text-center group-hover:text-primary transition-colors duration-300">
                        {highlight.title}
                      </h4>
                      <p className="text-sm text-muted-foreground leading-relaxed text-center">
                        {highlight.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
