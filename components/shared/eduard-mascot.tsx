"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronUp, ChevronDown } from "lucide-react"
import { GlassCard } from "@/components/ui/glass-card"

export type EduardMood = "idle" | "happy" | "thinking" | "sad" | "excited"

interface EduardMascotProps {
  mood?: EduardMood
  message?: string
  size?: "sm" | "md" | "lg"
  showParticles?: boolean
  collapsible?: boolean
  position?: "bottom" | "inline" | "floating"
  className?: string
}

export function EduardMascot({
  mood = "idle",
  message,
  size = "md",
  showParticles = true,
  collapsible = false,
  position = "inline",
  className = "",
}: EduardMascotProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const sizes = {
    sm: { width: 48, height: 48, container: "w-12 h-12" },
    md: { width: 64, height: 64, container: "w-16 h-16" },
    lg: { width: 80, height: 80, container: "w-20 h-20" },
  }

  const animations = {
    idle: { y: [0, -4, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 2.5, ease: "easeInOut" } },
    happy: { y: [0, -12, 0], rotate: [0, -5, 5, 0], transition: { duration: 0.5 } },
    thinking: { rotate: [0, -3, 3, -3, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 2 } },
    sad: { y: [0, 3, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 1.5 } },
    excited: { scale: [1, 1.1, 1], rotate: [0, -8, 8, -8, 0], transition: { duration: 0.4 } },
  }

  if (collapsible && isCollapsed) {
    return (
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setIsCollapsed(false)}
        className="flex items-center gap-2 text-sm text-sky-600 hover:text-sky-700 font-medium"
      >
        <ChevronDown className="w-4 h-4" />
        Eduards Hilfe anzeigen
      </motion.button>
    )
  }

  return (
    <div className={`flex items-start gap-4 ${className}`}>
      {/* Avatar */}
      <motion.div
        animate={animations[mood]}
        className={`${sizes[size].container} bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-sky-500/40 flex-shrink-0 overflow-hidden`}
      >
        <Image
          src="/robot2.jpg"
          alt="EDuard"
          width={sizes[size].width}
          height={sizes[size].height}
          className="object-cover"
          priority
        />
      </motion.div>

      {/* Speech Bubble */}
      {message && (
        <GlassCard glow glowColor="sky" className="p-4 flex-1 border-sky-300/60">
          <TypewriterText text={message} speed={20} />
          {collapsible && (
            <button
              onClick={() => setIsCollapsed(true)}
              className="text-xs text-slate-500 hover:text-slate-700 mt-2 flex items-center gap-1"
            >
              <ChevronUp className="w-3 h-3" />
              Weniger anzeigen
            </button>
          )}
        </GlassCard>
      )}

      {/* Particles */}
      {showParticles && mood === "happy" && <HappyParticles />}
      {showParticles && mood === "excited" && <StarBurst />}
    </div>
  )
}

function TypewriterText({ text, speed = 25 }: { text: string; speed?: number }) {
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
    <span className="text-sm text-slate-700 leading-relaxed">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  )
}

function HappyParticles() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(5)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0, x: 50, y: 50 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            x: 50 + Math.random() * 60 - 30,
            y: Math.random() * -40 - 20,
          }}
          transition={{ duration: 1, delay: i * 0.1 }}
          className="absolute text-lg"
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
      {[...Array(8)].map((_, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            x: Math.cos((i * Math.PI) / 4) * 50,
            y: Math.sin((i * Math.PI) / 4) * 50,
          }}
          transition={{ duration: 0.6, delay: i * 0.05 }}
          className="absolute left-1/2 top-1/2 text-xl"
        >
          ⭐
        </motion.span>
      ))}
    </div>
  )
}
