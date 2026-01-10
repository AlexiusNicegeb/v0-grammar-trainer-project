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
import { getRandomExercises, type KommaExercise } from "@/lib/exercises/komma-exercises"
import { GAME_CONFIG } from "@/lib/game-config"

interface GameState {
  exercises: KommaExercise[]
  currentIndex: number
  commas: boolean[]
  score: number
  streak: number
  lifePoints: number
  time: number
  gameOver: boolean
  showSolution: boolean
  isCorrect: boolean | null
  shakeError: boolean
  mood: Mood
}

type GameAction =
  | { type: "INIT"; exercises: KommaExercise[] }
  | { type: "TOGGLE_COMMA"; index: number }
  | { type: "SUBMIT_CORRECT" }
  | { type: "SUBMIT_WRONG" }
  | { type: "NEXT" }
  | { type: "RESET"; exercises: KommaExercise[] }
  | { type: "SET_MOOD"; mood: Mood }
  | { type: "CLEAR_SHAKE" }
  | { type: "RESET_INPUT" }
  | { type: "TICK" }

const initialState: GameState = {
  exercises: [],
  currentIndex: 0,
  commas: [],
  score: 0,
  streak: 0,
  lifePoints: GAME_CONFIG.STARTING_LIFE_POINTS,
  time: 0,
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
        commas: new Array(action.exercises[0]?.sentence.length || 0).fill(false),
      }

    case "TOGGLE_COMMA": {
      const newCommas = [...state.commas]
      newCommas[action.index] = !newCommas[action.index]
      return { ...state, commas: newCommas }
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
        commas: new Array(state.exercises[nextIndex].sentence.length).fill(false),
        showSolution: false,
        isCorrect: null,
      }
    }

    case "RESET":
      return {
        ...initialState,
        exercises: action.exercises,
        commas: new Array(action.exercises[0]?.sentence.length || 0).fill(false),
      }

    case "SET_MOOD":
      return { ...state, mood: action.mood }

    case "CLEAR_SHAKE":
      return { ...state, shakeError: false }

    case "RESET_INPUT": {
      const currentExercise = state.exercises[state.currentIndex]
      return {
        ...state,
        commas: new Array(currentExercise?.sentence.length || 0).fill(false),
        showSolution: false,
        isCorrect: null,
      }
    }

    case "TICK":
      return { ...state, time: state.time + 1 }

    default:
      return state
  }
}

export default function KommaTrainer() {
  const router = useRouter()
  const { trigger } = useSensoryFeedback()
  const { canvasRef, fire: fireConfetti } = useConfetti()

  const [state, dispatch] = useReducer(gameReducer, initialState)

  // Initialize exercises
  useEffect(() => {
    const newExercises = getRandomExercises(GAME_CONFIG.EXERCISES_PER_ROUND)
    dispatch({ type: "INIT", exercises: newExercises })
  }, [])

  // Timer
  useEffect(() => {
    if (state.gameOver || state.exercises.length === 0) return
    const interval = setInterval(() => dispatch({ type: "TICK" }), 1000)
    return () => clearInterval(interval)
  }, [state.gameOver, state.exercises.length])

  const currentExercise = state.exercises[state.currentIndex]

  const toggleComma = useCallback(
    (index: number) => {
      if (state.showSolution || state.gameOver) return
      trigger("click")
      dispatch({ type: "TOGGLE_COMMA", index })
    },
    [state.showSolution, state.gameOver, trigger],
  )

  const checkSolution = useCallback(() => {
    if (!currentExercise) return

    const userCommaPositions = state.commas.map((c, i) => (c ? i : -1)).filter((i) => i !== -1)
    const correctPositions = currentExercise.commaPositions
    const isAllCorrect =
      userCommaPositions.length === correctPositions.length &&
      userCommaPositions.every((pos) => correctPositions.includes(pos))

    if (isAllCorrect) {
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
  }, [currentExercise, state.commas, state.streak, trigger, fireConfetti])

  const nextExercise = useCallback(() => {
    if (state.currentIndex >= state.exercises.length - 1) {
      dispatch({ type: "SET_MOOD", mood: "excited" })
      fireConfetti()
    }
    dispatch({ type: "NEXT" })
  }, [state.currentIndex, state.exercises.length, fireConfetti])

  const resetGame = useCallback(() => {
    const newExercises = getRandomExercises(GAME_CONFIG.EXERCISES_PER_ROUND)
    dispatch({ type: "RESET", exercises: newExercises })
  }, [])

  const getWordCorrectStatus = useCallback(
    (index: number): boolean | null => {
      if (!state.showSolution || !currentExercise) return null

      const shouldHaveComma = currentExercise.commaPositions.includes(index)
      const hasComma = state.commas[index]

      if (shouldHaveComma && hasComma) return true
      if (!shouldHaveComma && hasComma) return false
      if (shouldHaveComma && !hasComma) return false
      return null
    },
    [state.showSolution, currentExercise, state.commas],
  )

  const isMissing = useCallback(
    (index: number): boolean => {
      if (!state.showSolution || !currentExercise) return false
      return currentExercise.commaPositions.includes(index) && !state.commas[index]
    },
    [state.showSolution, currentExercise, state.commas],
  )

  if (state.exercises.length === 0) {
    return (
      <GameShell
        title="Beistrich-Training"
        subtitle="Lade Übungen..."
        accentColor="green"
        onBack={() => router.push("/beistriche")}
      >
        <GameCard>
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full" />
          </div>
        </GameCard>
      </GameShell>
    )
  }

  return (
    <GameShell
      title="Beistrich-Training"
      subtitle="Klicke auf Wörter, nach denen ein Beistrich kommt"
      accentColor="green"
      onBack={() => router.push("/beistriche")}
    >
      <ConfettiCanvas canvasRef={canvasRef} />

      <GameHUD
        score={state.score}
        lifePoints={state.lifePoints}
        time={state.time}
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
              <p className="text-slate-600 mb-6">
                Du hast {state.score} Punkte in {Math.floor(state.time / 60)}:
                {(state.time % 60).toString().padStart(2, "0")} erreicht!
              </p>
              <BouncyButton onClick={resetGame}>
                <RotateCcw className="w-4 h-4" />
                Nochmal spielen
              </BouncyButton>
            </motion.div>
          ) : (
            <>
              <div className="mb-6 p-6 bg-gradient-to-br from-green-50/50 to-emerald-50/50 rounded-2xl border border-green-100">
                <div className="flex flex-wrap justify-center items-center gap-2">
                  {currentExercise.sentence.map((word, i) => (
                    <span key={i} className="flex items-center">
                      <WordButton
                        word={word}
                        selected={state.commas[i]}
                        correct={getWordCorrectStatus(i)}
                        missing={isMissing(i)}
                        disabled={state.showSolution}
                        onClick={() => toggleComma(i)}
                      />
                      <AnimatePresence>
                        {state.commas[i] && (
                          <motion.span
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            className="ml-0.5 text-2xl font-bold text-green-500"
                          >
                            ,
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>
                  ))}
                </div>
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
