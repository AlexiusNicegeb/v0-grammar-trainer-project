"use client"

import { useReducer, useCallback, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { RotateCcw, Check, ArrowRight, BookOpen } from "lucide-react"
import { GameShell } from "@/components/game/game-shell"
import { GameHUD } from "@/components/game/game-hud"
import { GameCard } from "@/components/game/game-card"
import { WordButton } from "@/components/game/word-button"
import { BouncyButton } from "@/components/game/bouncy-button"
import { ReactiveMascot, type Mood } from "@/components/game/reactive-mascot"
import { FeedbackMessage } from "@/components/game/feedback-message"
import { Shaker } from "@/components/game/shaker"
import { useSensoryFeedback } from "@/hooks/use-sensory-feedback"
import { useConfetti, ConfettiCanvas } from "@/components/game/confetti"
import { Input } from "@/components/ui/input"
import { getRandomRechtschreibExercises, type RechtschreibExercise } from "@/lib/exercises/rechtschreib-exercises"
import { GAME_CONFIG } from "@/lib/game-config"

interface GameState {
  exercises: RechtschreibExercise[]
  currentIndex: number
  selectedIndex: number | null
  correction: string
  score: number
  streak: number
  lifePoints: number
  gameOver: boolean
  showSolution: boolean
  isCorrect: boolean | null
  shakeError: boolean
  mood: Mood
}

type GameAction =
  | { type: "INIT"; exercises: RechtschreibExercise[] }
  | { type: "SELECT_WORD"; index: number }
  | { type: "SET_CORRECTION"; correction: string }
  | { type: "SUBMIT_CORRECT" }
  | { type: "SUBMIT_WRONG" }
  | { type: "NEXT" }
  | { type: "RESET"; exercises: RechtschreibExercise[] }
  | { type: "SET_MOOD"; mood: Mood }
  | { type: "CLEAR_SHAKE" }
  | { type: "RESET_INPUT" }

const initialState: GameState = {
  exercises: [],
  currentIndex: 0,
  selectedIndex: null,
  correction: "",
  score: 0,
  streak: 0,
  lifePoints: GAME_CONFIG.STARTING_LIFE_POINTS,
  gameOver: false,
  showSolution: false,
  isCorrect: null,
  shakeError: false,
  mood: "idle",
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "INIT":
      return { ...initialState, exercises: action.exercises }

    case "SELECT_WORD":
      return { ...state, selectedIndex: action.index, correction: "" }

    case "SET_CORRECTION":
      return { ...state, correction: action.correction }

    case "SUBMIT_CORRECT": {
      const bonus = state.streak >= GAME_CONFIG.STREAK_THRESHOLD ? GAME_CONFIG.STREAK_BONUS_POINTS : 0
      return {
        ...state,
        showSolution: true,
        isCorrect: true,
        score: state.score + GAME_CONFIG.BASE_POINTS_CORRECT + bonus,
        streak: state.streak + 1,
        mood: "happy",
      }
    }

    case "SUBMIT_WRONG": {
      const newLife = Math.max(0, state.lifePoints - GAME_CONFIG.DAMAGE_PER_ERROR)
      return {
        ...state,
        showSolution: true,
        isCorrect: false,
        streak: 0,
        lifePoints: newLife,
        gameOver: newLife <= 0,
        mood: "sad",
        shakeError: true,
      }
    }

    case "NEXT": {
      const nextIndex = state.currentIndex + 1
      if (nextIndex >= state.exercises.length) {
        return { ...state, gameOver: true, mood: "excited" }
      }
      return {
        ...state,
        currentIndex: nextIndex,
        selectedIndex: null,
        correction: "",
        showSolution: false,
        isCorrect: null,
      }
    }

    case "RESET":
      return { ...initialState, exercises: action.exercises }

    case "SET_MOOD":
      return { ...state, mood: action.mood }

    case "CLEAR_SHAKE":
      return { ...state, shakeError: false }

    case "RESET_INPUT":
      return {
        ...state,
        selectedIndex: null,
        correction: "",
        showSolution: false,
        isCorrect: null,
      }

    default:
      return state
  }
}

export default function RechtschreibTrainer() {
  const router = useRouter()
  const { trigger } = useSensoryFeedback()
  const { canvasRef, fire: fireConfetti } = useConfetti()

  const [state, dispatch] = useReducer(gameReducer, initialState)

  // Initialize exercises
  useEffect(() => {
    const newExercises = getRandomRechtschreibExercises(GAME_CONFIG.EXERCISES_PER_ROUND)
    dispatch({ type: "INIT", exercises: newExercises })
  }, [])

  const currentExercise = state.exercises[state.currentIndex]

  const selectWord = useCallback(
    (index: number) => {
      if (state.showSolution || state.gameOver) return
      trigger("click")
      dispatch({ type: "SELECT_WORD", index })
    },
    [state.showSolution, state.gameOver, trigger],
  )

  const checkSolution = useCallback(() => {
    if (!currentExercise || state.selectedIndex === null) return

    const foundCorrectWord = state.selectedIndex === currentExercise.errorIndex
    const correctedProperly =
      foundCorrectWord && state.correction.toLowerCase().trim() === currentExercise.correctWord.toLowerCase()

    if (correctedProperly) {
      dispatch({ type: "SUBMIT_CORRECT" })
      trigger("success")
      if (state.streak >= GAME_CONFIG.STREAK_THRESHOLD) {
        trigger("streak")
        fireConfetti()
      }
    } else {
      dispatch({ type: "SUBMIT_WRONG" })
      trigger("error")
      setTimeout(() => dispatch({ type: "CLEAR_SHAKE" }), GAME_CONFIG.SHAKE_DURATION)
    }

    setTimeout(() => dispatch({ type: "SET_MOOD", mood: "idle" }), GAME_CONFIG.MOOD_RESET_DELAY)
  }, [currentExercise, state.selectedIndex, state.correction, state.streak, trigger, fireConfetti])

  const nextExercise = useCallback(() => {
    if (state.currentIndex >= state.exercises.length - 1) {
      dispatch({ type: "SET_MOOD", mood: "excited" })
      fireConfetti()
    }
    dispatch({ type: "NEXT" })
  }, [state.currentIndex, state.exercises.length, fireConfetti])

  const resetGame = useCallback(() => {
    const newExercises = getRandomRechtschreibExercises(GAME_CONFIG.EXERCISES_PER_ROUND)
    dispatch({ type: "RESET", exercises: newExercises })
  }, [])

  const getWordCorrectStatus = useCallback(
    (index: number): boolean | null => {
      if (!state.showSolution || !currentExercise) return null

      if (index === currentExercise.errorIndex && state.selectedIndex === index) {
        return state.isCorrect
      }
      if (index === state.selectedIndex && index !== currentExercise.errorIndex) {
        return false
      }
      return null
    },
    [state.showSolution, currentExercise, state.selectedIndex, state.isCorrect],
  )

  const isMissing = useCallback(
    (index: number): boolean => {
      if (!state.showSolution || !currentExercise) return false
      return index === currentExercise.errorIndex && state.selectedIndex !== index
    },
    [state.showSolution, currentExercise, state.selectedIndex],
  )

  if (state.exercises.length === 0) {
    return (
      <GameShell
        title="Rechtschreib-Training"
        subtitle="Lade Übungen..."
        accentColor="emerald"
        onBack={() => router.push("/beistriche")}
      >
        <GameCard>
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full" />
          </div>
        </GameCard>
      </GameShell>
    )
  }

  return (
    <GameShell
      title="Rechtschreib-Training"
      subtitle="Finde das falsch geschriebene Wort und korrigiere es"
      accentColor="emerald"
      onBack={() => router.push("/beistriche")}
    >
      <ConfettiCanvas canvasRef={canvasRef} />

      <GameHUD
        score={state.score}
        lifePoints={state.lifePoints}
        streak={state.streak}
        level={{ current: state.currentIndex + 1, total: state.exercises.length }}
      />

      <Shaker trigger={state.shakeError}>
        <GameCard>
          <div className="absolute top-4 right-4">
            <ReactiveMascot mood={state.mood} />
          </div>

          {state.gameOver ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <h2 className="text-2xl font-bold text-slate-800 mb-2">
                {state.lifePoints <= 0 ? "Spiel vorbei!" : "Geschafft!"}
              </h2>
              <p className="text-slate-600 mb-6">Du hast {state.score} Punkte erreicht!</p>
              <BouncyButton onClick={resetGame}>
                <RotateCcw className="w-4 h-4" />
                Nochmal spielen
              </BouncyButton>
            </motion.div>
          ) : (
            <>
              <div className="mb-6 p-6 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 rounded-2xl border border-emerald-100">
                <p className="text-sm text-slate-500 mb-4 text-center">Klicke auf das falsch geschriebene Wort:</p>
                <div className="flex flex-wrap justify-center items-center gap-2">
                  {currentExercise.sentence.map((word, i) => (
                    <WordButton
                      key={i}
                      word={word}
                      selected={state.selectedIndex === i}
                      correct={getWordCorrectStatus(i)}
                      missing={isMissing(i)}
                      disabled={state.showSolution}
                      onClick={() => selectWord(i)}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence>
                {state.selectedIndex !== null && !state.showSolution && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -10, height: 0 }}
                    className="mb-6"
                  >
                    <p className="text-sm text-slate-600 mb-2 text-center">
                      Wie schreibt man &quot;{currentExercise.sentence[state.selectedIndex]}&quot; richtig?
                    </p>
                    <Input
                      value={state.correction}
                      onChange={(e) => dispatch({ type: "SET_CORRECTION", correction: e.target.value })}
                      onKeyDown={(e) => e.key === "Enter" && state.correction && checkSolution()}
                      placeholder="Richtige Schreibweise..."
                      className="text-center text-lg max-w-xs mx-auto"
                      autoFocus
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <FeedbackMessage
                show={state.showSolution}
                type={state.isCorrect ? "success" : "error"}
                message={
                  state.isCorrect
                    ? "Richtig!"
                    : state.selectedIndex === currentExercise.errorIndex
                      ? `Fast! Die richtige Schreibweise ist "${currentExercise.correctWord}"`
                      : `Das falsche Wort war "${currentExercise.sentence[currentExercise.errorIndex]}" → "${currentExercise.correctWord}"`
                }
                explanation={currentExercise.explanation}
              />

              {state.showSolution && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 mt-4"
                >
                  <BookOpen className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-500">
                    Regel: <span className="font-medium text-slate-700">{currentExercise.rule}</span>
                  </span>
                </motion.div>
              )}

              <div className="flex justify-center gap-4 mt-6">
                <BouncyButton
                  variant="secondary"
                  onClick={() => dispatch({ type: "RESET_INPUT" })}
                  disabled={state.showSolution}
                >
                  <RotateCcw className="w-4 h-4" />
                  Zurücksetzen
                </BouncyButton>

                {!state.showSolution ? (
                  <BouncyButton onClick={checkSolution} disabled={state.selectedIndex === null || !state.correction}>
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
