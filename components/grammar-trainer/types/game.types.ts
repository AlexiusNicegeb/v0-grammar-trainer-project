import type { Exercise } from "./exercise.types"

export interface GameState {
  currentExerciseIndex: number
  exercises: Exercise[]
  answers: Record<string, UserAnswer>
  score: number
  streak: number
  maxStreak: number
  correctCount: number
  wrongCount: number
  hintsUsed: number
  startedAt: number
  completedAt?: number
}

export interface UserAnswer {
  exerciseId: string
  answer: unknown
  correct: boolean
  timestamp: number
}

export interface ValidationResult {
  correct: boolean
  feedback: string
  correctAnswer?: unknown
  partialCredit?: number
}

export type MascotMood = "idle" | "happy" | "sad" | "excited" | "thinking"

export type FeedbackState = "idle" | "correct" | "wrong"
