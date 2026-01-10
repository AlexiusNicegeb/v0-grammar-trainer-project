"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface SkillCardProps {
  name: string
  beschreibung: string
  href: string
}

export function SkillCard({ name, beschreibung, href }: SkillCardProps) {
  return (
    <Link href={href}>
      <div className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-sky-300 hover:shadow-sm transition-all">
        <div>
          <p className="font-medium text-slate-900">{name}</p>
          <p className="text-sm text-slate-500">{beschreibung}</p>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-400" />
      </div>
    </Link>
  )
}
