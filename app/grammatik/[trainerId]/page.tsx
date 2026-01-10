"use client"

import { useRouter, useParams } from "next/navigation"
import { TrainerShell, getTrainerConfig } from "@/components/grammar-trainer"

export default function TrainerPage() {
  const params = useParams()
  const trainerId = params.trainerId as string
  const router = useRouter()
  const config = getTrainerConfig(trainerId)

  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-sky-50 to-cyan-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-800 mb-4">Trainer nicht gefunden</h1>
          <button onClick={() => router.push("/grammatik")} className="text-sky-500 hover:text-sky-600">
            Zurück zur Übersicht
          </button>
        </div>
      </div>
    )
  }

  return <TrainerShell config={config} onBack={() => router.push("/grammatik")} />
}
