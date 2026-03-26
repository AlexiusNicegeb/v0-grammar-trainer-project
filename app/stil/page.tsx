"use client"

import { ArrowLeft, ArrowRight, Sparkles, RefreshCw, Lock, MessageSquare, Repeat, Zap } from "lucide-react"
import Link from "next/link"

const trainers = [
  {
    id: "passiv",
    title: "Aktiv statt Passiv",
    description: "Formuliere Passivsätze aktiv um für einen lebendigeren Schreibstil",
    href: "/stil/passiv",
    icon: RefreshCw,
    available: true,
  },
  {
    id: "schachtelsaetze",
    title: "Schachtelsätze auflösen",
    description: "Lerne verschachtelte Sätze in klare, verständliche Aussagen umzuwandeln",
    href: "/stil/schachtelsaetze",
    icon: RefreshCw,
    available: true,
  },
  {
    id: "wortwiederholung",
    title: "Wortwiederholung vermeiden",
    description: "Finde Synonyme und variiere deinen Wortschatz für abwechslungsreiche Texte",
    href: "/stil/wortwiederholung",
    icon: Repeat,
    available: true,
  },
  {
    id: "satzvariationen",
    title: "Satzvariationen",
    description: "Variiere Satzanfänge, vermeide dass-Sätze und löse Und-Ketten auf",
    href: "/stil/satzvariationen",
    icon: MessageSquare,
    available: true,
  },
  {
    id: "nominalstil",
    title: "Nominalstil vermeiden",
    description: "Ersetze schwerfällige Substantivierungen durch lebendige Verben",
    href: "/stil/nominalstil",
    icon: Lock,
    available: false,
  },
]

export default function StilPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-amber-50 to-orange-50">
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
            <div className="p-3 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl shadow-lg shadow-amber-600/30">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
            Schreibstil üben
          </h1>
          <p className="text-slate-600 mt-3 text-lg">Verbessere deinen Schreibstil für elegantere Texte</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4 text-amber-600" />
            <span className="text-sm text-amber-600 font-medium">Powered by EDuard AI</span>
          </div>
        </div>

        {/* Trainer Cards */}
        <div className="grid gap-4">
          {trainers.map((trainer) => {
            const Icon = trainer.icon

            if (trainer.available) {
              return (
                <Link key={trainer.id} href={trainer.href}>
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-amber-300 transition-all cursor-pointer group">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-600/30 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-amber-600 transition-colors">
                          {trainer.title}
                        </h2>
                        <p className="text-slate-600 text-sm">{trainer.description}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-amber-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              )
            }

            return (
              <div key={trainer.id} className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm opacity-60">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-slate-400 to-slate-500">
                    <Lock className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-lg font-bold text-slate-600 mb-1">{trainer.title}</h2>
                    <p className="text-slate-500 text-sm">{trainer.description}</p>
                  </div>
                  <span className="text-xs text-slate-600 bg-slate-200 px-3 py-1 rounded-full font-medium">
                    Coming Soon
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Eduard mascot */}
        <div className="mt-10 flex items-end gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-600/30 flex-shrink-0">
            <span className="text-2xl">🤖</span>
          </div>
          <div className="p-4 flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 text-sm">
              <span className="font-semibold text-amber-600">Guter Stil macht den Unterschied!</span> Wähle eine Übung
              und verbessere deine Texte Schritt für Schritt.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
