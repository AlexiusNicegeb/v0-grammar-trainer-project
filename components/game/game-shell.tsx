"use client"

import type React from "react"

import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

export type AccentColor = "green" | "blue" | "orange" | "purple" | "emerald"

interface GameShellProps {
  title: string
  subtitle: string
  accentColor: AccentColor
  children: React.ReactNode
  onBack: () => void
}

const colorClasses: Record<AccentColor, { bg1: string; bg2: string; title: string }> = {
  green: {
    bg1: "bg-green-300/20",
    bg2: "bg-emerald-200/15",
    title: "from-green-500 to-emerald-600",
  },
  blue: {
    bg1: "bg-blue-300/20",
    bg2: "bg-indigo-200/15",
    title: "from-blue-500 to-indigo-600",
  },
  orange: {
    bg1: "bg-orange-300/20",
    bg2: "bg-amber-200/15",
    title: "from-orange-500 to-amber-600",
  },
  purple: {
    bg1: "bg-purple-300/20",
    bg2: "bg-violet-200/15",
    title: "from-purple-500 to-violet-600",
  },
  emerald: {
    bg1: "bg-emerald-300/20",
    bg2: "bg-teal-200/15",
    title: "from-emerald-500 to-teal-600",
  },
}

export function GameShell({ title, subtitle, accentColor, children, onBack }: GameShellProps) {
  const colors = colorClasses[accentColor]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 relative overflow-hidden">
      {/* Floating shapes */}
      <div className={cn("absolute top-20 left-10 w-96 h-96 rounded-full blur-3xl animate-float", colors.bg1)} />
      <div
        className={cn("absolute bottom-20 right-10 w-80 h-80 rounded-full blur-3xl animate-float-delayed", colors.bg2)}
      />
      <div
        className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-30",
          colors.bg1,
        )}
      />

      <div className="relative z-10 max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <motion.button
            onClick={onBack}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Zurück
          </motion.button>
        </div>

        {/* Title Card */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className={cn("text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent", colors.title)}>
            {title}
          </h1>
          <p className="text-slate-600 mt-2">{subtitle}</p>
        </motion.div>

        {/* Game Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  )
}
