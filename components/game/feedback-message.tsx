"use client"

import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, XCircle, Lightbulb } from "lucide-react"
import { cn } from "@/lib/utils"

interface FeedbackMessageProps {
  show: boolean
  type: "success" | "error" | "info"
  message: string
  explanation?: string
}

export function FeedbackMessage({ show, type, message, explanation }: FeedbackMessageProps) {
  const icons = {
    success: CheckCircle,
    error: XCircle,
    info: Lightbulb,
  }

  const colors = {
    success: "bg-emerald-50 border-emerald-200 text-emerald-700",
    error: "bg-rose-50 border-rose-200 text-rose-700",
    info: "bg-sky-50 border-sky-200 text-sky-700",
  }

  const Icon = icons[type]

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          className={cn("mt-6 p-4 rounded-xl border", colors[type])}
        >
          <div className="flex items-start gap-3">
            <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium">{message}</p>
              {explanation && <p className="mt-1 text-sm opacity-80">{explanation}</p>}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
