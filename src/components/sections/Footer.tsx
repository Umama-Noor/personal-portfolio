'use client'

import { motion } from 'framer-motion'
import { Heart, Dribbble, Linkedin, Github, Mail, Palette, Sparkles } from 'lucide-react'
import { personalInfo, navLinks } from '@/lib/data'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#0a0612] overflow-hidden">
      {/* Top Gradient Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      {/* Background Elements */}
      <div className="absolute inset-0 mesh-gradient opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 md:py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2 space-y-6">
              <motion.a
                href="#home"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToTop()
                }}
                className="flex items-center gap-3 group cursor-pointer"
                whileHover={{ scale: 1.02 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent-purple flex items-center justify-center">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white group-hover:text-gradient transition-all">
                  Umama<span className="text-primary">.</span>design
                </span>
              </motion.a>
              <p className="text-gray-400 max-w-md leading-relaxed">
                UI/UX Designer crafting seamless, user-friendly experiences with
                Figma, Adobe XD, and a design-systems mindset. Let&apos;s create something beautiful together.
              </p>

              {/* Social Links */}
              <div className="flex gap-3 pt-2">
                {[
                  { icon: Dribbble, href: personalInfo.behance, label: 'Behance' },
                  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
                  { icon: Github, href: personalInfo.github, label: 'GitHub' },
                  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.label !== 'Email' ? '_blank' : undefined}
                    rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                    className="p-3 rounded-xl glass-card text-gray-400 hover:text-white hover:border-primary/30 transition-all cursor-pointer"
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Quick Links
              </h3>
              <ul className="space-y-4">
                {navLinks.slice(0, 5).map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white hover:pl-2 transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-white font-semibold mb-6 flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                Contact
              </h3>
              <ul className="space-y-4 text-gray-400">
                <li>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    {personalInfo.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    {personalInfo.phone}
                  </a>
                </li>
                <li className="text-gray-500">{personalInfo.location}</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center gap-4">
          <motion.p
            className="text-gray-500 text-sm flex items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            &copy; {currentYear} Umama Noor. Crafted with
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            </motion.span>
            using Next.js & Framer Motion
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
