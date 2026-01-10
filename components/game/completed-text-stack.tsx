"use client"

import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface CompletedTextStackProps {
  texts: { label: string; value: string; align?: "left" | "right" }[]
}

export function CompletedTextStack({ texts }: CompletedTextStackProps) {
  if (texts.length === 0) return null

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-slate-500 mb-3">Dein Leserbrief bisher:</h3>
      <div className="bg-white/60 backdrop-blur rounded-2xl border border-slate-200 p-4 space-y-3 max-h-64 overflow-y-auto">
        {texts.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn("flex gap-3 text-sm", item.align === "right" ? "justify-end" : "justify-start")}
          >
            <div className={cn("flex items-start gap-2 max-w-full", item.align === "right" ? "flex-row-reverse" : "")}>
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                <Check className="w-3 h-3 text-emerald-600" />
              </div>
              <div className={cn(item.align === "right" ? "text-right" : "text-left")}>
                <span className="text-xs text-slate-400 block mb-0.5">{item.label}</span>
                <span className="text-slate-700">{item.value}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
