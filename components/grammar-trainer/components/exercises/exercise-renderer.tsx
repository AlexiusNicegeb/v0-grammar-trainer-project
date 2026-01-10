"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Lightbulb, Check } from "lucide-react"
import type { Exercise, FeedbackState } from "../../types"
import { WordClickExercise } from "./word-click-exercise"
import { MultipleChoiceExercise } from "./multiple-choice-exercise"
import { FillGapExercise } from "./fill-gap-exercise"
import { RewriteExercise } from "./rewrite-exercise"
import { SynonymReplaceExercise } from "./synonym-replace-exercise"
import { GlowButton } from "@/components/ui/glow-button"
import { cn } from "@/lib/utils"

interface ExerciseRendererProps {
  exercise: Exercise
  onAnswer: (answer: unknown) => void
  feedback: FeedbackState
  showRule: boolean
  onNext: () => void
  onApplyHint: () => void
  isSoftFail?: boolean
  attempts?: number
}

export function ExerciseRenderer({
  exercise,
  onAnswer,
  feedback,
  showRule,
  onNext,
  onApplyHint,
  isSoftFail = false,
}: ExerciseRendererProps) {
  const disabled = feedback === "correct" || feedback === "wrong"

  const renderExercise = () => {
    switch (exercise.type) {
      case "word-click":
        return <WordClickExercise exercise={exercise} onAnswer={onAnswer} disabled={disabled} />
      case "multiple-choice":
        return <MultipleChoiceExercise exercise={exercise} onAnswer={onAnswer} disabled={disabled} />
      case "fill-gap":
        return <FillGapExercise exercise={exercise} onAnswer={onAnswer} disabled={disabled} />
      case "rewrite":
        return <RewriteExercise exercise={exercise} onAnswer={onAnswer} disabled={disabled} />
      case "synonym-replace":
        return <SynonymReplaceExercise exercise={exercise} onAnswer={onAnswer} disabled={disabled} />
      default:
        return <p className="text-rose-500">Unbekannter Übungstyp</p>
    }
  }

  return (
    <motion.div
      key={exercise.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      {/* Exercise Card with Enhanced Glow Effect */}
      <motion.div
        animate={
          isSoftFail
            ? { x: [0, -10, 10, -10, 10, 0] }
            : feedback === "correct"
              ? {
                  boxShadow: [
                    "0 0 0 0 rgba(16, 185, 129, 0)",
                    "0 0 0 20px rgba(16, 185, 129, 0.3)",
                    "0 0 0 40px rgba(16, 185, 129, 0)",
                  ],
                }
              : {}
        }
        transition={{ duration: isSoftFail ? 0.4 : 0.6 }}
        className={cn(
          "relative bg-white/80 backdrop-blur-xl rounded-2xl border-2 p-6 shadow-lg transition-all duration-300",
          feedback === "correct" && "border-emerald-400 shadow-emerald-500/20",
          feedback === "wrong" && "border-rose-400 shadow-rose-500/20",
          feedback === "idle" && !isSoftFail && "border-slate-200 hover:border-sky-300",
          feedback === "idle" && isSoftFail && "border-amber-400 shadow-amber-500/20 bg-amber-50/50",
        )}
      >
        {/* Success Burst Animation */}
        {feedback === "correct" && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div
              className="w-32 h-32 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(16,185,129,0.4) 0%, transparent 70%)",
              }}
            />
          </motion.div>
        )}

        {renderExercise()}
      </motion.div>

      {/* Soft-Fail Hint */}
      {isSoftFail && feedback === "idle" && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center shadow-lg shadow-amber-500/10"
        >
          <p className="text-amber-700 text-sm font-medium">Nicht ganz! Versuch&apos;s nochmal</p>
        </motion.div>
      )}

      {/* Hint Button */}
      {feedback === "idle" && !isSoftFail && (
        <button
          onClick={onApplyHint}
          className="flex items-center gap-2 text-amber-600 hover:text-amber-700 text-sm mx-auto transition-colors group"
        >
          <Lightbulb className="w-4 h-4 group-hover:scale-110 transition-transform" />
          Tipp anzeigen (-20 Punkte)
        </button>
      )}

      {/* Rule Explanation */}
      <AnimatePresence>
        {showRule && feedback !== "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn(
              "p-4 rounded-xl backdrop-blur-sm",
              feedback === "correct"
                ? "bg-emerald-50/80 border border-emerald-200 shadow-lg shadow-emerald-500/10"
                : "bg-rose-50/80 border border-rose-200 shadow-lg shadow-rose-500/10",
            )}
          >
            <div className="flex items-center gap-2 mb-1">
              {feedback === "correct" && (
                <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              )}
              <p className={cn("text-sm font-medium", feedback === "correct" ? "text-emerald-700" : "text-rose-700")}>
                {feedback === "correct" ? "Richtig!" : "Leider falsch"}
              </p>
            </div>
            <p className="text-slate-600 text-sm mt-1">
              <strong>Regel:</strong> {exercise.rule}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Next Button */}
      {(feedback === "correct" || feedback === "wrong") && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-center">
          <GlowButton onClick={onNext} variant={feedback === "correct" ? "success" : "primary"}>
            Weiter
          </GlowButton>
        </motion.div>
      )}
    </motion.div>
  )
}
