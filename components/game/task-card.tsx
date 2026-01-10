"use client"

import { useRef, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Target, Lightbulb, Send, CheckCircle, XCircle, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface TaskCardProps {
  level: {
    id: number
    sectionId: string
    label: string
    question: string
    context: string
    hint: string
    placeholder: string
    align: "left" | "right"
    validationType: string
    validationParams?: Record<string, any>
  }
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  feedback: "idle" | "success" | "error"
  errorMessage?: string
  onHintUsed?: () => void
  showExamplesButton?: boolean
  onShowExamples?: () => void
  variantMode?: boolean
  variantCount?: number
  maxVariants?: number
}

export function TaskCard({
  level,
  value,
  onChange,
  onSubmit,
  feedback,
  errorMessage,
  onHintUsed,
  showExamplesButton,
  onShowExamples,
  variantMode,
  variantCount = 0,
  maxVariants = 5,
}: TaskCardProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const [showHint, setShowHint] = useState(false)

  const handleToggleHint = () => {
    if (!showHint && onHintUsed) {
      onHintUsed()
    }
    setShowHint(!showHint)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border-2 p-5 md:p-6 max-w-2xl mx-auto",
        feedback === "success" && "border-emerald-300 shadow-emerald-100",
        feedback === "error" && "border-rose-300 shadow-rose-100",
        feedback === "idle" && "border-sky-200",
      )}
    >
      {/* Level Badge */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 bg-sky-100 text-sky-700 px-3 py-1 rounded-full text-sm font-semibold">
          <Target className="w-4 h-4" />
          Level {level.id}: {level.label}
        </div>
        {variantMode && (
          <div className="text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
            {variantCount}/{maxVariants} Varianten
          </div>
        )}
      </div>

      {/* Question */}
      <h2 className="text-lg md:text-xl font-semibold text-slate-800 mb-2">{level.question}</h2>

      {/* Context */}
      <p className="text-slate-500 text-sm mb-4">{level.context}</p>

      {/* Actions Row */}
      <div className="flex items-center gap-4 mb-4">
        {/* Hint Toggle */}
        <button
          onClick={handleToggleHint}
          className="flex items-center gap-2 text-amber-600 hover:text-amber-700 text-sm transition-colors"
        >
          <Lightbulb className={cn("w-4 h-4", showHint && "fill-amber-200")} />
          {showHint ? "Tipp ausblenden" : "Tipp anzeigen"}
          <span className="text-amber-400">(-20 Pkt)</span>
        </button>

        {showExamplesButton && onShowExamples && (
          <button
            onClick={onShowExamples}
            className="flex items-center gap-2 text-purple-600 hover:text-purple-700 text-sm transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            Beispiele
            <span className="text-purple-400">(-30 Pkt)</span>
          </button>
        )}
      </div>

      {/* Hint */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 overflow-hidden"
          >
            <p className="text-amber-800 text-sm">{level.hint}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Area */}
      <div className="relative">
        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              onSubmit()
            }
          }}
          placeholder={level.placeholder}
          className={cn(
            "w-full p-4 pr-14 rounded-xl border-2 resize-none transition-all",
            "focus:outline-none focus:ring-4",
            feedback === "idle" && "border-slate-200 focus:border-sky-400 focus:ring-sky-100",
            feedback === "success" && "border-emerald-400 focus:ring-emerald-100 bg-emerald-50",
            feedback === "error" && "border-rose-400 focus:ring-rose-100 bg-rose-50",
            level.align === "right" && "text-right",
          )}
          rows={3}
        />

        {/* Word Counter */}
        <div className="absolute bottom-3 left-4 text-xs text-slate-400">
          {value.split(/\s+/).filter((w) => w.length > 0).length} Wörter
        </div>

        {/* Submit Button */}
        <button
          onClick={onSubmit}
          disabled={!value.trim()}
          className={cn(
            "absolute bottom-3 right-3 p-3 rounded-xl transition-all",
            "disabled:opacity-40 disabled:cursor-not-allowed",
            value.trim()
              ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-105"
              : "bg-slate-200 text-slate-400",
          )}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      {/* Feedback Message */}
      <AnimatePresence>
        {feedback !== "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn(
              "mt-4 p-4 rounded-xl",
              feedback === "success" && "bg-emerald-100 text-emerald-800",
              feedback === "error" && "bg-rose-100 text-rose-800",
            )}
          >
            {feedback === "success" ? (
              <span className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                {variantMode
                  ? "Gültige Variante! Schreib noch eine oder wähle aus."
                  : "Perfekt! Weiter zum nächsten Teil."}
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <XCircle className="w-5 h-5" />
                {errorMessage || "Fast! Schau dir den Tipp an."}
              </span>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
