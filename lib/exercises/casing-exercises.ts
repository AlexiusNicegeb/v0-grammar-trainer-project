export interface CasingWord {
  text: string
  shouldBeUppercase: boolean
}

export interface CasingExercise {
  id: string
  words: CasingWord[]
  rule: string
  explanation: string
}

// Words are shown with WRONG casing - user must click to fix
export const casingExercises: CasingExercise[] = [
  {
    id: "c1",
    words: [
      { text: "das", shouldBeUppercase: false },
      { text: "Lesen", shouldBeUppercase: true },
      { text: "ist", shouldBeUppercase: false },
      { text: "mein", shouldBeUppercase: false },
      { text: "Hobby", shouldBeUppercase: true },
    ],
    rule: "Substantivierte Verben",
    explanation: "'Das Lesen' ist ein substantiviertes Verb (hat einen Artikel) und wird großgeschrieben.",
  },
  {
    id: "c2",
    words: [
      { text: "Sie", shouldBeUppercase: true },
      { text: "hat", shouldBeUppercase: false },
      { text: "etwas", shouldBeUppercase: false },
      { text: "Schönes", shouldBeUppercase: true },
      { text: "gefunden", shouldBeUppercase: false },
    ],
    rule: "Substantivierte Adjektive",
    explanation: "'Etwas Schönes' - nach 'etwas', 'nichts', 'viel' werden Adjektive großgeschrieben.",
  },
  {
    id: "c3",
    words: [
      { text: "Wir", shouldBeUppercase: true },
      { text: "gehen", shouldBeUppercase: false },
      { text: "heute", shouldBeUppercase: false },
      { text: "Abend", shouldBeUppercase: true },
      { text: "ins", shouldBeUppercase: false },
      { text: "Kino", shouldBeUppercase: true },
    ],
    rule: "Tageszeiten nach heute/morgen/gestern",
    explanation: "Tageszeiten werden nach 'heute', 'morgen', 'gestern' großgeschrieben.",
  },
  {
    id: "c4",
    words: [
      { text: "Er", shouldBeUppercase: true },
      { text: "kam", shouldBeUppercase: false },
      { text: "gestern", shouldBeUppercase: false },
      { text: "früh", shouldBeUppercase: false },
      { text: "nach", shouldBeUppercase: false },
      { text: "Hause", shouldBeUppercase: true },
    ],
    rule: "Adverbien der Zeit",
    explanation: "'Gestern früh' - 'früh' ist hier ein Adverb und wird kleingeschrieben.",
  },
  {
    id: "c5",
    words: [
      { text: "Das", shouldBeUppercase: true },
      { text: "ist", shouldBeUppercase: false },
      { text: "das", shouldBeUppercase: false },
      { text: "Beste", shouldBeUppercase: true },
      { text: "was", shouldBeUppercase: false },
      { text: "ich", shouldBeUppercase: false },
      { text: "kenne", shouldBeUppercase: false },
    ],
    rule: "Substantivierte Superlative",
    explanation: "'Das Beste' mit Artikel wird großgeschrieben.",
  },
  {
    id: "c6",
    words: [
      { text: "Im", shouldBeUppercase: true },
      { text: "Allgemeinen", shouldBeUppercase: true },
      { text: "stimmt", shouldBeUppercase: false },
      { text: "das", shouldBeUppercase: false },
    ],
    rule: "Feste Wendungen",
    explanation: "'Im Allgemeinen' ist eine feste Wendung und wird großgeschrieben.",
  },
  {
    id: "c7",
    words: [
      { text: "Sie", shouldBeUppercase: true },
      { text: "haben", shouldBeUppercase: false },
      { text: "Recht", shouldBeUppercase: true },
    ],
    rule: "Feste Wendungen mit Substantiven",
    explanation: "'Recht haben' - 'Recht' wird als Substantiv großgeschrieben.",
  },
  {
    id: "c8",
    words: [
      { text: "Beim", shouldBeUppercase: true },
      { text: "Schwimmen", shouldBeUppercase: true },
      { text: "hat", shouldBeUppercase: false },
      { text: "er", shouldBeUppercase: false },
      { text: "Spaß", shouldBeUppercase: true },
    ],
    rule: "Substantivierte Verben mit Präposition",
    explanation: "'Beim Schwimmen' - nach Präposition + Artikel wird das Verb großgeschrieben.",
  },
  {
    id: "c9",
    words: [
      { text: "Er", shouldBeUppercase: true },
      { text: "ist", shouldBeUppercase: false },
      { text: "schuld", shouldBeUppercase: false },
      { text: "daran", shouldBeUppercase: false },
    ],
    rule: "Prädikative Adjektive",
    explanation: "'Schuld sein' - 'schuld' ist hier prädikatives Adjektiv und wird kleingeschrieben.",
  },
  {
    id: "c10",
    words: [
      { text: "Hast", shouldBeUppercase: true },
      { text: "du", shouldBeUppercase: false },
      { text: "Angst", shouldBeUppercase: true },
    ],
    rule: "Substantive in festen Wendungen",
    explanation: "'Angst haben' - 'Angst' ist ein Substantiv und wird großgeschrieben.",
  },
  {
    id: "c11",
    words: [
      { text: "Das", shouldBeUppercase: true },
      { text: "Für", shouldBeUppercase: true },
      { text: "und", shouldBeUppercase: false },
      { text: "Wider", shouldBeUppercase: true },
      { text: "wurde", shouldBeUppercase: false },
      { text: "besprochen", shouldBeUppercase: false },
    ],
    rule: "Substantivierte Präpositionen",
    explanation: "'Das Für und Wider' - mit Artikel werden Präpositionen zu Substantiven.",
  },
  {
    id: "c12",
    words: [
      { text: "Sie", shouldBeUppercase: true },
      { text: "geht", shouldBeUppercase: false },
      { text: "morgens", shouldBeUppercase: false },
      { text: "joggen", shouldBeUppercase: false },
    ],
    rule: "Adverbien der Zeit",
    explanation: "'Morgens' als Zeitadverb wird kleingeschrieben (anders als 'heute Morgen').",
  },
]

// Mische die Wörter so, dass manche falsch geschrieben sind
export function prepareExercise(exercise: CasingExercise): {
  exercise: CasingExercise
  displayWords: string[]
  wrongIndices: number[]
} {
  const displayWords: string[] = []
  const wrongIndices: number[] = []

  exercise.words.forEach((word, index) => {
    // 50% chance to show wrong casing (at least 1 wrong)
    const showWrong = Math.random() < 0.4

    if (showWrong) {
      wrongIndices.push(index)
      // Flip the case
      if (word.shouldBeUppercase) {
        displayWords.push(word.text.toLowerCase())
      } else {
        displayWords.push(word.text.charAt(0).toUpperCase() + word.text.slice(1))
      }
    } else {
      // Show correct
      if (word.shouldBeUppercase) {
        displayWords.push(word.text.charAt(0).toUpperCase() + word.text.slice(1).toLowerCase())
      } else {
        displayWords.push(word.text.toLowerCase())
      }
    }
  })

  // Ensure at least one word is wrong
  if (wrongIndices.length === 0) {
    const randomIndex = Math.floor(Math.random() * exercise.words.length)
    wrongIndices.push(randomIndex)
    const word = exercise.words[randomIndex]
    if (word.shouldBeUppercase) {
      displayWords[randomIndex] = word.text.toLowerCase()
    } else {
      displayWords[randomIndex] = word.text.charAt(0).toUpperCase() + word.text.slice(1)
    }
  }

  return { exercise, displayWords, wrongIndices }
}

export function getRandomCasingExercises(count: number): CasingExercise[] {
  const shuffled = [...casingExercises].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
