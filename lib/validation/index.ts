import type { ValidationConfig, ValidationResult } from "@/lib/types/textsortentrainer.types"

export function validateInput(text: string, config: ValidationConfig): ValidationResult {
  const trimmed = text.trim()

  if (!trimmed) {
    return { valid: false, score: 0, feedback: "Bitte gib etwas ein" }
  }

  switch (config.type) {
    case "location-date":
      return validateLocationDate(trimmed)
    case "alliteration":
      return validateAlliteration(trimmed)
    case "formal-address":
      return validateFormalAddress(trimmed)
    case "min-words":
      return validateMinWords(trimmed, config.params?.count || 15)
    case "greeting":
      return validateGreeting(trimmed)
    default:
      return { valid: true, score: 70, feedback: "Eingabe akzeptiert" }
  }
}

function validateLocationDate(text: string): ValidationResult {
  const locationDateRegex = /^[A-ZÄÖÜ][a-zäöüß]+,\s*\d{1,2}\.\s*[A-ZÄÖÜ][a-zäöüß]+\s*\d{4}$/
  const isValid = locationDateRegex.test(text)
  return {
    valid: isValid,
    score: isValid ? 100 : 0,
    feedback: isValid ? "Perfekt! Ort und Datum korrekt formatiert." : 'Format: "Wien, 15. Januar 2025"',
  }
}

function validateAlliteration(text: string): ValidationResult {
  const words = text.toLowerCase().split(/\s+/)
  const firstLetters = words.map((w) => w[0]).filter(Boolean)
  const letterCounts: Record<string, number> = {}
  firstLetters.forEach((l) => {
    letterCounts[l] = (letterCounts[l] || 0) + 1
  })
  const maxCount = Math.max(...Object.values(letterCounts), 0)
  const hasAlliteration = maxCount >= 2

  // Quality score based on number of alliterating words
  const score = hasAlliteration ? Math.min(100, 60 + maxCount * 10) : 0

  return {
    valid: hasAlliteration && words.length >= 2,
    score,
    feedback:
      hasAlliteration && words.length >= 2
        ? maxCount >= 3
          ? "Wow! Super Alliteration!"
          : "Tolle Alliteration!"
        : "Verwende mindestens 2 Wörter mit gleichem Anfangsbuchstaben",
  }
}

function validateFormalAddress(text: string): ValidationResult {
  const formalRegex = /^(Sehr geehrte|Liebe|Wertes?|Geschätzte)/i
  const hasComma = text.includes(",")
  const isValid = formalRegex.test(text)

  // Better score if includes comma
  const score = isValid ? (hasComma ? 100 : 80) : 0

  return {
    valid: isValid,
    score,
    feedback: isValid
      ? hasComma
        ? "Korrekte formelle Anrede!"
        : "Gut! Vergiss das Komma am Ende nicht."
      : 'Beginne mit einer formellen Anrede (z.B. "Sehr geehrte Redaktion,")',
  }
}

function validateMinWords(text: string, count: number): ValidationResult {
  const wordCount = text.split(/\s+/).filter((w) => w.length > 0).length
  const isValid = wordCount >= count

  // Score based on how close to target
  const ratio = Math.min(wordCount / count, 1.5)
  const score = isValid ? Math.round(60 + ratio * 26) : Math.round((wordCount / count) * 50)

  return {
    valid: isValid,
    score: isValid ? score : 0,
    feedback: isValid
      ? wordCount >= count * 1.3
        ? "Ausgezeichnet! Sehr ausführlich!"
        : "Gut gemacht!"
      : `Mindestens ${count} Wörter benötigt (aktuell: ${wordCount})`,
  }
}

function validateGreeting(text: string): ValidationResult {
  const greetingRegex = /^(Mit freundlichen Grüßen|Hochachtungsvoll|Freundliche Grüße|Mit besten Grüßen)/i
  const hasName = text.includes("\n") || text.split(/\s+/).length > 4
  const isValid = greetingRegex.test(text)

  return {
    valid: isValid,
    score: isValid ? (hasName ? 100 : 80) : 0,
    feedback: isValid
      ? hasName
        ? "Perfekte Grußformel mit Namen!"
        : "Gut! Füge noch deinen Namen hinzu."
      : 'Verwende eine formelle Grußformel (z.B. "Mit freundlichen Grüßen")',
  }
}
