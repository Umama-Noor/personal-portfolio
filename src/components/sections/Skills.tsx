'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import Image from 'next/image'
import { skills } from '@/lib/data'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'
import { Layers, Palette, PenTool, Search, Brush } from 'lucide-react'

const categories = [
  { id: 'all', label: 'All', icon: Layers },
  { id: 'tools', label: 'Tools', icon: Palette },
  { id: 'expertise', label: 'Expertise', icon: PenTool },
  { id: 'research', label: 'Research', icon: Search },
  { id: 'craft', label: 'Craft', icon: Brush },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeCategory, setActiveCategory] = useState('all')
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory)

  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0612]" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.08) 0%, transparent 60%)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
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
          <div className="text-center mb-16">
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-primary text-sm font-medium mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
            >
              <Layers className="w-4 h-4" />
              Design Toolkit
            </motion.span>
            <motion.h2
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
            >
              <span className="text-white">Skills & </span>
              <span className="text-gradient font-serif-display">Tools</span>
            </motion.h2>
            <motion.p
              className="text-gray-400 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              The craft, the tools, and the rituals behind every great design
            </motion.p>
          </div>

          {/* Category Filter */}
          <motion.div
            className="flex flex-wrap justify-center gap-3 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5 }}
          >
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    'group relative flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-medium transition-all duration-300',
                    activeCategory === category.id
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  )}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {activeCategory === category.id && (
                    <motion.div
                      layoutId="activeCategory"
                      className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent-purple/20 rounded-2xl border border-primary/30"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{category.label}</span>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Skills Grid */}
          <TooltipProvider>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6"
              layout
            >
              {filteredSkills.map((skill, index) => (
                <Tooltip key={skill.name}>
                  <TooltipTrigger asChild>
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      whileHover={{ scale: 1.05, y: -8 }}
                      onHoverStart={() => setHoveredSkill(skill.name)}
                      onHoverEnd={() => setHoveredSkill(null)}
                      className="group relative cursor-pointer"
                    >
                      <div className="relative rounded-3xl glass-card-hover p-6 md:p-8 h-full">
                        {/* Glow Effect on Hover */}
                        <motion.div
                          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                          style={{
                            background: 'radial-gradient(circle at center, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
                          }}
                        />

                        {/* Animated Border */}
                        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div
                            className="absolute inset-[-1px] rounded-3xl"
                            style={{
                              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.5), rgba(168, 85, 247, 0.5), rgba(251, 146, 60, 0.5))',
                              padding: '1px',
                            }}
                          >
                            <div className="w-full h-full rounded-3xl bg-[#0a0a0f]" />
                          </div>
                        </div>

                        {/* Icon */}
                        <div className="relative flex flex-col items-center">
                          <motion.div
                            className="w-14 h-14 md:w-16 md:h-16 relative mb-4"
                            animate={
                              hoveredSkill === skill.name
                                ? { y: -5, rotate: [0, -5, 5, 0] }
                                : {}
                            }
                            transition={{ duration: 0.3 }}
                          >
                            <Image
                              src={skill.icon}
                              alt={skill.name}
                              fill
                              className="object-contain drop-shadow-lg"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement
                                target.src = '/logos/default.svg'
                              }}
                            />
                          </motion.div>
                          <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors text-center">
                            {skill.name}
                          </span>
                        </div>

                        {/* Category Badge */}
                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span className="text-[10px] uppercase tracking-wider text-primary/70 font-medium">
                            {skill.category}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="bg-[#0a0a0f]/90 border-white/10 backdrop-blur-xl"
                  >
                    <p className="font-medium">{skill.name}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </motion.div>
          </TooltipProvider>

          {/* Skills Summary */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
          >
            <p className="text-gray-500">
              And a curious mind exploring new design tools, motion, and AI-assisted workflows
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
