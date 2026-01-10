import type { ExerciseType, TrainerCategory } from "./exercise.types"

export interface CategoryExplanation {
  title: string
  text: string
  signalWords?: string[]
  tip?: string
  goodExample: string
  badExample: string
}

export interface TrainerConfig {
  id: string
  name: string
  description: string
  icon: string
  color: string
  exerciseType: ExerciseType
  categories: CategoryConfig[]
}

export interface CategoryConfig {
  id: TrainerCategory
  name: string
  description: string
  icon: string
  exerciseCount: number
  difficulty: "easy" | "medium" | "hard" | "mixed"
  explanation?: CategoryExplanation
  // Keep backwards compatibility
  goodExample?: string
  badExample?: string
}
