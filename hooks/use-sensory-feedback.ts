"use client"

import { useRef, useCallback } from "react"

export function useSensoryFeedback() {
  const audioCtx = useRef<AudioContext | null>(null)

  const getAudioCtx = useCallback(() => {
    if (!audioCtx.current) {
      audioCtx.current = new AudioContext()
    }
    return audioCtx.current
  }, [])

  const playSuccess = useCallback(() => {
    try {
      const ctx = getAudioCtx()
      const notes = [523, 659, 784] // C E G
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain).connect(ctx.destination)
        osc.frequency.value = freq
        osc.type = "sine"
        const t = ctx.currentTime + i * 0.1
        gain.gain.setValueAtTime(0.15, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2)
        osc.start(t)
        osc.stop(t + 0.2)
      })
    } catch (e) {
      console.log("[v0] Audio not supported")
    }
  }, [getAudioCtx])

  const playError = useCallback(() => {
    try {
      const ctx = getAudioCtx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain).connect(ctx.destination)
      osc.frequency.value = 150
      osc.type = "triangle"
      gain.gain.setValueAtTime(0.2, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)
      osc.start()
      osc.stop(ctx.currentTime + 0.2)
    } catch (e) {
      console.log("[v0] Audio not supported")
    }
  }, [getAudioCtx])

  const playClick = useCallback(() => {
    try {
      const ctx = getAudioCtx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain).connect(ctx.destination)
      osc.frequency.value = 600 + Math.random() * 100
      osc.type = "sine"
      gain.gain.setValueAtTime(0.08, ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05)
      osc.start()
      osc.stop(ctx.currentTime + 0.05)
    } catch (e) {
      console.log("[v0] Audio not supported")
    }
  }, [getAudioCtx])

  const playStreak = useCallback(() => {
    try {
      const ctx = getAudioCtx()
      const notes = [440, 554, 659, 880] // A C# E A (octave up)
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.connect(gain).connect(ctx.destination)
        osc.frequency.value = freq
        osc.type = "sine"
        const t = ctx.currentTime + i * 0.08
        gain.gain.setValueAtTime(0.12, t)
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15)
        osc.start(t)
        osc.stop(t + 0.15)
      })
    } catch (e) {
      console.log("[v0] Audio not supported")
    }
  }, [getAudioCtx])

  const trigger = useCallback(
    (type: "success" | "error" | "click" | "streak") => {
      if (type === "success") {
        playSuccess()
      } else if (type === "error") {
        playError()
      } else if (type === "streak") {
        playStreak()
      } else {
        playClick()
      }
    },
    [playSuccess, playError, playClick, playStreak],
  )

  return { trigger }
}
