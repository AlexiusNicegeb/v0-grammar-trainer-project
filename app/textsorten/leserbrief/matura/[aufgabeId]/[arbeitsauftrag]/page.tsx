"use client"

import { use } from "react"
import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Lightbulb, CheckCircle2, HelpCircle } from "lucide-react"
import { Eduard } from "@/components/leserbrief/eduard"
import { maturaAufgaben } from "@/lib/leserbrief/data"
import { cn } from "@/lib/utils"

const tipps: Record<string, string[]> = {
  wiedergeben: [
    "Lies den Text nochmal genau durch",
    "Markiere die wichtigsten Aussagen",
    "Fasse in eigenen Worten zusammen",
  ],
  beschreiben: ["Bleib sachlich und neutral", "Verwende keine Wertungen", "Strukturiere logisch"],
  zusammenfassen: ["Nur die Kernaussagen", "Keine eigene Meinung", "Kurz und prägnant"],
  bewerten: ["Nenne Pro und Contra", "Begründe deine Einschätzung", "Bleib fair und ausgewogen"],
  "in beziehung setzen": ["Zeige Verbindungen auf", "Vergleiche verschiedene Aspekte", "Nutze Beispiele"],
  erläutern: ["Erkläre genauer", "Gib Beispiele", "Mach es verständlich"],
  begründen: ["Liefere Argumente", "Nutze Belege aus dem Text", "Logische Struktur"],
  beurteilen: ["Kritisch einordnen", "Verschiedene Perspektiven", "Begründetes Urteil"],
  "stellung nehmen": ["Deine klare Position", "Mindestens 2 Argumente", "Überzeugend formulieren"],
}

export default function ArbeitsauftragPage({
  params,
}: {
  params: Promise<{ aufgabeId: string; arbeitsauftrag: string }>
}) {
  const { aufgabeId, arbeitsauftrag } = use(params)
  const [text, setText] = useState("")
  const [showTipps, setShowTipps] = useState(false)

  const aufgabe = maturaAufgaben.find((a) => a.id === aufgabeId)
  const operator = aufgabe?.operatoren.find((o) => o.id === arbeitsauftrag)

  if (!aufgabe || !operator) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 mb-4">Aufgabe nicht gefunden</p>
          <Link href="/textsorten/leserbrief/matura" className="text-sky-600 hover:underline">
            Zurück zur Übersicht
          </Link>
        </div>
      </div>
    )
  }

  const operatorTipps = tipps[operator.name.toLowerCase()] || [
    "Lies die Aufgabenstellung genau",
    "Strukturiere deinen Text",
    "Überprüfe am Ende",
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto px-6 py-6">
        {/* Header */}
        <Link
          href="/textsorten/leserbrief/matura"
          className="text-slate-500 text-sm flex items-center gap-1 mb-6 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {aufgabe.label}
        </Link>

        <h1 className="text-2xl font-semibold text-slate-900 mb-2">
          {arbeitsauftrag.toUpperCase()}: {operator.name}
        </h1>
        <p className="text-slate-600 mb-6">{operator.beschreibung}</p>

        {/* Eduard */}
        <div className="mb-6">
          <Eduard text={`Schreibe jetzt den Teil "${operator.name}" für deinen Leserbrief.`} />
        </div>

        {/* Tipps Toggle */}
        <button
          onClick={() => setShowTipps(!showTipps)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg border transition-all mb-4",
            showTipps
              ? "bg-amber-50 border-amber-200 text-amber-700"
              : "bg-white border-slate-200 text-slate-600 hover:border-slate-300",
          )}
        >
          <Lightbulb className="w-4 h-4" />
          <span className="text-sm font-medium">Tipps {showTipps ? "ausblenden" : "anzeigen"}</span>
        </button>

        {/* Tipps */}
        {showTipps && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6">
            <p className="text-sm font-medium text-amber-800 mb-3">Tipps für "{operator.name}":</p>
            <ul className="space-y-2">
              {operatorTipps.map((tipp, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-amber-700">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {tipp}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Textarea */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-slate-700 mb-2">Dein Text:</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Schreibe hier deinen "${operator.name}"-Teil...`}
            className="w-full h-48 p-4 bg-white border border-slate-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent text-slate-900 placeholder:text-slate-400"
          />
          <p className="text-xs text-slate-500 mt-2">{text.length} Zeichen</p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <Link
            href="/textsorten/leserbrief/matura"
            className="flex-1 py-3 px-4 bg-white border border-slate-200 rounded-xl text-center text-slate-700 font-medium hover:border-slate-300 transition-colors"
          >
            Abbrechen
          </Link>
          <button
            onClick={() => {
              // TODO: Save text
              alert("Text gespeichert!")
            }}
            disabled={text.length < 10}
            className={cn(
              "flex-1 py-3 px-4 rounded-xl text-center font-medium transition-colors",
              text.length >= 10
                ? "bg-sky-600 text-white hover:bg-sky-700"
                : "bg-slate-100 text-slate-400 cursor-not-allowed",
            )}
          >
            Fertig
          </button>
        </div>

        {/* Help */}
        <div className="mt-8 p-4 bg-slate-100 rounded-xl">
          <div className="flex items-start gap-3">
            <HelpCircle className="w-5 h-5 text-slate-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-slate-700">Brauchst du Hilfe?</p>
              <p className="text-xs text-slate-500 mt-1">
                Schau dir die Textbeilage nochmal an oder nutze die Tipps oben.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
