"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Lightbulb, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

interface TextInputFieldProps {
  placeholder: string
  hint: string
  textAlign?: "left" | "right"
  onSubmit: (text: string) => void
  disabled?: boolean
  error?: string | null
  shake?: boolean
}

export function TextInputField({
  placeholder,
  hint,
  textAlign = "left",
  onSubmit,
  disabled,
  error,
  shake,
}: TextInputFieldProps) {
  const [value, setValue] = useState("")
  const [showHint, setShowHint] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const wordCount = value
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length

  useEffect(() => {
    if (!disabled) {
      setValue("")
      inputRef.current?.focus()
    }
  }, [disabled, placeholder])

  const handleSubmit = () => {
    if (value.trim() && !disabled) {
      onSubmit(value.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="space-y-3">
      {/* Input Container */}
      <motion.div
        animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={cn(
          "relative bg-white rounded-2xl border-2 transition-all duration-200 shadow-lg",
          isFocused ? "border-sky-400 shadow-sky-100" : "border-slate-200",
          error ? "border-red-400 shadow-red-100" : "",
        )}
      >
        {/* Glow effect when focused */}
        <AnimatePresence>
          {isFocused && !error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -inset-1 bg-gradient-to-r from-sky-400/20 to-cyan-400/20 rounded-3xl blur-md -z-10"
            />
          )}
        </AnimatePresence>

        <textarea
          ref={inputRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={3}
          className={cn(
            "w-full p-4 pr-14 bg-transparent resize-none focus:outline-none text-slate-800 placeholder:text-slate-400",
            textAlign === "right" ? "text-right" : "text-left",
          )}
          aria-label="Deine Antwort"
        />

        {/* Submit Button */}
        <motion.button
          onClick={handleSubmit}
          disabled={!value.trim() || disabled}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "absolute right-3 bottom-3 p-3 rounded-xl transition-all",
            value.trim() && !disabled
              ? "bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg shadow-sky-200"
              : "bg-slate-100 text-slate-400",
          )}
        >
          <Send className="w-5 h-5" />
        </motion.button>

        {/* Word Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: value.length > 0 ? 1 : 0 }}
          className="absolute left-4 bottom-3 text-xs text-slate-400"
        >
          {wordCount} {wordCount === 1 ? "Wort" : "Wörter"}
        </motion.div>
      </motion.div>

      {/* Error Message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-sm"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hint Toggle */}
      <motion.button
        onClick={() => setShowHint(!showHint)}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700 transition-colors"
      >
        <Lightbulb className="w-4 h-4" />
        <span>Tipp {showHint ? "ausblenden" : "anzeigen"}</span>
        {showHint ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </motion.button>

      {/* Hint Content */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-amber-700 text-sm">
              {hint}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
