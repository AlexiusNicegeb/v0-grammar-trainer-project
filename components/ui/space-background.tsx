"use client"

import type React from "react"
import { useMemo } from "react"

interface SpaceBackgroundProps {
  children?: React.ReactNode
}

export function SpaceBackground({ children }: SpaceBackgroundProps) {
  const floatingDots = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        left: 10 + i * 12,
        top: 15 + (i % 4) * 20,
        delay: i * 0.3,
        duration: 3 + i * 0.5,
        size: 3 + (i % 3),
      })),
    [],
  )

  return (
    <div className="relative min-h-screen">
      {/* Background Layer */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-gradient-to-br from-blue-100 via-sky-100 to-cyan-100">
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-40"
          style={{
            background: "radial-gradient(circle, rgba(14,165,233,0.35) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(56,189,248,0.3) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, rgba(34,211,238,0.3) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(circle at center, #0284c7 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {floatingDots.map((dot) => (
          <div
            key={dot.id}
            className="absolute rounded-full bg-sky-500/20"
            style={{
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              width: `${dot.size * 4}px`,
              height: `${dot.size * 4}px`,
            }}
          />
        ))}
      </div>

      {/* Content Layer */}
      {children}
    </div>
  )
}
