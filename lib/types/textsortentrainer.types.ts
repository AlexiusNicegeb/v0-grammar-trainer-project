// ===== TEXTSORTE CONFIG =====
export interface TextsorteConfig {
  id: string
  name: string
  description: string
  icon: string
  color: string
  sections: SectionConfig[]
  levels: LevelConfig[]
}

export interface SectionConfig {
  id: string
  label: string
  align: "left" | "right"
  order: number
}

export interface LevelConfig {
  id: number
  sectionId: string
  label: string
  question: string
  context: string
  hint: string
  placeholder: string
  align: "left" | "right"

  // Varianten-Modus
  variantMode: boolean
  maxVariants?: number
  showExamples?: boolean
  examples?: string[]

  // Validierung
  validation: ValidationConfig

  // Punkte
  points: {
    base: number
    firstTry: number
    hint: number
    examples: number
  }
}

export interface ValidationConfig {
  type: "location-date" | "alliteration" | "formal-address" | "min-words" | "greeting" | "custom"
  params?: Record<string, any>
}

export interface ValidationResult {
  valid: boolean
  score: number
  feedback: string
  suggestions?: string[]
}

// ===== VARIANTEN =====
export interface Variant {
  id: string
  text: string
  isValid: boolean
  score: number
  feedback: string
  createdAt: number
}

// ===== GAME STATE =====
export interface TrainerState {
  textsorteId: string
  currentLevelIndex: number
  sections: Record<string, SectionState>
  variants: Record<number, Variant[]>
  selectedVariants: Record<number, string>
  score: number
  streak: number
  hintsUsed: number
  examplesViewed: number
  startedAt: number
  completedAt?: number
}

export interface SectionState {
  content: string | null
  status: "locked" | "next" | "active" | "completed"
}

export type MascotMood = "idle" | "thinking" | "happy" | "excited" | "sad"
