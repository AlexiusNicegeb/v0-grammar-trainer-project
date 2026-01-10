"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import type { RewriteExercise as RewriteExerciseType } from "../../types"
import { BouncyButton } from "../shared/bouncy-button"
import { useSounds } from "../../hooks/use-sounds"
import { cn } from "@/lib/utils"

interface RewriteExerciseProps {
  exercise: RewriteExerciseType
  onAnswer: (answer: string) => void
  disabled: boolean
}

export function RewriteExercise({ exercise, onAnswer, disabled }: RewriteExerciseProps) {
  const [input, setInput] = useState("")
  const { trigger } = useSounds()

  const handleSubmit = () => {
    if (input.trim()) {
      trigger("click")
      onAnswer(input.trim())
    }
  }

  return (
    <div className="space-y-6">
      <p className="text-slate-600 text-center">{exercise.instruction || "Schreibe den Satz um"}</p>

      {/* Original Sentence */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-amber-50/80 backdrop-blur-sm border border-amber-200 rounded-xl p-4 shadow-sm"
      >
        <p className="text-xs text-amber-600 uppercase tracking-wide mb-1">Original:</p>
        <p className="text-lg text-slate-800 font-medium">{exercise.originalSentence}</p>
      </motion.div>

      {/* Hint */}
      {exercise.hint && (
        <p className="text-sm text-amber-600 text-center bg-amber-50 rounded-lg p-2 border border-amber-100">
          💡 Tipp: {exercise.hint}
        </p>
      )}

      {/* Input */}
      <div className="relative">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && input.trim() && !disabled) {
              e.preventDefault()
              handleSubmit()
            }
          }}
          disabled={disabled}
          placeholder="Deine Umformulierung..."
          className={cn(
            "w-full p-4 rounded-xl border-2 resize-none text-lg transition-all",
            "focus:outline-none focus:ring-4 focus:ring-sky-100 focus:border-sky-400",
            disabled ? "bg-slate-50 border-slate-200 text-slate-400" : "bg-white border-slate-200 hover:border-sky-300",
          )}
          rows={2}
        />
      </div>

      {/* Submit */}
      {!disabled && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center">
          <BouncyButton onClick={handleSubmit} disabled={!input.trim()}>
            Prüfen
          </BouncyButton>
        </motion.div>
      )}
    </div>
  )
}
