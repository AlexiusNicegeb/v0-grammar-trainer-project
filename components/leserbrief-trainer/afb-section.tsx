"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { AnimatePresence, motion } from "framer-motion"
import { OperatorTab } from "./operator-tab"
import { OperatorDetailCard } from "./operator-detail-card"
import type { AFBSection as AFBSectionType } from "./data/operatoren"

interface AFBSectionProps {
  section: AFBSectionType
  index: number
  onStartExercise: (operatorName: string) => void
}

export function AFBSection({ section, index, onStartExercise }: AFBSectionProps) {
  const [selectedOperatorIndex, setSelectedOperatorIndex] = useState(0)
  const selectedOperator = section.operatoren[selectedOperatorIndex]

  const totalCompleted = section.operatoren.reduce((acc, op) => acc + op.completedCount, 0)
  const totalExercises = section.operatoren.reduce((acc, op) => acc + op.uebungenCount, 0)

  const colorClasses = {
    blue: {
      bg: "bg-blue-500",
      text: "text-blue-600",
      label: "A1",
    },
    amber: {
      bg: "bg-amber-500",
      text: "text-amber-600",
      label: "A2",
    },
    rose: {
      bg: "bg-rose-500",
      text: "text-rose-600",
      label: "A3",
    },
  }

  const c = colorClasses[section.color]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="mb-8"
    >
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center shadow-lg", c.bg)}>
          <span className="text-white font-bold text-sm">{c.label}</span>
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-slate-900">{section.label}</h2>
          <p className="text-sm text-slate-600">{section.subtitle}</p>
        </div>
        <div className="text-right">
          <span className="text-sm font-medium text-slate-500">
            {totalCompleted}/{totalExercises}
          </span>
        </div>
      </div>

      {/* Horizontal Operator Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide -mx-1 px-1">
        {section.operatoren.map((operator, idx) => (
          <OperatorTab
            key={operator.name}
            label={operator.name}
            active={idx === selectedOperatorIndex}
            progress={operator.completedCount}
            total={operator.uebungenCount}
            color={section.color}
            onClick={() => setSelectedOperatorIndex(idx)}
          />
        ))}
      </div>

      {/* Operator Detail Card */}
      <AnimatePresence mode="wait">
        <OperatorDetailCard
          key={selectedOperator.name}
          operator={selectedOperator}
          color={section.color}
          onStartExercise={() => onStartExercise(selectedOperator.name)}
        />
      </AnimatePresence>
    </motion.section>
  )
}
