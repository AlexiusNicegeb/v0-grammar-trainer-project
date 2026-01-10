"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, FileText, Lightbulb, Sparkles, Send, ChevronDown, ChevronUp, Check, X, Plus } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"
import { SpaceBackground } from "@/components/ui/space-background"
import { ConfettiCanvas, useConfetti } from "@/components/game/confetti"

interface ExerciseScreenProps {
  exerciseId: number
  exerciseName: string
  question: string
  context: string
  eduardExplanation: string
  hint: string
  hintCost: number
  examples?: string[]
  examplesCost?: number
  placeholder: string
  minWords?: number
  onBack: () => void
  onComplete: (text: string, score: number) => void
  previousTexts?: { label: string; content: string }[]
}

export function ExerciseScreen({
  exerciseName,
  question,
  context,
  eduardExplanation,
  hint,
  hintCost,
  examples,
  examplesCost = 30,
  placeholder,
  minWords = 0,
  onBack,
  onComplete,
  previousTexts = [],
}: ExerciseScreenProps) {
  const confetti = useConfetti()
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const [inputValue, setInputValue] = useState("")
  const [currentVariant, setCurrentVariant] = useState(0)
  const [variants, setVariants] = useState<string[]>([""])
  const [selectedVariant, setSelectedVariant] = useState<number | null>(null)
  const [showEduard, setShowEduard] = useState(true)
  const [showHint, setShowHint] = useState(false)
  const [showExamples, setShowExamples] = useState(false)
  const [showBriefSheet, setShowBriefSheet] = useState(false)
  const [usedHint, setUsedHint] = useState(false)
  const [usedExamples, setUsedExamples] = useState(false)
  const [feedback, setFeedback] = useState<"idle" | "success" | "error">("idle")
  const [score, setScore] = useState(100)

  const wordCount = inputValue.trim().split(/\s+/).filter(Boolean).length

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px"
    }
  }, [inputValue])

  const handleUseHint = () => {
    if (!usedHint) {
      setUsedHint(true)
      setScore((s) => Math.max(0, s - hintCost))
    }
    setShowHint(true)
  }

  const handleUseExamples = () => {
    if (!usedExamples) {
      setUsedExamples(true)
      setScore((s) => Math.max(0, s - examplesCost))
    }
    setShowExamples(true)
  }

  const handleAddVariant = () => {
    if (variants.length < 5 && inputValue.trim()) {
      const newVariants = [...variants]
      newVariants[currentVariant] = inputValue
      newVariants.push("")
      setVariants(newVariants)
      setCurrentVariant(newVariants.length - 1)
      setInputValue("")
    }
  }

  const handleSelectVariant = (index: number) => {
    const newVariants = [...variants]
    newVariants[currentVariant] = inputValue
    setVariants(newVariants)
    setCurrentVariant(index)
    setInputValue(newVariants[index])
    setSelectedVariant(index)
  }

  const handleSubmit = () => {
    const text = inputValue.trim()
    if (!text) return

    const isValid = minWords === 0 || wordCount >= minWords

    if (isValid) {
      setFeedback("success")
      confetti.fire()
      setTimeout(() => {
        onComplete(text, score)
      }, 1500)
    } else {
      setFeedback("error")
      setTimeout(() => setFeedback("idle"), 2000)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />
      <ConfettiCanvas canvasRef={confetti.canvasRef} />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-4"
        >
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-md"
            >
              <ArrowLeft className="w-5 h-5 text-slate-700" />
            </motion.button>
            <h1 className="text-lg font-bold text-slate-900 truncate">{exerciseName}</h1>
          </div>

          {previousTexts.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowBriefSheet(true)}
              className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full shadow-md text-slate-700 text-sm font-medium"
            >
              <FileText className="w-4 h-4" />
              Mein Brief
            </motion.button>
          )}
        </motion.div>

        {/* Eduard Coach Box */}
        <AnimatePresence>
          {showEduard && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4"
            >
              <GlassCard glow glowColor="sky" className="p-4 border-sky-400/70">
                <div className="flex gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-sky-500/50 flex-shrink-0 overflow-hidden">
                    <img src="/robot2.jpg" alt="Eduard" className="w-10 h-10 rounded-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-slate-700 text-sm leading-relaxed">{eduardExplanation}</p>
                    <button
                      onClick={() => setShowEduard(false)}
                      className="text-xs text-slate-500 hover:text-slate-700 mt-2 flex items-center gap-1"
                    >
                      <ChevronUp className="w-3 h-3" />
                      Weniger anzeigen
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        {!showEduard && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setShowEduard(true)}
            className="mb-4 text-sm text-sky-700 hover:text-sky-800 flex items-center gap-1 font-medium"
          >
            <ChevronDown className="w-4 h-4" />
            Eduards Hilfe anzeigen
          </motion.button>
        )}

        {/* Task Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <GlassCard className="p-5 mb-4">
            <h2 className="text-xl font-bold text-slate-900 mb-2">{question}</h2>
            <p className="text-slate-600 text-sm mb-4">{context}</p>

            {/* Action Buttons */}
            <div className="flex gap-2 mb-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleUseHint}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  usedHint ? "bg-amber-200 text-amber-800" : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                }`}
              >
                <Lightbulb className="w-4 h-4" />
                Tipp {!usedHint && `(-${hintCost} Pkt)`}
              </motion.button>

              {examples && examples.length > 0 && (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleUseExamples}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    usedExamples ? "bg-purple-200 text-purple-800" : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Beispiele {!usedExamples && `(-${examplesCost} Pkt)`}
                </motion.button>
              )}
            </div>

            {/* Hint Box */}
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4"
                >
                  <div className="bg-amber-100 border border-amber-300 rounded-xl p-3">
                    <p className="text-amber-900 text-sm">{hint}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Examples Box */}
            <AnimatePresence>
              {showExamples && examples && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-4"
                >
                  <div className="bg-purple-100 border border-purple-300 rounded-xl p-3">
                    <p className="text-purple-800 text-xs font-semibold mb-2">Beispiele:</p>
                    <ul className="space-y-1">
                      {examples.map((ex, i) => (
                        <li key={i} className="text-purple-900 text-sm">
                          • {ex}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Variant Tabs */}
            <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-2">
              {variants.map((_, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelectVariant(index)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    currentVariant === index
                      ? // Stronger active tab gradient
                        "bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-md shadow-sky-500/40"
                      : selectedVariant === index
                        ? // Stronger selected tab
                          "bg-emerald-200 text-emerald-800 border border-emerald-400"
                        : "bg-slate-200 text-slate-700 hover:bg-slate-300"
                  }`}
                >
                  Variante {index + 1}
                  {selectedVariant === index && <Check className="w-3 h-3 inline ml-1" />}
                </motion.button>
              ))}
              {variants.length < 5 && inputValue.trim() && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleAddVariant}
                  className="p-1.5 rounded-lg bg-slate-200 text-slate-600 hover:bg-slate-300"
                >
                  <Plus className="w-4 h-4" />
                </motion.button>
              )}
            </div>
            <p className="text-xs text-slate-600 mb-3">Schreibe 2-3 Varianten, dann wähle die beste!</p>

            {/* Textarea */}
            <div
              className={`relative rounded-xl border-2 transition-colors ${
                feedback === "success"
                  ? // Stronger success border
                    "border-emerald-500 bg-emerald-100"
                  : feedback === "error"
                    ? // Stronger error border
                      "border-rose-500 bg-rose-100"
                    : "border-slate-300 focus-within:border-sky-500"
              }`}
            >
              <textarea
                ref={textareaRef}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={placeholder}
                rows={4}
                className="w-full p-4 bg-transparent resize-none outline-none text-slate-800 placeholder-slate-400"
              />
              <div className="flex items-center justify-between px-4 pb-3">
                <span className={`text-xs ${wordCount < minWords ? "text-rose-600 font-medium" : "text-slate-600"}`}>
                  {wordCount} Wörter {minWords > 0 && `(min. ${minWords})`}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSubmit}
                  disabled={!inputValue.trim()}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-white transition-all ${
                    inputValue.trim()
                      ? "bg-gradient-to-r from-sky-600 to-blue-700 shadow-lg shadow-sky-500/50"
                      : "bg-slate-400 cursor-not-allowed"
                  }`}
                >
                  <Send className="w-4 h-4" />
                  Abschicken
                </motion.button>
              </div>
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {feedback === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 text-emerald-800 bg-emerald-200 px-4 py-3 rounded-xl"
                >
                  <Check className="w-5 h-5" />
                  <span className="font-semibold">Super! +{score} Punkte</span>
                </motion.div>
              )}
              {feedback === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2 text-rose-800 bg-rose-200 px-4 py-3 rounded-xl"
                >
                  <X className="w-5 h-5" />
                  <span className="font-semibold">Noch nicht ganz - schau dir den Tipp an!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>
      </div>

      {/* Brief Bottom Sheet */}
      <AnimatePresence>
        {showBriefSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={() => setShowBriefSheet(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[80vh] overflow-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-slate-900">Mein Brief bisher</h2>
                  <button onClick={() => setShowBriefSheet(false)} className="text-slate-500 hover:text-slate-700">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="space-y-4">
                  {previousTexts.map((item, index) => (
                    <div key={index}>
                      <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1">{item.label}</p>
                      <p className="text-slate-800 bg-slate-100 p-3 rounded-lg">{item.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
