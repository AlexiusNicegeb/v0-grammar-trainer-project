"use client"

import { use } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronRight, ExternalLink } from "lucide-react"
import { Eduard } from "@/components/leserbrief/eduard"
import { maturaAufgaben } from "@/lib/leserbrief/data"
import { notFound } from "next/navigation"

export default function AufgabePage({ params }: { params: Promise<{ aufgabeId: string }> }) {
  const { aufgabeId } = use(params)
  const aufgabe = maturaAufgaben.find((a) => a.id === aufgabeId)

  if (!aufgabe) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto px-6 py-6">
        {/* Header */}
        <Link
          href="/textsorten/leserbrief/matura"
          className="text-slate-500 text-sm flex items-center gap-1 mb-6 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Maturatext
        </Link>

        <h1 className="text-2xl font-semibold text-slate-900 mb-2">{aufgabe.label}</h1>
        <p className="text-slate-500 mb-6">Leserbrief-Aufgabe aus dem Aufgabenpool</p>

        {/* Eduard */}
        <div className="mb-8">
          <Eduard text="Lies zuerst die Textbeilage, dann arbeite die Aufträge der Reihe nach ab!" />
        </div>

        {/* Textbeilage Link */}
        <a
          href={aufgabe.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center">
              <ExternalLink className="w-5 h-5 text-sky-600" />
            </div>
            <div>
              <p className="font-medium text-slate-900">Textbeilage lesen</p>
              <p className="text-xs text-slate-500">aufgabenpool.at</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-400" />
        </a>

        <hr className="border-slate-200 mb-6" />

        {/* Arbeitsaufträge */}
        <p className="text-sm font-medium text-slate-700 mb-3">Arbeitsaufträge:</p>

        <div className="space-y-3">
          {aufgabe.operatoren.map((op, index) => (
            <Link key={op.id} href={`/textsorten/leserbrief/matura/${aufgabe.id}/${op.id}`}>
              <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm font-medium text-slate-600">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {op.id.toUpperCase()}: {op.name}
                    </p>
                    <p className="text-sm text-slate-500">{op.beschreibung}</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
