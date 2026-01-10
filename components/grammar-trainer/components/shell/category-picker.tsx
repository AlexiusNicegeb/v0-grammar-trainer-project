"use client"

import { motion } from "framer-motion"
import { ChevronRight, Sparkles } from "lucide-react"
import type { CategoryConfig } from "../../types"
import { cn } from "@/lib/utils"

interface CategoryPickerProps {
  categories: CategoryConfig[]
  myErrorsCount: number
  loadingErrors: boolean
  onSelectCategory: (category: CategoryConfig) => void
  onSelectMyErrors: () => void
}

export function CategoryPicker({
  categories,
  myErrorsCount,
  loadingErrors,
  onSelectCategory,
  onSelectMyErrors,
}: CategoryPickerProps) {
  const difficultyColors = {
    easy: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    hard: "bg-rose-100 text-rose-700",
    mixed: "bg-purple-100 text-purple-700",
  }

  const difficultyLabels = {
    easy: "Leicht",
    medium: "Mittel",
    hard: "Schwer",
    mixed: "Gemischt",
  }

  return (
    <div className="space-y-6">
      {/* Meine Fehler - Special Card */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={onSelectMyErrors}
        disabled={myErrorsCount === 0 && !loadingErrors}
        className={cn(
          "w-full p-6 rounded-2xl border-2 text-left transition-all",
          "bg-gradient-to-br from-rose-50 to-orange-50",
          myErrorsCount > 0
            ? "border-rose-300 hover:border-rose-400 hover:shadow-lg cursor-pointer"
            : "border-slate-200 opacity-60 cursor-not-allowed",
        )}
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-400 to-orange-500 flex items-center justify-center shadow-lg">
            <Sparkles className="w-7 h-7 text-white" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-slate-800">Meine Fehler</h3>
              {myErrorsCount > 0 && (
                <span className="px-2 py-0.5 bg-rose-500 text-white text-xs font-bold rounded-full">
                  {myErrorsCount}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500">
              {loadingErrors
                ? "Lade deine Fehler..."
                : myErrorsCount > 0
                  ? "Übe gezielt deine häufigsten Fehler"
                  : "Noch keine Fehler gesammelt"}
            </p>
          </div>

          {myErrorsCount > 0 && <ChevronRight className="w-5 h-5 text-slate-400" />}
        </div>
      </motion.button>

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-slate-200" />
        <span className="text-sm text-slate-400">oder wähle eine Kategorie</span>
        <div className="flex-1 h-px bg-slate-200" />
      </div>

      {/* Category Grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {categories.map((category, index) => (
          <motion.button
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            onClick={() => onSelectCategory(category)}
            className="group p-5 bg-white/80 backdrop-blur-sm rounded-xl border border-slate-200 hover:border-sky-300 hover:shadow-lg transition-all text-left"
          >
            <div className="flex items-start gap-4">
              <div className="text-3xl">{category.icon}</div>

              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-slate-800 group-hover:text-sky-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-500 mt-0.5 line-clamp-2">{category.description}</p>

                <div className="flex items-center gap-2 mt-3">
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-medium",
                      difficultyColors[category.difficulty],
                    )}
                  >
                    {difficultyLabels[category.difficulty]}
                  </span>
                  <span className="text-xs text-slate-400">{category.exerciseCount} Übungen</span>
                </div>
              </div>

              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-400 transition-colors" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
