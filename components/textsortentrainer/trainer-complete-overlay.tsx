"use client"

import { motion } from "framer-motion"
import { Trophy, Star, Flame, RotateCcw, ArrowRight, FileText } from "lucide-react"
import type { TextsorteConfig, TrainerState } from "@/lib/types/textsortentrainer.types"

interface TrainerCompleteOverlayProps {
  config: TextsorteConfig
  state: TrainerState
  onRestart: () => void
  onBack: () => void
}

export function TrainerCompleteOverlay({ config, state, onRestart, onBack }: TrainerCompleteOverlayProps) {
  const maxScore = config.levels.reduce((acc, l) => acc + l.points.base + l.points.firstTry, 0)
  const percentage = Math.round((state.score / maxScore) * 100)

  const getGrade = () => {
    if (percentage >= 90) return { label: "Ausgezeichnet!", stars: 3, color: "text-amber-500" }
    if (percentage >= 70) return { label: "Sehr gut!", stars: 2, color: "text-amber-500" }
    if (percentage >= 50) return { label: "Gut gemacht!", stars: 1, color: "text-amber-500" }
    return { label: "Weiter üben!", stars: 0, color: "text-slate-500" }
  }

  const grade = getGrade()

  // Build the complete letter
  const completeLetter = config.sections
    .map((section) => state.sections[section.id]?.content)
    .filter(Boolean)
    .join("\n\n")

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 text-center"
      >
        {/* Trophy */}
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
        >
          <Trophy className="w-10 h-10 text-white" />
        </motion.div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-slate-800 mb-1">{config.name} abgeschlossen!</h2>
        <p className={`text-lg font-semibold ${grade.color} mb-4`}>{grade.label}</p>

        {/* Stars */}
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
            >
              <Star className={`w-8 h-8 ${i <= grade.stars ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span className="text-2xl font-bold text-slate-800">{state.score}</span>
            </div>
            <p className="text-sm text-slate-500">Punkte</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Flame className="w-5 h-5 text-orange-500" />
              <span className="text-2xl font-bold text-slate-800">{state.streak}</span>
            </div>
            <p className="text-sm text-slate-500">Beste Streak</p>
          </div>
        </div>

        {/* Preview of Letter */}
        <div className="bg-slate-50 rounded-xl p-4 mb-6 text-left max-h-40 overflow-y-auto">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="w-4 h-4 text-sky-500" />
            <span className="text-sm font-medium text-slate-700">Dein {config.name}</span>
          </div>
          <p className="text-xs text-slate-600 whitespace-pre-line">{completeLetter}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onRestart}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Nochmal
          </button>
          <button
            onClick={onBack}
            className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Weiter
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}
