"use client"

import { motion } from "framer-motion"
import { PenTool, Sparkles, CheckCircle, ArrowRight, BookOpen, Zap } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { SpaceBackground } from "@/components/ui/space-background"
import { GlassCard } from "@/components/ui/glass-card"

console.log("[v0] Dashboard loading...")

const quests = [
  {
    id: "textsorten",
    title: "Textsorten üben",
    description: "Lerne verschiedene Textsorten für die Matura zu schreiben",
    icon: PenTool,
    href: "/textsorten",
    glowColor: "sky" as const,
    gradient: "from-blue-600 to-sky-500",
    shadowColor: "shadow-blue-600/50",
  },
  {
    id: "stil",
    title: "Schreibstil üben",
    description: "Verbessere deinen Schreibstil: Aktiv statt Passiv, keine Schachtelsätze",
    icon: Sparkles,
    href: "/stil",
    glowColor: "amber" as const,
    gradient: "from-amber-500 to-orange-600",
    shadowColor: "shadow-amber-500/50",
  },
  {
    id: "grammatik",
    title: "Grammatik-Training",
    description: "Beistriche, Rechtschreibung, Groß-/Kleinschreibung und Grammatik",
    icon: CheckCircle,
    href: "/grammatik",
    glowColor: "emerald" as const,
    gradient: "from-emerald-500 to-green-600",
    shadowColor: "shadow-emerald-500/50",
  },
]

export default function Dashboard() {
  console.log("[v0] Dashboard rendering...")

  return (
    <SpaceBackground>
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="relative"
            >
              <div className="p-3 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl shadow-lg shadow-blue-600/50">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
            </motion.div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-700 via-sky-600 to-blue-700 bg-clip-text text-transparent">
            Maturahilfe
          </h1>
          <p className="text-slate-700 mt-3 text-lg">Trainiere für die Deutsch-Matura mit interaktiven Übungen</p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-700 font-medium">Powered by EDuard AI</span>
          </motion.div>
        </motion.div>

        {/* Quest Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {quests.map((quest, index) => (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <Link href={quest.href}>
                <motion.div whileHover={{ scale: 1.02, y: -4 }} whileTap={{ scale: 0.98 }}>
                  <GlassCard
                    glow
                    glowColor={quest.glowColor}
                    className="h-full p-6 cursor-pointer hover:border-slate-300 transition-all"
                  >
                    <div
                      className={cn(
                        "w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br shadow-lg",
                        quest.gradient,
                        quest.shadowColor,
                      )}
                    >
                      <quest.icon className="w-7 h-7 text-white" />
                    </div>

                    <h2 className="text-xl font-bold text-slate-900 mb-2">{quest.title}</h2>
                    <p className="text-slate-700 text-sm mb-4">{quest.description}</p>

                    <div className="flex items-center gap-2 text-blue-700 font-medium">
                      <span className="text-sm">Starten</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </GlassCard>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Eduard mascot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-12 flex items-end gap-4 max-w-xl mx-auto"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-sky-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/50 flex-shrink-0 overflow-hidden">
            <span className="text-2xl">🤖</span>
          </div>
          <GlassCard className="p-4 flex-1 border-blue-300/60">
            <p className="text-slate-700 text-sm">
              <span className="font-semibold text-blue-700">Wähle eine Übung aus, um loszulegen!</span> Ich begleite
              dich durch alle Aufgaben.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </SpaceBackground>
  )
}
