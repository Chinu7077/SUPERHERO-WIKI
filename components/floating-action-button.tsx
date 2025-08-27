"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shuffle, Search, Filter, Keyboard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

interface FloatingActionButtonProps {
  onRandomHero: () => void
  onFocusSearch: () => void
  onShowKeyboardShortcuts: () => void
}

export function FloatingActionButton({
  onRandomHero,
  onFocusSearch,
  onShowKeyboardShortcuts,
}: FloatingActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    {
      icon: Shuffle,
      label: "Random Hero",
      action: onRandomHero,
      shortcut: "R",
    },
    {
      icon: Search,
      label: "Focus Search",
      action: onFocusSearch,
      shortcut: "/",
    },
    {
      icon: Keyboard,
      label: "Shortcuts",
      action: onShowKeyboardShortcuts,
      shortcut: "?",
    },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-16 right-0 space-y-2"
          >
            {actions.map((action, index) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass border-border/50 p-2 flex items-center gap-3 min-w-[160px]">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      action.action()
                      setIsOpen(false)
                    }}
                    className="flex-1 justify-start gap-2 hover:bg-accent/20"
                  >
                    <action.icon className="h-4 w-4" />
                    {action.label}
                  </Button>
                  <kbd className="px-2 py-1 text-xs bg-muted/50 rounded border border-border/50">{action.shortcut}</kbd>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{ rotate: isOpen ? 45 : 0 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <Button
          size="lg"
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Filter className="h-6 w-6" />
        </Button>
      </motion.div>
    </div>
  )
}
