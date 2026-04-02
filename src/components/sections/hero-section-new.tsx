"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Code,
  Zap,
  Star,
} from "lucide-react";
import { Section, SectionContent } from "@/components/ui/section";
import { cn } from "@/lib/utils";

const stats = [
  { label: "Years Experience", value: "4+", icon: Star },
  { label: "Projects Completed", value: "25+", icon: Code },
  { label: "Happy Clients", value: "15+", icon: Sparkles },
  { label: "Technologies", value: "10+", icon: Zap },
];

export function HeroSection() {
  const scrollToAbout = () => {
    const aboutSection = document.querySelector("#about");
    aboutSection?.scrollIntoView({ behavior: "smooth" });
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Shivam_Bhatia_Resume.pdf";
    link.download = "Shivam_Bhatia_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const socialLinks = [
    { href: "https://github.com/shivam-bhatia", icon: Github, label: "GitHub" },
    {
      href: "https://linkedin.com/in/shivambhatia-webdev",
      icon: Linkedin,
      label: "LinkedIn",
    },
    { href: "mailto:bhatiashivam35@gmail.com", icon: Mail, label: "Email" },
  ];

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
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-20 left-10 opacity-10 dark:opacity-20"
        >
          <Code className="w-24 h-24 text-primary" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, 25, 0],
            rotate: [0, -15, 15, 0],
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute top-32 right-16 opacity-10 dark:opacity-20"
        >
          <Sparkles className="w-20 h-20 text-purple-500" />
        </motion.div>

        <motion.div
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4,
          }}
          className="absolute bottom-32 left-20 opacity-10 dark:opacity-20"
        >
          <Zap className="w-16 h-16 text-yellow-500" />
        </motion.div>
      </div>

      <SectionContent maxWidth="xl" animate={false}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Content Section */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Professional Badge */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-8"
            >
              <div className="inline-flex items-center px-4 py-2 rounded-full glass-card border border-primary/20 text-sm font-medium">
                <Sparkles className="w-4 h-4 mr-2 text-primary animate-pulse" />
                <span className="gradient-text">
                  Available for new opportunities
                </span>
              </div>
            </motion.div>

            {/* Main Heading */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="mb-6"
            >
              <h1 className="text-display gradient-text mb-4">
                Frontend
                <br />
                <span className="relative">
                  Developer
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
                    className="absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-primary via-purple-500 to-pink-500 rounded-full opacity-50"
                  />
                </span>
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="mb-6"
            >
              <p className="text-body-lg max-w-2xl mx-auto lg:mx-0">
                Specialized Frontend Developer with
                <span className="gradient-text-secondary font-semibold">
                  {" "}
                  4+ years
                </span>{" "}
                of expertise in React, Next.js, and TypeScript, complemented by
                backend experience in Node.js and SQL, enabling full-stack
                development. Based in Gurugram, India.
              </p>
            </motion.div>

            {/* Statistics */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="mb-10"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className="glass-card p-4 text-center hover:scale-105 transition-transform duration-300"
                  >
                    <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold gradient-text">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
            >
              <Button
                variant="gradient"
                size="lg"
                onClick={scrollToAbout}
                className="group"
              >
                <span className="relative z-10">View My Work</span>
                <ArrowDown className="ml-2 h-5 w-5 group-hover:translate-y-1 transition-transform relative z-10" />
              </Button>

              <Button
                variant="glass"
                size="lg"
                onClick={downloadResume}
                className="group"
              >
                <Download className="mr-2 h-5 w-5 group-hover:translate-y-1 transition-transform" />
                Download Resume
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              className="flex justify-center lg:justify-start space-x-4"
            >
              {socialLinks.map((social, index) => (
                <motion.div
                  key={social.href}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.4 + index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    className="glass-card rounded-xl"
                    asChild
                  >
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5" />
                    </a>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Avatar Section */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              className="relative"
            >
              {/* Animated Background */}
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-[-20px] bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-xl"
              />

              {/* Avatar */}
              <div className="relative">
                <Avatar className="h-72 w-72 ring-4 ring-primary/30 glass-card">
                  <AvatarImage
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face&auto=format&q=80"
                    alt="Shivam Bhatia"
                    className="object-cover"
                  />
                  <AvatarFallback className="text-3xl font-bold gradient-text">
                    SB
                  </AvatarFallback>
                </Avatar>

                {/* Status Indicator */}
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute bottom-6 right-6 w-6 h-6 bg-green-500 rounded-full border-4 border-background"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </SectionContent>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.button
          onClick={scrollToAbout}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center glass-card rounded-2xl p-4 hover:scale-105 transition-transform duration-300 group"
        >
          <span className="text-xs text-muted-foreground mb-2">
            Scroll to explore
          </span>
          <ArrowDown className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
        </motion.button>
      </motion.div>
    </Section>
  );
}
