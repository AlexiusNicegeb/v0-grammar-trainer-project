"use client"

import { motion } from "framer-motion"
import { ArrowLeft, Lightbulb } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"
import { SpaceBackground } from "@/components/ui/space-background"
import { ProgressBar } from "@/components/shared/progress-bar"
import { ExerciseCard, type ExerciseCardData } from "@/components/shared/exercise-card"

export type Exercise = ExerciseCardData

interface SectionDetailProps {
  sectionId: string
  sectionName: string
  sectionIcon: string
  explanation: string
  exercises: Exercise[]
  progress: number
  totalExercises: number
  onBack: () => void
  onSelectExercise: (exerciseId: number) => void
}

export function SectionDetail({
  sectionName,
  sectionIcon,
  explanation,
  exercises,
  progress,
  totalExercises,
  onBack,
  onSelectExercise,
}: SectionDetailProps) {
  const progressPercent = Math.round((progress / totalExercises) * 100)

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-4 mb-6"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-shadow"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700" />
          </motion.button>
          <div className="flex items-center gap-3">
            <span className="text-3xl">{sectionIcon}</span>
            <h1 className="text-2xl font-bold text-slate-900">{sectionName}</h1>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <ProgressBar progress={progressPercent} color="emerald" size="md" showLabel className="mb-6" />
        </motion.div>

        {/* Eduard Explanation Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <GlassCard glow glowColor="amber" className="p-4 border-amber-400/70">
            <div className="flex gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-sky-500/50 flex-shrink-0 overflow-hidden">
                <img src="/robot2.jpg" alt="Eduard" className="w-11 h-11 rounded-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Lightbulb className="w-4 h-4 text-amber-600" />
                  <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">Eduards Tipp</span>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed">{explanation}</p>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Exercise List */}
        <div className="space-y-3">
          {exercises.map((exercise, index) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              onClick={() => onSelectExercise(exercise.id as number)}
              delay={0.3 + index * 0.08}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
