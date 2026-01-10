"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { RotateCcw, Check, ArrowRight, Lightbulb, BookOpen } from "lucide-react"
import { GameShell } from "@/components/game/game-shell"
import { GameHUD } from "@/components/game/game-hud"
import { GameCard } from "@/components/game/game-card"
import { BouncyButton } from "@/components/game/bouncy-button"
import { ReactiveMascot, type Mood } from "@/components/game/reactive-mascot"
import { FeedbackMessage } from "@/components/game/feedback-message"
import { Shaker } from "@/components/game/shaker"
import { useSensoryFeedback } from "@/hooks/use-sensory-feedback"
import { useConfetti, ConfettiCanvas } from "@/components/game/confetti"
import { Textarea } from "@/components/ui/textarea"
import { getRandomPassivExercises, type PassivExercise } from "@/lib/exercises/passiv-exercises"

// Einfache Ähnlichkeitsprüfung
function checkSimilarity(userInput: string, solutions: string[]): { isCorrect: boolean; bestMatch: string } {
  const normalize = (s: string) =>
    s
      .toLowerCase()
      .replace(/[.,!?;:]/g, "")
      .replace(/\s+/g, " ")
      .trim()

  const userNorm = normalize(userInput)

  for (const solution of solutions) {
    const solNorm = normalize(solution)

    // Exakter Match oder sehr ähnlich
    if (userNorm === solNorm) {
      return { isCorrect: true, bestMatch: solution }
    }

    // Levenshtein-ähnliche Toleranz: wenn 90% der Wörter übereinstimmen
    const userWords = userNorm.split(" ")
    const solWords = solNorm.split(" ")

    const matchingWords = userWords.filter((w) => solWords.includes(w)).length
    const similarity = matchingWords / Math.max(userWords.length, solWords.length)

    if (similarity >= 0.8) {
      return { isCorrect: true, bestMatch: solution }
    }
  }

  return { isCorrect: false, bestMatch: solutions[0] }
}

export default function PassivTrainer() {
  const router = useRouter()
  const { trigger } = useSensoryFeedback()
  const { canvasRef, fire: fireConfetti } = useConfetti()

  const [exercises, setExercises] = useState<PassivExercise[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userInput, setUserInput] = useState("")
  const [showSolution, setShowSolution] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [shakeError, setShakeError] = useState(false)
  const [mood, setMood] = useState<Mood>("idle")
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; bestMatch: string } | null>(null)

  // Initialize exercises
  useEffect(() => {
    const newExercises = getRandomPassivExercises(8)
    setExercises(newExercises)
  }, [])

  const currentExercise = exercises[currentIndex]

  const checkSolution = useCallback(() => {
    if (!currentExercise || !userInput.trim()) return

    const result = checkSimilarity(userInput, currentExercise.aktivSolutions)
    setFeedback(result)
    setShowSolution(true)

    if (result.isCorrect) {
      const streakBonus = streak >= 2 ? 25 : 0
      const hintPenalty = showHint ? -20 : 0
      setScore((s) => s + 100 + streakBonus + hintPenalty)
      setStreak((s) => s + 1)
      setMood("happy")
      trigger("success")
      if (streak >= 2) {
        trigger("streak")
        fireConfetti()
      }
    } else {
      setStreak(0)
      setMood("sad")
      trigger("error")
      setShakeError(true)
      setTimeout(() => setShakeError(false), 500)
    }

    setTimeout(() => setMood("idle"), 1500)
  }, [currentExercise, userInput, streak, showHint, trigger, fireConfetti])

  const nextExercise = useCallback(() => {
    if (currentIndex >= exercises.length - 1) {
      setMood("excited")
      fireConfetti()
      setGameOver(true)
      return
    }

    setCurrentIndex((idx) => idx + 1)
    setUserInput("")
    setShowSolution(false)
    setShowHint(false)
    setFeedback(null)
  }, [currentIndex, exercises.length, fireConfetti])

  const resetGame = useCallback(() => {
    const newExercises = getRandomPassivExercises(8)
    setExercises(newExercises)
    setCurrentIndex(0)
    setUserInput("")
    setShowSolution(false)
    setShowHint(false)
    setScore(0)
    setStreak(0)
    setGameOver(false)
    setFeedback(null)
    setMood("idle")
  }, [])

  if (exercises.length === 0) {
    return (
      <GameShell
        title="Aktiv statt Passiv"
        subtitle="Lade Übungen..."
        accentColor="orange"
        onBack={() => router.push("/stil")}
      >
        <GameCard>
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full" />
          </div>
        </GameCard>
      </GameShell>
    )
  }

  return (
    <GameShell
      title="Aktiv statt Passiv"
      subtitle="Formuliere Passivsätze in Aktivsätze um"
      accentColor="orange"
      onBack={() => router.push("/stil")}
    >
      <ConfettiCanvas canvasRef={canvasRef} />

      <GameHUD score={score} streak={streak} level={{ current: currentIndex + 1, total: exercises.length }} />

      <Shaker trigger={shakeError}>
        <GameCard>
          {/* Mascot */}
          <div className="absolute top-4 right-4">
            <ReactiveMascot mood={mood} />
          </div>

          {/* Game Over Screen */}
          {gameOver ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Geschafft!</h2>
              <p className="text-slate-600 mb-6">Du hast {score} Punkte erreicht!</p>
              <BouncyButton onClick={resetGame}>
                <RotateCcw className="w-4 h-4" />
                Nochmal spielen
              </BouncyButton>
            </motion.div>
          ) : (
            <>
              {/* Passiv Sentence */}
              <div className="mb-6 p-6 bg-gradient-to-br from-orange-50/50 to-amber-50/50 rounded-2xl border border-orange-100">
                <p className="text-sm text-orange-600 mb-2 font-medium">Passiv:</p>
                <p className="text-lg text-slate-800 font-medium">{currentExercise.passivSentence}</p>
              </div>

              {/* Hint Button */}
              {!showHint && !showSolution && (
                <motion.button
                  onClick={() => setShowHint(true)}
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-orange-500 transition-colors mb-4 mx-auto"
                >
                  <Lightbulb className="w-4 h-4" />
                  Hinweis anzeigen (-20 Punkte)
                </motion.button>
              )}

              {/* Hint */}
              {showHint && !showSolution && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-amber-50 rounded-xl border border-amber-200 text-center"
                >
                  <p className="text-sm text-amber-700">
                    <strong>Hinweis:</strong> {currentExercise.hint}
                  </p>
                  <p className="text-xs text-amber-600 mt-1">Handelnde Person: {currentExercise.subject}</p>
                </motion.div>
              )}

              {/* Input */}
              <div className="mb-6">
                <p className="text-sm text-slate-600 mb-2">Deine aktive Formulierung:</p>
                <Textarea
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Schreibe den Satz aktiv..."
                  className="text-lg min-h-[100px]"
                  disabled={showSolution}
                />
              </div>

              {/* Feedback */}
              <FeedbackMessage
                show={showSolution && feedback !== null}
                type={feedback?.isCorrect ? "success" : "error"}
                message={feedback?.isCorrect ? "Richtig!" : `Mögliche Lösung: "${feedback?.bestMatch}"`}
                explanation={currentExercise.explanation}
              />

              {/* Rule Badge */}
              {showSolution && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 mt-4"
                >
                  <BookOpen className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-500">
                    Alle Lösungen: {currentExercise.aktivSolutions.join(" | ")}
                  </span>
                </motion.div>
              )}

              {/* Buttons */}
              <div className="flex justify-center gap-4 mt-6">
                <BouncyButton
                  variant="secondary"
                  onClick={() => {
                    setUserInput("")
                    setShowHint(false)
                  }}
                  disabled={showSolution}
                >
                  <RotateCcw className="w-4 h-4" />
                  Löschen
                </BouncyButton>

                {!showSolution ? (
                  <BouncyButton onClick={checkSolution} disabled={!userInput.trim()}>
                    <Check className="w-4 h-4" />
                    Prüfen
                  </BouncyButton>
                ) : (
                  <BouncyButton onClick={nextExercise}>
                    Weiter
                    <ArrowRight className="w-4 h-4" />
                  </BouncyButton>
                )}
              </div>
            </>
          )}
        </GameCard>
      </Shaker>
    </GameShell>
  )
}
