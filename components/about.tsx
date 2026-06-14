"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

export default function About() {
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

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={container}
          className="max-w-4xl mx-auto"
        >
          <motion.h2 variants={item} className="text-3xl font-bold text-center mb-12">
            About Me
          </motion.h2>

          <motion.div variants={item}>
            <Card className="mb-8">
              <CardContent className="pt-6">
                <p className="text-lg leading-relaxed mb-6">
                  Senior Full Stack Software Engineer with <span className="text-primary font-semibold">3+ years</span>{" "}
                  of experience architecting and building complete web solutions from the ground up. I thrive as an
                  independent contributor who can handle every aspect of development - from system design and backend
                  architecture to pixel-perfect frontend implementation and DevOps deployment.
                </p>
                <p className="text-lg leading-relaxed mb-6">
                  My expertise spans the entire technology stack: designing scalable serverless architectures with AWS
                  Lambda and Cloudflare Workers, building robust APIs, crafting responsive user interfaces, integrating
                  complex third-party services, and optimizing database performance. I deliver end-to-end solutions
                  independently.
                </p>
                <p className="text-lg leading-relaxed">
                  As a self-sufficient engineer, I excel at rapid prototyping, full-stack feature development, and
                  integrating cutting-edge technologies like AI/ML APIs. I take ownership of projects from conception to
                  deployment, ensuring high-quality, maintainable code and exceptional user experiences.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={item}>
            <h3 className="text-xl font-semibold mb-4">Core Competencies</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Full-Stack Architecture
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Independent Project Delivery
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                End-to-End Development
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Serverless & Cloud Architecture
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                AI/ML Integration
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                Performance Optimization
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                DevOps & Deployment
              </Badge>
              <Badge variant="secondary" className="text-sm py-1 px-3">
                System Design & Scalability
              </Badge>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
