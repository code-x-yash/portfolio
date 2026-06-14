"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BriefcaseIcon, CalendarIcon, MapPin } from "lucide-react"

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  const achievements = [
    "Independently architected and developed full-stack applications using React, TypeScript, and Node.js, delivering complete solutions from database design to user interface",
    "Single-handedly integrated complex third-party services including Supabase, Stripe, and OpenAI APIs, building robust authentication, payment, and AI-powered features",
    "Designed and implemented scalable serverless architectures using AWS Lambda and Cloudflare Workers, handling everything from infrastructure setup to monitoring",
    "Led end-to-end development of multiple projects, taking full ownership from requirements gathering to production deployment and maintenance",
    "Independently optimized PostgreSQL queries and implemented advanced caching strategies, resulting in significant performance improvements across applications",
    "Self-directed research and integration of cutting-edge technologies, staying ahead of industry trends and implementing innovative solutions",
  ]

  const highlights = [
    "Single-handedly delivered 5+ complete full-stack applications from concept to production",
    "Independently improved system performance by 45% through architectural optimizations and efficient rendering",
    "Reduced development time by 55% through creation of reusable component libraries and automated workflows",
    "Achieved 30% faster feature delivery by establishing efficient development processes and code standards",
    "Increased user engagement by 50% through independent UI/UX research and implementation of user-centered design",
  ]

  const technologies = [
    "React",
    "TypeScript",
    "Node.js",
    "AWS Lambda",
    "Cloudflare Workers",
    "Supabase",
    "Stripe",
    "PostgreSQL",
    "OpenAI API",
    "Next.js",
    "Remix",
  ]

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-center mb-12">
            Professional Experience
          </motion.h2>

          <motion.div variants={item}>
            <Card>
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BriefcaseIcon className="h-5 w-5 text-primary" />
                    <CardTitle>Senior Software Engineer</CardTitle>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">April 2022 – Present</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>Delhi NCR, India</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-8">
                {/* Key Responsibilities */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Key Responsibilities</h4>
                  <ul className="space-y-2 list-disc pl-5">
                    {achievements.map((achievement, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                      >
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Key Highlights */}
                <div>
                  <h4 className="text-lg font-semibold mb-4">Key Highlights</h4>
                  <ul className="space-y-2 list-disc pl-5">
                    {highlights.map((highlight, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                        transition={{ duration: 0.6, delay: (achievements.length + index) * 0.1 }}
                        className="text-primary font-medium"
                      >
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Technologies Used */}
                <div className="pt-6 border-t border-border">
                  <h4 className="text-lg font-semibold mb-4">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {technologies.map((tech, index) => (
                      <motion.div
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ delay: 0.1 * index + 0.5 }}
                      >
                        <Badge variant="secondary">{tech}</Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
