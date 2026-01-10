"use client"

import { motion } from "framer-motion"
import { CheckCircle, XCircle, Star, Plus, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Variant } from "@/lib/types/textsortentrainer.types"

interface VariantPickerProps {
  variants: Variant[]
  selectedId: string | undefined
  onSelect: (id: string) => void
  maxVariants: number
  onConfirm: () => void
}

export function VariantPicker({ variants, selectedId, onSelect, maxVariants, onConfirm }: VariantPickerProps) {
  const validVariants = variants.filter((v) => v.isValid)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl rounded-2xl p-5 border border-slate-200 shadow-lg"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-800">Deine Varianten</h3>
          <p className="text-sm text-slate-500">
            {validVariants.length} gültig von {variants.length} Versuchen
          </p>
        </div>
        <div className="text-sm text-slate-400">
          {variants.length}/{maxVariants}
        </div>
      </div>

      {/* Variant Cards - Horizontal Scroll */}
      <div className="flex gap-3 overflow-x-auto pb-3 -mx-2 px-2 snap-x scrollbar-thin">
        {variants.map((variant) => (
          <motion.button
            key={variant.id}
            onClick={() => variant.isValid && onSelect(variant.id)}
            whileHover={{ scale: variant.isValid ? 1.02 : 1 }}
            whileTap={{ scale: variant.isValid ? 0.98 : 1 }}
            className={cn(
              "relative flex-shrink-0 w-48 p-4 rounded-xl border-2 text-left transition-all snap-center",
              variant.isValid && selectedId === variant.id && "border-sky-500 bg-sky-50 shadow-lg",
              variant.isValid &&
                selectedId !== variant.id &&
                "border-emerald-300 bg-emerald-50 hover:border-emerald-400",
              !variant.isValid && "border-rose-200 bg-rose-50 opacity-60 cursor-not-allowed",
            )}
          >
            {/* Status Badge */}
            <div className="flex items-center gap-1 mb-2">
              {variant.isValid ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs text-emerald-600 font-medium">Gültig</span>
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-xs text-rose-500">Ungültig</span>
                </>
              )}
            </div>

            {/* Text */}
            <p className="text-slate-700 text-sm font-medium line-clamp-2">"{variant.text}"</p>

            {/* Score */}
            {variant.isValid && (
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-3 h-3 text-amber-500" />
                <span className="text-xs text-amber-600">{variant.score} Punkte</span>
              </div>
            )}

            {/* Selected Indicator */}
            {selectedId === variant.id && (
              <div className="absolute top-2 right-2">
                <div className="w-5 h-5 bg-sky-500 rounded-full flex items-center justify-center">
                  <Check className="w-3 h-3 text-white" />
                </div>
              </div>
            )}
          </motion.button>
        ))}

        {/* Add More Hint */}
        {variants.length < maxVariants && (
          <div className="flex-shrink-0 w-32 p-4 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center snap-center">
            <Plus className="w-5 h-5 text-slate-300 mb-1" />
            <span className="text-xs text-slate-400">Noch {maxVariants - variants.length} möglich</span>
          </div>
        )}
      </div>

      {/* Confirm Button */}
      <button
        onClick={onConfirm}
        disabled={!selectedId}
        className={cn(
          "w-full mt-4 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2",
          selectedId
            ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
            : "bg-slate-100 text-slate-400 cursor-not-allowed",
        )}
      >
        <Check className="w-5 h-5" />
        Diese Variante übernehmen
      </button>
    </motion.div>
  )
}
