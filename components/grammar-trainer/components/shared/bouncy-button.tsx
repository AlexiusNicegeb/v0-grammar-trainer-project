"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface BouncyButtonProps {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  variant?: "primary" | "secondary" | "success"
  className?: string
}

export function BouncyButton({ children, onClick, disabled, variant = "primary", className }: BouncyButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.05, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={cn(
        "relative px-6 py-3 rounded-xl font-semibold transition-all overflow-hidden",
        variant === "primary" && [
          "bg-gradient-to-r from-sky-500 to-blue-600 text-white",
          "shadow-lg shadow-sky-500/30 hover:shadow-sky-400/50",
        ],
        variant === "success" && [
          "bg-gradient-to-r from-emerald-500 to-green-600 text-white",
          "shadow-lg shadow-emerald-500/30 hover:shadow-emerald-400/50",
        ],
        variant === "secondary" && [
          "bg-white/80 backdrop-blur-sm border-2 border-slate-200 text-slate-700",
          "hover:border-sky-300 hover:shadow-lg hover:shadow-sky-500/10",
        ],
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      {/* Shimmer Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
        initial={{ x: "-100%" }}
        whileHover={{ x: "200%" }}
        transition={{ duration: 0.6 }}
      />
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
