"use client"

import { useState } from "react"
import type { FillGapExercise as FillGapExerciseType } from "../../types"
import { OptionButton } from "../shared/option-button"
import { BouncyButton } from "../shared/bouncy-button"
import { useSounds } from "../../hooks/use-sounds"
import { cn } from "@/lib/utils"

interface FillGapExerciseProps {
  exercise: FillGapExerciseType
  onAnswer: (selectedIndex: number) => void
  disabled: boolean
}

export function FillGapExercise({ exercise, onAnswer, disabled }: FillGapExerciseProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const { trigger } = useSounds()

  const parts = exercise.sentence.split(exercise.gapMarker)

  return (
    <div className="space-y-6">
      {/* Instructions */}
      <p className="text-slate-600 text-center">Fülle die Lücke mit der richtigen Schreibweise</p>

      {/* Sentence with Gap */}
      <div className="text-2xl text-center text-slate-800 font-medium">
        {parts[0]}
        <span
          className={cn(
            "inline-block min-w-[60px] mx-1 px-3 py-1 rounded-lg border-2 border-dashed",
            selected !== null ? "bg-sky-100 border-sky-300" : "bg-slate-100 border-slate-300",
          )}
        >
          {selected !== null ? exercise.options[selected] : "___"}
        </span>
        {parts[1]}
      </div>

      {/* Options */}
      <div className="flex justify-center gap-4 flex-wrap">
        {exercise.options.map((option, index) => (
          <OptionButton
            key={index}
            option={option}
            selected={selected === index}
            onClick={() => {
              if (disabled) return
              trigger("click")
              setSelected(index)
            }}
            disabled={disabled}
          />
        ))}
      </div>

      {/* Submit */}
      {!disabled && (
        <div className="flex justify-center">
          <BouncyButton onClick={() => selected !== null && onAnswer(selected)} disabled={selected === null}>
            Prüfen ✓
          </BouncyButton>
        </div>
      )}
    </div>
  )
}
