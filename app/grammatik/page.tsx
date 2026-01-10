"use client"

import type React from "react"
import { motion } from "framer-motion"
import { ArrowLeft, ArrowRight, CheckCircle, Type, Pencil, BookOpen, Zap } from "lucide-react"
import Link from "next/link"
import { SpaceBackground } from "@/components/ui/space-background"
import { GlassCard } from "@/components/ui/glass-card"
import { TRAINER_CONFIGS } from "@/components/grammar-trainer"

const iconMap: Record<string, React.ReactNode> = {
  comma: <CheckCircle className="w-7 h-7 text-white" />,
  casing: <Type className="w-7 h-7 text-white" />,
  spelling: <Pencil className="w-7 h-7 text-white" />,
  grammar: <BookOpen className="w-7 h-7 text-white" />,
}

export default function GrammatikPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      <SpaceBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {/* Back button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium transition-colors mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Zurück zum Dashboard
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="p-3 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl shadow-lg shadow-emerald-600/40"
            >
              <CheckCircle className="w-8 h-8 text-white" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
            Grammatik-Training
          </h1>
          <p className="text-slate-700 mt-3 text-lg">Wähle einen Trainer aus, um loszulegen</p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 text-emerald-600" />
            <span className="text-sm text-emerald-700 font-medium">Powered by EDuard AI</span>
          </motion.div>
        </motion.div>

        {/* Trainer Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {TRAINER_CONFIGS.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              <Link href={`/grammatik/${trainer.id}`}>
                <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                  <GlassCard glow glowColor="emerald" className="p-6 cursor-pointer group border-emerald-300/70">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-600/40 group-hover:scale-110 transition-transform">
                        {iconMap[trainer.id] || <BookOpen className="w-7 h-7 text-white" />}
                      </div>
                      <div className="flex-1">
                        <h2 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-emerald-700 transition-colors">
                          {trainer.name}
                        </h2>
                        <p className="text-slate-700 text-sm">{trainer.description}</p>
                        <p className="text-xs text-emerald-600 mt-2 font-medium">
                          {trainer.categories.length} Kategorien
                        </p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-emerald-600 group-hover:translate-x-1 transition-transform" />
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
          transition={{ delay: 0.6 }}
          className="mt-10 flex items-end gap-4"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-600/40 flex-shrink-0 overflow-hidden">
            <img src="/robot2.jpg" alt="Eduard" className="w-14 h-14 rounded-full object-cover" />
          </div>
          <GlassCard className="p-4 flex-1 border-emerald-300/60">
            <p className="text-slate-700 text-sm">
              <span className="font-semibold text-emerald-700">Grammatik ist dein Fundament!</span> Starte mit
              Kommasetzung oder wähle einen anderen Bereich.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
