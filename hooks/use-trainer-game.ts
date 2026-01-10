"use client"

import { useState, useCallback } from "react"
import type {
  TrainerState,
  Variant,
  TextsorteConfig,
  ValidationResult,
  SectionState,
  LevelConfig,
} from "@/lib/types/textsortentrainer.types"
import { validateInput } from "@/lib/validation"
import { useSensoryFeedback } from "@/hooks/use-sensory-feedback"
import type { useConfetti } from "@/components/game/confetti"

interface UseTrainerGameProps {
  config: TextsorteConfig
  confetti: ReturnType<typeof useConfetti>
}

function initializeState(config: TextsorteConfig): TrainerState {
  const sections: Record<string, SectionState> = {}

  config.sections.forEach((section, index) => {
    sections[section.id] = {
      content: null,
      status: index === 0 ? "active" : index === 1 ? "next" : "locked",
    }
  })

  return {
    textsorteId: config.id,
    currentLevelIndex: 0,
    sections,
    variants: {},
    selectedVariants: {},
    score: 0,
    streak: 0,
    hintsUsed: 0,
    examplesViewed: 0,
    startedAt: Date.now(),
  }
}

export function useTrainerGame({ config, confetti }: UseTrainerGameProps) {
  const { trigger: triggerSound } = useSensoryFeedback()
  const { fire: fireConfetti } = confetti

  // State
  const [state, setState] = useState<TrainerState>(() => initializeState(config))

  // Derived State
  const currentLevel = config.levels[state.currentLevelIndex] as LevelConfig | undefined
  const currentSection = config.sections.find((s) => s.id === currentLevel?.sectionId)
  const currentVariants = currentLevel ? state.variants[currentLevel.id] || [] : []
  const selectedVariantId = currentLevel ? state.selectedVariants[currentLevel.id] : undefined

  // ===== VARIANTEN-MANAGEMENT =====

  const addVariant = useCallback(
    (text: string): ValidationResult => {
      if (!currentLevel) return { valid: false, score: 0, feedback: "Kein Level aktiv" }

      const result = validateInput(text, currentLevel.validation)

      const newVariant: Variant = {
        id: `${currentLevel.id}-${Date.now()}`,
        text,
        isValid: result.valid,
        score: result.score,
        feedback: result.feedback,
        createdAt: Date.now(),
      }

      setState((prev) => ({
        ...prev,
        variants: {
          ...prev.variants,
          [currentLevel.id]: [...(prev.variants[currentLevel.id] || []), newVariant],
        },
      }))

      // Sound Feedback
      if (result.valid) {
        triggerSound("success")
        fireConfetti(40)
      } else {
        triggerSound("error")
      }

      return result
    },
    [currentLevel, triggerSound, fireConfetti],
  )

  const selectVariant = useCallback(
    (variantId: string) => {
      if (!currentLevel) return

      setState((prev) => ({
        ...prev,
        selectedVariants: {
          ...prev.selectedVariants,
          [currentLevel.id]: variantId,
        },
      }))
    },
    [currentLevel],
  )

  // ===== LEVEL COMPLETION =====

  const completeLevel = useCallback(() => {
    if (!currentLevel) return

    const selectedVariant = currentVariants.find((v) => v.id === selectedVariantId)
    const text = selectedVariant?.text || currentVariants[0]?.text
    if (!text) return

    // Punkte berechnen
    const isFirstTry = currentVariants.length === 1
    let points = currentLevel.points.base
    if (isFirstTry) points += currentLevel.points.firstTry
    if (currentVariants.length > 3) points += 50 // Kreativ-Bonus

    // Streak
    const newStreak = state.streak + 1
    if (newStreak >= 3) {
      triggerSound("streak")
      fireConfetti(100)
      points += newStreak * 10
    } else {
      triggerSound("success")
    }

    setState((prev) => {
      const newSections = { ...prev.sections }

      // Aktuellen Abschnitt als completed markieren
      newSections[currentLevel.sectionId] = {
        content: text,
        status: "completed",
      }

      // Nächsten Abschnitt aktivieren
      const nextLevel = config.levels[prev.currentLevelIndex + 1]
      if (nextLevel) {
        newSections[nextLevel.sectionId] = {
          ...newSections[nextLevel.sectionId],
          status: "active",
        }
        // Übernächsten als "next"
        const levelAfterNext = config.levels[prev.currentLevelIndex + 2]
        if (levelAfterNext && newSections[levelAfterNext.sectionId]?.status === "locked") {
          newSections[levelAfterNext.sectionId] = {
            ...newSections[levelAfterNext.sectionId],
            status: "next",
          }
        }
      }

      const isComplete = prev.currentLevelIndex + 1 >= config.levels.length

      return {
        ...prev,
        currentLevelIndex: prev.currentLevelIndex + 1,
        sections: newSections,
        score: prev.score + points,
        streak: newStreak,
        completedAt: isComplete ? Date.now() : undefined,
      }
    })
  }, [currentLevel, currentVariants, selectedVariantId, state.streak, config.levels, triggerSound, fireConfetti])

  // ===== SINGLE INPUT MODE (non-variant levels) =====

  const submitSingle = useCallback(
    (text: string): ValidationResult => {
      if (!currentLevel) return { valid: false, score: 0, feedback: "Kein Level aktiv" }

      const result = validateInput(text, currentLevel.validation)

      if (result.valid) {
        // Direkt als Variante hinzufügen und auswählen
        const variant: Variant = {
          id: `${currentLevel.id}-single`,
          text,
          isValid: true,
          score: result.score,
          feedback: result.feedback,
          createdAt: Date.now(),
        }

        setState((prev) => ({
          ...prev,
          variants: {
            ...prev.variants,
            [currentLevel.id]: [variant],
          },
          selectedVariants: {
            ...prev.selectedVariants,
            [currentLevel.id]: variant.id,
          },
        }))

        triggerSound("success")
        fireConfetti(40)
      } else {
        triggerSound("error")
      }

      return result
    },
    [currentLevel, triggerSound, fireConfetti],
  )

  // ===== HINTS & EXAMPLES =====

  const applyHint = useCallback(() => {
    if (!currentLevel) return

    setState((prev) => ({
      ...prev,
      hintsUsed: prev.hintsUsed + 1,
      score: Math.max(0, prev.score + currentLevel.points.hint), // Negativer Wert
    }))
  }, [currentLevel])

  const applyExamplesViewed = useCallback(() => {
    if (!currentLevel) return

    setState((prev) => ({
      ...prev,
      examplesViewed: prev.examplesViewed + 1,
      score: Math.max(0, prev.score + currentLevel.points.examples), // Negativer Wert
    }))
  }, [currentLevel])

  // ===== RESET =====

  const reset = useCallback(() => {
    setState(initializeState(config))
  }, [config])

  return {
    // State
    state,
    currentLevel,
    currentSection,
    currentVariants,
    selectedVariantId,
    isComplete: state.completedAt !== undefined,

    // Actions
    addVariant,
    selectVariant,
    completeLevel,
    submitSingle,
    applyHint,
    applyExamplesViewed,
    reset,
  }
}
