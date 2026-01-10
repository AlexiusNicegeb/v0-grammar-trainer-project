"use client"

import { cn } from "@/lib/utils"
import { GlassCard } from "@/components/ui/glass-card"
import { Star, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"
import type { Operator } from "./data/operatoren"
import Image from "next/image"

interface OperatorDetailCardProps {
  operator: Operator
  color: "blue" | "amber" | "rose"
  onStartExercise: () => void
}

export function OperatorDetailCard({ operator, color, onStartExercise }: OperatorDetailCardProps) {
  const colorClasses = {
    blue: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      accent: "text-blue-600",
      gradient: "from-blue-500 to-blue-600",
      shadow: "shadow-blue-500/30",
    },
    amber: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      accent: "text-amber-600",
      gradient: "from-amber-500 to-orange-500",
      shadow: "shadow-amber-500/30",
    },
    rose: {
      bg: "bg-rose-50",
      border: "border-rose-200",
      accent: "text-rose-600",
      gradient: "from-rose-500 to-red-500",
      shadow: "shadow-rose-500/30",
    },
  }
  const c = colorClasses[color]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
    >
      <GlassCard className="p-5">
        {/* Operator Name + Stars */}
        <div className="flex items-center gap-3 mb-4">
          <h3 className={cn("text-xl font-bold uppercase", c.accent)}>{operator.name}</h3>
          <div className="flex gap-1 ml-auto">
            {Array.from({ length: operator.uebungenCount }).map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-5 h-5",
                  i < operator.completedCount ? "text-amber-400 fill-amber-400" : "text-slate-300",
                )}
              />
            ))}
          </div>
        </div>

        {/* Eduard + Definition */}
        <div className={cn("rounded-xl p-4 mb-4", c.bg, "border", c.border)}>
          <div className="flex gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
              <Image
                src="/cute-robot-astronaut-mascot-eduard-blue-friendly.jpg"
                alt="EDuard"
                width={48}
                height={48}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700 mb-1">EDuard erklärt:</p>
              <p className="text-slate-600 text-sm italic">"{operator.definition}"</p>
            </div>
          </div>
        </div>

        {/* Aufgabenstellung */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
            <span>📝</span> Beispiel-Aufgabenstellung
          </p>
          <p className="text-slate-800 font-medium leading-relaxed">{operator.aufgabenstellung}</p>
        </div>

        {/* Kontext & Quelle */}
        <div className="rounded-lg p-3 mb-4 bg-slate-50 border border-slate-200">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 flex items-center gap-1.5">
            <span>📄</span> Kontext
          </p>
          <p className="text-sm text-slate-700 mb-2">
            {operator.kontext.titel} ({operator.kontext.quelle}, {operator.kontext.jahr})
          </p>
          <a
            href={operator.aufgabenpoolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-sky-600 hover:text-sky-700 flex items-center gap-1 transition-colors"
          >
            <ExternalLink className="w-3 h-3" />
            Originalaufgabe auf aufgabenpool.at
          </a>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStartExercise}
          className={cn(
            "w-full py-3.5 rounded-xl font-semibold text-white",
            "bg-gradient-to-r shadow-lg hover:shadow-xl transition-all",
            `${c.gradient} ${c.shadow}`,
          )}
        >
          Übungen starten ({operator.completedCount}/{operator.uebungenCount})
        </motion.button>
      </GlassCard>
    </motion.div>
  )
}
