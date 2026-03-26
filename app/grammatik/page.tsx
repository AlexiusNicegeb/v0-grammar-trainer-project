"use client"

import type React from "react"
import { ArrowLeft, ArrowRight, CheckCircle, Type, Pencil, BookOpen, Zap } from "lucide-react"
import Link from "next/link"
import { TRAINER_CONFIGS } from "@/components/grammar-trainer"

const iconMap: Record<string, React.ReactNode> = {
  comma: <CheckCircle className="w-7 h-7 text-white" />,
  casing: <Type className="w-7 h-7 text-white" />,
  spelling: <Pencil className="w-7 h-7 text-white" />,
  grammar: <BookOpen className="w-7 h-7 text-white" />,
}

export default function GrammatikPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-emerald-50 to-green-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-800 font-medium transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Zurück zum Dashboard
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl shadow-lg shadow-emerald-600/30">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
            Grammatik-Training
          </h1>
          <p className="text-slate-600 mt-3 text-lg">Wähle einen Trainer aus, um loszulegen</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4 text-emerald-600" />
            <span className="text-sm text-emerald-600 font-medium">Powered by EDuard AI</span>
          </div>
        </div>

        {/* Trainer Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          {TRAINER_CONFIGS.map((trainer) => (
            <Link key={trainer.id} href={`/grammatik/${trainer.id}`}>
              <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-emerald-300 transition-all cursor-pointer group">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-emerald-500 to-green-600 shadow-lg shadow-emerald-600/30 group-hover:scale-110 transition-transform">
                    {iconMap[trainer.id] || <BookOpen className="w-7 h-7 text-white" />}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-emerald-600 transition-colors">
                      {trainer.name}
                    </h2>
                    <p className="text-slate-600 text-sm">{trainer.description}</p>
                    <p className="text-xs text-emerald-600 mt-2 font-medium">
                      {trainer.categories.length} Kategorien
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-emerald-600 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Eduard mascot */}
        <div className="mt-10 flex items-end gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-full flex items-center justify-center shadow-lg shadow-emerald-600/30 flex-shrink-0">
            <span className="text-2xl">🤖</span>
          </div>
          <div className="p-4 flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 text-sm">
              <span className="font-semibold text-emerald-600">Grammatik ist dein Fundament!</span> Starte mit
              Kommasetzung oder wähle einen anderen Bereich.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
