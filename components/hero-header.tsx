"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useState, useEffect } from "react"
import { Search, Sparkles, Zap, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface HeroHeaderProps {
  onSearchFocus: () => void
  onRandomHero: () => void
}

export function HeroHeader({ onSearchFocus, onRandomHero }: HeroHeaderProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [opacity, setOpacity] = useState(1)
  const [scale, setScale] = useState(1)
  const [y, setY] = useState(0)
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [videoError, setVideoError] = useState(false)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8])

  // Override opacity and scale for video loading states
  const finalOpacity = videoError || !videoLoaded ? 1 : opacity
  const finalScale = videoError || !videoLoaded ? 1 : scale

  // Add timeout for video loading
  useEffect(() => {
    if (!videoLoaded && !videoError) {
      const timeout = setTimeout(() => {
        console.log('Video loading timeout, falling back to gradient')
        setVideoError(true)
        setVideoLoaded(false)
      }, 10000) // 10 second timeout

      return () => clearTimeout(timeout)
    }
  }, [videoLoaded, videoError])

  // Log video status changes
  useEffect(() => {
    console.log('Video status:', { videoLoaded, videoError })
  }, [videoLoaded, videoError])

  // Check if video file exists
  useEffect(() => {
    const checkVideoExists = async () => {
      try {
        const response = await fetch('/Spider-Man.mp4', { method: 'HEAD' })
        if (!response.ok) {
          console.warn('Video file not found, falling back to gradient')
          setVideoError(true)
          setVideoLoaded(false)
        }
      } catch (error) {
        console.warn('Error checking video file:', error)
        setVideoError(true)
        setVideoLoaded(false)
      }
    }
    
    checkVideoExists()
  }, [])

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
      style={{ opacity: finalOpacity, scale: finalScale }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          poster="/placeholder.jpg"
          onLoadStart={() => {
            console.log('Video loading started')
            setVideoLoaded(false)
            setVideoError(false)
          }}
          onCanPlay={() => {
            console.log('Video can play')
            setVideoLoaded(true)
            setVideoError(false)
          }}
          onError={(e) => {
            console.warn('Video failed to load, falling back to gradient background')
            setVideoError(true)
            setVideoLoaded(false)
            const videoElement = e.currentTarget
            if (videoElement.parentElement) {
              videoElement.style.display = 'none'
            }
          }}
          onLoadedData={() => {
            console.log('Video data loaded')
            setVideoLoaded(true)
          }}
        >
          {/* Try multiple video sources for better compatibility */}
          <source src="/Spider-Man.mp4" type="video/mp4" />
          <source src="/Spider-Man.mp4" type="video/mp4; codecs='avc1.42E01E, mp4a.40.2'" />
          <source src="/Spider-Man.mp4" type="video/mp4; codecs='avc1.4D401E, mp4a.40.2'" />
          {/* Fallback gradient background for browsers that don't support video */}
          <div className="w-full h-full bg-gradient-to-br from-background via-primary/20 to-background" />
        </video>
        
        {/* Fallback gradient background (shown if video fails or is loading) */}
        <div 
          className={`absolute inset-0 w-full h-full bg-gradient-to-br from-background via-primary/20 to-background transition-opacity duration-1000 ${
            videoError || !videoLoaded ? 'opacity-100' : 'opacity-0'
          }`} 
        />
        
        {/* Static image fallback for complete video failure */}
        {videoError && (
          <div className="absolute inset-0 w-full h-full">
            <Image
              src="/placeholder.jpg"
              alt="Hero background"
              fill
              className="object-cover opacity-60"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/20 to-background" />
            
            {/* Animated fallback elements */}
            <motion.div
              className="absolute inset-0"
              animate={{
                background: [
                  "linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))",
                  "linear-gradient(45deg, rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.1))",
                  "linear-gradient(45deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))"
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        )}
        
        {/* Loading indicator */}
        {!videoLoaded && !videoError && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full"
            />
          </div>
        )}
        
        {/* Error message */}
        {videoError && (
          <div className="absolute top-4 left-4 bg-red-500/20 text-red-400 px-3 py-2 rounded-lg text-sm">
            ⚠️ Video failed to load - using fallback background
            <button 
              onClick={() => {
                setVideoError(false)
                setVideoLoaded(false)
                // Try to reload video
                const video = document.querySelector('video')
                if (video) {
                  video.load()
                }
              }}
              className="ml-2 text-primary hover:text-primary/80 underline"
            >
              Retry
            </button>
          </div>
        )}
        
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