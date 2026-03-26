"use client"

import { motion } from "framer-motion"
import { useMemo } from "react"

export function AnimatedBackground() {
  const floatingDots = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => ({
        id: i,
        left: 15 + i * 15,
        top: 20 + (i % 3) * 25,
        delay: i * 0.5,
        duration: 4 + i,
      })),
    [],
  )

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
      {/* Animated Gradient Orbs - sky/blue colors */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-sky-200/50 to-blue-300/50 blur-3xl"
      />
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 0.8, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-gradient-to-br from-sky-100/50 to-cyan-200/50 blur-3xl"
      />

      {/* Subtle Dot Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(circle at center, #0284c7 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating Shapes */}
      {floatingDots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute w-4 h-4 rounded-full bg-sky-400/20"
          style={{
            left: `${dot.left}%`,
            top: `${dot.top}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: dot.duration,
            repeat: Number.POSITIVE_INFINITY,
            delay: dot.delay,
          }}
        />
      ))}
    </div>
  )
}
