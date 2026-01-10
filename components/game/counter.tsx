"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface CounterProps {
  value: number
  className?: string
}

export function Counter({ value, className }: CounterProps) {
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (display === value) return

    const step = Math.max(1, Math.ceil(Math.abs(value - display) / 20))
    const dir = value > display ? 1 : -1

    const interval = setInterval(() => {
      setDisplay((prev) => {
        const next = prev + step * dir
        if ((dir > 0 && next >= value) || (dir < 0 && next <= value)) {
          clearInterval(interval)
          return value
        }
        return next
      })
    }, 25)

    return () => clearInterval(interval)
  }, [value, display])

  return (
    <motion.span className={className} animate={{ scale: display !== value ? 1.1 : 1 }}>
      {display}
    </motion.span>
  )
}
