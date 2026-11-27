'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, MapPin, Calendar, Award, BookOpen, Trophy } from 'lucide-react'
import { education } from '@/lib/data'

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const highlights = [
    { label: 'Major', value: 'Computer Systems Eng.', icon: BookOpen },
    { label: 'Focus', value: 'UI/UX & Human-Centered Design', icon: Trophy },
    { label: 'Status', value: 'Graduated', icon: Award },
  ]

  return (
    <section id="education" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0612]" />
      <div className="absolute inset-0 mesh-gradient opacity-30" />

      {/* Animated Orbs - Using primary/accent colors consistent with other sections */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 60%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(251, 146, 60, 0.06) 0%, transparent 60%)',
        }}
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-primary text-sm font-medium mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <GraduationCap className="w-4 h-4" />
              Academic Background
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <span className="text-white">My </span>
              <span className="text-gradient font-serif-display">education</span>
            </motion.h2>
          </div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="relative group"
          >
            {/* Hover Glow Effect - consistent with Projects cards */}
            <div
              className="absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl"
              style={{
                background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.2), rgba(168, 85, 247, 0.2), rgba(251, 146, 60, 0.2))',
              }}
            />

            <div className="relative rounded-3xl glass-card overflow-hidden">
              {/* Gradient Top Bar */}
              <div className="h-1 bg-gradient-to-r from-primary via-accent-purple to-accent-pink" />

              <div className="p-8 md:p-12">
                <div className="flex flex-col lg:flex-row lg:items-center gap-8">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                    className="flex-shrink-0"
                  >
                    <div className="relative">
                      <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary/20 to-accent-purple/20 flex items-center justify-center border border-white/5">
                        <GraduationCap className="w-14 h-14 text-primary" />
                      </div>
                      <motion.div
                        className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-gradient-to-br from-accent-purple to-accent-pink flex items-center justify-center shadow-lg shadow-accent-purple/25"
                        animate={{
                          scale: [1, 1.1, 1],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Award className="w-5 h-5 text-white" />
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div>
                      <motion.h3
                        className="text-3xl md:text-4xl font-bold text-white mb-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.5 }}
                      >
                        {education.degree}
                      </motion.h3>
                      <motion.p
                        className="text-xl text-gray-400"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.6 }}
                      >
                        {education.institution}
                      </motion.p>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <motion.div
                        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.7 }}
                        whileHover={{ scale: 1.05, borderColor: 'rgba(236, 72, 153, 0.3)' }}
                      >
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-gray-400">{education.location}</span>
                      </motion.div>
                      <motion.div
                        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/10"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.8 }}
                        whileHover={{ scale: 1.05, borderColor: 'rgba(251, 146, 60, 0.3)' }}
                      >
                        <Calendar className="w-4 h-4 text-accent-purple" />
                        <span className="text-gray-400">Graduated {education.year}</span>
                      </motion.div>
                    </div>

                    {/* Highlights */}
                    <div className="grid sm:grid-cols-3 gap-4 pt-4">
                      {highlights.map((item, index) => (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, y: 20 }}
                          animate={isInView ? { opacity: 1, y: 0 } : {}}
                          transition={{ delay: 0.9 + index * 0.1 }}
                          whileHover={{ scale: 1.05, y: -5 }}
                          className="text-center p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all duration-300"
                        >
                          <item.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                            {item.label}
                          </p>
                          <p className="font-semibold text-white">{item.value}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-accent-purple/5 to-transparent rounded-tr-full pointer-events-none" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
