'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { MapPin, Mail, Phone, Calendar, Briefcase, GraduationCap, Palette, Sparkles } from 'lucide-react'
import { personalInfo, education } from '@/lib/data'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { label: 'Years Experience', value: '3+', icon: Calendar, color: 'from-primary to-pink-400' },
    { label: 'Projects Designed', value: '20+', icon: Briefcase, color: 'from-accent-purple to-fuchsia-400' },
    { label: 'Industries Served', value: '7+', icon: Sparkles, color: 'from-accent to-rose-400' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] },
    },
  }

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0612]" />
      <div className="absolute inset-0 mesh-gradient opacity-50" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-accent-purple/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-primary text-sm font-medium mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Palette className="w-4 h-4" />
              About Me
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-white">Designing </span>
              <span className="text-gradient font-serif-display">delightful</span>
              <span className="text-white"> experiences</span>
            </h2>
            <div className="flex items-center justify-center gap-2">
              <div className="w-12 h-1 bg-gradient-to-r from-primary to-transparent rounded-full" />
              <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
              <div className="w-12 h-1 bg-gradient-to-l from-accent-purple to-transparent rounded-full" />
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Left Column - Main Content */}
            <motion.div variants={itemVariants} className="lg:col-span-3 space-y-8">
              {/* Bio Card */}
              <motion.div
                className="glass-card-hover rounded-3xl p-8 md:p-10"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-accent-purple/20">
                    <Palette className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">Who I Am</h3>
                    <p className="text-gray-500 text-sm">UI/UX Designer · Crafting Seamless Experiences</p>
                  </div>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {personalInfo.summary}
                </p>
              </motion.div>

              {/* Contact Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { icon: MapPin, label: 'Location', value: personalInfo.location, color: 'primary' },
                  { icon: Mail, label: 'Email', value: personalInfo.email, color: 'accent-purple' },
                  { icon: Phone, label: 'Phone', value: personalInfo.phone, color: 'accent-pink' },
                  { icon: GraduationCap, label: 'Degree', value: education.degree, color: 'accent' },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="group flex items-center gap-4 p-5 rounded-2xl glass-card-hover cursor-default"
                  >
                    <div className={`shrink-0 p-3 rounded-xl bg-${item.color}/10 group-hover:bg-${item.color}/20 transition-colors`}>
                      <item.icon className={`w-5 h-5 text-${item.color}`} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-gray-500 text-xs uppercase tracking-wider">{item.label}</p>
                      <p className="text-white font-medium leading-snug [overflow-wrap:anywhere]">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column - Stats */}
            <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + index * 0.15, duration: 0.6 }}
                  whileHover={{ scale: 1.02, x: -5 }}
                  className="group relative"
                >
                  <div className="glass-card-hover rounded-3xl p-6 overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${stat.color} opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-full`} />

                    <div className="relative flex items-center gap-6">
                      <motion.div
                        className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${stat.color} p-[1px]`}
                        whileHover={{ rotate: 5 }}
                      >
                        <div className="w-full h-full rounded-2xl bg-[#0a0a0f] flex items-center justify-center">
                          <span className="text-3xl font-bold text-white">{stat.value}</span>
                        </div>
                      </motion.div>
                      <div>
                        <stat.icon className="w-5 h-5 text-gray-500 mb-2" />
                        <p className="text-lg font-medium text-white">{stat.label}</p>
                      </div>
                    </div>

                    {/* Animated Line */}
                    <motion.div
                      className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${stat.color}`}
                      initial={{ width: '0%' }}
                      animate={isInView ? { width: '100%' } : {}}
                      transition={{ delay: 0.6 + index * 0.1, duration: 0.8 }}
                    />
                  </div>
                </motion.div>
              ))}

              {/* Education Highlight */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="relative rounded-3xl overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent-purple/20 to-accent-pink/20" />
                <div className="absolute inset-[1px] rounded-3xl bg-[#0a0a0f]" />
                <div className="relative p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-gradient-to-br from-primary/20 to-accent-purple/20">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">
                        {education.degree}
                      </h3>
                      <p className="text-gray-400 text-sm">{education.institution}</p>
                      <p className="text-gray-500 text-xs mt-2">
                        {education.location} • {education.year}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
