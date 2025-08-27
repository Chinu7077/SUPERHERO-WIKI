"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import type { Superhero } from "@/types/superhero"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface HeroCardProps {
  hero: Superhero
  isHighlighted?: boolean
  onCardClick: (hero: Superhero) => void
}

export function HeroCard({ hero, isHighlighted = false, onCardClick }: HeroCardProps) {
  const [imageError, setImageError] = useState(false)

  const getAlignmentColor = (alignment: string) => {
    switch (alignment.toLowerCase()) {
      case "good":
        return "bg-green-500/20 text-green-400 border-green-500/30"
      case "bad":
        return "bg-red-500/20 text-red-400 border-red-500/30"
      case "neutral":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30"
    }
  }

  const cardVariants = {
    initial: { opacity: 0, y: 20, scale: 0.9, rotateY: -15 },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateY: 0,
      transition: { 
        duration: 0.5, 
        ease: "easeOut",
        type: "spring",
        stiffness: 100
      },
    },
    hover: {
      y: -12,
      scale: 1.03,
      rotateY: 5,
      rotateX: 2,
      transition: { 
        duration: 0.3, 
        ease: "easeOut",
        type: "spring",
        stiffness: 300
      },
    },
    highlighted: {
      scale: 1.05,
      rotateY: 0,
      rotateX: 0,
      y: -8,
      transition: { 
        duration: 0.6, 
        ease: "easeOut",
        type: "spring",
        stiffness: 200
      },
    },
  }

  const imageVariants = {
    initial: { scale: 1 },
    hover: { 
      scale: 1.15,
      transition: { duration: 0.4, ease: "easeOut" }
    }
  }

  const badgeVariants = {
    initial: { scale: 0.8, opacity: 0.7 },
    animate: { 
      scale: 1, 
      opacity: 1,
      transition: { duration: 0.3, delay: 0.2 }
    },
    hover: { 
      scale: 1.1,
      transition: { duration: 0.2 }
    }
  }

  const floatingAnimation = {
    y: [0, -5, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }

  const handleCardClick = () => {
    onCardClick(hero)
  }

  return (
    <motion.div
      variants={cardVariants}
      initial="initial"
      animate={isHighlighted ? "highlighted" : "animate"}
      whileHover="hover"
      layout
      data-hero-id={hero.id}
      className="group"
    >
      <Card
        className={cn(
          "group relative overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50",
          "border-border/50 backdrop-blur-md",
          "hover:shadow-lg transition-all duration-500",
          isHighlighted && "ring-2 ring-primary/50 shadow-xl",
        )}
        onClick={handleCardClick}
        tabIndex={0}
        role="button"
        aria-label={`${hero.name} - ${hero.biography.publisher || "Unknown Publisher"}`}
      >
        {/* Hero Image and Basic Info */}
        <div className="relative">
          <div className="aspect-[3/4] relative overflow-hidden">
            {!imageError ? (
              <motion.div
                variants={imageVariants}
                initial="initial"
                whileHover="hover"
                className="w-full h-full"
              >
                <Image
                  src={hero.images.md || "/placeholder.svg"}
                  alt={hero.name}
                  fill
                  className="object-cover transition-all duration-500"
                  onError={() => setImageError(true)}
                />
              </motion.div>
            ) : (
              <motion.div 
                className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/20 flex items-center justify-center"
                animate={floatingAnimation}
              >
                <div className="text-center">
                  <div className="text-4xl font-black text-primary/60 mb-2">{hero.name.charAt(0)}</div>
                  <p className="text-xs text-muted-foreground">No Image</p>
                </div>
              </motion.div>
            )}

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Alignment Badge */}
            <motion.div 
              className="absolute top-2 sm:top-3 right-2 sm:right-3"
              variants={badgeVariants}
              initial="initial"
              animate="animate"
              whileHover="hover"
            >
              <Badge
                variant="outline"
                className={cn("text-xs font-medium", getAlignmentColor(hero.biography.alignment))}
              >
                {hero.biography.alignment}
              </Badge>
            </motion.div>
          </div>

          {/* Hero Name and Publisher */}
          <motion.div 
            className="absolute bottom-0 left-0 right-0 p-2 sm:p-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <motion.h3 
              className="font-bold text-sm sm:text-lg text-white mb-1 line-clamp-2" 
              layoutId={`hero-name-${hero.id}`}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              {hero.name}
            </motion.h3>
            <motion.p 
              className="text-xs sm:text-sm text-gray-300 line-clamp-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.3 }}
            >
              {hero.biography.publisher || "Unknown Publisher"}
            </motion.p>
          </motion.div>
        </div>

        {/* Click indicator */}
        <div className="absolute bottom-1 sm:bottom-2 right-1 sm:right-2">
          <motion.div
            className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center"
            whileHover={{ scale: 1.2 }}
          >
            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </motion.div>
        </div>

        {/* Floating particles effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <motion.div
            className="absolute top-1/4 left-1/4 w-1 h-1 bg-primary/30 rounded-full"
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute top-3/4 right-1/4 w-1 h-1 bg-primary/20 rounded-full"
            animate={{
              y: [0, -15, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5
            }}
          />
        </motion.div>
      </Card>
    </motion.div>
  )
}
