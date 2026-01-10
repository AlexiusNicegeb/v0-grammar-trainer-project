"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowLeft, Trophy, Star, Lock, Sparkles, ChevronRight } from "lucide-react"
import Link from "next/link"
import { GlassCard } from "@/components/ui/glass-card"
import { SpaceBackground } from "@/components/ui/space-background"
import { ProgressBar } from "@/components/shared/progress-bar"

export interface SkillSection {
  id: string
  label: string
  icon: string
  progress: number
  total: number
  status: "completed" | "available" | "locked"
}

interface SkillTreeProps {
  textsorteId: string
  textsorteName: string
  totalProgress: number
  score: number
  sections: SkillSection[]
  onSelectSection: (sectionId: string) => void
  onStartComplete: () => void
  backHref: string
}

export function SkillTree({
  textsorteName,
  totalProgress,
  score,
  sections,
  onSelectSection,
  onStartComplete,
  backHref,
}: SkillTreeProps) {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null)

  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <Link
            href={backHref}
            className="flex items-center gap-2 text-slate-700 hover:text-slate-900 transition-colors font-medium"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Zurück</span>
          </Link>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-2 rounded-full shadow-lg shadow-amber-500/40"
          >
            <Trophy className="w-4 h-4" />
            <span className="font-bold">{score}</span>
          </motion.div>
        </motion.div>

        {/* Title & Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-700 to-sky-600 bg-clip-text text-transparent mb-3">
            {textsorteName}
          </h1>
          <div className="flex items-center justify-center gap-3">
            <ProgressBar progress={totalProgress} color="sky" size="md" className="w-48" />
            <span className="text-sm font-semibold text-slate-700">{totalProgress}% gemeistert</span>
          </div>
        </motion.div>

        {/* Section Cards with Vertical Line */}
        <div className="relative">
          <div className="absolute left-8 top-6 bottom-6 w-1 bg-gradient-to-b from-sky-500 via-blue-500 to-slate-300 rounded-full" />

          <div className="space-y-4">
            {sections.map((section, index) => {
              const isLocked = section.status === "locked"
              const isCompleted = section.status === "completed"
              const isAvailable = section.status === "available"

              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + index * 0.08 }}
                  onMouseEnter={() => setHoveredSection(section.id)}
                  onMouseLeave={() => setHoveredSection(null)}
                >
                  <motion.button
                    onClick={() => !isLocked && onSelectSection(section.id)}
                    disabled={isLocked}
                    whileHover={!isLocked ? { scale: 1.02, x: 8 } : {}}
                    whileTap={!isLocked ? { scale: 0.98 } : {}}
                    className={`w-full relative pl-16 ${isLocked ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <div
                      className={`absolute left-5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center z-10 transition-all duration-300 ${
                        isCompleted
                          ? "bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-500/50"
                          : isAvailable
                            ? "bg-gradient-to-br from-sky-500 to-blue-600 shadow-lg shadow-sky-500/50 animate-pulse"
                            : "bg-slate-400"
                      }`}
                    >
                      {isCompleted ? (
                        <Star className="w-4 h-4 text-white fill-white" />
                      ) : isLocked ? (
                        <Lock className="w-3 h-3 text-slate-600" />
                      ) : (
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      )}
                    </div>

                    {/* Card */}
                    <GlassCard
                      glow={isAvailable || isCompleted}
                      glowColor={isCompleted ? "emerald" : "sky"}
                      className={`p-4 transition-all duration-300 ${
                        isLocked
                          ? "opacity-50 bg-slate-100/60"
                          : isCompleted
                            ? "border-emerald-400/70"
                            : "border-sky-400/70"
                      } ${hoveredSection === section.id && !isLocked ? "shadow-xl" : ""}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{section.icon}</span>
                          <div className="text-left">
                            <h3 className={`font-semibold ${isLocked ? "text-slate-500" : "text-slate-800"}`}>
                              {section.label}
                            </h3>
                            <div className="flex items-center gap-1 mt-1">
                              {Array.from({ length: section.total }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < section.progress ? "text-amber-500 fill-amber-500" : "text-slate-300"
                                  }`}
                                />
                              ))}
                              <span className="text-xs text-slate-600 ml-2">
                                {section.progress}/{section.total} Übungen
                              </span>
                            </div>
                          </div>
                        </div>

                        {!isLocked && (
                          <ChevronRight
                            className={`w-5 h-5 transition-transform ${
                              hoveredSection === section.id ? "translate-x-1" : ""
                            } ${isCompleted ? "text-emerald-600" : "text-sky-600"}`}
                          />
                        )}
                      </div>
                    </GlassCard>
                  </motion.button>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Eduard Mascot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex items-end gap-4"
        >
          <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-sky-500/50 flex-shrink-0 overflow-hidden">
            <img src="/robot2.jpg" alt="Eduard" className="w-16 h-16 rounded-full object-cover" />
          </div>
          <GlassCard className="p-4 flex-1 border-sky-400/60">
            <p className="text-slate-700 text-sm">
              <span className="font-semibold text-sky-700">Wo willst du heute üben?</span> Klick auf einen Abschnitt, um
              loszulegen!
            </p>
          </GlassCard>
        </motion.div>

        {/* Complete Brief FAB */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={onStartComplete}
            className="flex items-center gap-2 bg-gradient-to-r from-sky-600 to-blue-700 text-white px-6 py-3 rounded-full shadow-xl shadow-sky-600/50 font-semibold"
          >
            <Sparkles className="w-5 h-5" />
            Kompletten Brief schreiben
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}
