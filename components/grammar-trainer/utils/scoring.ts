export function calculateScore(streak: number, difficulty: "easy" | "medium" | "hard"): number {
  const basePoints = {
    easy: 10,
    medium: 15,
    hard: 25,
  }

  const streakMultiplier = Math.min(streak, 5) * 0.1 + 1 // Max 1.5x at 5 streak

  return Math.round(basePoints[difficulty] * streakMultiplier)
}

export function getRandomMessage(type: "correct" | "wrong"): string {
  const correctMessages = ["Super!", "Richtig!", "Genau!", "Perfekt!", "Toll gemacht!", "Weiter so!", "Ausgezeichnet!"]

  const wrongMessages = [
    "Nicht ganz...",
    "Versuch es nochmal!",
    "Knapp daneben!",
    "Das wird schon!",
    "Übung macht den Meister!",
  ]

  const messages = type === "correct" ? correctMessages : wrongMessages
  return messages[Math.floor(Math.random() * messages.length)]
}
