'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Briefcase, Calendar, Building2, GraduationCap, ArrowRight, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { experiences } from '@/lib/data'

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0612]" />
      <div className="absolute inset-0 mesh-gradient opacity-30" />

      {/* Animated Orbs */}
      <motion.div
        className="absolute top-1/4 right-10 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(251, 146, 60, 0.1) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 left-10 w-64 h-64 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.1) 0%, transparent 70%)',
        }}
        animate={{
          scale: [1.3, 1, 1.3],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <Briefcase className="w-4 h-4" />
              Design Journey
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <span className="text-white">Work </span>
              <span className="text-gradient font-serif-display">experience</span>
            </motion.h2>
            <motion.p
              className="text-gray-400 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              Designing impactful experiences across industries — from Metaverse to healthcare
            </motion.p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px">
              <div className="absolute inset-0 bg-gradient-to-b from-primary via-accent-purple to-accent-pink" />
              <motion.div
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary to-accent-purple"
                initial={{ height: '0%' }}
                animate={isInView ? { height: '100%' } : {}}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </div>

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.2, duration: 0.6 }}
                className={`relative flex flex-col md:flex-row items-start mb-16 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <motion.div
                  className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.2, type: 'spring' }}
                >
                  <div className="w-full h-full rounded-full bg-gradient-to-r from-primary to-accent-purple shadow-lg shadow-primary/50">
                    <div className="absolute inset-0 rounded-full animate-ping bg-primary/30" />
                  </div>
                </motion.div>

                {/* Content Card */}
                <div
                  className={`ml-12 md:ml-0 md:w-[calc(50%-40px)] ${
                    index % 2 === 0 ? 'md:pr-0 md:mr-auto' : 'md:pl-0 md:ml-auto'
                  }`}
                >
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="group relative glass-card-hover rounded-3xl p-8 overflow-hidden"
                  >
                    {/* Card Glow */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent-purple/10" />
                    </div>

                    {/* Header */}
                    <div className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                      <div className="flex items-start gap-4">
                        <motion.div
                          className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-accent-purple/20 group-hover:from-primary/30 group-hover:to-accent-purple/30 transition-colors"
                          whileHover={{ rotate: 5 }}
                        >
                          {exp.type === 'internship' ? (
                            <GraduationCap className="w-6 h-6 text-primary" />
                          ) : (
                            <Building2 className="w-6 h-6 text-primary" />
                          )}
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-gradient transition-all">
                            {exp.title}
                          </h3>
                          <p className="text-gray-400 font-medium">{exp.company}</p>
                        </div>
                      </div>
                      <Badge variant="glow" className="shrink-0">
                        {exp.type === 'internship' ? (
                          <>
                            <GraduationCap className="w-3 h-3 mr-1" />
                            Internship
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3 h-3 mr-1" />
                            Full-time
                          </>
                        )}
                      </Badge>
                    </div>

                    {/* Period */}
                    <div className="relative flex items-center gap-2 mb-6 text-sm text-gray-500">
                      <Calendar className="w-4 h-4" />
                      <span>{exp.period}</span>
                    </div>

                    {/* Description */}
                    <ul className="relative space-y-4">
                      {exp.description.map((item, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 + index * 0.2 + i * 0.1, duration: 0.4 }}
                          className="flex items-start gap-3 text-gray-300 group/item"
                        >
                          <ArrowRight className="w-4 h-4 mt-1 text-primary shrink-0 group-hover/item:translate-x-1 transition-transform" />
                          <span className="text-sm leading-relaxed">{item}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {/* Decorative Corner */}
                    <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute inset-0 bg-gradient-to-bl from-primary/20 to-transparent rounded-bl-full" />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
