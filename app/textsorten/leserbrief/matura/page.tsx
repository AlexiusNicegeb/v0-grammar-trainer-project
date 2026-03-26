"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ChevronRight, ExternalLink } from "lucide-react"
import { Eduard } from "@/components/leserbrief/eduard"
import { maturaAufgaben } from "@/lib/leserbrief/data"
import { cn } from "@/lib/utils"

export default function Maturatext() {
  const [selectedId, setSelectedId] = useState(maturaAufgaben[0].id)
  const selected = maturaAufgaben.find((a) => a.id === selectedId)!

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto px-6 py-6">
        {/* Header */}
        <Link
          href="/textsorten/leserbrief"
          className="text-slate-500 text-sm flex items-center gap-1 mb-6 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Leserbrief
        </Link>

        <h1 className="text-2xl font-semibold text-slate-900 mb-6">Maturatext</h1>

        {/* Eduard */}
        <div className="mb-6">
          <Eduard text="Wähle eine Aufgabe und lies zuerst die Textbeilage!" />
        </div>

        {/* Aufgabe wählen */}
        <p className="text-sm font-medium text-slate-700 mb-3">Aufgabe wählen:</p>

        {/* Horizontal scrollable cards */}
        <div className="flex gap-3 overflow-x-auto pb-4 -mx-6 px-6 mb-6">
          {maturaAufgaben.map((aufgabe) => (
            <button
              key={aufgabe.id}
              onClick={() => setSelectedId(aufgabe.id)}
              className={cn(
                "flex-shrink-0 w-20 h-20 rounded-xl border-2 flex flex-col items-center justify-center transition-all",
                selectedId === aufgabe.id
                  ? "border-sky-500 bg-sky-50"
                  : "border-slate-200 bg-white hover:border-slate-300",
              )}
            >
              <span className="text-sm font-medium text-slate-900">{aufgabe.label.split(" ")[0]}</span>
              <span className="text-xs text-slate-500">{aufgabe.label.split(" ")[1]}</span>
            </button>
          ))}
        </div>

        <hr className="border-slate-200 mb-6" />

        {/* Selected Aufgabe */}
        <h2 className="font-semibold text-slate-900 mb-4">{selected.label}</h2>

        {/* Textbeilage Link */}
        <a
          href={selected.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              <ExternalLink className="w-4 h-4 text-slate-600" />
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
          {selected.operatoren.map((op, index) => {
            const colors = {
              a1: "bg-blue-100 text-blue-600",
              a2: "bg-amber-100 text-amber-600",
              a3: "bg-rose-100 text-rose-600",
            }
            const colorClass = colors[op.id as keyof typeof colors] || "bg-slate-100 text-slate-600"

            return (
              <Link key={op.id} href={`/textsorten/leserbrief/matura/${selected.id}/${op.id}`}>
                <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                        colorClass,
                      )}
                    >
                      {op.id.toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{op.name}</p>
                      <p className="text-sm text-slate-500">{op.beschreibung}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
