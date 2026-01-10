"use client"

interface EduardProps {
  text: string
}

export function Eduard({ text }: EduardProps) {
  return (
    <div className="flex gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
      <div className="w-10 h-10 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
        <span className="text-white text-lg">😊</span>
      </div>
      <p className="text-slate-700 text-sm leading-relaxed">{text}</p>
    </div>
  )
}
