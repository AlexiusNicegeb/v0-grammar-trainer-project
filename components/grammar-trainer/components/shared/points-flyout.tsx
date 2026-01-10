"use client"

import { motion, AnimatePresence } from "framer-motion"

interface PointsFlyoutProps {
  points: number | null
  trigger: number // changes to trigger new animation
}

export function PointsFlyout({ points, trigger }: PointsFlyoutProps) {
  if (!points) return null

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={trigger}
        initial={{ opacity: 1, y: 0, scale: 1 }}
        animate={{ opacity: 0, y: -60, scale: 1.5 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-1/3 left-1/2 -translate-x-1/2 pointer-events-none text-2xl font-bold text-emerald-500 z-50"
      >
        +{points}
      </motion.div>
    </AnimatePresence>
  )
}
