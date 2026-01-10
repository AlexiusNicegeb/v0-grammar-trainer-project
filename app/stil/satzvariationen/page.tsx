"use client"

import { TrainerShell } from "@/components/grammar-trainer/components/shell/trainer-shell"
import { satzvariationenConfig } from "@/components/grammar-trainer/data/ausdruck-configs"
import { useRouter } from "next/navigation"

export default function SatzvariationenPage() {
  const router = useRouter()

  return <TrainerShell config={satzvariationenConfig} onBack={() => router.push("/stil")} />
}
