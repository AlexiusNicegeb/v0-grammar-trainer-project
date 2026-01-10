"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import Image from "next/image"
import type { MascotMood } from "../../types"

interface EduardMascotProps {
  mood: MascotMood
  message?: string
  size?: "sm" | "md" | "lg"
  showParticles?: boolean
}

export function EduardMascot({ mood, message, size = "md", showParticles = true }: EduardMascotProps) {
  const sizes = {
    sm: { width: 60, height: 60, container: "w-14 h-14" },
    md: { width: 100, height: 100, container: "w-24 h-24" },
    lg: { width: 140, height: 140, container: "w-32 h-32" },
  }

  const animations = {
    idle: { y: [0, -5, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 2, ease: "easeInOut" } },
    happy: { y: [0, -15, 0], rotate: [0, -5, 5, 0], transition: { duration: 0.5 } },
    thinking: { rotate: [0, -3, 3, -3, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 2 } },
    sad: { y: [0, 3, 0], transition: { repeat: Number.POSITIVE_INFINITY, duration: 1.5 } },
    excited: { scale: [1, 1.1, 1], rotate: [0, -10, 10, -10, 0], transition: { duration: 0.4 } },
  }

  return (
    <div className="relative">
      {/* EDuard Image with Animation */}
      <motion.div animate={animations[mood]} className={sizes[size].container}>
        <Image
          src="/robot2.png"
          alt="EDuard"
          width={sizes[size].width}
          height={sizes[size].height}
          className="drop-shadow-xl"
          priority
        />
      </motion.div>

      {/* Speech Bubble with Typewriter Effect */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ scale: 0, opacity: 0, originX: 0, originY: 1 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute -top-16 left-20 bg-white px-4 py-2 rounded-2xl shadow-lg border border-slate-200 max-w-[200px] z-10"
          >
            <TypewriterText text={message} speed={25} />
            <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white border-b border-r border-slate-200 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Happy Particles */}
      {showParticles && mood === "happy" && <HappyParticles />}
      {showParticles && mood === "excited" && <StarBurst />}
    </div>
  )
}

// Typewriter Effect for Speech Bubbles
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
    <span className="text-sm text-slate-700">
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  )
}

// Happy Particles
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

// Star Burst for Excited Mood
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
