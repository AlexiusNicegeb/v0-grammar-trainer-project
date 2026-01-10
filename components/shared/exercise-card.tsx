"use client"

import { motion } from "framer-motion"
import { Star, Lock, Play, CheckCircle2 } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"

export interface ExerciseCardData {
  id: number | string
  name: string
  description?: string
  stars: number
  maxStars: number
  status: "completed" | "available" | "locked"
}

interface ExerciseCardProps {
  exercise: ExerciseCardData
  onClick?: () => void
  delay?: number
}

export function ExerciseCard({ exercise, onClick, delay = 0 }: ExerciseCardProps) {
  const isLocked = exercise.status === "locked"
  const isCompleted = exercise.status === "completed"

  return (
    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }}>
      <motion.button
        onClick={() => !isLocked && onClick?.()}
        disabled={isLocked}
        whileHover={!isLocked ? { scale: 1.02, x: 4 } : {}}
        whileTap={!isLocked ? { scale: 0.98 } : {}}
        className="w-full text-left"
      >
        <GlassCard
          glow={!isLocked}
          glowColor={isCompleted ? "emerald" : "sky"}
          className={`p-4 transition-all ${
            isLocked ? "opacity-50 cursor-not-allowed" : isCompleted ? "border-emerald-400/60" : "border-sky-400/60"
          }`}
        >
          <div className="flex items-center gap-4">
            {/* Status Icon */}
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isCompleted
                  ? "bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/40"
                  : isLocked
                    ? "bg-slate-300"
                    : "bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/40"
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-white" />
              ) : isLocked ? (
                <Lock className="w-4 h-4 text-slate-500" />
              ) : (
                <Play className="w-5 h-5 text-white" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold truncate ${isLocked ? "text-slate-500" : "text-slate-800"}`}>
                {exercise.name}
              </h3>
              {exercise.description && (
                <p className={`text-sm truncate ${isLocked ? "text-slate-400" : "text-slate-600"}`}>
                  {exercise.description}
                </p>
              )}
            </div>

            {/* Stars */}
            <div className="flex items-center gap-0.5 flex-shrink-0">
              {Array.from({ length: exercise.maxStars }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${i < exercise.stars ? "text-amber-500 fill-amber-500" : "text-slate-300"}`}
                />
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.button>
    </motion.div>
  )
}
