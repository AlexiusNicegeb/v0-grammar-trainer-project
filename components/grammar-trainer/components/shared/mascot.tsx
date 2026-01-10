"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useState, useEffect } from "react"
import type { MascotMood } from "../../types"
import { GlassCard } from "@/components/ui/glass-card"
import { cn } from "@/lib/utils"

interface MascotProps {
  mood: MascotMood
  message?: string
  size?: "sm" | "md" | "lg"
}

export function Mascot({ mood, message, size = "md" }: MascotProps) {
  const sizes = {
    sm: { width: 50, height: 50, container: "w-12 h-12" },
    md: { width: 70, height: 70, container: "w-16 h-16" },
    lg: { width: 100, height: 100, container: "w-24 h-24" },
  }

  const animations = {
    idle: { y: [0, -5, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 2, ease: "easeInOut" } },
    happy: { y: [0, -12, 0], rotate: [0, -5, 5, 0], transition: { duration: 0.5 } },
    thinking: { rotate: [0, -3, 3, -3, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 2 } },
    sad: { y: [0, 3, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 1.5 } },
    excited: { scale: [1, 1.15, 1], rotate: [0, -10, 10, -10, 0], transition: { duration: 0.4 } },
  }

  const moodGlow = {
    idle: "shadow-sky-400/30",
    happy: "shadow-emerald-400/40",
    thinking: "shadow-amber-400/30",
    sad: "shadow-rose-400/30",
    excited: "shadow-amber-400/50",
  }

  const moodBorder = {
    idle: "border-sky-200",
    happy: "border-emerald-300",
    thinking: "border-amber-200",
    sad: "border-rose-200",
    excited: "border-amber-300",
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence mode="wait">
        {message && (
          <motion.div
            key={message}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute bottom-full right-0 mb-3"
          >
            <GlassCard glow glowColor="sky" className="px-4 py-2 max-w-[220px]">
              <TypewriterText text={message} speed={25} />
            </GlassCard>
            <div className="absolute bottom-0 right-6 translate-y-1/2 rotate-45 w-3 h-3 bg-white/80 backdrop-blur-sm border-r border-b border-white/50" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={{ opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-14 h-2 rounded-full bg-slate-400/20 blur-sm"
      />

      <motion.div
        animate={animations[mood]}
        className={cn(
          sizes[size].container,
          "relative bg-gradient-to-br from-white/90 to-sky-50/90 backdrop-blur-sm",
          "rounded-2xl shadow-xl flex items-center justify-center",
          "border overflow-hidden transition-all duration-300",
          moodBorder[mood],
          moodGlow[mood],
        )}
      >
        <Image
          src="/robot2.png"
          alt="EDuard"
          width={sizes[size].width}
          height={sizes[size].height}
          className="drop-shadow-md"
        />

        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
          className={cn(
            "absolute top-1 right-1 w-2.5 h-2.5 rounded-full",
            mood === "happy" && "bg-emerald-400 shadow-lg shadow-emerald-400/50",
            mood === "thinking" && "bg-amber-400 shadow-lg shadow-amber-400/50",
            mood === "sad" && "bg-rose-400 shadow-lg shadow-rose-400/50",
            mood === "idle" && "bg-sky-400 shadow-lg shadow-sky-400/50",
            mood === "excited" && "bg-amber-400 shadow-lg shadow-amber-400/50",
          )}
        />
      </motion.div>

      {mood === "happy" && <HappyParticles />}
      {mood === "excited" && <StarBurst />}
    </div>
  )
}

function TypewriterText({ text, speed = 30 }: { text: string; speed?: number }) {
  const [displayed, setDisplayed] = useState("")

  useEffect(() => {
    setDisplayed("")
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed((prev) => prev + text[i])
        i++
      } else {
        clearInterval(interval)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed])

  return (
    <span className="text-sm font-medium text-slate-700">
      {displayed}
      <span className="animate-pulse text-sky-500">|</span>
    </span>
  )
}

function HappyParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0, x: 30, y: 30 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            x: 30 + Math.random() * 40 - 20,
            y: Math.random() * -30 - 10,
          }}
          transition={{ duration: 0.8, delay: i * 0.1 }}
          className="absolute text-base"
        >
          {["✨", "⭐", "💫"][i % 3]}
        </motion.span>
      ))}
    </div>
  )
}

function StarBurst() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.2, 0],
            x: Math.cos((i * Math.PI) / 3) * 35,
            y: Math.sin((i * Math.PI) / 3) * 35,
          }}
          transition={{ duration: 0.5, delay: i * 0.05 }}
          className="absolute left-1/2 top-1/2 text-lg"
        >
          ⭐
        </motion.span>
      ))}
    </div>
  )
}
