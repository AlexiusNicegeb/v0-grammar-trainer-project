"use client"

import { useState } from "react"
import type { WordClickExercise as WordClickExerciseType } from "../../types"
import { WordButton } from "../shared/word-button"
import { BouncyButton } from "../shared/bouncy-button"
import { useSounds } from "../../hooks/use-sounds"

interface WordClickExerciseProps {
  exercise: WordClickExerciseType
  onAnswer: (selectedIndices: number[]) => void
  disabled: boolean
}

export function WordClickExercise({ exercise, onAnswer, disabled }: WordClickExerciseProps) {
  const [selected, setSelected] = useState<number[]>([])
  const { trigger } = useSounds()

  const toggleWord = (index: number) => {
    if (disabled) return

    trigger("click")
    setSelected((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  const isCommaType = exercise.category.startsWith("comma-")

  return (
    <div className="space-y-6">
      {/* Instructions */}
      <p className="text-slate-600 text-center">
        {isCommaType
          ? "Klicke auf Wörter, nach denen ein Beistrich kommt – oder prüfe direkt, wenn keiner nötig ist"
          : "Klicke auf Wörter, die großgeschrieben werden müssen"}
      </p>

      <div className="flex flex-wrap justify-center gap-2 p-6 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-200/50 shadow-inner">
        {exercise.words.map((word, index) => (
          <WordButton
            key={index}
            word={word}
            selected={selected.includes(index)}
            onClick={() => toggleWord(index)}
            disabled={disabled}
            showComma={isCommaType && selected.includes(index)}
          />
        ))}
      </div>

      {/* Submit */}
      {!disabled && (
        <div className="flex justify-center">
          <BouncyButton onClick={() => onAnswer(selected)}>Prüfen</BouncyButton>
        </div>
      )}
    </div>
  )
}
