import { commaExercises } from "./comma-exercises/index"
import { casingExercises } from "./casing-exercises"
import { spellingDasDassExercises, spellingSssSzExercises } from "./spelling-exercises"
import { grammarFallExercises, grammarTempusExercises, grammarKongruenzExercises } from "./grammar-exercises"
import { wortwiederholungExercises } from "./wortwiederholung-exercises"
import { satzvariationenExercises } from "./satzvariationen-exercises"
import { desubstantivierungExercises } from "./desubstantivierung-exercises"
import { festeVerbindungenExercises } from "./feste-verbindungen-exercises"
import type { Exercise, TrainerCategory } from "../types"

const allExercises: Exercise[] = [
  ...commaExercises,
  ...casingExercises,
  ...desubstantivierungExercises,
  ...festeVerbindungenExercises,
  ...spellingDasDassExercises,
  ...spellingSssSzExercises,
  ...grammarFallExercises,
  ...grammarTempusExercises,
  ...grammarKongruenzExercises,
  ...wortwiederholungExercises,
  ...satzvariationenExercises,
]

export function getExercisesByCategory(category: TrainerCategory): Exercise[] {
  const filtered = allExercises.filter((e) => e.category === category)
  return filtered
}

export function getExerciseById(id: string): Exercise | undefined {
  return allExercises.find((e) => e.id === id)
}

export function getExercisesByTrainer(trainerId: string): Exercise[] {
  const categoryPrefixes: Record<string, string[]> = {
    spelling: ["spelling-"],
    grammar: ["grammar-"],
    comma: ["comma-"],
    casing: ["casing-"],
    wortwiederholung: ["synonym-", "satz-rewrite", "text-"],
    satzvariationen: ["dass-", "satzanfaenge", "und-ketten"],
    desubstantivierung: ["desubstantivierung-"],
    festeVerbindungen: ["feste-verbindungen-"],
  }

  const prefixes = categoryPrefixes[trainerId] || []
  return allExercises.filter((e) => prefixes.some((prefix) => e.category.startsWith(prefix)))
}

export { TRAINER_CONFIGS, getTrainerConfig } from "./trainer-configs"
export { wortwiederholungConfig, satzvariationenConfig } from "./ausdruck-configs"
