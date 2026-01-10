"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface WordButtonProps {
  word: string
  selected?: boolean
  correct?: boolean | null // null = nicht geprüft, true = richtig, false = falsch
  missing?: boolean // hätte ausgewählt werden sollen
  disabled?: boolean
  onClick: () => void
}

export function WordButton({ word, selected, correct, missing, disabled, onClick }: WordButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      animate={
        correct === true
          ? { scale: [1, 1.15, 1] }
          : correct === false
            ? { x: [-5, 5, -5, 5, 0] }
            : missing
              ? { scale: [1, 1.1, 1] }
              : {}
      }
      transition={{ duration: 0.3 }}
      className={cn(
        "px-4 py-2 rounded-xl font-medium transition-all shadow-sm text-base",
        disabled && "cursor-not-allowed",
        // Vor Prüfung
        correct === null && selected && "bg-sky-500 text-white shadow-sky-200 shadow-md",
        correct === null &&
          !selected &&
          !disabled &&
          "bg-white border border-slate-200 hover:bg-sky-50 hover:border-sky-200 text-slate-700",
        correct === null && !selected && disabled && "bg-white/50 border border-slate-100 text-slate-400",
        // Nach Prüfung
        correct === true && "bg-emerald-500 text-white shadow-emerald-200 shadow-md",
        correct === false && "bg-rose-500 text-white shadow-rose-200 shadow-md",
        missing && "bg-orange-500 text-white shadow-orange-200 shadow-md animate-pulse",
      )}
    >
      {word}
    </motion.button>
  )
}
