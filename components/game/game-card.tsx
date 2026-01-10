"use client"

import type React from "react"

import { cn } from "@/lib/utils"
import { Card } from "@/components/ui/card"

interface GameCardProps {
  children: React.ReactNode
  className?: string
}

export function GameCard({ children, className }: GameCardProps) {
  return (
    <Card
      className={cn(
        "bg-white/80 backdrop-blur-xl border-slate-200 shadow-xl rounded-3xl p-8 relative overflow-hidden",
        className,
      )}
    >
      {children}
    </Card>
  )
}
