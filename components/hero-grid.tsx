"use client"

import { motion, AnimatePresence } from "framer-motion"
import type { Superhero } from "@/types/superhero"
import { HeroCard } from "@/components/hero-card"

interface HeroGridProps {
  heroes: Superhero[]
  randomHero?: Superhero | null
  onCardClick: (hero: Superhero) => void
}

export function HeroGrid({ heroes, randomHero, onCardClick }: HeroGridProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 30,
      scale: 0.9,
      rotateX: -15,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  }

  if (heroes.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="text-6xl mb-4"
        >
          🦸‍♂️
        </motion.div>
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl font-semibold mb-2"
        >
          No Heroes Found
        </motion.h3>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground"
        >
          Try adjusting your search or filter criteria
        </motion.p>
      </motion.div>
    )
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6 px-2 sm:px-0"
      style={{ perspective: "1000px" }}
    >
      <AnimatePresence mode="popLayout">
        {heroes.map((hero, index) => (
          <motion.div
            key={hero.id}
            variants={itemVariants}
            layout
            layoutId={`hero-${hero.id}`}
            custom={index}
            exit={{
              opacity: 0,
              scale: 0.8,
              y: -20,
              transition: { duration: 0.2 },
            }}
          >
            <HeroCard 
              hero={hero} 
              isHighlighted={randomHero?.id === hero.id} 
              onCardClick={onCardClick}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  )
}
