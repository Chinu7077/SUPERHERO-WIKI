"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, X, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false)

  return (
    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="relative max-w-2xl mx-auto">
      <motion.div
        animate={{
          scale: isFocused ? 1.02 : 1,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="relative"
      >
        {/* Animated search icon */}
        <motion.div
          className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"
          animate={{
            scale: isFocused ? 1.1 : 1,
            color: isFocused ? "rgb(74, 144, 226)" : "rgb(156, 163, 175)",
          }}
          transition={{ duration: 0.2 }}
        >
          <Search className="h-5 w-5" />
        </motion.div>

        {/* Sparkle effects when focused */}
        <AnimatePresence>
          {isFocused && (
            <>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ delay: 0.1 }}
                className="absolute top-2 right-16 text-primary/60"
              >
                <Sparkles className="h-3 w-3" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ delay: 0.2 }}
                className="absolute bottom-2 left-16 text-primary/40"
              >
                <Sparkles className="h-2 w-2" />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <Input
          type="text"
          placeholder="Search superheroes by name..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="pl-12 pr-12 h-12 text-lg border border-border/50 focus:border-primary/50 focus:ring-primary/20 transition-all duration-300"
        />

        {/* Enhanced clear button */}
        <AnimatePresence>
          {value && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: 10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: 10 }}
              className="absolute inset-y-0 right-0 pr-2 flex items-center"
            >
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onChange("")}
                className="h-8 w-8 p-0 hover:bg-primary/20 hover:scale-110 transition-all duration-200"
              >
                <X className="h-4 w-4" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Search suggestions indicator */}
      <AnimatePresence>
        {value && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 text-center"
          >
            <p className="text-xs text-muted-foreground">
              Press <kbd className="px-1 py-0.5 bg-muted/50 rounded text-xs">Enter</kbd> to search
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
