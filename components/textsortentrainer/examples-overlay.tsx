"use client"

import { motion } from "framer-motion"
import { X, Sparkles, Copy, Check } from "lucide-react"
import { useState } from "react"

interface ExamplesOverlayProps {
  examples: string[]
  onClose: () => void
  onUse: () => void
}

export function ExamplesOverlay({ examples, onClose, onUse }: ExamplesOverlayProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    onUse()
    setTimeout(() => setCopiedIndex(null), 2000)
  }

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
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">KI-Beispiele</h3>
              <p className="text-xs text-slate-500">Zur Inspiration (-30 Punkte)</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Examples */}
        <div className="space-y-3">
          {examples.map((example, index) => (
            <div
              key={index}
              className="group relative p-4 bg-slate-50 rounded-xl border border-slate-200 hover:border-purple-300 transition-colors"
            >
              <p className="text-slate-700 text-sm pr-10">{example}</p>
              <button
                onClick={() => handleCopy(example, index)}
                className="absolute top-3 right-3 p-2 bg-white rounded-lg shadow-sm opacity-0 group-hover:opacity-100 transition-opacity hover:bg-purple-50"
              >
                {copiedIndex === index ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Info */}
        <p className="mt-4 text-xs text-slate-400 text-center">
          Klicke zum Kopieren. Nutze die Beispiele als Inspiration, nicht zum Abschreiben!
        </p>
      </motion.div>
    </motion.div>
  )
}
