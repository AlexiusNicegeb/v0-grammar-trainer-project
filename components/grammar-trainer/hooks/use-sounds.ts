"use client"

import { useRef, useCallback } from "react"

export function useSounds() {
  const audioCtx = useRef<AudioContext | null>(null)

  const getCtx = useCallback(() => {
    if (!audioCtx.current) {
      audioCtx.current = new AudioContext()
    }
    return audioCtx.current
  }, [])

  const playTone = useCallback(
    (freq: number, duration: number, type: OscillatorType = "sine", volume = 0.15) => {
      try {
        const ctx = getCtx()
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain).connect(ctx.destination)
        osc.frequency.value = freq
        osc.type = type
        gain.gain.setValueAtTime(volume, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
        osc.start()
        osc.stop(ctx.currentTime + duration)
      } catch {
        // Audio not supported
      }
    },
    [getCtx],
  )

  const trigger = useCallback(
    (type: "click" | "success" | "error" | "combo" | "softFail" | "streak" | "mastery" | "levelUp") => {
      switch (type) {
        case "click":
          playTone(600 + Math.random() * 100, 0.05, "sine", 0.08)
          break
        case "success":
          ;[523, 659, 784].forEach((freq, i) => {
            setTimeout(() => playTone(freq, 0.2), i * 100)
          })
          break
        case "error":
          playTone(150, 0.2, "triangle", 0.2)
          break
        case "softFail":
          // Gentle "hmm" sound
          playTone(300, 0.1, "sine", 0.1)
          break
        case "combo":
          ;[392, 523, 659, 784, 1047].forEach((freq, i) => {
            setTimeout(() => playTone(freq, 0.15), i * 60)
          })
          break
        case "streak":
          // Ascending notes based on streak level
          ;[392, 494, 587, 698, 784].forEach((freq, i) => {
            setTimeout(() => playTone(freq, 0.08, "sine", 0.12), i * 60)
          })
          break
        case "mastery":
          // Fanfare
          ;[523, 659, 784, 1047].forEach((freq, i) => {
            setTimeout(() => playTone(freq, 0.2), i * 150)
          })
          break
        case "levelUp":
          // Ascending arpeggio
          ;[262, 330, 392, 523, 659, 784].forEach((freq, i) => {
            setTimeout(() => playTone(freq, 0.08), i * 50)
          })
          break
      }
    },
    [playTone],
  )

  return { trigger }
}
