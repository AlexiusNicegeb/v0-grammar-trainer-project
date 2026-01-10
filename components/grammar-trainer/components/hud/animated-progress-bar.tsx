"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface AnimatedProgressBarProps {
  progress: number
  isMastery?: boolean
}

export function AnimatedProgressBar({ progress, isMastery = false }: AnimatedProgressBarProps) {
  return (
    <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={cn(
          "h-full rounded-full relative",
          isMastery
            ? "bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400"
            : "bg-gradient-to-r from-sky-400 via-blue-500 to-sky-400",
        )}
        style={{ backgroundSize: "200% 100%" }}
      >
        {/* Shimmer Effect */}
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12"
        />
      </motion.div>

      {/* Milestone Markers */}
      <div className="absolute top-0 left-[30%] w-0.5 h-full bg-slate-300/50" />
      <div className="absolute top-0 left-[60%] w-0.5 h-full bg-slate-300/50" />
      <div className="absolute top-0 left-[90%] w-0.5 h-full bg-amber-400/50" title="Meisterschaft" />
    </div>
  )
}
