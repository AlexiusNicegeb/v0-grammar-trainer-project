"use client"

import { motion } from "framer-motion"

export type Mood = "idle" | "happy" | "sad" | "excited" | "thinking"

interface ReactiveMascotProps {
  mood: Mood
  size?: number
}

const emojis: Record<Mood, string> = {
  idle: "😊",
  happy: "😄",
  sad: "😢",
  excited: "🤩",
  thinking: "🤔",
}

export function ReactiveMascot({ mood, size = 60 }: ReactiveMascotProps) {
  return (
    <motion.div
      className="flex items-center justify-center"
      style={{ width: size, height: size }}
      animate={
        mood === "happy"
          ? { y: [0, -8, 0], rotate: [0, 5, -5, 0] }
          : mood === "excited"
            ? { scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }
            : mood === "sad"
              ? { y: [0, 3, 0] }
              : { y: [0, -3, 0] }
      }
      transition={{
        duration: mood === "excited" ? 0.4 : 0.6,
        repeat: mood === "excited" ? 2 : 0,
      }}
    >
      <span style={{ fontSize: size * 0.75 }} role="img" aria-label={mood}>
        {emojis[mood]}
      </span>
    </motion.div>
  )
}
