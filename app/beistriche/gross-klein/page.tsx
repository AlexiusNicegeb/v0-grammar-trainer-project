"use client"

import { useReducer, useCallback, useEffect, useMemo } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { RotateCcw, Check, ArrowRight, BookOpen } from "lucide-react"
import { GameShell } from "@/components/game/game-shell"
import { GameHUD } from "@/components/game/game-hud"
import { GameCard } from "@/components/game/game-card"
import { BouncyButton } from "@/components/game/bouncy-button"
import { ReactiveMascot, type Mood } from "@/components/game/reactive-mascot"
import { FeedbackMessage } from "@/components/game/feedback-message"
import { Shaker } from "@/components/game/shaker"
import { useSensoryFeedback } from "@/hooks/use-sensory-feedback"
import { useConfetti, ConfettiCanvas } from "@/components/game/confetti"
import { cn } from "@/lib/utils"
import { getRandomCasingExercises, prepareExercise, type CasingExercise } from "@/lib/exercises/casing-exercises"
import { GAME_CONFIG } from "@/lib/game-config"

interface PreparedExercise {
  exercise: CasingExercise
  displayWords: string[]
  wrongIndices: number[]
}

interface GameState {
  exercises: CasingExercise[]
  currentIndex: number
  prepared: PreparedExercise | null
  userWords: string[]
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
  | { type: "INIT"; exercises: CasingExercise[]; prepared: PreparedExercise }
  | { type: "TOGGLE_CASE"; index: number }
  | { type: "SUBMIT_CORRECT" }
  | { type: "SUBMIT_WRONG" }
  | { type: "NEXT"; prepared: PreparedExercise }
  | { type: "RESET"; exercises: CasingExercise[]; prepared: PreparedExercise }
  | { type: "SET_MOOD"; mood: Mood }
  | { type: "CLEAR_SHAKE" }
  | { type: "RESET_INPUT" }

const initialState: GameState = {
  exercises: [],
  currentIndex: 0,
  prepared: null,
  userWords: [],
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
      return {
        ...initialState,
        exercises: action.exercises,
        prepared: action.prepared,
        userWords: [...action.prepared.displayWords],
      }

    case "TOGGLE_CASE": {
      const newWords = [...state.userWords]
      const word = newWords[action.index]
      if (word.charAt(0) === word.charAt(0).toUpperCase()) {
        newWords[action.index] = word.charAt(0).toLowerCase() + word.slice(1)
      } else {
        newWords[action.index] = word.charAt(0).toUpperCase() + word.slice(1)
      }
      return { ...state, userWords: newWords }
    }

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
        prepared: action.prepared,
        userWords: [...action.prepared.displayWords],
        showSolution: false,
        isCorrect: null,
      }
    }

    case "RESET":
      return {
        ...initialState,
        exercises: action.exercises,
        prepared: action.prepared,
        userWords: [...action.prepared.displayWords],
      }

    case "SET_MOOD":
      return { ...state, mood: action.mood }

    case "CLEAR_SHAKE":
      return { ...state, shakeError: false }

    case "RESET_INPUT":
      return {
        ...state,
        userWords: state.prepared ? [...state.prepared.displayWords] : [],
        showSolution: false,
        isCorrect: null,
      }

    default:
      return state
  }
}

export default function CasingTrainer() {
  const router = useRouter()
  const { trigger } = useSensoryFeedback()
  const { canvasRef, fire: fireConfetti } = useConfetti()

  const [state, dispatch] = useReducer(gameReducer, initialState)

  // Initialize exercises
  useEffect(() => {
    const newExercises = getRandomCasingExercises(GAME_CONFIG.EXERCISES_PER_ROUND)
    if (newExercises.length > 0) {
      const prep = prepareExercise(newExercises[0])
      dispatch({ type: "INIT", exercises: newExercises, prepared: prep })
    }
  }, [])

  const currentExercise = state.exercises[state.currentIndex]

  const toggleCase = useCallback(
    (index: number) => {
      if (state.showSolution || state.gameOver) return
      trigger("click")
      dispatch({ type: "TOGGLE_CASE", index })
    },
    [state.showSolution, state.gameOver, trigger],
  )

  const correctWords = useMemo(() => {
    if (!currentExercise) return []
    return currentExercise.words.map((w) => {
      if (w.shouldBeUppercase) {
        return w.text.charAt(0).toUpperCase() + w.text.slice(1).toLowerCase()
      }
      return w.text.toLowerCase()
    })
  }, [currentExercise])

  const checkSolution = useCallback(() => {
    if (!currentExercise || !state.prepared) return

    const allCorrect = state.userWords.every(
      (word, i) => word.toLowerCase() === correctWords[i].toLowerCase() && word === correctWords[i],
    )

    if (allCorrect) {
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
  }, [currentExercise, state.prepared, state.userWords, correctWords, state.streak, trigger, fireConfetti])

  const nextExercise = useCallback(() => {
    if (state.currentIndex >= state.exercises.length - 1) {
      dispatch({ type: "SET_MOOD", mood: "excited" })
      fireConfetti()
      dispatch({ type: "NEXT", prepared: state.prepared! })
      return
    }

    const nextIdx = state.currentIndex + 1
    const prep = prepareExercise(state.exercises[nextIdx])
    dispatch({ type: "NEXT", prepared: prep })
  }, [state.currentIndex, state.exercises, state.prepared, fireConfetti])

  const resetGame = useCallback(() => {
    const newExercises = getRandomCasingExercises(GAME_CONFIG.EXERCISES_PER_ROUND)
    if (newExercises.length > 0) {
      const prep = prepareExercise(newExercises[0])
      dispatch({ type: "RESET", exercises: newExercises, prepared: prep })
    }
  }, [])

  const getWordStatus = useCallback(
    (index: number): "correct" | "wrong" | "changed" | null => {
      if (!currentExercise || !state.prepared) return null

      const userWord = state.userWords[index]
      const correctWord = correctWords[index]
      const originalWord = state.prepared.displayWords[index]

      if (state.showSolution) {
        if (userWord === correctWord) return "correct"
        return "wrong"
      }

      if (userWord !== originalWord) return "changed"
      return null
    },
    [currentExercise, state.prepared, state.userWords, correctWords, state.showSolution],
  )

  if (state.exercises.length === 0 || !state.prepared) {
    return (
      <GameShell
        title="Groß-/Kleinschreibung"
        subtitle="Lade Übungen..."
        accentColor="blue"
        onBack={() => router.push("/beistriche")}
      >
        <GameCard>
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full" />
          </div>
        </GameCard>
      </GameShell>
    )
  }

  return (
    <GameShell
      title="Groß-/Kleinschreibung"
      subtitle="Klicke auf Wörter, um zwischen Groß- und Kleinschreibung zu wechseln"
      accentColor="blue"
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
              <div className="mb-6 p-6 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 rounded-2xl border border-blue-100">
                <p className="text-sm text-slate-500 mb-4 text-center">
                  Klicke auf Wörter, um Groß-/Kleinschreibung zu ändern:
                </p>
                <div className="flex flex-wrap justify-center items-center gap-2">
                  {state.userWords.map((word, i) => {
                    const status = getWordStatus(i)
                    return (
                      <motion.button
                        key={i}
                        onClick={() => toggleCase(i)}
                        disabled={state.showSolution}
                        whileHover={{ scale: state.showSolution ? 1 : 1.05 }}
                        whileTap={{ scale: state.showSolution ? 1 : 0.95 }}
                        animate={
                          status === "correct"
                            ? { scale: [1, 1.15, 1] }
                            : status === "wrong"
                              ? { x: [-5, 5, -5, 5, 0] }
                              : {}
                        }
                        className={cn(
                          "px-4 py-2 rounded-xl font-medium transition-all shadow-sm text-base",
                          state.showSolution && status === "correct" && "bg-emerald-500 text-white shadow-emerald-200",
                          state.showSolution && status === "wrong" && "bg-rose-500 text-white shadow-rose-200",
                          !state.showSolution && status === "changed" && "bg-sky-500 text-white shadow-sky-200",
                          !state.showSolution &&
                            status !== "changed" &&
                            "bg-white border border-slate-200 hover:bg-blue-50 hover:border-blue-200 text-slate-700",
                          state.showSolution && "cursor-not-allowed",
                        )}
                      >
                        {word}
                      </motion.button>
                    )
                  })}
                </div>

                {state.showSolution && !state.isCorrect && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 pt-4 border-t border-blue-100"
                  >
                    <p className="text-sm text-slate-500 mb-2 text-center">Richtige Schreibweise:</p>
                    <div className="flex flex-wrap justify-center items-center gap-2">
                      {correctWords.map((word, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              <FeedbackMessage
                show={state.showSolution}
                type={state.isCorrect ? "success" : "error"}
                message={state.isCorrect ? "Richtig!" : "Nicht ganz richtig"}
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
                  <BouncyButton onClick={checkSolution}>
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
