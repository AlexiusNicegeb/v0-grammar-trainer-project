"use client"

import { motion } from "framer-motion"

interface Particle {
  id: number
  x: number
  y: number
  color: string
  rotation: number
  scale: number
}

interface ConfettiOverlayProps {
  particles: Particle[]
}

export function ConfettiOverlay({ particles }: ConfettiOverlayProps) {
  if (particles.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            x: `${particle.x}vw`,
            y: `${particle.y}vh`,
            scale: 0,
            rotate: 0,
          }}
          animate={{
            y: "120vh",
            scale: particle.scale,
            rotate: particle.rotation + 360,
          }}
          transition={{
            duration: 1.5,
            ease: "easeOut",
          }}
          className="absolute w-3 h-3 rounded-sm"
          style={{ backgroundColor: particle.color }}
        />
      ))}
    </div>
  )
}
