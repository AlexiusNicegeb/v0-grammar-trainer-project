"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import type { SynonymReplaceExercise as SynonymReplaceExerciseType } from "../../types"
import { BouncyButton } from "../shared/bouncy-button"
import { useSounds } from "../../hooks/use-sounds"
import { cn } from "@/lib/utils"
import { Lightbulb } from "lucide-react"

interface SynonymReplaceExerciseProps {
  exercise: SynonymReplaceExerciseType
  onAnswer: (answer: string) => void
  disabled: boolean
}

export function SynonymReplaceExercise({ exercise, onAnswer, disabled }: SynonymReplaceExerciseProps) {
  const [input, setInput] = useState("")
  const [showHint, setShowHint] = useState(false)
  const { trigger } = useSounds()

  // Parse context: "Das Essen war sehr [gut]." → vor/nach dem [word]
  const match = exercise.context.match(/^(.*)\[(.+)\](.*)$/)
  const before = match?.[1] || ""
  const highlighted = match?.[2] || exercise.originalWord
  const after = match?.[3] || ""

  const handleSubmit = () => {
    if (input.trim()) {
      trigger("click")
      onAnswer(input.trim())
    }
  }

  return (
    <div className="space-y-6">
      {/* Instruction */}
      <p className="text-slate-600 text-center">
        Ersetze das markierte Wort durch ein <strong>Synonym</strong>
      </p>

      {/* Context with highlighted word */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl text-center text-slate-800 leading-relaxed p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-slate-100"
      >
        {before}
        <span className="inline-block px-3 py-1 mx-1 bg-amber-100 border-2 border-amber-300 rounded-lg font-semibold text-amber-700 shadow-sm shadow-amber-200">
          {highlighted}
        </span>
        {after}
      </motion.div>

      {/* Input */}
      <div className="flex justify-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && input.trim() && !disabled) {
              handleSubmit()
            }
          }}
          disabled={disabled}
          placeholder="Dein Synonym..."
          className={cn(
            "w-full max-w-sm px-4 py-3 text-lg text-center rounded-xl border-2 transition-all",
            "focus:outline-none focus:ring-4 focus:ring-sky-100 focus:border-sky-400",
            disabled ? "bg-slate-50 border-slate-200 text-slate-400" : "bg-white border-slate-200 hover:border-sky-300",
          )}
          autoFocus
        />
      </div>

      {/* Hint Toggle */}
      {exercise.hint && !showHint && !disabled && (
        <button
          onClick={() => setShowHint(true)}
          className="flex items-center gap-2 text-amber-600 hover:text-amber-700 text-sm mx-auto transition-colors group"
        >
          <Lightbulb className="w-4 h-4 group-hover:scale-110 transition-transform" />
          Tipp anzeigen
        </button>
      )}

      {/* Hint Display */}
      {showHint && exercise.hint && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm text-amber-600 text-center bg-amber-50 rounded-lg p-3 border border-amber-200"
        >
          💡 {exercise.hint}
        </motion.p>
      )}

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
