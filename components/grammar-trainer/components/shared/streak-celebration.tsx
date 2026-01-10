"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { GlassCard } from "@/components/ui/glass-card"

interface StreakCelebrationProps {
  streak: number
}

export function StreakCelebration({ streak }: StreakCelebrationProps) {
  const [show, setShow] = useState(false)
  const milestones = [3, 5, 10, 15, 20]
  const isMilestone = milestones.includes(streak)

  useEffect(() => {
    if (isMilestone) {
      setShow(true)
      const timer = setTimeout(() => setShow(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [streak, isMilestone])

  if (!show) return null

  const getMessage = () => {
    if (streak >= 20) return "LEGENDÄR!"
    if (streak >= 15) return "UNAUFHALTSAM!"
    if (streak >= 10) return "On Fire!"
    if (streak >= 5) return "Super Streak!"
    return "Gut dabei!"
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.8 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: -50, opacity: 0, scale: 0.8 }}
        className="fixed bottom-32 left-1/2 -translate-x-1/2 z-50"
      >
        <GlassCard glow glowColor="amber" className="px-6 py-4">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, -10, 10, 0],
              }}
              transition={{ duration: 0.4, repeat: 3 }}
              className="relative"
            >
              <span
                className="text-4xl drop-shadow-lg"
                style={{ filter: "drop-shadow(0 0 8px rgba(251, 146, 60, 0.6))" }}
              >
                {streak >= 10 ? "🔥🔥🔥" : streak >= 5 ? "🔥🔥" : "🔥"}
              </span>
            </motion.div>

            <div className="text-left">
              <motion.p
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent"
              >
                {streak}x STREAK!
              </motion.p>
              <motion.p
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm text-amber-600/80"
              >
                {getMessage()}
              </motion.p>
            </div>
          </div>
        </GlassCard>

        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos((i * Math.PI) / 4) * 80,
              y: Math.sin((i * Math.PI) / 4) * 80 - 20,
              opacity: 0,
              scale: 0,
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full bg-amber-400"
          />
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
