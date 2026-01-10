"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type React from "react"

interface GlowButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "success" | "ghost"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  className?: string
}

export function GlowButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className,
}: GlowButtonProps) {
  const variants = {
    primary: [
      "bg-gradient-to-r from-sky-500 to-blue-600",
      "hover:from-sky-400 hover:to-blue-500",
      "shadow-lg shadow-sky-500/30 hover:shadow-sky-400/50",
      "text-white",
    ],
    success: [
      "bg-gradient-to-r from-emerald-500 to-green-600",
      "hover:from-emerald-400 hover:to-green-500",
      "shadow-lg shadow-emerald-500/30 hover:shadow-emerald-400/50",
      "text-white",
    ],
    ghost: [
      "bg-white/50 backdrop-blur-sm",
      "border border-slate-200 hover:border-sky-300",
      "hover:bg-white/80",
      "text-slate-700",
    ],
  }

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  }

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative font-semibold rounded-xl transition-all duration-300",
        "overflow-hidden",
        variants[variant],
        sizes[size],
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

      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </motion.button>
  )
}
