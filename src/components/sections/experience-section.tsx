"use client"

import { motion } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, MapPin, Building } from 'lucide-react'

const experiences = [
  {
    company: "Randstad India Pvt. Ltd. (Client: InterGlobe Aviation Pvt. Ltd. - IndiGo)",
    position: "Frontend Developer",
    location: "Gurugram, India",
    duration: "Aug 2025 - Present",
    description: "Developing and maintaining enterprise-grade web applications for India's largest airline using Next.js, React.js, JavaScript, HTML5, and CSS3. Building server-side rendered (SSR) and static site generation (SSG) applications with Next.js to optimize performance and SEO for aviation domain solutions.",
    technologies: ["Next.js", "React.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "SSR", "SSG"],
    achievements: [
      "Developing enterprise-grade web applications for India's largest airline",
      "Implementing responsive, accessible, and reusable component architecture",
      "Integrating frontend applications with RESTful APIs and backend services",
      "Collaborating with cross-functional teams in Agile/Scrum environment",
      "Conducting code reviews and mentoring team members",
      "Optimizing application performance through lazy loading and code splitting"
    ]
  },
  {
    company: "Comvision Software LLP (Comvision India Pvt. Ltd.)",
    position: "Software Developer (Frontend)",
    location: "India",
    duration: "Jul 2023 - Aug 2025",
    description: "Developed scalable web applications for government toll management systems and major FASTag issuers including Kotak Mahindra Bank, State Bank of India, Jio Payments Bank, and IDBI Bank using React.js, Next.js, TypeScript, and Tailwind CSS.",
    technologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Redux"],
    achievements: [
      "Built real-time dashboard for 264+ toll plazas for Kotak FASTag Acquiring System",
      "Improved data visibility and performance by 25%",
      "Developed SBI FASTag issuer portals (Admin, Agent, Partner) with secure role-based access control",
      "Created reusable, modular components for large-scale banking projects",
      "Implemented state management using React Hooks, Context API, Zustand, and Redux",
      "Mentored junior developers and conducted code reviews"
    ]
  },
  {
    company: "Netsmartz",
    position: "Junior Software Engineer",
    location: "India",
    duration: "Sep 2021 - Apr 2023",
    description: "Developed responsive UI components for U.S.-based real estate vendor and property management platform using React.js and Redux. Built and maintained dynamic features including unit creation, vendor profiles, and service listings with focus on performance and responsiveness.",
    technologies: ["React.js", "Redux", "JavaScript", "CSS3", "REST APIs"],
    achievements: [
      "Developed responsive UI components for U.S.-based real estate platform",
      "Built dynamic features including unit creation and vendor profiles",
      "Integrated complex frontend logic with RESTful APIs",
      "Converted Figma designs into scalable, production-ready code",
      "Participated actively in Agile sprints and client demos"
    ]
  }
]

const education = [
  {
    institution: "RIMT University",
    degree: "Bachelor of Technology in Computer Science",
    location: "Punjab, India",
    duration: "May 2017 - May 2021",
    description: "Completed Bachelor's degree in Computer Science with focus on software engineering principles, data structures, algorithms, and web development technologies.",
    achievements: [
      "Specialized in Computer Science and Software Engineering",
      "Gained strong foundation in programming and development",
      "Completed projects in web development and software engineering"
    ]
  }
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-subheading font-bold mb-4">
              Work <span className="text-primary">Experience</span>
            </h2>
            <p className="text-body-lg text-muted-foreground max-w-2xl mx-auto">
              My professional journey and the experiences that shaped my development skills
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

            <div className="space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={`${experience.company}-${experience.position}`}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-8 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block" />
                  
                  <Card className="ml-0 md:ml-20 border-border/50 hover:border-primary/50 transition-colors duration-300">
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <CardTitle className="text-xl text-primary">
                          {experience.position}
                        </CardTitle>
                        <div className="flex items-center text-sm text-muted-foreground mt-1 md:mt-0">
                          <Calendar className="w-4 h-4 mr-1" />
                          {experience.duration}
                        </div>
                      </div>
                      
                      <div className="flex flex-col md:flex-row md:items-center gap-2 text-muted-foreground">
                        <div className="flex items-center">
                          <Building className="w-4 h-4 mr-2" />
                          <span className="font-medium">{experience.company}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{experience.location}</span>
                        </div>
                      </div>
                      
                      <CardDescription className="mt-3 leading-relaxed">
                        {experience.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent>
                      {/* Technologies */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-sm mb-2">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {experience.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      {/* Key Achievements */}
                      <div>
                        <h4 className="font-semibold text-sm mb-2">Key Achievements:</h4>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {experience.achievements.map((achievement, achievementIndex) => (
                            <li key={achievementIndex} className="flex items-start">
                              <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-20"
          >
            <h3 className="text-lg md:text-xl font-semibold mb-8 text-center">Education</h3>
            
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={edu.institution} className="border-border/50 hover:border-primary/50 transition-colors duration-300">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <CardTitle className="text-xl text-primary">
                        {edu.degree}
                      </CardTitle>
                      <div className="flex items-center text-sm text-muted-foreground mt-1 md:mt-0">
                        <Calendar className="w-4 h-4 mr-1" />
                        {edu.duration}
                      </div>
                    </div>
                    
                    <div className="flex flex-col md:flex-row md:items-center gap-2 text-muted-foreground">
                      <div className="flex items-center">
                        <Building className="w-4 h-4 mr-2" />
                        <span className="font-medium">{edu.institution}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                    
                    <CardDescription className="mt-3 leading-relaxed">
                      {edu.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Highlights:</h4>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        {edu.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-start">
                            <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}