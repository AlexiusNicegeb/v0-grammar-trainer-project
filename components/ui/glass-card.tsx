"use client"

import type React from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  glow?: boolean
  glowColor?: "sky" | "emerald" | "amber" | "rose"
}

export function GlassCard({ children, className, glow = false, glowColor = "sky" }: GlassCardProps) {
  const glowColors = {
    sky: "shadow-sky-600/30 hover:shadow-sky-500/45",
    emerald: "shadow-emerald-600/30 hover:shadow-emerald-500/45",
    amber: "shadow-amber-600/30 hover:shadow-amber-500/45",
    rose: "shadow-rose-600/30 hover:shadow-rose-500/45",
  }

  return (
    <div
      className={cn(
        "relative bg-white/85 backdrop-blur-xl",
        "border border-white/60 rounded-2xl",
        "before:absolute before:inset-0 before:rounded-2xl",
        "before:bg-gradient-to-br before:from-white/60 before:to-transparent",
        "before:pointer-events-none",
        glow && ["shadow-xl transition-shadow duration-300", glowColors[glowColor]],
        className,
      )}
    >
      {children}
    </div>
  )
}
