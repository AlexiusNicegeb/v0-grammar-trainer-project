"use client"

import { motion } from "framer-motion"

interface ProgressBarProps {
  progress: number // 0-100
  color?: "sky" | "emerald" | "amber" | "rose"
  size?: "sm" | "md" | "lg"
  showLabel?: boolean
  animate?: boolean
  className?: string
}

const colorMap = {
  sky: "from-sky-500 to-blue-600",
  emerald: "from-emerald-500 to-green-600",
  amber: "from-amber-500 to-orange-500",
  rose: "from-rose-500 to-pink-600",
}

const shadowMap = {
  sky: "shadow-sky-500/40",
  emerald: "shadow-emerald-500/40",
  amber: "shadow-amber-500/40",
  rose: "shadow-rose-500/40",
}

const sizeMap = {
  sm: "h-2",
  md: "h-3",
  lg: "h-4",
}

export function ProgressBar({
  progress,
  color = "sky",
  size = "md",
  showLabel = false,
  animate = true,
  className = "",
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress))

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between text-sm text-slate-600 mb-2">
          <span>Fortschritt</span>
          <span className="font-semibold">{clampedProgress}%</span>
        </div>
      )}
      <div className={`${sizeMap[size]} bg-slate-200 rounded-full overflow-hidden`}>
        <motion.div
          initial={animate ? { width: 0 } : { width: `${clampedProgress}%` }}
          animate={{ width: `${clampedProgress}%` }}
          transition={animate ? { delay: 0.2, duration: 0.8, ease: "easeOut" } : { duration: 0 }}
          className={`h-full bg-gradient-to-r ${colorMap[color]} rounded-full shadow-lg ${shadowMap[color]}`}
        />
      </div>
    </div>
  )
}
