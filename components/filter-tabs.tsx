"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface FilterTabsProps {
  publishers: string[]
  activePublisher: string
  activeAlignment: string
  onPublisherChange: (publisher: string) => void
  onAlignmentChange: (alignment: string) => void
}

export function FilterTabs({
  publishers,
  activePublisher,
  activeAlignment,
  onPublisherChange,
  onAlignmentChange,
}: FilterTabsProps) {
  const alignments = [
    { value: "", label: "All", icon: "🌟" },
    { value: "good", label: "Heroes", icon: "🦸‍♂️" },
    { value: "bad", label: "Villains", icon: "🦹‍♂️" },
    { value: "neutral", label: "Anti-Heroes", icon: "⚖️" },
  ]

  const topPublishers = publishers
    .filter((p) => ["Marvel Comics", "DC Comics", "Image Comics", "Dark Horse Comics"].includes(p))
    .concat(publishers.filter((p) => !["Marvel Comics", "DC Comics", "Image Comics", "Dark Horse Comics"].includes(p)))
    .slice(0, 8)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="space-y-6"
    >
      {/* Alignment Filters */}
      <div className="space-y-3">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm font-semibold text-foreground"
        >
          Filter by Type
        </motion.h3>
        <div className="flex flex-wrap gap-2">
          {alignments.map((alignment, index) => (
            <motion.div
              key={alignment.value}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Button
                variant={activeAlignment === alignment.value ? "default" : "outline"}
                size="sm"
                onClick={() => onAlignmentChange(alignment.value)}
                className={cn(
                  "transition-all duration-200",
                  activeAlignment === alignment.value
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border/50 hover:border-primary/50 hover:bg-primary/10"
                )}
              >
                <span className="mr-2">{alignment.icon}</span>
                {alignment.label}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Publisher Filters */}
      <div className="space-y-3">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="text-sm font-semibold text-foreground"
        >
          Filter by Publisher
        </motion.h3>
        <div className="flex flex-wrap gap-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
          >
            <Button
              variant={activePublisher === "" ? "default" : "outline"}
              size="sm"
              onClick={() => onPublisherChange("")}
              className={cn(
                "transition-all duration-200",
                activePublisher === ""
                  ? "bg-primary text-primary-foreground hover:bg-primary/90"
                  : "border-border/50 hover:border-primary/50 hover:bg-primary/10"
              )}
            >
              All Publishers
            </Button>
          </motion.div>
          {topPublishers.map((publisher, index) => (
            <motion.div
              key={publisher}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * (index + 2) }}
            >
              <Button
                variant={activePublisher === publisher ? "default" : "outline"}
                size="sm"
                onClick={() => onPublisherChange(publisher)}
                className={cn(
                  "transition-all duration-200",
                  activePublisher === publisher
                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border/50 hover:border-primary/50 hover:bg-primary/10"
                )}
              >
                {publisher}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Active Filters Summary */}
      <AnimatePresence>
        {(activePublisher || activeAlignment) && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex items-center gap-2 pt-2 border-t border-border/50"
          >
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-muted-foreground"
            >
              Active filters:
            </motion.span>
            <AnimatePresence mode="popLayout">
              {activeAlignment && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  layout
                >
                  <Badge variant="secondary" className="text-xs">
                    {alignments.find((a) => a.value === activeAlignment)?.label}
                  </Badge>
                </motion.div>
              )}
              {activePublisher && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  layout
                >
                  <Badge variant="secondary" className="text-xs">
                    {activePublisher}
                  </Badge>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
