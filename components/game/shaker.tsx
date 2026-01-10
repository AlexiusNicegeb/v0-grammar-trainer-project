"use client"

import type React from "react"

import { motion } from "framer-motion"

interface ShakerProps {
  trigger: boolean
  children: React.ReactNode
}

export function Shaker({ trigger, children }: ShakerProps) {
  return (
    <motion.div
      animate={
        trigger
          ? {
              x: [-10, 10, -10, 10, -5, 5, 0],
              transition: { duration: 0.5 },
            }
          : {}
      }
    >
      {children}
    </motion.div>
  )
}
