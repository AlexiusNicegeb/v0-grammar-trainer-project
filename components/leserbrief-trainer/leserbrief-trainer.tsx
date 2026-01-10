"use client"
import Link from "next/link"
import Image from "next/image"
import { SpaceBackground } from "@/components/ui/space-background"
import { GlassCard } from "@/components/ui/glass-card"
import { ArrowLeft, ChevronRight, Star, FileText, ExternalLink, Target } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

// Data
const aufbauModule = [
  { id: "formales", name: "Formales", progress: 3, total: 3 },
  { id: "einleitung", name: "Einleitung", progress: 2, total: 3 },
  { id: "schluss", name: "Schluss & Grußformel", progress: 0, total: 3 },
]

const inhaltModule = [
  { id: "wiedergeben", name: "Wiedergeben", progress: 2, total: 3 },
  { id: "bewerten", name: "Bewerten", progress: 0, total: 3 },
  { id: "stellung", name: "Stellung nehmen", progress: 0, total: 3 },
]

const spracheModule = [
  { id: "sachlich", name: "Sachlich schreiben", progress: 1, total: 3 },
  { id: "3b-argument", name: "3B-Argument", progress: 0, total: 3 },
  { id: "ueberleitungen", name: "Überleitungen", progress: 0, total: 3 },
]

const praxisAufgaben = [
  {
    id: "colorblind",
    titel: "Colorblind Casting",
    termin: "KL25 PT2",
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/447/KL25_PT2_ALL_DEU_2.1_AU.pdf",
    arbeitsauftraege: [
      { operator: "Beschreiben", kurz: "was ist Colorblind Casting?", afb: 1 },
      { operator: "Bewerten", kurz: "wie findest du diese Praxis?", afb: 2 },
      { operator: "Stellung nehmen", kurz: "hilft Neuinszenierung?", afb: 3 },
    ],
    progress: 1,
    total: 3,
  },
  {
    id: "likes",
    titel: "Viele Likes machen Teens glücklich",
    termin: "KL22 PT1",
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/123/KL22_PT1.pdf",
    arbeitsauftraege: [
      { operator: "Wiedergeben", kurz: "was sagt die Autorin?", afb: 1 },
      { operator: "In Beziehung setzen", kurz: "deine Erfahrungen", afb: 2 },
      { operator: "Begründen", kurz: "deine Position", afb: 3 },
    ],
    progress: 0,
    total: 3,
  },
]

// Color config
const farben = {
  sky: {
    gradient: "from-sky-500 to-blue-600",
    bg: "bg-sky-50",
    border: "border-sky-200",
    text: "text-sky-600",
    shadow: "shadow-sky-500/30",
    hoverBorder: "hover:border-sky-300",
  },
  amber: {
    gradient: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-600",
    shadow: "shadow-amber-500/30",
    hoverBorder: "hover:border-amber-300",
  },
  emerald: {
    gradient: "from-emerald-500 to-green-600",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-600",
    shadow: "shadow-emerald-500/30",
    hoverBorder: "hover:border-emerald-300",
  },
}

// AFB badge colors
const afbColors: Record<number, string> = {
  1: "bg-blue-100 text-blue-600",
  2: "bg-amber-100 text-amber-600",
  3: "bg-rose-100 text-rose-600",
}

interface ModulButtonProps {
  name: string
  progress: number
  total: number
  farbe: keyof typeof farben
  onClick?: () => void
}

function ModulButton({ name, progress, total, farbe, onClick }: ModulButtonProps) {
  const colors = farben[farbe]

  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02, x: 4 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "w-full p-3 rounded-xl bg-white/70 hover:bg-white/90",
        "border border-slate-200",
        colors.hoverBorder,
        "transition-all flex items-center justify-between group",
      )}
    >
      <span className="font-medium text-slate-800">{name}</span>

      <div className="flex items-center gap-2">
        <div className="flex gap-0.5">
          {[...Array(total)].map((_, i) => (
            <Star
              key={i}
              className={cn("w-4 h-4", i < progress ? "text-amber-400 fill-amber-400" : "text-slate-300")}
            />
          ))}
        </div>
        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-slate-600 transition-colors" />
      </div>
    </motion.button>
  )
}

interface SaeulenCardProps {
  icon: string
  titel: string
  untertitel: string
  farbe: keyof typeof farben
  module: Array<{ id: string; name: string; progress: number; total: number }>
  index: number
}

function SaeulenCard({ icon, titel, untertitel, farbe, module, index }: SaeulenCardProps) {
  const colors = farben[farbe]

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
      <GlassCard className="p-5 h-full">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center",
              "bg-gradient-to-br",
              colors.gradient,
              "shadow-lg",
              colors.shadow,
            )}
          >
            <span className="text-xl">{icon}</span>
          </div>
          <div>
            <h3 className="font-bold text-slate-900">{titel}</h3>
            <p className="text-xs text-slate-500">{untertitel}</p>
          </div>
        </div>

        {/* Module */}
        <div className="space-y-2">
          {module.map((m) => (
            <ModulButton key={m.id} name={m.name} progress={m.progress} total={m.total} farbe={farbe} />
          ))}
        </div>
      </GlassCard>
    </motion.div>
  )
}

interface PraxisCardProps {
  aufgabe: (typeof praxisAufgaben)[0]
  index: number
}

function PraxisCard({ aufgabe, index }: PraxisCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1 }}
    >
      <GlassCard className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>📰</span>
              {aufgabe.titel}
            </h3>
            <p className="text-sm text-slate-500">Matura {aufgabe.termin}</p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <div className="w-16 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full transition-all"
                style={{ width: `${(aufgabe.progress / aufgabe.total) * 100}%` }}
              />
            </div>
            <span className="font-medium">
              {aufgabe.progress}/{aufgabe.total}
            </span>
          </div>
        </div>

        {/* Arbeitsaufträge */}
        <div className="mb-5">
          <p className="text-sm font-medium text-slate-700 mb-2">Deine Arbeitsaufträge:</p>
          <ul className="space-y-2">
            {aufgabe.arbeitsauftraege.map((aa, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                <span
                  className={cn(
                    "w-5 h-5 rounded-full text-xs flex items-center justify-center font-medium",
                    afbColors[aa.afb],
                  )}
                >
                  {i + 1}
                </span>
                <span>
                  <strong>{aa.operator}</strong> – {aa.kurz}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <a
            href={aufgabe.aufgabenpoolUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex-1 py-3 rounded-xl border border-slate-200 text-slate-700",
              "font-medium text-center hover:bg-slate-50 transition-colors",
              "flex items-center justify-center gap-2",
            )}
          >
            <FileText className="w-4 h-4" />
            Aufgabe lesen
            <ExternalLink className="w-3 h-3" />
          </a>

          <button
            className={cn(
              "flex-1 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600",
              "text-white font-medium shadow-lg shadow-sky-500/30 hover:shadow-sky-500/50",
              "transition-all flex items-center justify-center gap-2",
            )}
          >
            <Target className="w-4 h-4" />
            Übung starten
          </button>
        </div>
      </GlassCard>
    </motion.div>
  )
}

export function LeserbriefTrainer() {
  // Calculate total progress
  const allModule = [...aufbauModule, ...inhaltModule, ...spracheModule]
  const totalProgress = allModule.reduce((a, m) => a + m.progress, 0)
  const totalPossible = allModule.reduce((a, m) => a + m.total, 0)
  const progressPercent = Math.round((totalProgress / totalPossible) * 100)

  return (
    <SpaceBackground>
      <div className="min-h-screen py-6 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Link
            href="/textsorten"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-medium">Zurück zu Textsorten</span>
          </Link>

          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="text-4xl">📝</span>
              <h1 className="text-3xl font-bold text-slate-900">LESERBRIEF</h1>
            </div>
            <p className="text-slate-600 mb-4">
              Lerne Schritt für Schritt, wie du einen perfekten Leserbrief schreibst.
            </p>

            {/* Progress Bar */}
            <div className="max-w-md mx-auto">
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-slate-500">Fortschritt</span>
                <span className="font-semibold text-sky-600">{progressPercent}%</span>
              </div>
              <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-sky-500 to-blue-600 rounded-full"
                />
              </div>
            </div>
          </motion.div>

          {/* 3 Säulen */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            <SaeulenCard
              icon="📋"
              titel="AUFBAU"
              untertitel="Wie ist ein Leserbrief aufgebaut?"
              farbe="sky"
              module={aufbauModule}
              index={0}
            />
            <SaeulenCard
              icon="📝"
              titel="INHALT"
              untertitel="Was schreibe ich rein?"
              farbe="amber"
              module={inhaltModule}
              index={1}
            />
            <SaeulenCard
              icon="✍️"
              titel="SPRACHE"
              untertitel="Wie formuliere ich gut?"
              farbe="emerald"
              module={spracheModule}
              index={2}
            />
          </div>

          {/* Divider */}
          <div className="border-t border-slate-200/60 my-8" />

          {/* Praxis Section */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-5 h-5 text-sky-600" />
              <h2 className="text-xl font-bold text-slate-900">PRAXIS: Übe an echten Matura-Aufgaben</h2>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-10">
            {praxisAufgaben.map((aufgabe, index) => (
              <PraxisCard key={aufgabe.id} aufgabe={aufgabe} index={index} />
            ))}
          </div>

          {/* Eduard Footer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center"
          >
            <div className="flex items-end gap-3">
              <div className="relative">
                <div className="absolute -top-12 left-12 bg-white rounded-xl px-3 py-2 shadow-lg border border-slate-100 text-sm text-slate-700 whitespace-nowrap">
                  Schritt für Schritt zum perfekten Leserbrief!
                  <div className="absolute -bottom-1.5 left-4 w-3 h-3 bg-white border-r border-b border-slate-100 transform rotate-45" />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg shadow-sky-500/30 border-2 border-white">
                  <Image
                    src="/cute-robot-astronaut-mascot-eduard-blue-friendly.jpg"
                    alt="EDuard"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SpaceBackground>
  )
}
