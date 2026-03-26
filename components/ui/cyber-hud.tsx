"use client"

import { motion } from "framer-motion"
import { Zap, Flame, Target } from "lucide-react"
import { GlassCard } from "./glass-card"
import { cn } from "@/lib/utils"

interface CyberHUDProps {
  score: number
  streak: number
  progress: {
    current: number
    total: number
  }
  accuracy?: number
}

export function CyberHUD({ score, streak, progress, accuracy = 0 }: CyberHUDProps) {
  const progressPercent = (progress.current / progress.total) * 100
  const isMastery = accuracy >= 90

  return (
    <div className="flex items-center justify-between gap-4 mb-6">
      {/* Score */}
      <GlassCard glow glowColor="cyan" className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
              className="w-10 h-10 rounded-full border-2 border-cyan-400/50"
            />
            <span className="absolute inset-0 flex items-center justify-center text-cyan-400">
              <Zap className="w-5 h-5" />
            </span>
          </div>
          <div>
            <p className="text-xs text-cyan-300/70 uppercase tracking-wider">Score</p>
            <motion.p
              key={score}
              initial={{ scale: 1.5, color: "#22d3ee" }}
              animate={{ scale: 1, color: "#ffffff" }}
              className="text-xl font-bold text-white tabular-nums"
            >
              {score.toLocaleString()}
            </motion.p>
          </div>
        </div>
      </GlassCard>

      {/* Streak */}
      <GlassCard glow glowColor={streak >= 3 ? "orange" : "purple"} className="px-4 py-3">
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
            className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center"
          >
            <Flame className="w-5 h-5 text-white" />
          </motion.div>
          <div>
            <p className="text-xs text-purple-300/70 uppercase tracking-wider">Streak</p>
            <p
              className={cn(
                "text-xl font-bold",
                streak >= 5 ? "text-orange-400" : streak >= 3 ? "text-amber-400" : "text-white",
              )}
            >
              {streak}x
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Progress */}
      <GlassCard className="flex-1 px-4 py-3 max-w-[250px]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
            <Target className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-400">Fortschritt</span>
              <span className="text-cyan-400">
                {progress.current}/{progress.total}
              </span>
            </div>
            {/* Futuristic Progress Bar */}
            <div className="relative h-3 bg-slate-800 rounded-full overflow-hidden">
              {/* Track Lines */}
              <div className="absolute inset-0 flex justify-between px-1">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="w-px h-full bg-slate-700" />
                ))}
              </div>

              {/* Progress Fill */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className={cn(
                  "absolute inset-y-0 left-0 rounded-full",
                  isMastery
                    ? "bg-gradient-to-r from-amber-500 to-yellow-400"
                    : "bg-gradient-to-r from-cyan-500 to-blue-500",
                )}
              >
                {/* Animated Glow */}
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
              </motion.div>

              {/* Mastery Marker */}
              <div
                className="absolute top-0 w-0.5 h-full bg-emerald-400"
                style={{ left: "90%" }}
                title="90% = Meisterschaft"
              />
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}
