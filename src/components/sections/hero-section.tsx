"use client"

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ArrowDown, Download, Github, Linkedin, Mail, Sparkles, Code, Zap, Star } from 'lucide-react'
import { Section, SectionContent } from '@/components/ui/section'
import { cn } from '@/lib/utils'

const stats = [
  { label: "Years Experience", value: "4+", icon: Star },
  { label: "Projects Completed", value: "25+", icon: Code },
  { label: "Happy Clients", value: "15+", icon: Sparkles },
  { label: "Technologies", value: "10+", icon: Zap }
]

export function HeroSection() {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector('#about')
    aboutSection?.scrollIntoView({ behavior: 'smooth' })
  }

  const downloadResume = () => {
    const link = document.createElement('a')
    link.href = '/Shivam_Bhatia_Resume.pdf'
    link.download = 'Shivam_Bhatia_Resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const socialLinks = [
    { href: 'https://github.com/shivam-bhatia', icon: Github, label: 'GitHub' },
    { href: 'https://linkedin.com/in/shivam-bhatia', icon: Linkedin, label: 'LinkedIn' },
    { href: 'mailto:bhatiashivam35@gmail.com', icon: Mail, label: 'Email' }
  ]

  return (
    <Section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      padding="xl"
      animate={false}
    >
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0 -z-10">
        <div className="particles" />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-purple-500/5" />
        
        {/* Dynamic Floating Elements */}
        <motion.div
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-10 opacity-10 dark:opacity-20"
        >
          <Code className="w-24 h-24 text-primary" />
        </motion.div>
        
        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -15, 15, 0],
            scale: [1, 0.9, 1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-32 right-16 opacity-10 dark:opacity-20"
        >
          <Sparkles className="w-20 h-20 text-purple-500" />
        </motion.div>
        
        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute bottom-32 left-20 opacity-10 dark:opacity-20"
        >
          <Zap className="w-16 h-16 text-yellow-500" />
        </motion.div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Enhanced Avatar with Glow Effect */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full blur-xl opacity-30 glow" />
              <Avatar className="relative h-36 w-36 ring-4 ring-primary/30 glass-card">
                <AvatarImage src="/profile-placeholder.jpg" alt="Shivam Bhatia" />
                <AvatarFallback className="text-5xl font-bold gradient-text">
                  SB
                </AvatarFallback>
              </Avatar>
            </div>
          </motion.div>

          {/* Enhanced Name with Multiple Gradients */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 relative">
              <span className="gradient-text drop-shadow-2xl">
                Shivam Bhatia
              </span>
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5] 
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -inset-2 bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl -z-10"
              />
            </h1>
            
            <motion.h2 
              className="text-2xl md:text-3xl lg:text-4xl font-light mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <span className="bg-gradient-to-r from-foreground via-muted-foreground to-foreground bg-clip-text text-transparent">
                Full Stack Developer
              </span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="text-primary ml-1"
              >
                |
              </motion.span>
            </motion.h2>
          </motion.div>

          {/* Enhanced Description with Glass Card */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-12"
          >
            <div className="glass-card rounded-2xl p-6 md:p-8 max-w-3xl mx-auto">
              <p className="text-lg md:text-xl leading-relaxed">
                Frontend-focused developer with <span className="text-primary font-semibold">4+ years</span> of overall experience in
                <span className="text-purple-400 font-semibold"> React.js and Next.js</span>, along with hands-on familiarity in
                <span className="text-primary font-semibold"> Node.js, backend development, and React Native</span>. I build scalable,
                high-performance applications for enterprise and product teams.
              </p>
            </div>
          </motion.div>

          {/* Enhanced CTA Buttons */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" onClick={scrollToAbout} className="group relative overflow-hidden bg-gradient-to-r from-primary to-purple-600 hover:from-purple-600 hover:to-pink-600 transition-all duration-300">
                <span className="relative z-10">View My Work</span>
                <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform relative z-10" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button variant="outline" size="lg" onClick={downloadResume} 
                className="group glass-card hover:bg-primary/10 transition-all duration-300">
                <Download className="mr-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                Download Resume
              </Button>
            </motion.div>
          </motion.div>

          {/* Enhanced Social Links */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex justify-center space-x-6"
          >
            {[
              { icon: Github, href: "https://github.com/shivam-bhatia", color: "hover:text-purple-400" },
              { icon: Linkedin, href: "https://linkedin.com/in/shivambhatia-webdev", color: "hover:text-blue-400" },
              { icon: Mail, href: "mailto:bhatiashivam35@gmail.com", color: "hover:text-pink-400" }
            ].map((social, index) => (
              <motion.div
                key={social.href}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
              >
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={`rounded-full glass-card h-14 w-14 transition-all duration-300 ${social.color}`}
                  asChild
                >
                  <a href={social.href} target="_blank" rel="noopener noreferrer">
                    <social.icon className="h-6 w-6" />
                  </a>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center glass-card rounded-full p-4"
        >
          <span className="text-sm text-muted-foreground mb-2">Scroll Down</span>
          <ArrowDown className="h-5 w-5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </Section>
  )
}
