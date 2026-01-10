"use client"

import type React from "react"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface BouncyButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary" | "success" | "danger"
  disabled?: boolean
  className?: string
  type?: "button" | "submit"
}

const variants = {
  primary:
    "bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-orange-200",
  secondary: "bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 shadow-slate-100",
  success:
    "bg-gradient-to-r from-emerald-500 to-green-500 text-white hover:from-emerald-600 hover:to-green-600 shadow-emerald-200",
  danger: "bg-gradient-to-r from-rose-500 to-red-500 text-white hover:from-rose-600 hover:to-red-600 shadow-rose-200",
}

export function BouncyButton({
  children,
  onClick,
  variant = "primary",
  disabled,
  className,
  type = "button",
}: BouncyButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={cn(
        "px-6 py-3 rounded-xl font-semibold transition-all shadow-lg flex items-center justify-center gap-2",
        variants[variant],
        disabled && "opacity-50 cursor-not-allowed",
        className,
      )}
    >
      {children}
    </motion.button>
  )
}
