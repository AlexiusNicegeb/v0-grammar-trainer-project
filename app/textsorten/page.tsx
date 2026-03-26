"use client"

import { ArrowLeft, ArrowRight, PenTool, FileText, MessageSquare, Newspaper, Mail, Lock, Zap } from "lucide-react"
import Link from "next/link"

const textsorten = [
  {
    id: "leserbrief",
    title: "Leserbrief",
    description: "Lerne Schritt für Schritt einen Leserbrief zu schreiben",
    available: true,
    icon: Mail,
    href: "/textsorten/leserbrief",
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-sky-50">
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
            <div className="p-3 bg-gradient-to-br from-blue-600 to-sky-500 rounded-2xl shadow-lg shadow-blue-600/30">
              <PenTool className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-700 to-sky-600 bg-clip-text text-transparent">
            Textsorten üben
          </h1>
          <p className="text-slate-600 mt-3 text-lg">Lerne verschiedene Textsorten für die Matura</p>
          <div className="mt-4 flex items-center justify-center gap-2">
            <Zap className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-600 font-medium">Powered by EDuard AI</span>
          </div>
        </div>

        {/* Textsorte Cards */}
        <div className="grid gap-4">
          {textsorten.map((item) => {
            const Icon = item.icon

            if (item.available) {
              return (
                <Link key={item.id} href={item.href!}>
                  <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-blue-300 transition-all cursor-pointer group">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-blue-600 to-sky-500 shadow-lg shadow-blue-600/30 group-hover:scale-110 transition-transform">
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h2 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                          {item.title}
                        </h2>
                        <p className="text-slate-600 text-sm">{item.description}</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              )
            }

            return (
              <div key={item.id} className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm opacity-60">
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
              </div>
            )
          })}
        </div>

        {/* Eduard mascot */}
        <div className="mt-10 flex items-end gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-sky-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-600/30 flex-shrink-0">
            <span className="text-2xl">🤖</span>
          </div>
          <div className="p-4 flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm">
            <p className="text-slate-600 text-sm">
              <span className="font-semibold text-blue-600">Der Leserbrief ist freigeschaltet!</span> Starte mit den
              Grundlagen und arbeite dich durch alle Abschnitte.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
