"use client"

import type React from "react"

import { motion } from "framer-motion"
import { Trophy, Star, Target, Flame, RotateCcw, ArrowLeft, GraduationCap } from "lucide-react"
import type { GameState } from "../../types"
import { BouncyButton } from "../shared/bouncy-button"

interface SessionCompleteProps {
  state: GameState
  category: string
  onRestart: () => void
  onBackToCategories: () => void
}

export function SessionComplete({ state, category, onRestart, onBackToCategories }: SessionCompleteProps) {
  const accuracy = (state.correctCount / (state.correctCount + state.wrongCount)) * 100 || 0
  const duration = state.completedAt ? Math.round((state.completedAt - state.startedAt) / 1000) : 0
  const minutes = Math.floor(duration / 60)
  const seconds = duration % 60

  // Calculate stars (1-3 based on performance)
  const stars = accuracy >= 90 ? 3 : accuracy >= 70 ? 2 : 1

  const isMastery = accuracy >= 90

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/90 backdrop-blur-xl rounded-3xl border border-slate-200 p-8 shadow-xl text-center"
    >
      {/* Trophy or Mastery Badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.2 }}
        className={`w-20 h-20 mx-auto mb-6 ${
          isMastery
            ? "bg-gradient-to-br from-violet-500 to-purple-600"
            : "bg-gradient-to-br from-amber-400 to-orange-500"
        } rounded-2xl flex items-center justify-center shadow-lg`}
      >
        {isMastery ? <GraduationCap className="w-10 h-10 text-white" /> : <Trophy className="w-10 h-10 text-white" />}
      </motion.div>

      {/* Title */}
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{isMastery ? "Kategorie gemeistert!" : "Geschafft!"}</h2>
      <p className="text-slate-500 mb-6">
        Du hast <strong>{category}</strong> abgeschlossen
      </p>

      {isMastery && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-violet-100 to-purple-100 border border-violet-200 rounded-full mb-6"
        >
          <GraduationCap className="w-5 h-5 text-violet-600" />
          <span className="text-violet-700 font-semibold">Meister-Abzeichen</span>
        </motion.div>
      )}

      {/* Stars */}
      <div className="flex justify-center gap-2 mb-8">
        {[1, 2, 3].map((star) => (
          <motion.div
            key={star}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.3 + star * 0.15 }}
          >
            <Star className={`w-10 h-10 ${star <= stars ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <StatCard icon={<Target className="w-5 h-5" />} label="Punkte" value={state.score.toString()} color="sky" />
        <StatCard
          icon={<Star className="w-5 h-5" />}
          label="Genauigkeit"
          value={`${Math.round(accuracy)}%`}
          color={isMastery ? "violet" : "emerald"}
        />
        <StatCard
          icon={<Flame className="w-5 h-5" />}
          label="Max Streak"
          value={`${state.maxStreak}x`}
          color="orange"
        />
        <StatCard
          icon={<Trophy className="w-5 h-5" />}
          label="Zeit"
          value={`${minutes}:${seconds.toString().padStart(2, "0")}`}
          color="purple"
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <BouncyButton onClick={onRestart} variant="primary">
          <RotateCcw className="w-4 h-4 mr-2" />
          Nochmal spielen
        </BouncyButton>
        <BouncyButton onClick={onBackToCategories} variant="secondary">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kategorien
        </BouncyButton>
      </div>
    </motion.div>
  )
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode
  label: string
  value: string
  color: string
}) {
  const colorClasses: Record<string, string> = {
    sky: "bg-sky-50 text-sky-600",
    emerald: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600",
    purple: "bg-purple-50 text-purple-600",
    violet: "bg-violet-50 text-violet-600",
  }

  return (
    <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
      <div className={`w-8 h-8 rounded-lg ${colorClasses[color]} flex items-center justify-center mx-auto mb-2`}>
        {icon}
      </div>
      <p className="text-xl font-bold text-slate-800">{value}</p>
      <p className="text-xs text-slate-500">{label}</p>
    </div>
  )
}
