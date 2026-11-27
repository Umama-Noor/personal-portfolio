"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  Download,
  Mail,
  Linkedin,
  Github,
  Dribbble,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/data";
import { useEffect, useState } from "react";

// Floating particles component
const FloatingParticles = () => {
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      size: number;
      duration: number;
      delay: number;
    }>
  >([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            background: `rgba(${Math.random() > 0.5 ? "236, 72, 153" : "168, 85, 247"}, ${Math.random() * 0.5 + 0.2})`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

// Animated grid background
const AnimatedGrid = () => (
  <div className="absolute inset-0 overflow-hidden">
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: `
          linear-gradient(rgba(236, 72, 153, 0.3) 1px, transparent 1px),
          linear-gradient(90deg, rgba(236, 72, 153, 0.3) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
    />
    <motion.div
      className="absolute inset-0"
      style={{
        backgroundImage: `
          linear-gradient(rgba(251, 146, 60, 0.15) 1px, transparent 1px),
          linear-gradient(90deg, rgba(251, 146, 60, 0.15) 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
      animate={{
        opacity: [0.02, 0.05, 0.02],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  </div>
);

// Orbiting rings
const OrbitingRings = () => (
  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
    {[...Array(3)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute inset-0 rounded-full border border-white/5"
        style={{
          width: `${100 - i * 20}%`,
          height: `${100 - i * 20}%`,
          left: `${i * 10}%`,
          top: `${i * 10}%`,
        }}
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 30 + i * 10,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <motion.div
          className="absolute w-2 h-2 bg-gradient-to-r from-primary to-accent-purple rounded-full"
          style={{
            top: "0%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            boxShadow: [
              "0 0 10px rgba(236, 72, 153, 0.5)",
              "0 0 20px rgba(168, 85, 247, 0.8)",
              "0 0 10px rgba(236, 72, 153, 0.5)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </motion.div>
    ))}
  </div>
);

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] },
    },
  };

  const letterAnimation = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.5,
        ease: [0.25, 0.4, 0.25, 1],
      },
    }),
  };

  const name = personalInfo.name.split("");

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-32 md:pt-32"
    >
      {/* Multi-layer Background */}
      <div className="absolute inset-0 bg-[#0a0612]">
        {/* Mesh gradient */}
        <div className="absolute inset-0 mesh-gradient" />

        {/* Animated gradient orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(251, 146, 60, 0.1) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, 180, 360],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />

        {/* Coral accent */}
        <motion.div
          className="absolute top-1/3 right-1/3 w-[300px] h-[300px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(244, 63, 94, 0.1) 0%, transparent 70%)",
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Animated Grid */}
      <AnimatedGrid />

      {/* Floating Particles */}
      <FloatingParticles />

      {/* Orbiting Rings */}
      <OrbitingRings />

      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-6xl mx-auto px-4 text-center"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Name with letter animation */}
          <motion.div variants={itemVariants} className="mb-3">
            <span className="text-lg md:text-2xl text-gray-400 font-light tracking-wide">
              Hello, I&apos;m
            </span>
          </motion.div>

          <motion.h1
            className="text-[clamp(2.75rem,10vw,7.5rem)] leading-[1.05] font-bold mb-5 tracking-tight"
            variants={itemVariants}
          >
            <span className="inline-block">
              {name.map((letter, i) => (
                <motion.span
                  key={i}
                  custom={i}
                  variants={letterAnimation}
                  initial="hidden"
                  animate="visible"
                  className="inline-block cursor-pointer bg-gradient-to-r from-white via-white to-gray-300 bg-clip-text text-transparent"
                  whileHover={{
                    scale: 1.2,
                    color: "#ec4899",
                    transition: { duration: 0.1 },
                  }}
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </span>
          </motion.h1>

          {/* Animated Title */}
          <motion.div variants={itemVariants} className="mb-6">
            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl font-light pb-1"
              animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #ec4899, #a855f7, #fb923c, #f43f5e, #ec4899)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {personalInfo.title}
            </motion.h2>
          </motion.div>

          {/* Summary with typing effect style */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
          >
            Crafting{" "}
            <span className="text-primary font-medium">
              seamless experiences
            </span>{" "}
            with{" "}
            <span className="text-accent-purple font-medium">Figma & Adobe XD</span>.{" "}
            <span className="text-accent font-medium">3+ years</span>{" "}
            turning complex ideas into intuitive, delightful interfaces.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="glow"
                size="lg"
                className="relative overflow-hidden group px-8 py-6 text-base glow-button"
                asChild
              >
                <a href="/Umama_Noor_UI_UX_Designer.pdf" download>
                  <span className="relative z-10 flex items-center">
                    <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                    Download Resume
                  </span>
                </a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-base border-white/20 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                asChild
              >
                <a href="#contact">
                  <Mail className="mr-2 h-5 w-5" />
                  Let&apos;s Talk
                </a>
              </Button>
            </motion.div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-6"
          >
            {[
              { icon: Dribbble, href: personalInfo.behance, label: "Behance" },
              {
                icon: Linkedin,
                href: personalInfo.linkedin,
                label: "LinkedIn",
              },
              {
                icon: Github,
                href: personalInfo.github,
                label: "GitHub",
              },
            ].map((social, index) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-4 rounded-2xl glass-card text-gray-400 hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.1 }}
              >
                <social.icon className="w-6 h-6 relative z-10" />
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-accent-purple/20 opacity-0 group-hover:opacity-100 transition-opacity"
                  layoutId={`social-bg-${social.label}`}
                />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:block [@media(max-height:640px)]:hidden"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.5 }}
      >
        <motion.a
          href="#about"
          className="flex flex-col items-center gap-2 text-gray-500 hover:text-primary transition-colors cursor-pointer"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.a>
      </motion.div>

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-accent-purple/10 to-transparent" />
    </section>
  );
}
