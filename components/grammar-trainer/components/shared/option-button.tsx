"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface OptionButtonProps {
  option: string
  selected: boolean
  onClick: () => void
  disabled: boolean
  status?: "idle" | "correct" | "wrong"
}

export function OptionButton({ option, selected, onClick, disabled, status = "idle" }: OptionButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={cn(
        "px-6 py-3 rounded-xl font-semibold text-lg transition-all border-2",
        disabled && "cursor-default",
        // Idle
        status === "idle" && selected && "bg-sky-500 text-white border-sky-500 shadow-lg",
        status === "idle" && !selected && "bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50",
        // Results
        status === "correct" && "bg-emerald-500 text-white border-emerald-500",
        status === "wrong" && "bg-rose-500 text-white border-rose-500",
      )}
    >
      {option}
    </motion.button>
  )
}
