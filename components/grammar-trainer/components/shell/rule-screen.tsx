"use client"

import { motion } from "framer-motion"
import { X, CheckCircle2, XCircle, Lightbulb, Sparkles } from "lucide-react"
import { BouncyButton } from "../shared/bouncy-button"
import Image from "next/image"

interface RuleScreenProps {
  title: string
  explanation: {
    title: string
    text: string
    signalWords?: string[]
    tip?: string
    goodExample: string
    badExample: string
    highlightComma?: boolean
  }
  onContinue: () => void
  isModal?: boolean
  onClose?: () => void
}

// Helper: Beistrich im Text hervorheben
function HighlightedExample({ text, isGood }: { text: string; isGood: boolean }) {
  const parts = text.split(/,\s*/)

  return (
    <span>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <span
              className={`
              mx-0.5 px-1.5 py-0.5 rounded font-bold
              ${isGood ? "bg-emerald-200 text-emerald-700" : "bg-rose-200 text-rose-700 line-through decoration-2"}
            `}
            >
              ,
            </span>
          )}
        </span>
      ))}
    </span>
  )
}

export function RuleScreen({ title, explanation, onContinue, isModal = false, onClose }: RuleScreenProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  }

  const content = (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-2xl mx-auto p-6 md:p-8"
    >
      {/* Modal Close Button */}
      {isModal && onClose && (
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/50 transition-colors z-10"
        >
          <X className="w-6 h-6 text-slate-400" />
        </button>
      )}

      {/* Header mit Icon */}
      <motion.div variants={itemVariants} className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 shadow-lg shadow-sky-500/30 mb-4">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{title}</h2>
        <p className="text-sky-600 font-semibold text-lg">{explanation.title}</p>
      </motion.div>

      {/* Haupt-Content mit EDuard */}
      <div className="relative">
        {/* Glassmorphism Regel-Box */}
        <motion.div
          variants={itemVariants}
          className="bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-xl shadow-slate-200/50 p-6 md:p-8 mb-6"
        >
          {/* Hauptregel */}
          <p className="text-lg text-slate-700 leading-relaxed mb-6">{explanation.text}</p>

          {/* Signalwörter als Badges */}
          {explanation.signalWords && explanation.signalWords.length > 0 && (
            <motion.div variants={itemVariants} className="mb-6">
              <p className="text-sm text-slate-500 mb-3 font-medium">Signalwörter:</p>
              <div className="flex flex-wrap gap-2">
                {explanation.signalWords.map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.05, type: "spring", stiffness: 500 }}
                    className="px-3 py-1.5 bg-gradient-to-r from-sky-100 to-blue-100 text-sky-700 rounded-full text-sm font-semibold border border-sky-200 shadow-sm"
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          )}

          {/* Beispiele */}
          <div className="space-y-3">
            {/* Gutes Beispiel */}
            <motion.div
              variants={itemVariants}
              className="flex items-start gap-3 p-4 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl border border-emerald-200/50 shadow-sm"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <span className="text-xs text-emerald-600 font-bold uppercase tracking-wider">Richtig</span>
                <p className="text-slate-700 font-medium text-lg mt-1">
                  <HighlightedExample text={explanation.goodExample} isGood={true} />
                </p>
              </div>
            </motion.div>

            {/* Schlechtes Beispiel */}
            <motion.div
              variants={itemVariants}
              className="flex items-start gap-3 p-4 bg-gradient-to-r from-rose-50 to-red-50 rounded-2xl border border-rose-200/50 shadow-sm"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center shadow-lg shadow-rose-500/30">
                <XCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <span className="text-xs text-rose-600 font-bold uppercase tracking-wider">Falsch</span>
                <p className="text-slate-700 font-medium text-lg mt-1 line-through decoration-rose-300 decoration-2">
                  {explanation.badExample}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Tipp / Eselsbrücke */}
          {explanation.tip && (
            <motion.div
              variants={itemVariants}
              className="flex items-start gap-3 mt-6 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-2xl border border-amber-200/50 shadow-sm"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/30">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <span className="text-xs text-amber-600 font-bold uppercase tracking-wider">Eselsbrücke</span>
                <p className="text-slate-600 mt-1">{explanation.tip}</p>
              </div>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring", stiffness: 300 }}
          className="flex items-end justify-end gap-3 mt-4"
        >
          {/* Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.3 }}
            className="relative bg-gradient-to-br from-sky-500 to-blue-600 text-white px-4 py-2 rounded-2xl rounded-br-sm shadow-lg shadow-sky-500/30 max-w-[200px]"
          >
            <p className="text-sm font-medium">Das schaffst du!</p>
            {/* Arrow pointing to EDuard */}
            <div className="absolute -right-2 bottom-2 w-0 h-0 border-l-8 border-l-blue-600 border-t-4 border-t-transparent border-b-4 border-b-transparent" />
          </motion.div>

          {/* EDuard */}
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-100 to-blue-100 border-2 border-white shadow-lg shadow-sky-200/50 flex items-center justify-center overflow-hidden">
              <Image src="/cute-robot-astronaut-mascot-eduard-blue-friendly.jpg" alt="EDuard" width={56} height={56} className="object-contain" />
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-sky-400/20 blur-md -z-10" />
          </div>
        </motion.div>
      </div>

      {/* Continue Button */}
      <motion.div variants={itemVariants} className="flex justify-center mt-8">
        <BouncyButton onClick={onContinue} variant="primary" className="text-lg px-8 py-4">
          {isModal ? "Zurück zur Übung" : "Verstanden, los geht's!"}
        </BouncyButton>
      </motion.div>
    </motion.div>
  )

  // Modal oder Fullscreen
  if (isModal) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 rounded-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {content}
        </motion.div>
      </motion.div>
    )
  }

  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 rounded-3xl">
      {content}
    </div>
  )
}
