"use client"

import { TrainerShell } from "@/components/grammar-trainer/components/shell/trainer-shell"
import { wortwiederholungConfig } from "@/components/grammar-trainer/data/ausdruck-configs"
import { useRouter } from "next/navigation"

export default function WortwiederholungPage() {
  const router = useRouter()

  return <TrainerShell config={wortwiederholungConfig} onBack={() => router.push("/stil")} />
}
