"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { TextsorteConfig, MascotMood } from "@/lib/types/textsortentrainer.types"
import { useTrainerGame } from "@/hooks/use-trainer-game"
import { ConfettiCanvas, useConfetti } from "@/components/game/confetti"

// Components
import { TrainerHeader } from "@/components/game/trainer-header"
import { LetterPreview } from "@/components/game/letter-preview"
import { TaskCard } from "@/components/game/task-card"
import { MascotWithBubble } from "@/components/game/mascot-with-bubble"
import { VariantPicker } from "./variant-picker"
import { ExamplesOverlay } from "./examples-overlay"
import { TrainerCompleteOverlay } from "./trainer-complete-overlay"

interface TextsortenTrainerProps {
  config: TextsorteConfig
  onBack: () => void
}

export function TextsortenTrainer({ config, onBack }: TextsortenTrainerProps) {
  const confetti = useConfetti()
  const game = useTrainerGame({ config, confetti })

  const [showExamples, setShowExamples] = useState(false)
  const [inputValue, setInputValue] = useState("")
  const [feedback, setFeedback] = useState<"idle" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const [mascotMood, setMascotMood] = useState<MascotMood>("idle")
  const [mascotMessage, setMascotMessage] = useState("")

  const handleHintUsed = () => {
    game.applyHint()
  }

  const handleShowExamples = () => {
    if (game.currentLevel?.showExamples && game.currentLevel.examples) {
      setShowExamples(true)
    }
  }

  // Convert sections state to LetterSection array for LetterPreview
  const letterSections = config.sections.map((section) => ({
    id: section.id,
    label: section.label,
    align: section.align,
    content: game.state.sections[section.id]?.content || null,
    status: game.state.sections[section.id]?.status || "locked",
  }))

  // Handle Submit
  const handleSubmit = () => {
    if (!inputValue.trim() || !game.currentLevel) return

    if (game.currentLevel.variantMode) {
      // Varianten-Modus: Variante hinzufügen
      const result = game.addVariant(inputValue)
      setFeedback(result.valid ? "success" : "error")
      setErrorMessage(result.feedback)
      setMascotMood(result.valid ? "happy" : "sad")
      setMascotMessage(result.feedback)

      if (result.valid) {
        setInputValue("") // Input leeren für nächste Variante
        setTimeout(() => {
          setFeedback("idle")
          setMascotMood("thinking")
          setMascotMessage("Probier noch eine Variante oder wähle deine beste aus!")
        }, 1500)
      } else {
        setTimeout(() => {
          setFeedback("idle")
          setMascotMood("thinking")
          setMascotMessage("Schau dir den Tipp an!")
        }, 1500)
      }
    } else {
      // Single-Modus: Direkt validieren
      const result = game.submitSingle(inputValue)
      setFeedback(result.valid ? "success" : "error")
      setErrorMessage(result.feedback)
      setMascotMood(result.valid ? "excited" : "sad")
      setMascotMessage(result.feedback)

      if (result.valid) {
        // Auto-advance nach kurzer Pause
        setTimeout(() => {
          game.completeLevel()
          setFeedback("idle")
          setInputValue("")
          setMascotMood("idle")
          setMascotMessage("")
        }, 1200)
      } else {
        setTimeout(() => {
          setFeedback("idle")
          setMascotMood("thinking")
          setMascotMessage("Schau dir den Tipp an!")
        }, 1500)
      }
    }
  }

  // Handle Variante auswählen und Level abschließen
  const handleSelectAndContinue = () => {
    if (game.selectedVariantId) {
      game.completeLevel()
      setInputValue("")
      setMascotMood("excited")
      setMascotMessage("Super Wahl! Weiter geht's!")
      setTimeout(() => {
        setMascotMood("idle")
        setMascotMessage("")
      }, 1500)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-blue-50 relative overflow-hidden">
      <ConfettiCanvas canvasRef={confetti.canvasRef} />

      {/* Floating Shapes */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200/15 rounded-full blur-3xl animate-pulse" />

      {/* Header */}
      <TrainerHeader
        title={config.name}
        subtitle={`Schritt für Schritt zum perfekten ${config.name}`}
        score={game.state.score}
        streak={game.state.streak}
        currentLevel={game.state.currentLevelIndex + 1}
        totalLevels={config.levels.length}
        backHref="/textsorten"
      />

      {/* Main Content */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 py-6 space-y-6">
        {/* Letter Preview */}
        <LetterPreview sections={letterSections} />

        {/* Task Card */}
        {game.currentLevel && (
          <AnimatePresence mode="wait">
            <motion.div
              key={game.state.currentLevelIndex}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.3 }}
            >
              <TaskCard
                level={{
                  id: game.currentLevel.id,
                  sectionId: game.currentLevel.sectionId,
                  label: game.currentLevel.label,
                  question: game.currentLevel.question,
                  context: game.currentLevel.context,
                  hint: game.currentLevel.hint,
                  placeholder: game.currentLevel.placeholder,
                  align: game.currentLevel.align,
                  validationType: game.currentLevel.validation.type as any,
                  validationParams: game.currentLevel.validation.params,
                }}
                value={inputValue}
                onChange={setInputValue}
                onSubmit={handleSubmit}
                feedback={feedback}
                errorMessage={errorMessage}
                onHintUsed={handleHintUsed}
                showExamplesButton={game.currentLevel.showExamples && !!game.currentLevel.examples?.length}
                onShowExamples={handleShowExamples}
                variantMode={game.currentLevel.variantMode}
                variantCount={game.currentVariants.length}
                maxVariants={game.currentLevel.maxVariants || 5}
              />
            </motion.div>
          </AnimatePresence>
        )}

        {/* Varianten-Picker (wenn Varianten-Modus) */}
        {game.currentLevel?.variantMode && game.currentVariants.length > 0 && (
          <VariantPicker
            variants={game.currentVariants}
            selectedId={game.selectedVariantId}
            onSelect={game.selectVariant}
            maxVariants={game.currentLevel.maxVariants || 5}
            onConfirm={handleSelectAndContinue}
          />
        )}

        {/* Mascot */}
        <div className="flex justify-center pt-4">
          <MascotWithBubble mood={mascotMood} message={mascotMessage || undefined} />
        </div>
      </main>

      {/* Overlays */}
      <AnimatePresence>
        {showExamples && game.currentLevel?.examples && (
          <ExamplesOverlay
            examples={game.currentLevel.examples}
            onClose={() => setShowExamples(false)}
            onUse={game.applyExamplesViewed}
          />
        )}

        {game.isComplete && (
          <TrainerCompleteOverlay config={config} state={game.state} onRestart={game.reset} onBack={onBack} />
        )}
      </AnimatePresence>
    </div>
  )
}
