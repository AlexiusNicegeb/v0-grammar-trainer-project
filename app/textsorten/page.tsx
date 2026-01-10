"use client"

import { motion } from "framer-motion"
import { ArrowLeft, PenTool, FileText, MessageSquare, Newspaper, Mail, Lock, Zap } from "lucide-react"
import Link from "next/link"
import { SpaceBackground } from "@/components/ui/space-background"
import { GlassCard } from "@/components/ui/glass-card"

const textsorten = [
  {
    id: "leserbrief",
    title: "Leserbrief",
    description: "Lerne Schritt für Schritt einen Leserbrief zu schreiben",
    available: true,
    icon: Mail,
    href: "/textsorten/leserbrief",
    gradient: "from-blue-600 to-sky-500",
  },
  {
    id: "erörterung",
    title: "Erörterung",
    description: "Argumentiere strukturiert zu einem Thema",
    available: false,
    icon: FileText,
  },
  {
    id: "kommentar",
    title: "Kommentar",
    description: "Verfasse einen meinungsbetonten Beitrag",
    available: false,
    icon: MessageSquare,
  },
  {
    id: "zusammenfassung",
    title: "Zusammenfassung",
    description: "Fasse Texte prägnant zusammen",
    available: false,
    icon: Newspaper,
  },
]

export default function TextsortenPage() {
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
              className="p-3 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl shadow-lg shadow-blue-600/50"
            >
              <PenTool className="w-8 h-8 text-white" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-700 to-sky-600 bg-clip-text text-transparent">
            Textsorten üben
          </h1>
          <p className="text-slate-700 mt-3 text-lg">Lerne verschiedene Textsorten für die Matura</p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4 flex items-center justify-center gap-2"
          >
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-700 font-medium">Powered by EDuard AI</span>
          </motion.div>
        </motion.div>

        {/* Textsorte Cards */}
        <div className="grid gap-4">
          {textsorten.map((item, index) => {
            const Icon = item.icon

            if (item.available) {
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={item.href!}>
                    <motion.div whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}>
                      <GlassCard glow glowColor="sky" className="p-6 cursor-pointer group border-blue-300/70">
                        <div className="flex items-center gap-6">
                          <div
                            className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${item.gradient} shadow-lg shadow-blue-600/50 group-hover:scale-110 transition-transform`}
                          >
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <div className="flex-1">
                            <h2 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-blue-700 transition-colors">
                              {item.title}
                            </h2>
                            <p className="text-slate-700 text-sm">{item.description}</p>
                          </div>
                          <div className="text-blue-600 group-hover:translate-x-1 transition-transform">
                            <ArrowLeft className="w-5 h-5 rotate-180" />
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  </Link>
                </motion.div>
              )
            }

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="p-6 opacity-60">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-slate-400 to-slate-500">
                      <Lock className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg font-bold text-slate-600 mb-1">{item.title}</h2>
                      <p className="text-slate-500 text-sm">{item.description}</p>
                    </div>
                    <span className="text-xs text-slate-600 bg-slate-200 px-3 py-1 rounded-full font-medium">
                      Coming Soon
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </div>

        {/* Eduard mascot */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex items-end gap-4"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-sky-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/50 flex-shrink-0 overflow-hidden">
            <img src="/robot2.jpg" alt="Eduard" className="w-14 h-14 rounded-full object-cover" />
          </div>
          <GlassCard className="p-4 flex-1 border-blue-300/60">
            <p className="text-slate-700 text-sm">
              <span className="font-semibold text-blue-700">Der Leserbrief ist freigeschaltet!</span> Starte mit den
              Grundlagen und arbeite dich durch alle Abschnitte.
            </p>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
