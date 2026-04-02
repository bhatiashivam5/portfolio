import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  id?: string
  background?: "default" | "muted" | "gradient" | "glass"
  padding?: "default" | "sm" | "lg" | "xl"
  animate?: boolean
}

const sectionVariants = {
  default: "bg-background",
  muted: "bg-muted/30",
  gradient: "bg-gradient-to-br from-background via-muted/20 to-background",
  glass: "glass relative"
}

const paddingVariants = {
  sm: "py-8 md:py-12",
  default: "py-12 md:py-16",
  lg: "py-16 md:py-20", 
  xl: "py-20 md:py-24"
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ 
    className, 
    children, 
    id, 
    background = "default", 
    padding = "default",
    animate = true,
    ...props 
  }, ref) => {
    const content = (
      <section
        ref={ref}
        id={id}
        className={cn(
          "relative overflow-hidden",
          sectionVariants[background],
          paddingVariants[padding],
          className
        )}
        {...props}
      >
        <div className="container-padding">
          {children}
        </div>
      </section>
    )

    if (animate) {
      return (
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {content}
        </motion.div>
      )
    }

    return content
  }
)

Section.displayName = "Section"

interface SectionHeaderProps {
  children: React.ReactNode
  description?: string
  className?: string
  align?: "left" | "center" | "right"
  animate?: boolean
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  children,
  description,
  className,
  align = "center",
  animate = true
}) => {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right"
  }

  const content = (
    <div className={cn("mb-12 lg:mb-16", alignmentClasses[align], className)}>
      <h2 className="text-heading gradient-text mb-4">
        {children}
      </h2>
      {description && (
        <p className="text-body-lg max-w-3xl mx-auto">
          {description}
        </p>
      )}
    </div>
  )

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {content}
      </motion.div>
    )
  }

  return content
}

interface SectionContentProps {
  children: React.ReactNode
  className?: string
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full"
  animate?: boolean
}

const SectionContent: React.FC<SectionContentProps> = ({
  children,
  className,
  maxWidth = "full",
  animate = true
}) => {
  const maxWidthClasses = {
    sm: "max-w-2xl",
    md: "max-w-4xl", 
    lg: "max-w-6xl",
    xl: "max-w-7xl",
    "2xl": "max-w-screen-2xl",
    full: "max-w-full"
  }

  const content = (
    <div className={cn("mx-auto", maxWidthClasses[maxWidth], className)}>
      {children}
    </div>
  )

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {content}
      </motion.div>
    )
  }

  return content
}

export { Section, SectionHeader, SectionContent, type SectionProps }