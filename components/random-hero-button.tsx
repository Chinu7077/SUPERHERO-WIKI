"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Shuffle, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface RandomHeroButtonProps {
  onRandomHero: () => void
  disabled?: boolean
}

export function RandomHeroButton({ onRandomHero, disabled = false }: RandomHeroButtonProps) {
  const [isSpinning, setIsSpinning] = useState(false)

  const handleClick = () => {
    if (disabled || isSpinning) return
    
    setIsSpinning(true)
    onRandomHero()
    
    // Reset spinning state after animation
    setTimeout(() => setIsSpinning(false), 1000)
  }

  const buttonVariants = {
    initial: { scale: 1, rotate: 0 },
    hover: { 
      scale: 1.05, 
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.3, ease: "easeInOut" }
    },
    tap: { scale: 0.95 },
    spinning: { 
      rotate: 360,
      scale: [1, 1.1, 1],
      transition: { duration: 0.8, ease: "easeInOut" }
    }
  }

  const sparkleVariants = {
    initial: { opacity: 0, scale: 0, rotate: 0 },
    animate: { 
      opacity: [0, 1, 0], 
      scale: [0, 1.2, 0],
      rotate: [0, 180, 360],
      transition: { 
        duration: 1.5, 
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <motion.div 
      className="relative"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Button
        onClick={handleClick}
        disabled={disabled || isSpinning}
        className="border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 relative overflow-hidden"
        size="sm"
      >
        <motion.div
          variants={buttonVariants}
          initial="initial"
          animate={isSpinning ? "spinning" : "initial"}
          whileHover="hover"
          whileTap="tap"
          className="flex items-center"
        >
          <Shuffle className="h-4 w-4 mr-2" />
          {isSpinning ? "Spinning..." : "Random Hero"}
        </motion.div>

        {/* Sparkle effects */}
        <AnimatePresence>
          {!isSpinning && (
            <>
              <motion.div
                variants={sparkleVariants}
                initial="initial"
                animate="animate"
                className="absolute -top-1 -right-1"
              >
                <Sparkles className="h-3 w-3 text-primary" />
              </motion.div>
              <motion.div
                variants={sparkleVariants}
                initial="initial"
                animate="animate"
                transition={{ delay: 0.3 }}
                className="absolute -bottom-1 -left-1"
              >
                <Sparkles className="h-3 w-3 text-primary" />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Ripple effect on click */}
        <motion.div
          className="absolute inset-0 bg-primary/20 rounded-md"
          initial={{ scale: 0, opacity: 0 }}
          animate={isSpinning ? { scale: 1.5, opacity: 0 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />

        {/* Web-slinging effects */}
        <AnimatePresence>
          {isSpinning && (
            <>
              <motion.div
                className="absolute -top-2 -right-2 w-2 h-2 bg-primary/60 rounded-full"
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ 
                  opacity: [0, 1, 0], 
                  scale: [0, 1, 0],
                  x: [0, 20, 40],
                  y: [0, -10, -20]
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              />
              <motion.div
                className="absolute -bottom-2 -left-2 w-2 h-2 bg-primary/60 rounded-full"
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ 
                  opacity: [0, 1, 0], 
                  scale: [0, 1, 0],
                  x: [0, -20, -40],
                  y: [0, 10, 20]
                }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              />
            </>
          )}
        </AnimatePresence>
      </Button>
    </motion.div>
  )
}
