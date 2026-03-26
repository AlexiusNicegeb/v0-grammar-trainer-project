"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface CyberButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary" | "success" | "ghost"
  size?: "sm" | "md" | "lg"
  disabled?: boolean
  className?: string
}

export function CyberButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className,
}: CyberButtonProps) {
  const variants = {
    primary: [
      "bg-gradient-to-r from-cyan-500 to-blue-600",
      "hover:from-cyan-400 hover:to-blue-500",
      "shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50",
      "text-white",
    ],
    secondary: [
      "bg-gradient-to-r from-purple-500 to-pink-600",
      "hover:from-purple-400 hover:to-pink-500",
      "shadow-lg shadow-purple-500/30 hover:shadow-purple-400/50",
      "text-white",
    ],
    success: [
      "bg-gradient-to-r from-emerald-500 to-green-600",
      "hover:from-emerald-400 hover:to-green-500",
      "shadow-lg shadow-emerald-500/30 hover:shadow-emerald-400/50",
      "text-white",
    ],
    ghost: [
      "bg-white/10 backdrop-blur-sm",
      "border border-white/30 hover:border-white/50",
      "hover:bg-white/20",
      "text-white",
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
