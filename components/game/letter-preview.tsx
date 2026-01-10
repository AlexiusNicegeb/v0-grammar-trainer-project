"use client"

import { motion } from "framer-motion"
import { Check, Lock } from "lucide-react"
import { cn } from "@/lib/utils"
import type { LetterSection } from "@/lib/exercises/leserbrief-levels"

interface LetterPreviewProps {
  sections: LetterSection[]
}

export function LetterPreview({ sections }: LetterPreviewProps) {
  return (
    <div className="relative mx-auto max-w-2xl">
      {/* Paper Shadow */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg transform rotate-1 scale-[1.02]" />

      {/* Paper */}
      <div className="relative bg-white rounded-lg shadow-xl border border-slate-200 p-6 md:p-8 min-h-[350px]">
        {/* Paper Lines (subtle) */}
        <div className="absolute inset-x-6 md:inset-x-8 top-16 bottom-6 pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="border-b border-slate-100 h-8" />
          ))}
        </div>

        {/* Sections */}
        <div className="relative space-y-3">
          {sections.map((section, index) => (
            <LetterSectionRow key={section.id} section={section} index={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

interface LetterSectionRowProps {
  section: LetterSection
  index: number
}

function LetterSectionRow({ section, index }: LetterSectionRowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className={cn(
        "relative py-2 px-3 rounded-lg transition-all duration-300",
        section.align === "right" && "text-right",
        section.status === "completed" && "bg-emerald-50 border-l-4 border-emerald-400",
        section.status === "active" && "bg-sky-50 border-l-4 border-sky-400 shadow-lg shadow-sky-100",
        section.status === "next" && "bg-slate-50 border-l-4 border-slate-300 border-dashed",
        section.status === "locked" && "opacity-40",
      )}
    >
      {/* Label */}
      <span
        className={cn(
          "text-xs font-medium uppercase tracking-wide",
          section.status === "completed" && "text-emerald-600",
          section.status === "active" && "text-sky-600",
          section.status === "next" && "text-slate-400",
          section.status === "locked" && "text-slate-300",
        )}
      >
        {section.status === "completed" && <Check className="w-3 h-3 inline mr-1" />}
        {section.label}
      </span>

      {/* Content */}
      {section.content ? (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-slate-800 mt-1 text-sm md:text-base"
        >
          {section.content}
        </motion.p>
      ) : (
        <div
          className={cn(
            "mt-1 h-5 rounded flex items-center justify-center",
            section.status === "active" && "bg-sky-200/50 animate-pulse",
            section.status === "next" && "bg-slate-200/50 border border-dashed border-slate-300",
            section.status === "locked" && "bg-slate-100",
          )}
        >
          {section.status === "locked" && <Lock className="w-3 h-3 text-slate-300" />}
        </div>
      )}

      {/* Active Indicator */}
      {section.status === "active" && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute -left-2 top-1/2 -translate-y-1/2 w-2 h-2 bg-sky-500 rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
        />
      )}
    </motion.div>
  )
}
