export interface LetterSection {
  id: string
  label: string
  content: string | null
  align: "left" | "right"
  status: "completed" | "active" | "next" | "locked"
}

export interface LeserbriefLevel {
  id: number
  sectionId: string
  label: string
  question: string
  context: string
  hint: string
  placeholder: string
  align: "left" | "right"
  validationType: "location-and-date" | "alliteration" | "formal-address" | "min-words" | "greeting-formula"
  validationParams?: {
    minWords?: number
    successMessage?: string
  }
}

export const LESERBRIEF_LEVELS: LeserbriefLevel[] = [
  {
    id: 1,
    sectionId: "datum",
    label: "Ort & Datum",
    question: "Was steht beim Leserbrief in der ersten Zeile?",
    context: "Der Ort und das Datum zeigen, wann und wo du den Brief geschrieben hast. Das ist formell wichtig!",
    hint: 'Format: Ort, Tag. Monat Jahr - z.B. "Wien, 15. Januar 2025"',
    placeholder: "Ort, Datum...",
    align: "right",
    validationType: "location-and-date",
  },
  {
    id: 2,
    sectionId: "titel",
    label: "Titel",
    question: "Finde einen packenden Titel mit Alliteration!",
    context:
      "Der Titel soll Aufmerksamkeit erregen. Eine Alliteration (gleiche Anfangsbuchstaben) macht ihn eingängig.",
    hint: 'Mindestens 2 Wörter mit gleichem Anfangsbuchstaben, z.B. "Digitaler Deutschunterricht"',
    placeholder: "Dein Titel...",
    align: "left",
    validationType: "alliteration",
  },
  {
    id: 3,
    sectionId: "anrede",
    label: "Anrede",
    question: "An wen richtest du deinen Leserbrief?",
    context: "Die Anrede zeigt Respekt und macht klar, wen du ansprichst.",
    hint: '"Sehr geehrte Damen und Herren," oder "Sehr geehrte Redaktion,"',
    placeholder: "Sehr geehrte...",
    align: "left",
    validationType: "formal-address",
  },
  {
    id: 4,
    sectionId: "einleitung",
    label: "Einleitung",
    question: "Schreibe eine Einleitung mit Bezug zum Artikel.",
    context: "Die Einleitung nennt den Artikel auf den du dich beziehst und macht dein Interesse klar.",
    hint: "Erwähne: Artikelname, Erscheinungsdatum, warum dich das Thema interessiert",
    placeholder: "Mit großem Interesse habe ich...",
    align: "left",
    validationType: "min-words",
    validationParams: { minWords: 15, successMessage: "Perfekte Einleitung!" },
  },
  {
    id: 5,
    sectionId: "hauptteil",
    label: "Hauptteil",
    question: "Formuliere dein Hauptargument mit Begründung.",
    context: "Der Hauptteil ist das Herzstück: Deine Meinung + warum du so denkst.",
    hint: "Struktur: Behauptung - Begründung - Beispiel",
    placeholder: "Meiner Meinung nach...",
    align: "left",
    validationType: "min-words",
    validationParams: { minWords: 30, successMessage: "Starkes Argument!" },
  },
  {
    id: 6,
    sectionId: "schluss",
    label: "Schluss",
    question: "Fasse zusammen und gib einen Ausblick.",
    context: "Der Schluss rundet ab: Was ist dein Fazit? Was wünschst du dir?",
    hint: "Zusammenfassung + Appell oder Wunsch für die Zukunft",
    placeholder: "Zusammenfassend...",
    align: "left",
    validationType: "min-words",
    validationParams: { minWords: 20, successMessage: "Guter Abschluss!" },
  },
  {
    id: 7,
    sectionId: "gruss",
    label: "Grußformel",
    question: "Beende deinen Brief mit einer passenden Grußformel.",
    context: "Die Grußformel ist der letzte Eindruck. Bleib formell!",
    hint: '"Mit freundlichen Grüßen" + dein Name (Vor- und Nachname)',
    placeholder: "Mit freundlichen Grüßen...",
    align: "left",
    validationType: "greeting-formula",
  },
]

export const INITIAL_SECTIONS: LetterSection[] = [
  { id: "datum", label: "Ort & Datum", content: null, align: "right", status: "active" },
  { id: "titel", label: "Titel", content: null, align: "left", status: "next" },
  { id: "anrede", label: "Anrede", content: null, align: "left", status: "locked" },
  { id: "einleitung", label: "Einleitung", content: null, align: "left", status: "locked" },
  { id: "hauptteil", label: "Hauptteil", content: null, align: "left", status: "locked" },
  { id: "schluss", label: "Schluss", content: null, align: "left", status: "locked" },
  { id: "gruss", label: "Grußformel", content: null, align: "left", status: "locked" },
]

export interface ValidationResult {
  isValid: boolean
  message: string
}

export function validateLevel(text: string, level: LeserbriefLevel): ValidationResult {
  const trimmed = text.trim()

  if (!trimmed) {
    return { isValid: false, message: "Bitte gib etwas ein" }
  }

  switch (level.validationType) {
    case "location-and-date": {
      const locationDateRegex = /^[A-ZÄÖÜ][a-zäöüß]+,\s*\d{1,2}\.\s*[A-ZÄÖÜ][a-zäöüß]+\s*\d{4}$/
      return {
        isValid: locationDateRegex.test(trimmed),
        message: locationDateRegex.test(trimmed)
          ? "Perfekt! Ort und Datum korrekt formatiert."
          : 'Format: "Wien, 15. Januar 2025"',
      }
    }

    case "alliteration": {
      const words = trimmed.toLowerCase().split(/\s+/)
      const firstLetters = words.map((w) => w[0])
      const letterCounts: Record<string, number> = {}
      firstLetters.forEach((l) => {
        if (l) letterCounts[l] = (letterCounts[l] || 0) + 1
      })
      const hasAlliteration = Object.values(letterCounts).some((count) => count >= 2)
      return {
        isValid: hasAlliteration && words.length >= 2,
        message:
          hasAlliteration && words.length >= 2
            ? "Tolle Alliteration!"
            : "Verwende mindestens 2 Wörter mit gleichem Anfangsbuchstaben",
      }
    }

    case "formal-address": {
      const formalRegex = /^(Sehr geehrte|Liebe|Wertes?|Geschätzte)/i
      return {
        isValid: formalRegex.test(trimmed),
        message: formalRegex.test(trimmed)
          ? "Korrekte Anrede!"
          : 'Beginne mit einer formellen Anrede (z.B. "Sehr geehrte Redaktion")',
      }
    }

    case "min-words": {
      const count = level.validationParams?.minWords || 15
      const wordCount = trimmed.split(/\s+/).filter((w) => w.length > 0).length
      return {
        isValid: wordCount >= count,
        message:
          wordCount >= count
            ? level.validationParams?.successMessage || "Gut gemacht!"
            : `Mindestens ${count} Wörter benötigt (aktuell: ${wordCount})`,
      }
    }

    case "greeting-formula": {
      const greetingRegex = /^(Mit freundlichen Grüßen|Hochachtungsvoll|Freundliche Grüße|Mit besten Grüßen)/i
      const hasName = trimmed.split("\n").length >= 2 || trimmed.includes(",")
      return {
        isValid: greetingRegex.test(trimmed),
        message: greetingRegex.test(trimmed)
          ? "Perfekte Grußformel!"
          : 'Verwende eine formelle Grußformel (z.B. "Mit freundlichen Grüßen")',
      }
    }

    default:
      return { isValid: trimmed.length > 0, message: "Eingabe akzeptiert" }
  }
}
