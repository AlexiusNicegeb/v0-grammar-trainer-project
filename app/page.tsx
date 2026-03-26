"use client"

import { PenTool, Sparkles, CheckCircle, ArrowRight, BookOpen, Zap } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const quests = [
  {
    id: "textsorten",
    title: "Textsorten üben",
    description: "Lerne verschiedene Textsorten für die Matura zu schreiben",
    icon: PenTool,
    href: "/textsorten",
    gradient: "from-blue-600 to-sky-500",
    shadowColor: "shadow-blue-600/30",
  },
  {
    id: "stil",
    title: "Schreibstil üben",
    description: "Verbessere deinen Schreibstil: Aktiv statt Passiv, keine Schachtelsätze",
    icon: Sparkles,
    href: "/stil",
    gradient: "from-amber-500 to-orange-600",
    shadowColor: "shadow-amber-500/30",
  },
  {
    id: "grammatik",
    title: "Grammatik-Training",
    description: "Beistriche, Rechtschreibung, Groß-/Kleinschreibung und Grammatik",
    icon: CheckCircle,
    href: "/grammatik",
    gradient: "from-emerald-500 to-green-600",
    shadowColor: "shadow-emerald-500/30",
  },
]

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-sky-50">
      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl shadow-lg shadow-blue-600/30">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-700 via-sky-600 to-blue-700 bg-clip-text text-transparent">
            Maturahilfe
          </h1>
          <p className="text-slate-600 mt-3 text-lg">Trainiere für die Deutsch-Matura mit interaktiven Übungen</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-600 font-medium">Powered by EDuard AI</span>
          </div>
        </div>

        {/* Quest Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {quests.map((quest) => (
            <Link key={quest.id} href={quest.href}>
              <div className="h-full p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-slate-300 transition-all cursor-pointer">
                <div
                  className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-gradient-to-br shadow-lg",
                    quest.gradient,
                    quest.shadowColor,
                  )}
                >
                  <quest.icon className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-xl font-bold text-slate-800 mb-2">{quest.title}</h2>
                <p className="text-slate-600 text-sm mb-4">{quest.description}</p>
                <div className="flex items-center gap-2 text-blue-600 font-medium">
                  <span className="text-sm">Starten</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Eduard mascot */}
        <div className="mt-12 flex items-end gap-4 max-w-xl mx-auto">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-sky-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/30 flex-shrink-0">
            <span className="text-2xl">🤖</span>
          </div>
          <div className="p-4 flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 text-sm">
              <span className="font-semibold text-blue-600">Wähle eine Übung aus!</span> Ich begleite dich durch alle Aufgaben.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
