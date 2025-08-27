"use client"

import { useEffect } from "react"

interface KeyboardNavigationProps {
  onRandomHero: () => void
  onSearch: () => void
}

export function KeyboardNavigation({ onRandomHero, onSearch }: KeyboardNavigationProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Random hero shortcut (R key)
      if (event.key === "r" || event.key === "R") {
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          const activeElement = document.activeElement
          if (activeElement?.tagName !== "INPUT" && activeElement?.tagName !== "TEXTAREA") {
            event.preventDefault()
            onRandomHero()
          }
        }
      }

      // Focus search shortcut (/ key)
      if (event.key === "/") {
        if (!event.ctrlKey && !event.metaKey && !event.altKey) {
          const activeElement = document.activeElement
          if (activeElement?.tagName !== "INPUT" && activeElement?.tagName !== "TEXTAREA") {
            event.preventDefault()
            onSearch()
          }
        }
      }

      // Escape to clear search
      if (event.key === "Escape") {
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement
        if (searchInput && document.activeElement === searchInput) {
          searchInput.blur()
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [onRandomHero, onSearch])

  return null
}
