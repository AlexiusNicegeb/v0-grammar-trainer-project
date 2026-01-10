"use client"

import type React from "react"

import { useState } from "react"
import { ArrowLeft, HelpCircle } from "lucide-react"
import type { TrainerConfig, CategoryConfig } from "../../types"
import { useTrainerGame } from "../../hooks/use-trainer-game"
import { CategoryPicker } from "./category-picker"
import { RuleScreen } from "./rule-screen"
import { GameHUD } from "../hud/game-hud"
import { ExerciseRenderer } from "../exercises/exercise-renderer"
import { SessionComplete } from "../feedback/session-complete"
import { Mascot } from "../shared/mascot"
import { ConfettiOverlay } from "../shared/confetti-overlay"
import { StreakCelebration } from "../shared/streak-celebration"

interface TrainerShellProps {
  config: TrainerConfig
  onBack: () => void
}

export function TrainerShell({ config, onBack }: TrainerShellProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryConfig | null>(null)
  const [showMyErrors, setShowMyErrors] = useState(false)
  const [showRuleModal, setShowRuleModal] = useState(false)

  const game = useTrainerGame({
    category: selectedCategory?.id || (showMyErrors ? "my-errors" : null),
    exerciseType: config.exerciseType,
    enabled: selectedCategory !== null || showMyErrors,
  })

  const currentExplanation =
    selectedCategory?.explanation ||
    (selectedCategory
      ? {
          title: selectedCategory.name,
          text: selectedCategory.description,
          goodExample: selectedCategory.goodExample || "Beispiel mit korrekter Anwendung",
          badExample: selectedCategory.badExample || "Beispiel mit Fehler",
        }
      : null)

  // Calculate accuracy for HUD
  const totalAnswers = game.state.correctCount + game.state.wrongCount
  const accuracy = totalAnswers > 0 ? (game.state.correctCount / totalAnswers) * 100 : 0

  // Category Selection Screen
  if (!selectedCategory && !showMyErrors) {
    return (
      <TrainerLayout config={config} onBack={onBack}>
        <CategoryPicker
          categories={config.categories}
          myErrorsCount={0}
          loadingErrors={false}
          onSelectCategory={setSelectedCategory}
          onSelectMyErrors={() => setShowMyErrors(true)}
        />
      </TrainerLayout>
    )
  }

  if (game.showIntro && currentExplanation && !game.isComplete) {
    return (
      <TrainerLayout
        config={config}
        onBack={() => {
          setSelectedCategory(null)
          setShowMyErrors(false)
          game.reset()
        }}
      >
        <RuleScreen
          title={selectedCategory?.name || "Regel"}
          explanation={currentExplanation}
          onContinue={game.dismissIntro}
          isModal={false}
        />
      </TrainerLayout>
    )
  }

  // Game Complete Screen
  if (game.isComplete) {
    return (
      <TrainerLayout config={config} onBack={onBack}>
        <SessionComplete
          state={game.state}
          category={selectedCategory?.name || "Meine Fehler"}
          onRestart={game.restart}
          onBackToCategories={() => {
            setSelectedCategory(null)
            setShowMyErrors(false)
            game.reset()
          }}
        />
        <ConfettiOverlay particles={game.confettiParticles} />
      </TrainerLayout>
    )
  }

  // Loading
  if (game.isLoading || !game.currentExercise) {
    return (
      <TrainerLayout
        config={config}
        onBack={() => {
          setSelectedCategory(null)
          setShowMyErrors(false)
          game.reset()
        }}
      >
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin w-8 h-8 border-4 border-sky-500 border-t-transparent rounded-full" />
        </div>
      </TrainerLayout>
    )
  }

  // Game Screen
  return (
    <TrainerLayout
      config={config}
      onBack={() => {
        setSelectedCategory(null)
        setShowMyErrors(false)
        game.reset()
      }}
      onHelpClick={currentExplanation ? () => setShowRuleModal(true) : undefined}
    >
      {/* HUD with accuracy for mastery indicator */}
      <GameHUD
        score={game.state.score}
        streak={game.state.streak}
        progress={{
          current: game.state.currentExerciseIndex + 1,
          total: game.state.exercises.length,
        }}
        accuracy={accuracy}
      />

      {/* Exercise */}
      <ExerciseRenderer
        exercise={game.currentExercise}
        onAnswer={game.submitAnswer}
        feedback={game.feedback}
        showRule={game.showRule}
        onNext={game.nextExercise}
        onApplyHint={game.applyHint}
        isSoftFail={game.isSoftFail}
        attempts={game.attempts}
      />

      {/* EDuard Mascot */}
      <Mascot mood={game.mascotMood} message={game.mascotMessage} />

      {/* Confetti */}
      <ConfettiOverlay particles={game.confettiParticles} />

      <StreakCelebration streak={game.state.streak} />

      {showRuleModal && currentExplanation && (
        <RuleScreen
          title={selectedCategory?.name || "Regel"}
          explanation={currentExplanation}
          onContinue={() => setShowRuleModal(false)}
          isModal={true}
          onClose={() => setShowRuleModal(false)}
        />
      )}
    </TrainerLayout>
  )
}

// Layout Wrapper
function TrainerLayout({
  config,
  onBack,
  onHelpClick,
  children,
}: {
  config: TrainerConfig
  onBack: () => void
  onHelpClick?: () => void
  children: React.ReactNode
}) {
  const colorGradients: Record<string, string> = {
    green: "from-green-300/20",
    blue: "from-blue-300/20",
    purple: "from-purple-300/20",
    orange: "from-orange-300/20",
  }

  const colorGradients2: Record<string, string> = {
    green: "bg-emerald-200/15",
    blue: "bg-sky-200/15",
    purple: "bg-violet-200/15",
    orange: "bg-amber-200/15",
  }

  const textColors: Record<string, string> = {
    green: "from-green-500 to-emerald-600",
    blue: "from-blue-500 to-sky-600",
    purple: "from-purple-500 to-violet-600",
    orange: "from-orange-500 to-amber-600",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 relative overflow-hidden">
      {/* Floating Shapes */}
      <div
        className={`absolute top-20 left-10 w-96 h-96 ${colorGradients[config.color] || colorGradients.blue} rounded-full blur-3xl animate-pulse`}
      />
      <div
        className={`absolute bottom-20 right-10 w-80 h-80 ${colorGradients2[config.color] || colorGradients2.blue} rounded-full blur-3xl`}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto p-4 md:p-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Zurück</span>
          </button>
          <div className="text-center">
            <h1
              className={`text-2xl md:text-3xl font-bold bg-gradient-to-r ${textColors[config.color] || textColors.blue} bg-clip-text text-transparent`}
            >
              {config.name}
            </h1>
            <p className="text-sm text-slate-500 hidden sm:block">{config.description}</p>
          </div>
          {onHelpClick ? (
            <button
              onClick={onHelpClick}
              className="p-2 rounded-full hover:bg-white/50 transition-colors text-slate-500 hover:text-slate-700"
              title="Regel anzeigen"
            >
              <HelpCircle className="w-5 h-5" />
            </button>
          ) : (
            <div className="w-9" />
          )}
        </header>

        {/* Main Content */}
        <main>{children}</main>
      </div>
    </div>
  )
}
