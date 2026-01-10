"use client"

import Link from "next/link"
import { ArrowLeft, ChevronRight } from "lucide-react"
import { Eduard } from "@/components/leserbrief/eduard"
import { freiesTrainingSkills } from "@/lib/leserbrief/data"

export default function FreiesTraining() {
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

        <h1 className="text-2xl font-semibold text-slate-900 mb-6">Freies Training</h1>

        {/* Eduard */}
        <div className="mb-8">
          <Eduard text="Hier übst du die Grundlagen – ganz ohne Zeitdruck!" />
        </div>

        {/* Skills List */}
        <div className="space-y-3">
          {freiesTrainingSkills.map((skill) => (
            <Link key={skill.id} href={`/textsorten/leserbrief/frei/${skill.id}`}>
              <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all">
                <div>
                  <p className="font-medium text-slate-900">{skill.name}</p>
                  <p className="text-sm text-slate-500">{skill.beschreibung}</p>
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
