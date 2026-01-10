"use client"

import { useState, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Check, ArrowRight, Lightbulb, BookOpen, Plus, X } from "lucide-react"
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
import { getRandomSchachtelsatzExercises, type SchachtelsatzExercise } from "@/lib/exercises/schachtelsatz-exercises"

export default function SchachtelsatzTrainer() {
  const router = useRouter()
  const { trigger } = useSensoryFeedback()
  const { canvasRef, fire: fireConfetti } = useConfetti()

  const [exercises, setExercises] = useState<SchachtelsatzExercise[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [userSentences, setUserSentences] = useState<string[]>(["", ""])
  const [showSolution, setShowSolution] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [shakeError, setShakeError] = useState(false)
  const [mood, setMood] = useState<Mood>("idle")
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  // Initialize exercises
  useEffect(() => {
    const newExercises = getRandomSchachtelsatzExercises(6)
    setExercises(newExercises)
  }, [])

  const currentExercise = exercises[currentIndex]

  const addSentence = () => {
    if (userSentences.length < 5) {
      setUserSentences([...userSentences, ""])
    }
  }

  const removeSentence = (index: number) => {
    if (userSentences.length > 2) {
      setUserSentences(userSentences.filter((_, i) => i !== index))
    }
  }

  const updateSentence = (index: number, value: string) => {
    const newSentences = [...userSentences]
    newSentences[index] = value
    setUserSentences(newSentences)
  }

  // Prüfe ob die Aufteilung sinnvoll ist
  const checkSolution = useCallback(() => {
    if (!currentExercise) return

    const filledSentences = userSentences.filter((s) => s.trim().length > 0)

    // Mindestens 2 Sätze müssen eingegeben werden
    if (filledSentences.length < 2) {
      setIsCorrect(false)
      setShowSolution(true)
      trigger("error")
      setShakeError(true)
      setTimeout(() => setShakeError(false), 500)
      setMood("sad")
      setTimeout(() => setMood("idle"), 1500)
      return
    }

    // Prüfe ob Hauptinhalte des Originalsatzes abgedeckt sind
    const originalWords = currentExercise.complexSentence
      .toLowerCase()
      .replace(/[.,!?;:]/g, "")
      .split(/\s+/)
      .filter((w) => w.length > 3) // nur relevante Wörter

    const userWords = filledSentences
      .join(" ")
      .toLowerCase()
      .replace(/[.,!?;:]/g, "")
      .split(/\s+/)

    const coverage = originalWords.filter((w) => userWords.some((uw) => uw.includes(w) || w.includes(uw))).length

    const coverageRatio = coverage / originalWords.length

    // Erfolg wenn mindestens 60% der Schlüsselwörter abgedeckt und mindestens 2 Sätze
    const success = coverageRatio >= 0.5 && filledSentences.length >= 2

    setShowSolution(true)
    setIsCorrect(success)

    if (success) {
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
  }, [currentExercise, userSentences, streak, showHint, trigger, fireConfetti])

  const nextExercise = useCallback(() => {
    if (currentIndex >= exercises.length - 1) {
      setMood("excited")
      fireConfetti()
      setGameOver(true)
      return
    }

    setCurrentIndex((idx) => idx + 1)
    setUserSentences(["", ""])
    setShowSolution(false)
    setShowHint(false)
    setIsCorrect(null)
  }, [currentIndex, exercises.length, fireConfetti])

  const resetGame = useCallback(() => {
    const newExercises = getRandomSchachtelsatzExercises(6)
    setExercises(newExercises)
    setCurrentIndex(0)
    setUserSentences(["", ""])
    setShowSolution(false)
    setShowHint(false)
    setScore(0)
    setStreak(0)
    setGameOver(false)
    setIsCorrect(null)
    setMood("idle")
  }, [])

  if (exercises.length === 0) {
    return (
      <GameShell
        title="Schachtelsätze auflösen"
        subtitle="Lade Übungen..."
        accentColor="purple"
        onBack={() => router.push("/stil")}
      >
        <GameCard>
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full" />
          </div>
        </GameCard>
      </GameShell>
    )
  }

  return (
    <GameShell
      title="Schachtelsätze auflösen"
      subtitle="Teile komplexe Sätze in einfache Aussagen auf"
      accentColor="purple"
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
              {/* Complex Sentence */}
              <div className="mb-6 p-6 bg-gradient-to-br from-purple-50/50 to-violet-50/50 rounded-2xl border border-purple-100">
                <p className="text-sm text-purple-600 mb-2 font-medium">Schachtelsatz:</p>
                <p className="text-lg text-slate-800 font-medium leading-relaxed">{currentExercise.complexSentence}</p>
              </div>

              {/* Hint Button */}
              {!showHint && !showSolution && (
                <motion.button
                  onClick={() => setShowHint(true)}
                  className="flex items-center gap-2 text-sm text-slate-500 hover:text-purple-500 transition-colors mb-4 mx-auto"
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
                  className="mb-4 p-3 bg-violet-50 rounded-xl border border-violet-200 text-center"
                >
                  <p className="text-sm text-violet-700">
                    <strong>Hinweis:</strong> {currentExercise.hint}
                  </p>
                </motion.div>
              )}

              {/* Input Fields */}
              <div className="mb-6 space-y-3">
                <p className="text-sm text-slate-600">Teile in einfache Sätze auf:</p>
                <AnimatePresence>
                  {userSentences.map((sentence, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex items-start gap-2"
                    >
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 text-purple-600 text-sm font-medium flex items-center justify-center mt-2">
                        {index + 1}
                      </span>
                      <Textarea
                        value={sentence}
                        onChange={(e) => updateSentence(index, e.target.value)}
                        placeholder={`Satz ${index + 1}...`}
                        className="flex-1 min-h-[60px]"
                        disabled={showSolution}
                      />
                      {userSentences.length > 2 && !showSolution && (
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeSentence(index)}
                          className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center mt-2 hover:bg-rose-200 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </motion.button>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {!showSolution && userSentences.length < 5 && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={addSentence}
                    className="flex items-center gap-2 text-sm text-purple-500 hover:text-purple-600 transition-colors ml-8"
                  >
                    <Plus className="w-4 h-4" />
                    Weiteren Satz hinzufügen
                  </motion.button>
                )}
              </div>

              {/* Feedback */}
              <FeedbackMessage
                show={showSolution}
                type={isCorrect ? "success" : "error"}
                message={isCorrect ? "Gut aufgeteilt!" : "Versuche es nochmal mit einer klareren Aufteilung"}
                explanation={currentExercise.explanation}
              />

              {/* Example Solution */}
              {showSolution && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-purple-50 rounded-xl border border-purple-200"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-purple-500" />
                    <span className="text-sm font-medium text-purple-700">Beispiellösung:</span>
                  </div>
                  <ul className="space-y-1">
                    {currentExercise.simpleSolutions[0].map((sentence, i) => (
                      <li key={i} className="text-sm text-slate-700 flex items-start gap-2">
                        <span className="text-purple-500 font-medium">{i + 1}.</span>
                        {sentence}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}

              {/* Buttons */}
              <div className="flex justify-center gap-4 mt-6">
                <BouncyButton
                  variant="secondary"
                  onClick={() => {
                    setUserSentences(["", ""])
                    setShowHint(false)
                  }}
                  disabled={showSolution}
                >
                  <RotateCcw className="w-4 h-4" />
                  Löschen
                </BouncyButton>

                {!showSolution ? (
                  <BouncyButton onClick={checkSolution} disabled={userSentences.filter((s) => s.trim()).length < 2}>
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
