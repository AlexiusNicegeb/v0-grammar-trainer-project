"use client"

import { useState, useCallback, useEffect } from "react"
import type { GameState, FeedbackState, MascotMood, Exercise, TrainerCategory, ExerciseType } from "../types"
import { getExercisesByCategory } from "../data"
import { shuffle } from "../utils/shuffle"
import { calculateScore, getRandomMessage } from "../utils/scoring"
import { useSounds } from "./use-sounds"
import { useConfetti } from "./use-confetti"

const initialState: GameState = {
  currentExerciseIndex: 0,
  exercises: [],
  answers: {},
  score: 0,
  streak: 0,
  maxStreak: 0,
  correctCount: 0,
  wrongCount: 0,
  hintsUsed: 0,
  startedAt: Date.now(),
}

interface UseTrainerGameProps {
  category: TrainerCategory | null
  exerciseType: ExerciseType
  enabled: boolean
}

export function useTrainerGame({ category, enabled }: UseTrainerGameProps) {
  const { trigger: triggerSound } = useSounds()
  const { fire: fireConfetti, particles } = useConfetti()

  const [state, setState] = useState<GameState>(initialState)
  const [feedback, setFeedback] = useState<FeedbackState>("idle")
  const [showRule, setShowRule] = useState(false)
  const [mascotMood, setMascotMood] = useState<MascotMood>("idle")
  const [mascotMessage, setMascotMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  const [showIntro, setShowIntro] = useState(true)
  const [attempts, setAttempts] = useState(0)
  const [isSoftFail, setIsSoftFail] = useState(false)

  // Load exercises
  useEffect(() => {
    if (category && enabled) {
      setIsLoading(true)
      const exercises = shuffle(getExercisesByCategory(category))
      setState({
        ...initialState,
        exercises,
        startedAt: Date.now(),
      })
      setShowIntro(true)
      setAttempts(0)
      setIsSoftFail(false)
      setIsLoading(false)
    }
  }, [category, enabled])

  const currentExercise = state.exercises[state.currentExerciseIndex] as Exercise | undefined
  const isComplete = state.currentExerciseIndex >= state.exercises.length && state.exercises.length > 0

  // Validate answer based on exercise type
  const validateAnswer = useCallback((exercise: Exercise, answer: unknown): boolean => {
    switch (exercise.type) {
      case "word-click": {
        const selected = answer as number[]
        const correct = exercise.correctIndices
        return selected.length === correct.length && selected.every((i) => correct.includes(i))
      }
      case "multiple-choice":
      case "fill-gap": {
        return answer === exercise.correctIndex
      }
      case "synonym-replace": {
        const userAnswer = (answer as string).trim().toLowerCase()
        // Check if user's answer matches any accepted synonym (case-insensitive)
        return exercise.acceptedSynonyms.some((syn) => syn.toLowerCase() === userAnswer)
      }
      case "rewrite": {
        // TODO: Backend-Call für semantische Validierung
        // Vorläufig: Client-side Fallback mit Toleranz
        const userAnswer = (answer as string).trim().toLowerCase()
        const correct = exercise.correctAnswer.toLowerCase()
        const acceptables = exercise.acceptableAnswers?.map((a) => a.toLowerCase()) || []
        return userAnswer === correct || acceptables.includes(userAnswer)
      }
      default:
        return false
    }
  }, [])

  // Submit Answer
  const submitAnswer = useCallback(
    (answer: unknown) => {
      if (!currentExercise) return

      const isCorrect = validateAnswer(currentExercise, answer)

      if (isCorrect) {
        triggerSound("success")
        fireConfetti()
        setFeedback("correct")
        setMascotMood("happy")
        setMascotMessage(getRandomMessage("correct"))
        setIsSoftFail(false)
        setAttempts(0)

        setState((prev) => {
          const newStreak = prev.streak + 1
          return {
            ...prev,
            score: prev.score + calculateScore(prev.streak, currentExercise.difficulty),
            streak: newStreak,
            maxStreak: Math.max(prev.maxStreak, newStreak),
            correctCount: prev.correctCount + 1,
            answers: {
              ...prev.answers,
              [currentExercise.id]: {
                exerciseId: currentExercise.id,
                answer,
                correct: true,
                timestamp: Date.now(),
              },
            },
          }
        })

        // Extra celebration for streak
        if (state.streak + 1 >= 3) {
          setTimeout(() => {
            triggerSound("combo")
            setMascotMood("excited")
            setMascotMessage(`${state.streak + 1}x Streak!`)
          }, 300)
        }
      } else {
        if (attempts === 0) {
          // First wrong attempt - soft fail
          setAttempts(1)
          setIsSoftFail(true)
          setMascotMood("thinking")
          setMascotMessage("Fast! Probier's nochmal.")
          triggerSound("error")
        } else {
          // Second wrong attempt - full fail
          triggerSound("error")
          setFeedback("wrong")
          setMascotMood("sad")
          setMascotMessage(getRandomMessage("wrong"))
          setIsSoftFail(false)
          setAttempts(0)

          setState((prev) => ({
            ...prev,
            streak: 0,
            wrongCount: prev.wrongCount + 1,
            answers: {
              ...prev.answers,
              [currentExercise.id]: {
                exerciseId: currentExercise.id,
                answer,
                correct: false,
                timestamp: Date.now(),
              },
            },
          }))

          setShowRule(true)
        }
      }

      if (isCorrect) {
        setShowRule(true)
      }
    },
    [currentExercise, state.streak, attempts, triggerSound, fireConfetti, validateAnswer],
  )

  // Next Exercise
  const nextExercise = useCallback(() => {
    setFeedback("idle")
    setShowRule(false)
    setMascotMood("idle")
    setMascotMessage("")
    setAttempts(0)
    setIsSoftFail(false)

    setState((prev) => ({
      ...prev,
      currentExerciseIndex: prev.currentExerciseIndex + 1,
      completedAt: prev.currentExerciseIndex + 1 >= prev.exercises.length ? Date.now() : undefined,
    }))

    const newIndex = state.currentExerciseIndex + 1
    const total = state.exercises.length
    const progress = newIndex / total

    if ((progress >= 0.3 && progress < 0.35) || (progress >= 0.6 && progress < 0.65)) {
      const nextEx = state.exercises[newIndex] as Exercise | undefined
      if (nextEx?.ruleShort) {
        setTimeout(() => {
          setMascotMood("thinking")
          setMascotMessage(`Erinnerung: ${nextEx.ruleShort}`)
        }, 500)
      }
    }
  }, [state.currentExerciseIndex, state.exercises])

  const dismissIntro = useCallback(() => {
    setShowIntro(false)
  }, [])

  // Apply Hint
  const applyHint = useCallback(() => {
    if (!currentExercise) return

    setState((prev) => ({
      ...prev,
      score: Math.max(0, prev.score - 20),
      hintsUsed: prev.hintsUsed + 1,
    }))
    setMascotMessage(currentExercise.ruleShort)
    setMascotMood("thinking")
  }, [currentExercise])

  // Reset
  const reset = useCallback(() => {
    setState(initialState)
    setFeedback("idle")
    setShowRule(false)
    setMascotMood("idle")
    setMascotMessage("")
    setShowIntro(true)
    setAttempts(0)
    setIsSoftFail(false)
  }, [])

  // Restart (same category)
  const restart = useCallback(() => {
    setState((prev) => ({
      ...initialState,
      exercises: shuffle([...prev.exercises]),
      startedAt: Date.now(),
    }))
    setFeedback("idle")
    setShowRule(false)
    setMascotMood("idle")
    setMascotMessage("")
    setShowIntro(true)
    setAttempts(0)
    setIsSoftFail(false)
  }, [])

  return {
    state,
    currentExercise,
    isComplete,
    isLoading,
    feedback,
    showRule,
    mascotMood,
    mascotMessage,
    confettiParticles: particles,
    showIntro,
    attempts,
    isSoftFail,
    dismissIntro,
    submitAnswer,
    nextExercise,
    applyHint,
    reset,
    restart,
  }
}
