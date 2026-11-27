'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { ExternalLink, Calendar, Building2, Folder, ArrowUpRight, PenTool } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { projects } from '@/lib/data'

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)

  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0612]" />

      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251, 146, 60, 0.08) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      {/* Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-20">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-primary text-sm font-medium mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Folder className="w-4 h-4" />
              Selected Work
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <span className="text-white">Featured </span>
              <span className="text-gradient font-serif-display">projects</span>
            </motion.h2>
            <motion.p
              className="text-gray-400 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              A glimpse into the products and brands I&apos;ve helped shape
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
                onHoverStart={() => setHoveredProject(project.title)}
                onHoverEnd={() => setHoveredProject(null)}
                className="group"
              >
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative h-full rounded-3xl glass-card overflow-hidden"
                >
                  {/* Gradient Top Accent - z-0 */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent-purple to-accent-pink z-10" />

                  {/* Hover Glow Effect - z-0, behind content */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                    style={{
                      background: 'radial-gradient(circle at 50% 0%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)',
                    }}
                  />

                  {/* Animated Border Glow - z-0, behind content */}
                  <div
                    className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
                    style={{
                      boxShadow: 'inset 0 0 0 1px rgba(236, 72, 153, 0.3), inset 0 0 20px rgba(236, 72, 153, 0.1)',
                    }}
                  />

                  {/* Content - z-10, above overlays */}
                  <div className="relative z-10 p-6 md:p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <motion.div
                          className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent-purple/20"
                          whileHover={{ rotate: 5, scale: 1.1 }}
                        >
                          <PenTool className="w-5 h-5 text-primary" />
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-all duration-300">
                            {project.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>{project.company}</span>
                          </div>
                        </div>
                      </div>
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-primary/20 transition-all"
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ArrowUpRight className="w-5 h-5" />
                        </motion.a>
                      )}
                    </div>

                    {/* Period */}
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{project.period}</span>
                    </div>

                    {/* Description */}
                    <ul className="space-y-3 mb-6">
                      {project.description.slice(0, 2).map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0.8 }}
                          animate={
                            hoveredProject === project.title
                              ? { opacity: 1 }
                              : { opacity: 0.8 }
                          }
                          className="flex items-start gap-2 text-sm text-gray-400"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary to-accent-purple flex-shrink-0" />
                          <span className="line-clamp-2">{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <motion.div
                          key={tech}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, scale: 1 } : {}}
                          transition={{ delay: 0.4 + index * 0.1 + i * 0.05 }}
                        >
                          <Badge variant="outline" className="text-xs bg-white/5 border-white/10 hover:border-primary/30 transition-colors">
                            {tech}
                          </Badge>
                        </motion.div>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge variant="outline" className="text-xs bg-primary/10 border-primary/30">
                          +{project.technologies.length - 4}
                        </Badge>
                      )}
                    </div>

                    {/* CTA Button */}
                    {project.liveUrl && (
                      <motion.a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className="text-sm font-medium">
                          {project.liveUrl.includes('behance.net') ? 'View on Behance' : 'View Live Project'}
                        </span>
                        <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
