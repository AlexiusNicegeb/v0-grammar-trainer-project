"use client"

import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

interface OperatorTabProps {
  label: string
  active?: boolean
  progress: number
  total: number
  color: "blue" | "amber" | "rose"
  onClick: () => void
}

export function OperatorTab({ label, active, progress, total, color, onClick }: OperatorTabProps) {
  const isComplete = progress === total && total > 0

  const colorClasses = {
    blue: {
      active: "bg-blue-500 text-white shadow-blue-500/40",
      inactive: "bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200",
    },
    amber: {
      active: "bg-amber-500 text-white shadow-amber-500/40",
      inactive: "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200",
    },
    rose: {
      active: "bg-rose-500 text-white shadow-rose-500/40",
      inactive: "bg-rose-100 text-rose-700 border-rose-200 hover:bg-rose-200",
    },
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap",
        "border transition-all flex-shrink-0 flex items-center gap-2",
        active ? colorClasses[color].active : colorClasses[color].inactive,
        active && "shadow-lg",
      )}
    >
      <span className="capitalize">{label}</span>
      <span className={cn("text-xs px-1.5 py-0.5 rounded-md", active ? "bg-white/20" : "bg-black/10")}>
        {isComplete ? "✓" : `${progress}/${total}`}
      </span>
    </motion.button>
  )
}
