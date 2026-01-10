"use client"

import { motion } from "framer-motion"
import { ArrowLeft, CheckCircle, Type, Pencil, Lock } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const trainers = [
  {
    id: "komma",
    title: "Beistrich-Training",
    description: "Setze Beistriche an den richtigen Stellen im Satz",
    href: "/beistriche/komma",
    icon: CheckCircle,
    available: true,
    gradient: "from-green-400 to-emerald-500",
    borderColor: "border-green-200",
  },
  {
    id: "rechtschreibung",
    title: "Rechtschreib-Training",
    description: "Finde und korrigiere Rechtschreibfehler in Sätzen",
    href: "/beistriche/rechtschreibung",
    icon: Pencil,
    available: true,
    gradient: "from-emerald-400 to-teal-500",
    borderColor: "border-emerald-200",
  },
  {
    id: "gross-klein",
    title: "Groß-/Kleinschreibung",
    description: "Trainiere die korrekte Groß- und Kleinschreibung",
    href: "/beistriche/gross-klein",
    icon: Type,
    available: true,
    gradient: "from-blue-400 to-indigo-500",
    borderColor: "border-blue-200",
  },
]

export default function BeistrichePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50 relative overflow-hidden">
      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-green-300/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-emerald-200/15 rounded-full blur-3xl animate-float-delayed" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12">
        {/* Back button */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-8"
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
              className="p-3 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl shadow-lg shadow-green-200"
            >
              <CheckCircle className="w-8 h-8 text-white" />
            </motion.div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
            Beistriche & Rechtschreibung
          </h1>
          <p className="text-slate-600 mt-3">Trainiere Zeichensetzung und Rechtschreibung</p>
        </motion.div>

        {/* Trainer Cards */}
        <div className="grid gap-4">
          {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
            >
              {trainer.available ? (
                <Link href={trainer.href}>
                  <motion.div
                    whileHover={{ scale: 1.01, x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    className={cn(
                      "group relative bg-white/80 backdrop-blur-xl rounded-2xl p-6 border shadow-lg transition-all cursor-pointer flex items-center gap-6",
                      trainer.borderColor,
                      "hover:shadow-xl",
                    )}
                  >
                    <div
                      className={cn(
                        "w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br shadow-md",
                        trainer.gradient,
                      )}
                    >
                      <trainer.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg font-bold text-slate-800 mb-1">{trainer.title}</h2>
                      <p className="text-slate-600 text-sm">{trainer.description}</p>
                    </div>
                    <div className="text-slate-400 group-hover:text-slate-600 group-hover:translate-x-1 transition-all">
                      <ArrowLeft className="w-5 h-5 rotate-180" />
                    </div>
                  </motion.div>
                </Link>
              ) : (
                <motion.div
                  className={cn(
                    "relative bg-white/50 backdrop-blur-xl rounded-2xl p-6 border shadow-sm flex items-center gap-6 opacity-60",
                    trainer.borderColor,
                  )}
                >
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-slate-300 to-slate-400">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-slate-500 mb-1">{trainer.title}</h2>
                    <p className="text-slate-400 text-sm">{trainer.description}</p>
                  </div>
                  <span className="text-xs text-slate-400 bg-slate-100 px-3 py-1 rounded-full">Coming Soon</span>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
