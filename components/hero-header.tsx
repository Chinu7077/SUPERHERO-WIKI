"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { Search, Sparkles, Zap, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeroHeaderProps {
  onSearchFocus: () => void
  onRandomHero: () => void
}

export function HeroHeader({ onSearchFocus, onRandomHero }: HeroHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])

  const floatingIcons = [
    { icon: Search, delay: 0, position: "top-1/4 left-1/4" },
    { icon: Sparkles, delay: 0.5, position: "top-1/3 right-1/4" },
    { icon: Zap, delay: 1, position: "bottom-1/3 left-1/3" },
    { icon: Shield, delay: 1.5, position: "bottom-1/4 right-1/4" },
  ]

  return (
    <motion.div
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{ opacity, scale }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 w-full h-full">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          poster="/placeholder.jpg"
        >
          <source src="/Spider-Man.mp4" type="video/mp4" />
          {/* Fallback gradient background for browsers that don't support video */}
          <div className="w-full h-full bg-gradient-to-br from-background via-primary/20 to-background" />
        </video>
        
        {/* Video overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        
        {/* Animated geometric shapes */}
        <motion.div
          className="absolute inset-0 opacity-10"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-primary/30 rounded-full" />
          <div className="absolute top-3/4 right-1/4 w-24 h-24 border border-primary/20 rounded-lg transform rotate-45" />
          <div className="absolute bottom-1/4 left-1/3 w-20 h-20 border border-primary/25 transform -rotate-12" />
        </motion.div>
      </div>

      {/* Floating animated icons */}
      {floatingIcons.map(({ icon: Icon, delay, position }, index) => (
        <motion.div
          key={index}
          className={`absolute ${position} text-primary/40`}
          initial={{ opacity: 0, scale: 0, y: 20 }}
          animate={{ 
            opacity: [0, 0.6, 0], 
            scale: [0, 1, 0.8],
            y: [0, -30, 0]
          }}
          transition={{
            duration: 4,
            delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Icon className="w-8 h-8" />
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        className="relative z-10 text-center text-white px-2 sm:px-4 max-w-4xl mx-auto"
        style={{ y }}
      >
        {/* Hero Title */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black mb-4 sm:mb-6 leading-tight cursor-pointer"
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          whileHover={{ scale: 1.02 }}
        >
          <span className="block">SUPERHERO</span>
          <motion.span 
            className="block text-primary"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          >
            WIKI
          </motion.span>
          <motion.span 
            className="block text-sm sm:text-lg md:text-xl text-primary/80 font-medium mt-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          >
            🕷️ With Great Power Comes Great Responsibility 🕷️
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto px-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        >
          Swing into action and discover the ultimate collection of superheroes, villains, and their incredible powers
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
        >
          <Button
            onClick={onSearchFocus}
            size="lg"
            className="border-white/30 hover:border-primary/50 hover:bg-primary/20 text-white hover:text-primary transition-all duration-300 group"
          >
            <Search className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
            🕷️ Search Heroes
          </Button>
          
          <Button
            onClick={onRandomHero}
            variant="outline"
            size="lg"
            className="border-white/30 text-white hover:bg-white/10 hover:border-primary/50 transition-all duration-300 group"
          >
            <Sparkles className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform duration-300" />
            🕸️ Random Hero
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 mt-8 sm:mt-12 text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
        >
          <div className="text-center">
            <motion.div
              className="text-2xl sm:text-3xl font-bold text-primary mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 1.5, type: "spring" }}
            >
              500+
            </motion.div>
            <div className="text-gray-400 text-sm sm:text-base">Heroes</div>
          </div>
          
          <div className="text-center">
            <motion.div
              className="text-2xl sm:text-3xl font-bold text-primary mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 1.7, type: "spring" }}
            >
              50+
            </motion.div>
            <div className="text-gray-400 text-sm sm:text-base">Publishers</div>
          </div>
          
          <div className="text-center">
            <motion.div
              className="text-2xl sm:text-3xl font-bold text-primary mb-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 1.9, type: "spring" }}
            >
              ∞
            </motion.div>
            <div className="text-gray-400 text-sm sm:text-base">Possibilities</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2, ease: "easeOut" }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-center"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full mx-auto mb-2">
            <motion.div
              className="w-1 h-3 bg-white/60 rounded-full mx-auto mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <span className="text-sm">Scroll to explore</span>
        </motion.div>
      </motion.div>

      {/* Particle effects */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Spider-Man themed floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Web effects */}
        <motion.div
          className="absolute top-1/4 left-1/6 w-0.5 h-20 bg-primary/30 origin-top"
          animate={{
            rotate: [0, 15, -15, 0],
            scaleY: [0, 1, 1, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-1/3 right-1/6 w-0.5 h-16 bg-primary/40 origin-top"
          animate={{
            rotate: [0, -20, 20, 0],
            scaleY: [0, 1, 1, 0],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
        />
        
        {/* Spider web particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/50 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -80, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  )
} 