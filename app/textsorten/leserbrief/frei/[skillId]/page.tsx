"use client"

import { use } from "react"
import Link from "next/link"
import { ArrowLeft, Lightbulb, CheckCircle2 } from "lucide-react"
import { Eduard } from "@/components/leserbrief/eduard"
import { freiesTrainingSkills } from "@/lib/leserbrief/data"
import { notFound } from "next/navigation"

const skillContent: Record<string, { tipps: string[]; beispiel: string; eduardText: string }> = {
  formales: {
    eduardText: "Das Formale ist schnell erledigt – aber wichtig für den ersten Eindruck!",
    tipps: [
      "Ort und Datum rechtsbündig oben",
      "Anrede: 'Sehr geehrte Redaktion,' oder 'Sehr geehrte Damen und Herren,'",
      "Nach der Anrede kommt ein Beistrich, dann klein weiter",
    ],
    beispiel: "Wien, 15. Jänner 2025\n\nSehr geehrte Redaktion,\n\nmit großem Interesse habe ich...",
  },
  titel: {
    eduardText: "Ein guter Titel macht neugierig – aber übertreib's nicht!",
    tipps: ["Bezug zum Thema des Artikels", "Kurz und prägnant (max. 8 Wörter)", "Deine Position kann schon anklingen"],
    beispiel: "Handyverbot an Schulen – eine verpasste Chance",
  },
  einleitung: {
    eduardText: "Die Einleitung zeigt, worauf du dich beziehst. Nenne Titel und Medium!",
    tipps: ["Bezug auf Artikel: Titel, Medium, Datum", "Thema kurz nennen", "Überleitung zu deiner Meinung"],
    beispiel:
      'In Ihrem Artikel "Jugend ohne Smartphone?" vom 10. Jänner 2025 im Standard beschreiben Sie die Debatte um Handyverbote an Schulen. Dazu möchte ich Stellung nehmen.',
  },
  schluss: {
    eduardText: "Ein starker Schluss bleibt im Gedächtnis. Fass zusammen und schließ ab!",
    tipps: [
      "Fazit: Deine Hauptaussage nochmal",
      "Optional: Appell oder Wunsch",
      "Grußformel: 'Mit freundlichen Grüßen'",
      "Unterschrift (Vorname Nachname)",
    ],
    beispiel:
      "Abschließend möchte ich betonen, dass ein generelles Handyverbot der falsche Weg ist. Stattdessen sollten wir auf Medienkompetenz setzen.\n\nMit freundlichen Grüßen\nMax Mustermann",
  },
  sprache: {
    eduardText: "Sachlich, aber nicht langweilig! Du darfst durchaus Meinung zeigen.",
    tipps: [
      "Sachlicher Stil, keine Umgangssprache",
      "Ich-Form ist erlaubt und üblich",
      "Konjunktiv für höfliche Vorschläge",
      "Keine Beleidigungen oder Polemik",
    ],
    beispiel:
      'Statt: "Das ist total bescheuert!"\nBesser: "Diese Argumentation erscheint mir wenig überzeugend, da..."',
  },
}

export default function SkillPage({ params }: { params: Promise<{ skillId: string }> }) {
  const { skillId } = use(params)
  const skill = freiesTrainingSkills.find((s) => s.id === skillId)

  if (!skill) {
    notFound()
  }

  const content = skillContent[skillId]

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto px-6 py-6">
        {/* Header */}
        <Link
          href="/textsorten/leserbrief/frei"
          className="text-slate-500 text-sm flex items-center gap-1 mb-6 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Freies Training
        </Link>

        <h1 className="text-2xl font-semibold text-slate-900 mb-2">{skill.name}</h1>
        <p className="text-slate-500 mb-6">{skill.beschreibung}</p>

        {/* Eduard */}
        <div className="mb-8">
          <Eduard text={content.eduardText} />
        </div>

        {/* Tipps */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-5 h-5 text-amber-500" />
            <h2 className="font-semibold text-slate-900">Tipps</h2>
          </div>
          <ul className="space-y-3">
            {content.tipps.map((tipp, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700">{tipp}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Beispiel */}
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <h2 className="font-semibold text-slate-900 mb-3">Beispiel</h2>
          <div className="bg-slate-50 rounded-lg p-4">
            <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans">{content.beispiel}</pre>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8">
          <Link
            href="/textsorten/leserbrief/frei"
            className="block w-full py-3 px-4 bg-sky-600 text-white text-center font-medium rounded-xl hover:bg-sky-700 transition-colors"
          >
            Verstanden
          </Link>
        </div>
      </div>
    </div>
  )
}
