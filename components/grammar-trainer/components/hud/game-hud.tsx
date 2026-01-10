"use client"

import { motion } from "framer-motion"
import { Flame, Star, Target } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatedProgressBar } from "./animated-progress-bar"
import { GlassCard } from "@/components/ui/glass-card"

interface GameHUDProps {
  score: number
  streak: number
  progress: {
    current: number
    total: number
  }
  lastPoints?: number
  accuracy?: number
}

export function GameHUD({ score, streak, progress, accuracy = 0 }: GameHUDProps) {
  const progressPercent = (progress.current / progress.total) * 100
  const isMastery = accuracy >= 90

  return (
    <div className="flex items-center justify-between gap-4 p-4 mb-6">
      {/* Score - Sky Blue glow */}
      <GlassCard glow glowColor="sky" className="px-4 py-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center shadow-lg shadow-sky-500/30">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Punkte</p>
            <motion.p
              key={score}
              initial={{ scale: 1.3, color: "#0ea5e9" }}
              animate={{ scale: 1, color: "#1e293b" }}
              className="text-xl font-bold text-slate-800 tabular-nums"
            >
              {score.toLocaleString()}
            </motion.p>
          </div>
        </div>
      </GlassCard>

      {/* Streak - Amber/Orange glow when active */}
      <GlassCard glow glowColor={streak >= 3 ? "amber" : "sky"} className="px-4 py-2">
        <div className="flex items-center gap-3">
          <motion.div
            animate={
              streak >= 3
                ? {
                    scale: [1, 1.2, 1],
                    rotate: [0, -10, 10, 0],
                  }
                : {}
            }
            transition={{ duration: 0.5, repeat: streak >= 3 ? Number.POSITIVE_INFINITY : 0, repeatDelay: 1 }}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center shadow-lg",
              streak >= 5
                ? "bg-gradient-to-br from-red-500 to-orange-500 shadow-orange-500/30"
                : streak >= 3
                  ? "bg-gradient-to-br from-amber-400 to-orange-500 shadow-amber-500/30"
                  : "bg-gradient-to-br from-slate-300 to-slate-400 shadow-slate-400/20",
            )}
          >
            <Flame className="w-5 h-5 text-white" />
          </motion.div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider">Streak</p>
            <motion.p
              key={streak}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              className={cn(
                "text-xl font-bold tabular-nums",
                streak >= 5 ? "text-red-500" : streak >= 3 ? "text-amber-500" : "text-slate-800",
              )}
            >
              {streak}x
            </motion.p>
          </div>
        </div>
      </GlassCard>

      {/* Progress */}
      <GlassCard className="flex-1 px-4 py-2">
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1">
              <Target className="w-4 h-4 text-slate-400" />
              <span className="text-xs text-slate-500">Fortschritt</span>
            </div>
            <span className="text-xs font-medium text-sky-600">
              {progress.current}/{progress.total}
            </span>
          </div>
          <AnimatedProgressBar progress={progressPercent} isMastery={isMastery} />
        </div>
      </GlassCard>
    </div>
  )
}
