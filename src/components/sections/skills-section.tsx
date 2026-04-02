"use client"

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/badge'

const skillCategories = [
  {
    category: "Frontend",
    icon: "🎨",
    color: "from-blue-500/20 to-cyan-500/20",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "JavaScript (ES6+)", level: 95 },
      { name: "HTML5/CSS3", level: 95 },
      { name: "Tailwind CSS", level: 90 }
    ]
  },
  {
    category: "State Management",
    icon: "⚙️",
    color: "from-green-500/20 to-teal-500/20",
    skills: [
      { name: "Redux", level: 90 },
      { name: "Context API", level: 90 },
      { name: "Zustand", level: 85 },
      { name: "React Hooks", level: 95 },
      { name: "Custom Hooks", level: 85 }
    ]
  },
  {
    category: "Backend & Database",
    icon: "🗄️",
    color: "from-purple-500/20 to-pink-500/20",
    skills: [
      { name: "Node.js", level: 50 },
      { name: "Express.js", level: 50 },
      { name: "SQL", level: 50 },
      { name: "PostgreSQL", level: 50 },
      { name: "MongoDB", level: 20 },
      { name: "REST APIs", level: 85 }
    ]
  },
  {
    category: "Mobile & Cross-Platform",
    icon: "📱",
    color: "from-sky-500/20 to-indigo-500/20",
    skills: [
      { name: "React Native", level: 70 },
      { name: "Mobile UI Development", level: 65 },
      { name: "API Integration", level: 80 }
    ]
  },
  {
    category: "Development Concepts",
    icon: "☁️",
    color: "from-emerald-500/20 to-teal-500/20",
    skills: [
      { name: "SSR/SSG", level: 90 },
      { name: "SPA", level: 95 },
      { name: "Responsive Design", level: 95 },
      { name: "Performance Optimization", level: 85 },
      { name: "Accessibility (WCAG)", level: 80 },
      { name: "Progressive Web Apps", level: 80 }
    ]
  },
  {
    category: "Tools & Others",
    icon: "🛠️",
    color: "from-orange-500/20 to-red-500/20",
    skills: [
      { name: "Git/GitHub", level: 95 },
      { name: "VS Code", level: 95 },
      { name: "JIRA", level: 85 },
      { name: "Postman", level: 90 },
      { name: "ESLint", level: 85 },
      { name: "Agile/Scrum", level: 90 }
    ]
  }
]

const technologies = [
  { name: "React", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  { name: "Next.js", color: "bg-gray-500/20 text-gray-300 border-gray-500/30" },
  { name: "TypeScript", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30" },
  { name: "JavaScript", color: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" },
  { name: "Node.js", color: "bg-green-500/20 text-green-300 border-green-500/30" },
  { name: "React Native", color: "bg-sky-500/20 text-sky-300 border-sky-500/30" },
  { name: "SQL", color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30" },
  { name: "PostgreSQL", color: "bg-blue-700/20 text-blue-300 border-blue-700/30" },
  { name: "Tailwind CSS", color: "bg-teal-500/20 text-teal-300 border-teal-500/30" },
  { name: "Framer Motion", color: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
  { name: "Redux", color: "bg-violet-500/20 text-violet-300 border-violet-500/30" },
  { name: "Express.js", color: "bg-gray-600/20 text-gray-300 border-gray-600/30" },
  { name: "Git", color: "bg-orange-600/20 text-orange-300 border-orange-600/30" },
  { name: "Jest", color: "bg-red-500/20 text-red-300 border-red-500/30" },
  { name: "VS Code", color: "bg-blue-600/20 text-blue-300 border-blue-600/30" },
  { name: "Figma", color: "bg-purple-600/20 text-purple-300 border-purple-600/30" },
  { name: "Vercel", color: "bg-black/20 text-gray-300 border-gray-500/30" },
  { name: "HTML5/CSS3", color: "bg-orange-500/20 text-orange-300 border-orange-500/30" },
  { name: "Responsive Design", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" }
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-primary/5" />
      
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
                Skills &{" "}
                <span className="gradient-text">Technologies</span>
                <motion.div
                  animate={{ rotate: [0, 20, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                  className="inline-block ml-3"
                >
                  ⚡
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
              Here are the technologies and tools I work with to bring ideas to life
            </motion.p>
          </div>

          {/* Enhanced Skills Grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          >
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 * categoryIndex }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <div className="glass-card rounded-3xl p-8 h-full relative overflow-hidden hover:shadow-2xl transition-all duration-500">
                  {/* Background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    {/* Category Header */}
                    <div className="text-center mb-8">
                      <div className="text-3xl mb-4">{category.icon}</div>
                      <h3 className="text-lg md:text-xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300">
                        {category.category}
                      </h3>
                    </div>
                    
                    {/* Skills with animated progress bars */}
                    <div className="space-y-6">
                      {category.skills.map((skill, skillIndex) => (
                        <div key={skill.name}>
                          <div className="flex justify-between mb-3">
                            <span className="text-sm font-semibold">{skill.name}</span>
                            <span className="text-sm text-primary font-bold">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-muted/30 rounded-full h-3 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              transition={{ duration: 1.5, delay: 0.5 + skillIndex * 0.1, ease: "easeOut" }}
                              viewport={{ once: true }}
                              className="h-3 rounded-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 relative overflow-hidden"
                            >
                              <motion.div
                                animate={{ x: ["-100%", "100%"] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                              />
                            </motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced Technologies Cloud */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="glass-card rounded-3xl p-12">
              <h3 className="text-subheading font-bold mb-12 gradient-text">Technologies I Work With</h3>
              <div className="flex flex-wrap justify-center gap-4">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.05 * index,
                      type: "spring",
                      bounce: 0.4
                    }}
                    viewport={{ once: true }}
                    whileHover={{ 
                      scale: 1.1, 
                      rotate: Math.random() * 10 - 5,
                      transition: { duration: 0.2 }
                    }}
                    className="cursor-default"
                  >
                    <div className={`px-6 py-3 rounded-full border backdrop-blur-sm transition-all duration-300 hover:shadow-lg ${tech.color}`}>
                      <span className="text-sm font-medium">{tech.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
