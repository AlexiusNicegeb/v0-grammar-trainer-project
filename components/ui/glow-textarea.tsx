"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type React from "react"

interface GlowTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export function GlowTextarea({ className, error, ...props }: GlowTextareaProps) {
  return (
    <div className="relative group">
      {/* Glow Border on Focus - Sky Blue */}
      <div
        className={cn(
          "absolute -inset-0.5 rounded-xl opacity-0 group-focus-within:opacity-100 transition-opacity blur",
          error ? "bg-gradient-to-r from-rose-400 to-red-500" : "bg-gradient-to-r from-sky-400 to-blue-500",
        )}
      />

      <textarea
        className={cn(
          "relative w-full px-4 py-3 rounded-xl",
          "bg-white/80 backdrop-blur-sm",
          "border border-slate-200 focus:border-sky-400",
          "text-slate-800 placeholder-slate-400",
          "focus:outline-none focus:ring-2 focus:ring-sky-500/20",
          "transition-all duration-300 resize-none",
          error && "border-rose-400 focus:border-rose-400 focus:ring-rose-500/20",
          className,
        )}
        {...props}
      />

      {/* Subtle scanning line */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400 to-transparent rounded-full"
        initial={{ width: 0, x: 0 }}
        animate={{ width: "30%", x: ["0%", "100%", "0%"] }}
        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
      />
    </div>
  )
}
