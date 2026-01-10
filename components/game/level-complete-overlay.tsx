"use client"
import { motion } from "framer-motion"
import { Star, ArrowRight, RotateCcw } from "lucide-react"

interface LevelCompleteOverlayProps {
  score: number
  totalLevels: number
  streak?: number
  onRestart: () => void
  onContinue?: () => void
}

export function LevelCompleteOverlay({ score, totalLevels, streak, onRestart, onContinue }: LevelCompleteOverlayProps) {
  const stars = score >= totalLevels * 100 ? 3 : score >= totalLevels * 70 ? 2 : 1

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0.4 }}
        className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
      >
        {/* Celebration Emoji */}
        <motion.div
          animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 0.5 }}
          className="text-6xl mb-4"
        >
          🎉
        </motion.div>

        <h2 className="text-2xl font-bold text-slate-800 mb-2">Leserbrief fertig!</h2>
        <p className="text-slate-600 mb-6">Du hast alle Teile des Leserbriefs gemeistert.</p>

        {/* Stars */}
        <div className="flex justify-center gap-2 mb-6">
          {[1, 2, 3].map((star) => (
            <motion.div
              key={star}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: star <= stars ? 1 : 0.5, rotate: 0 }}
              transition={{ delay: 0.3 + star * 0.1, type: "spring" }}
            >
              <Star className={`w-10 h-10 ${star <= stars ? "text-amber-400 fill-amber-400" : "text-slate-200"}`} />
            </motion.div>
          ))}
        </div>

        {/* Score & Streak */}
        <div className="flex justify-center gap-4 mb-6">
          <div className="bg-amber-100 rounded-xl px-4 py-3">
            <span className="text-amber-600 text-sm block">Punkte</span>
            <p className="text-2xl font-bold text-amber-700">{score}</p>
          </div>
          {streak && streak >= 2 && (
            <div className="bg-orange-100 rounded-xl px-4 py-3">
              <span className="text-orange-600 text-sm block">Beste Streak</span>
              <p className="text-2xl font-bold text-orange-700">{streak}x 🔥</p>
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.button
            onClick={onRestart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-medium transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Nochmal
          </motion.button>
          <motion.button
            onClick={onContinue || onRestart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-xl font-medium shadow-lg shadow-sky-200 hover:shadow-xl transition-all"
          >
            Weiter
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}
