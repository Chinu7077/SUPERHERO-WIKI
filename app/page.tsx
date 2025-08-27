"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { Superhero } from "@/types/superhero"
import { fetchAllSuperheroes, filterSuperheroes, getRandomSuperhero, getUniquePublishers } from "@/lib/api"
import { SearchBar } from "@/components/search-bar"
import { FilterTabs } from "@/components/filter-tabs"
import { HeroGrid } from "@/components/hero-grid"
import { RandomHeroButton } from "@/components/random-hero-button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { ErrorBoundary } from "@/components/error-boundary"
import { KeyboardNavigation } from "@/components/keyboard-navigation"
import { FloatingActionButton } from "@/components/floating-action-button"
import { KeyboardShortcutsModal } from "@/components/keyboard-shortcuts-modal"
import { AnimatedBackground } from "@/components/animated-background"
import { HeroHeader } from "@/components/hero-header"
import { HeroDetailModal } from "@/components/hero-detail-modal"
import { Pagination } from "@/components/pagination"

const HEROES_PER_PAGE = 50

export default function HomePage() {
  const [heroes, setHeroes] = useState<Superhero[]>([])
  const [filteredHeroes, setFilteredHeroes] = useState<Superhero[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState({
    search: "",
    publisher: "",
    alignment: "",
  })
  const [publishers, setPublishers] = useState<string[]>([])
  const [randomHero, setRandomHero] = useState<Superhero | null>(null)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [selectedHero, setSelectedHero] = useState<Superhero | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const searchInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    async function loadHeroes() {
      try {
        setLoading(true)
        setError(null)
        const data = await fetchAllSuperheroes()
        if (data.length === 0) {
          throw new Error("No superhero data received")
        }
        setHeroes(data)
        setFilteredHeroes(data)
        setPublishers(getUniquePublishers(data))
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load superheroes")
      } finally {
        setLoading(false)
      }
    }
    loadHeroes()
  }, [])

  useEffect(() => {
    const filtered = filterSuperheroes(heroes, filters)
    setFilteredHeroes(filtered)
    setCurrentPage(1)
  }, [heroes, filters])

  // Handle scroll to show/hide header
  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleRandomHero = () => {
    if (heroes.length === 0) return
    
    const random = getRandomSuperhero(heroes)
    setRandomHero(random)

    // Open the random hero in the modal
    if (random) {
      setSelectedHero(random)
      setIsModalOpen(true)
      
      // Clear the random hero highlight after opening modal
      setTimeout(() => setRandomHero(null), 1000)
    }
  }

  const handleCardClick = (hero: Superhero) => {
    setSelectedHero(hero)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedHero(null)
  }

  const handleFocusSearch = () => {
    const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement
    if (searchInput) {
      searchInput.focus()
    }
  }

  const totalPages = Math.ceil(filteredHeroes.length / HEROES_PER_PAGE)
  const startIndex = (currentPage - 1) * HEROES_PER_PAGE
  const endIndex = startIndex + HEROES_PER_PAGE
  const paginatedHeroes = filteredHeroes.slice(startIndex, endIndex)

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    // Scroll to the main content area instead of the top
    const mainElement = document.querySelector('main')
    if (mainElement) {
      mainElement.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <AnimatedBackground />
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="text-center"
        >
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="text-6xl mb-4"
          >
            ⚠️
          </motion.div>
          <h2 className="text-2xl font-bold mb-2">Failed to Load Heroes</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            Try Again
          </motion.button>
        </motion.div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <AnimatedBackground />
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/80"
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-3xl font-black font-[family-name:var(--font-montserrat)] text-foreground"
              >
                Superhero <span className="text-primary">Wiki</span>
              </motion.h1>
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="w-8 h-8 bg-muted/20 rounded animate-pulse"
                />
                <motion.div
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY }}
                  className="w-8 h-8 bg-muted/20 rounded animate-pulse"
                />
              </div>
            </div>
          </div>
        </motion.header>

        <main className="container mx-auto px-4 py-8">
          <div className="space-y-8">
            <div className="max-w-2xl mx-auto">
              <motion.div
                animate={{ opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="h-12 bg-muted/20 rounded-lg animate-pulse"
              />
            </div>
            <LoadingSkeleton />
          </div>
        </main>
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-background relative">
        <AnimatedBackground />
        <KeyboardNavigation onRandomHero={handleRandomHero} onSearch={handleFocusSearch} />

        {/* Hero Header with Video Background */}
        <HeroHeader onSearchFocus={handleFocusSearch} onRandomHero={handleRandomHero} />

        {/* Sticky Navigation Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="sticky top-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/80"
        >
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.02 }}
                className="text-3xl font-black font-[family-name:var(--font-montserrat)] text-foreground cursor-default"
              >
                Superhero <span className="text-primary">Wiki</span>
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4"
              >
                <RandomHeroButton onRandomHero={handleRandomHero} disabled={heroes.length === 0} />
                <ThemeToggle />
              </motion.div>
            </div>
          </div>
        </motion.header>

        <main className="container mx-auto px-2 sm:px-4 py-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <SearchBar value={filters.search} onChange={(search) => setFilters((prev) => ({ ...prev, search }))} />
              <FilterTabs
                publishers={publishers}
                activePublisher={filters.publisher}
                activeAlignment={filters.alignment}
                onPublisherChange={(publisher) => setFilters((prev) => ({ ...prev, publisher }))}
                onAlignmentChange={(alignment) => setFilters((prev) => ({ ...prev, alignment }))}
              />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <motion.p
                key={`${filteredHeroes.length}-${heroes.length}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-muted-foreground"
              >
                Showing{" "}
                <motion.span
                  key={filteredHeroes.length}
                  initial={{ scale: 1.2, color: "rgb(74, 144, 226)" }}
                  animate={{ scale: 1, color: "inherit" }}
                  transition={{ duration: 0.3 }}
                  className="font-semibold"
                >
                  {startIndex + 1}-{Math.min(endIndex, filteredHeroes.length)}
                </motion.span>{" "}
                of {filteredHeroes.length} superheroes
                {totalPages > 1 && (
                  <span className="ml-2 text-xs">
                    (Page {currentPage} of {totalPages})
                  </span>
                )}
              </motion.p>
            </motion.div>

            <AnimatePresence mode="wait">
              <HeroGrid
                key={`${filters.search}-${filters.publisher}-${filters.alignment}-${currentPage}`}
                heroes={paginatedHeroes}
                randomHero={randomHero}
                onCardClick={handleCardClick}
              />
            </AnimatePresence>

            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
          </motion.div>
        </main>

        {/* Hero Detail Modal */}
        <HeroDetailModal
          hero={selectedHero}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          isRandomHero={randomHero?.id === selectedHero?.id}
        />

        <FloatingActionButton
          onRandomHero={handleRandomHero}
          onFocusSearch={handleFocusSearch}
          onShowKeyboardShortcuts={() => setShowShortcuts(true)}
        />

        <KeyboardShortcutsModal isOpen={showShortcuts} onClose={() => setShowShortcuts(false)} />
      </div>
    </ErrorBoundary>
  )
}
