"use client"

import { motion, AnimatePresence } from "framer-motion"
import { X, Heart, Share2, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PowerStats } from "@/components/power-stats"
import type { Superhero } from "@/types/superhero"
import Image from "next/image"

interface HeroDetailModalProps {
  hero: Superhero | null
  isOpen: boolean
  onClose: () => void
  isRandomHero?: boolean
}

export function HeroDetailModal({ hero, isOpen, onClose, isRandomHero = false }: HeroDetailModalProps) {
  if (!hero) return null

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

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 50 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { 
        type: "spring", 
        stiffness: isRandomHero ? 200 : 300, 
        damping: 30,
        duration: isRandomHero ? 0.8 : 0.5
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      y: 50,
      transition: { duration: 0.3 }
    }
  }

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { 
        duration: isRandomHero ? 0.5 : 0.3 
      } 
    },
    exit: { opacity: 0, transition: { duration: 0.2 } }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={onClose}
        >
          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card rounded-xl shadow-2xl border border-border/50"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Web-slinging effects for random hero */}
            {isRandomHero && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
                <motion.div
                  className="absolute top-0 left-1/2 w-0.5 h-8 bg-primary/40 origin-top"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute top-0 right-1/4 w-0.5 h-6 bg-primary/30 origin-top"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: [0, 1, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                />
                <motion.div
                  className="absolute top-0 left-1/4 w-0.5 h-6 bg-primary/30 origin-top"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: [0, 1, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                />
              </div>
            )}
            {/* Close Button */}
            <Button
              onClick={onClose}
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4 z-10 rounded-full w-10 h-10 p-0 bg-black/20 hover:bg-black/40 text-white"
            >
              <X className="w-5 h-5" />
            </Button>

            {/* Hero Image Header */}
            <div className="relative h-64 md:h-80 overflow-hidden rounded-t-xl">
              <Image
                src={hero.images.md || "/placeholder.svg"}
                alt={hero.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              {/* Random Hero Badge */}
              {isRandomHero && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, rotate: -180 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ 
                    delay: 0.5, 
                    type: "spring", 
                    stiffness: 300,
                    damping: 15
                  }}
                  className="absolute top-4 left-4"
                >
                  <Badge
                    variant="default"
                    className="bg-primary text-primary-foreground animate-pulse shadow-lg"
                  >
                    🎲 Random Hero
                  </Badge>
                </motion.div>
              )}
              
              {/* Alignment Badge */}
              <div className="absolute top-4 right-4">
                <Badge
                  variant="outline"
                  className={cn("text-sm font-medium", getAlignmentColor(hero.biography.alignment))}
                >
                  {hero.biography.alignment}
                </Badge>
              </div>

              {/* Hero Name */}
              <div className="absolute bottom-4 left-4 right-4">
                <motion.h2 
                  className="text-3xl md:text-4xl font-black text-white mb-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: isRandomHero ? 0.3 : 0.1 }}
                >
                  {hero.name}
                  {isRandomHero && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8, type: "spring" }}
                      className="inline-block ml-3 text-2xl"
                    >
                      🎯
                    </motion.span>
                  )}
                </motion.h2>
                <motion.p 
                  className="text-lg text-gray-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: isRandomHero ? 0.4 : 0.2 }}
                >
                  {hero.biography.publisher || "Unknown Publisher"}
                </motion.p>
              </div>
            </div>

            {/* Hero Content */}
            <div className="p-6 space-y-6">
              {/* Biography Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Biography
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  {hero.biography.fullName && (
                    <div>
                      <span className="font-semibold text-foreground">Full Name:</span>
                      <p className="text-muted-foreground">{hero.biography.fullName}</p>
                    </div>
                  )}
                  {hero.biography.placeOfBirth && hero.biography.placeOfBirth !== "-" && (
                    <div>
                      <span className="font-semibold text-foreground">Birthplace:</span>
                      <p className="text-muted-foreground">{hero.biography.placeOfBirth}</p>
                    </div>
                  )}
                  {hero.biography.firstAppearance && hero.biography.firstAppearance !== "-" && (
                    <div>
                      <span className="font-semibold text-foreground">First Appearance:</span>
                      <p className="text-muted-foreground">{hero.biography.firstAppearance}</p>
                    </div>
                  )}
                  {hero.biography.alterEgos && hero.biography.alterEgos !== "-" && (
                    <div>
                      <span className="font-semibold text-foreground">Alter Egos:</span>
                      <p className="text-muted-foreground">{hero.biography.alterEgos}</p>
                    </div>
                  )}
                </div>
              </motion.div>

              {/* Power Stats Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <h3 className="text-xl font-bold text-primary">Power Stats</h3>
                <PowerStats stats={hero.powerstats} />
              </motion.div>

              {/* Physical Stats Section */}
              {(hero.appearance.height[1] !== "0 cm" || hero.appearance.weight[1] !== "0 kg") && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-bold text-primary">Physical Characteristics</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {hero.appearance.height[1] !== "0 cm" && (
                      <div>
                        <span className="font-semibold text-foreground">Height:</span>
                        <p className="text-muted-foreground">{hero.appearance.height[1]}</p>
                      </div>
                    )}
                    {hero.appearance.weight[1] !== "0 kg" && (
                      <div>
                        <span className="font-semibold text-foreground">Weight:</span>
                        <p className="text-muted-foreground">{hero.appearance.weight[1]}</p>
                      </div>
                    )}
                    {hero.appearance.eyeColor && hero.appearance.eyeColor !== "-" && (
                      <div>
                        <span className="font-semibold text-foreground">Eye Color:</span>
                        <p className="text-muted-foreground">{hero.appearance.eyeColor}</p>
                      </div>
                    )}
                    {hero.appearance.hairColor && hero.appearance.hairColor !== "-" && (
                      <div>
                        <span className="font-semibold text-foreground">Hair Color:</span>
                        <p className="text-muted-foreground">{hero.appearance.hairColor}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Work Section */}
              {hero.work && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-bold text-primary">Work Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    {hero.work.occupation && hero.work.occupation !== "-" && (
                      <div>
                        <span className="font-semibold text-foreground">Occupation:</span>
                        <p className="text-muted-foreground">{hero.work.occupation}</p>
                      </div>
                    )}
                    {hero.work.base && hero.work.base !== "-" && (
                      <div>
                        <span className="font-semibold text-foreground">Base:</span>
                        <p className="text-muted-foreground">{hero.work.base}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-3 pt-4 border-t border-border/50"
              >
                <Button className="flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Add to Favorites
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Share2 className="w-4 h-4" />
                  Share Hero
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
} 