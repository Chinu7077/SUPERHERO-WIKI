"use client"

import { motion } from "framer-motion"
import type { Superhero } from "@/types/superhero"

interface PowerStatsProps {
  stats: Superhero["powerstats"]
}

export function PowerStats({ stats }: PowerStatsProps) {
  const statEntries = Object.entries(stats).filter(([_, value]) => value > 0)

  const getStatColor = (value: number) => {
    if (value >= 80) return "bg-green-500"
    if (value >= 60) return "bg-yellow-500"
    if (value >= 40) return "bg-orange-500"
    return "bg-red-500"
  }

  const getStatGlow = (value: number) => {
    if (value >= 80) return "shadow-green-500/50"
    if (value >= 60) return "shadow-yellow-500/50"
    if (value >= 40) return "shadow-orange-500/50"
    return "shadow-red-500/50"
  }

  return (
    <div className="space-y-2">
      {statEntries.map(([stat, value]) => (
        <div key={stat} className="flex items-center gap-3">
          <div className="w-20 text-xs font-medium text-foreground capitalize">{stat}</div>
          <div className="flex-1 relative">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${value}%` }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className={`h-full rounded-full ${getStatColor(value)} ${getStatGlow(value)} shadow-lg`}
              />
            </div>
          </div>
          <div className="w-8 text-xs font-bold text-accent text-right">{value}</div>
        </div>
      ))}
    </div>
  )
}
