"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Trophy, Flame, Zap } from "lucide-react"
import { useRouter } from "next/navigation"

interface TrainerHeaderProps {
  title: string
  subtitle: string
  score: number
  streak: number
  currentLevel: number
  totalLevels: number
  backHref?: string
}

export function TrainerHeader({
  title,
  subtitle,
  score,
  streak,
  currentLevel,
  totalLevels,
  backHref = "/textsorten",
}: TrainerHeaderProps) {
  const router = useRouter()

  return (
    <header className="flex flex-col md:flex-row items-center justify-between px-4 md:px-6 py-4 gap-4">
      {/* Back Button */}
      <button
        onClick={() => router.push(backHref)}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors self-start md:self-auto"
      >
        <ArrowLeft className="w-5 h-5" />
        <span className="hidden sm:inline">Zurück</span>
      </button>

      {/* Title */}
      <div className="text-center">
        <h1 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-blue-600">
          {title}
        </h1>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Score */}
        <div className="flex items-center gap-1.5 md:gap-2 bg-white/80 backdrop-blur rounded-full px-3 md:px-4 py-2 border border-amber-200 shadow-sm">
          <Trophy className="w-4 md:w-5 h-4 md:h-5 text-amber-500" />
          <motion.span
            key={score}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className="font-bold text-slate-800 text-sm md:text-base"
          >
            {score}
          </motion.span>
        </div>

        {/* Streak */}
        {streak >= 2 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-1.5 md:gap-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full px-3 md:px-4 py-2 shadow-lg"
          >
            <Flame className="w-4 md:w-5 h-4 md:h-5 text-white" />
            <span className="font-bold text-white text-sm md:text-base">{streak}x</span>
          </motion.div>
        )}

        {/* Progress */}
        <div className="flex items-center gap-1.5 md:gap-2 bg-white/80 backdrop-blur rounded-full px-3 md:px-4 py-2 border border-sky-200 shadow-sm">
          <Zap className="w-4 md:w-5 h-4 md:h-5 text-sky-500" />
          <span className="text-slate-700 text-sm md:text-base">
            {currentLevel} / {totalLevels}
          </span>
        </div>
      </div>
    </header>
  )
}
