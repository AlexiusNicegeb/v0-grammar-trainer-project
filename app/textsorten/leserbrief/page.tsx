"use client"

import Link from "next/link"
import { ArrowLeft, FileText, BookOpen } from "lucide-react"
import { Eduard } from "@/components/leserbrief/eduard"

export default function LeserbriefStartseite() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-lg mx-auto px-6 py-6">
        {/* Header */}
        <Link
          href="/textsorten"
          className="text-slate-500 text-sm flex items-center gap-1 mb-6 hover:text-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Textsorten
        </Link>

        <h1 className="text-2xl font-semibold text-slate-900 mb-6">Leserbrief</h1>

        {/* Eduard */}
        <div className="mb-8">
          <Eduard text="Wähle wie du üben willst!" />
        </div>

        {/* Option 1: Freies Training */}
        <Link href="/textsorten/leserbrief/frei" className="block mb-4">
          <div className="p-5 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-sky-100 flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900 mb-1">Freies Training</h2>
                <p className="text-sm text-slate-500">Übe einzelne Bausteine ohne Ausgangstext</p>
              </div>
            </div>
          </div>
        </Link>

        {/* Option 2: Maturatext */}
        <Link href="/textsorten/leserbrief/matura" className="block">
          <div className="p-5 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900 mb-1">Maturatext</h2>
                <p className="text-sm text-slate-500">Übe mit echten Matura-Aufgaben</p>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}
