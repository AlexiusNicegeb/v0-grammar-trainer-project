"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface WordButtonProps {
  word: string
  selected: boolean
  onClick: () => void
  disabled: boolean
  showComma?: boolean
  status?: "idle" | "correct" | "wrong" | "missing"
}

export function WordButton({ word, selected, onClick, disabled, showComma = false, status = "idle" }: WordButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      animate={status === "correct" ? { scale: [1, 1.1, 1] } : status === "wrong" ? { x: [-4, 4, -4, 4, 0] } : {}}
      className={cn(
        "relative px-4 py-2 rounded-xl font-medium transition-all duration-300",
        "border-2 overflow-hidden backdrop-blur-sm",
        disabled && "cursor-default",

        // Idle - not selected
        status === "idle" &&
          !selected && [
            "bg-white/80",
            "border-slate-200 hover:border-sky-400",
            "text-slate-700 hover:text-sky-600",
            "hover:shadow-lg hover:shadow-sky-500/20",
          ],

        // Idle - selected (sky blue with glow)
        status === "idle" &&
          selected && ["bg-sky-50/80", "border-sky-400", "text-sky-700", "shadow-lg shadow-sky-500/30"],

        // Correct (emerald with glow)
        status === "correct" && [
          "bg-emerald-50/80",
          "border-emerald-400",
          "text-emerald-700",
          "shadow-lg shadow-emerald-500/30",
        ],

        // Wrong (rose with glow)
        status === "wrong" && ["bg-rose-50/80", "border-rose-400", "text-rose-700", "shadow-lg shadow-rose-500/30"],

        // Missing (amber with pulse)
        status === "missing" && [
          "bg-amber-50/80",
          "border-amber-400",
          "text-amber-700",
          "shadow-lg shadow-amber-500/30",
          "animate-pulse",
        ],
      )}
    >
      {selected && status === "idle" && (
        <motion.div
          className="absolute inset-0 rounded-xl pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            boxShadow: "0 0 20px rgba(14, 165, 233, 0.4), inset 0 0 15px rgba(14, 165, 233, 0.1)",
          }}
        />
      )}

      {selected && status === "idle" && (
        <motion.div
          className="absolute inset-0 rounded-xl border-2 border-sky-400 pointer-events-none"
          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        />
      )}

      <span className="relative z-10">
        {word}
        {showComma && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="ml-0.5 text-lg">
            ,
          </motion.span>
        )}
      </span>
    </motion.button>
  )
}
