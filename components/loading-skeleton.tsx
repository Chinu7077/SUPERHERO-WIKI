"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

export function LoadingSkeleton() {
  const shimmerVariants = {
    initial: { x: "-100%" },
    animate: {
      x: "100%",
      transition: {
        duration: 1.5,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: i * 0.03,
            type: "spring",
            stiffness: 100,
            damping: 15,
          }}
        >
          <Card className="glass border-border/50 overflow-hidden relative">
            <div className="aspect-[3/4] relative bg-muted/10">
              {/* Shimmer effect */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.div
                  variants={shimmerVariants}
                  initial="initial"
                  animate="animate"
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-accent/10 to-transparent"
                  style={{ width: "100%" }}
                />
              </div>

              {/* Pulsing elements */}
              <div className="absolute top-3 right-3">
                <motion.div
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="w-16 h-6 bg-muted/30 rounded"
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                <motion.div
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
                  className="h-4 bg-muted/40 rounded"
                />
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY }}
                  className="h-3 bg-muted/30 rounded w-2/3"
                />
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
