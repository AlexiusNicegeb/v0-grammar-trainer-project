export type ExerciseType =
  | "word-click" // Beistriche, Groß/Klein
  | "multiple-choice" // das/dass, Fälle, Kongruenz
  | "fill-gap" // s/ss/ß
  | "rewrite" // Präteritum→Perfekt, Satzvariationen
  | "synonym-replace" // Wortwiederholung: Synonym einsetzen

export type TrainerCategory =
  // Beistriche
  | "comma-nebensatz"
  | "comma-relativ"
  | "comma-infinitiv"
  | "comma-einschub"
  | "comma-aufzaehlung"
  // Groß/Klein
  | "casing-verb"
  | "casing-adjektiv"
  | "casing-zeit"
  | "casing-anrede"
  // Rechtschreibung
  | "spelling-das-dass"
  | "spelling-s-ss-sz"
  | "spelling-dehnungs-h"
  // Grammatik
  | "grammar-fall"
  | "grammar-kongruenz"
  | "grammar-tempus"
  // Wortwiederholung
  | "synonym-easy"
  | "synonym-essen"
  | "synonym-film"
  | "synonym-sagen"
  | "synonym-machen"
  | "synonym-schoen"
  | "satz-rewrite"
  | "satz-gehen"
  | "satz-interessant"
  | "satz-sagen"
  | "text-advanced"
  | "text-esgibt"
  | "text-ichfinde"
  // Satzvariationen
  | "dass-saetze"
  | "dass-glauben"
  | "dass-wichtig"
  | "dass-sagen"
  | "dass-hoffen"
  | "satzanfaenge"
  | "anfang-ich"
  | "anfang-er"
  | "anfang-zuerst"
  | "und-ketten"
  | "kette-und"
  | "kette-argumentation"
  // Special
  | "my-errors"

export interface ExerciseBase {
  id: string
  category: TrainerCategory
  difficulty: "easy" | "medium" | "hard"
  rule: string
  ruleShort: string
}

export interface WordClickExercise extends ExerciseBase {
  type: "word-click"
  words: string[]
  correctIndices: number[]
  correctWords?: string[]
}

export interface MultipleChoiceExercise extends ExerciseBase {
  type: "multiple-choice"
  sentence: string
  gapMarker: string
  options: string[]
  correctIndex: number
}

export interface FillGapExercise extends ExerciseBase {
  type: "fill-gap"
  sentence: string
  gapMarker: string
  options: string[]
  correctIndex: number
}

export interface RewriteExercise extends ExerciseBase {
  type: "rewrite"
  instruction?: string // z.B. "Formuliere den Satz im Aktiv" - falls nicht gesetzt, Default-Text
  originalSentence: string
  correctAnswer: string
  acceptableAnswers?: string[]
  hint?: string
}

export interface SynonymReplaceExercise extends ExerciseBase {
  type: "synonym-replace"
  context: string // "Das Essen war sehr [gut]."
  originalWord: string
  acceptedSynonyms: string[]
  hint?: string
}

export type Exercise =
  | WordClickExercise
  | MultipleChoiceExercise
  | FillGapExercise
  | RewriteExercise
  | SynonymReplaceExercise
