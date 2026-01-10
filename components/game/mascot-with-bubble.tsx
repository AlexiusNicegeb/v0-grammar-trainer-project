"use client"

import { motion, AnimatePresence } from "framer-motion"

export type MascotMood = "idle" | "thinking" | "happy" | "excited" | "sad"

interface MascotWithBubbleProps {
  mood: MascotMood
  message?: string
}

const emojis: Record<MascotMood, string> = {
  idle: "😊",
  thinking: "🤔",
  happy: "😄",
  excited: "🤩",
  sad: "😢",
}

const defaultMessages: Record<MascotMood, string> = {
  idle: "Leg los! Du schaffst das!",
  thinking: "Hmm, überleg nochmal...",
  happy: "Super gemacht!",
  excited: "WOW! Combo!",
  sad: "Nicht aufgeben!",
}

export function MascotWithBubble({ mood, message }: MascotWithBubbleProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={message || mood}
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.9 }}
          className="bg-white rounded-2xl px-4 py-2 shadow-lg border border-slate-200 relative"
        >
          <p className="text-slate-700 text-sm">{message || defaultMessages[mood]}</p>
          {/* Bubble Arrow */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b border-r border-slate-200 transform rotate-45" />
        </motion.div>
      </AnimatePresence>

      {/* Mascot */}
      <motion.div
        animate={
          mood === "excited"
            ? { scale: [1, 1.2, 1], rotate: [0, -10, 10, 0] }
            : mood === "happy"
              ? { y: [0, -10, 0] }
              : mood === "sad"
                ? { y: [0, 3, 0] }
                : { scale: [1, 1.02, 1] }
        }
        transition={{
          duration: mood === "excited" ? 0.5 : 2,
          repeat: mood === "excited" ? 0 : Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        className="text-5xl md:text-6xl select-none"
      >
        {emojis[mood]}
      </motion.div>
    </div>
  )
}
