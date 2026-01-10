"use client"

import { motion } from "framer-motion"
import { Heart, Clock, Trophy, Flame, Zap } from "lucide-react"
import { cn } from "@/lib/utils"
import { Counter } from "./counter"

interface GameHUDProps {
  score: number
  lifePoints?: number
  time?: number
  streak?: number
  level?: { current: number; total: number }
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

export function GameHUD({ score, lifePoints, time, streak, level }: GameHUDProps) {
  return (
    <div className="flex items-center justify-center gap-3 flex-wrap mb-6">
      {/* Leben */}
      {lifePoints !== undefined && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 bg-white/80 backdrop-blur rounded-xl px-4 py-2 border border-rose-100 shadow-sm"
        >
          <Heart
            className={cn(
              "w-5 h-5",
              lifePoints > 50 ? "text-rose-500" : lifePoints > 20 ? "text-amber-500" : "text-rose-600 animate-pulse",
            )}
          />
          <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className={cn(
                "h-full rounded-full",
                lifePoints > 50
                  ? "bg-gradient-to-r from-rose-400 to-rose-500"
                  : lifePoints > 20
                    ? "bg-gradient-to-r from-amber-400 to-amber-500"
                    : "bg-gradient-to-r from-rose-500 to-rose-600",
              )}
              initial={{ width: "100%" }}
              animate={{ width: `${lifePoints}%` }}
              transition={{ type: "spring", stiffness: 100 }}
            />
          </div>
          <span className="text-sm font-medium text-slate-600 w-10">{lifePoints}%</span>
        </motion.div>
      )}

      {/* Timer */}
      {time !== undefined && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex items-center gap-2 bg-white/80 backdrop-blur rounded-xl px-4 py-2 border border-slate-100 shadow-sm"
        >
          <Clock className="w-5 h-5 text-slate-500" />
          <span className="font-mono text-slate-700 w-12">{formatTime(time)}</span>
        </motion.div>
      )}

      {/* Score */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-2 bg-white/80 backdrop-blur rounded-xl px-4 py-2 border border-amber-100 shadow-sm"
      >
        <Trophy className="w-5 h-5 text-amber-500" />
        <Counter value={score} className="font-bold text-slate-800" />
      </motion.div>

      {/* Streak */}
      {streak !== undefined && streak > 0 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={cn(
            "flex items-center gap-2 rounded-xl px-4 py-2 border shadow-sm",
            streak >= 3 ? "bg-orange-50 border-orange-200" : "bg-white/80 border-slate-100",
          )}
        >
          <Flame className={cn("w-5 h-5", streak >= 3 ? "text-orange-500 animate-pulse" : "text-slate-400")} />
          <span className={cn("font-bold", streak >= 3 ? "text-orange-600" : "text-slate-600")}>{streak}x</span>
        </motion.div>
      )}

      {/* Level */}
      {level && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="flex items-center gap-2 bg-white/80 backdrop-blur rounded-xl px-4 py-2 border border-sky-100 shadow-sm"
        >
          <Zap className="w-4 h-4 text-sky-500" />
          <span className="text-sm text-slate-600">
            <span className="font-bold text-sky-600">{level.current}</span> / {level.total}
          </span>
        </motion.div>
      )}
    </div>
  )
}
