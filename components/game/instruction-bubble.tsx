"use client"

import { motion } from "framer-motion"
import { HelpCircle } from "lucide-react"

interface InstructionBubbleProps {
  instruction: string
  exerciseLabel?: string
}

export function InstructionBubble({ instruction, exerciseLabel }: InstructionBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 15 }}
      className="bg-white/90 backdrop-blur-xl rounded-2xl border border-sky-200 p-6 shadow-lg shadow-sky-100/50"
    >
      {exerciseLabel && (
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-cyan-500 flex items-center justify-center">
            <HelpCircle className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs font-medium text-sky-600 uppercase tracking-wide">{exerciseLabel}</span>
        </div>
      )}
      <p className="text-lg font-medium text-slate-800">{instruction}</p>
    </motion.div>
  )
}
