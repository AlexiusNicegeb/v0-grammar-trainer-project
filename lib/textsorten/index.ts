import type { TextsorteConfig } from "@/lib/types/textsortentrainer.types"

// ===== LESERBRIEF CONFIG =====
export const leserbriefConfig: TextsorteConfig = {
  id: "leserbrief",
  name: "Leserbrief",
  description: "Schreibe einen formellen Brief an eine Redaktion",
  icon: "mail",
  color: "sky",

  sections: [
    { id: "datum", label: "Ort & Datum", align: "right", order: 1 },
    { id: "titel", label: "Titel", align: "left", order: 2 },
    { id: "anrede", label: "Anrede", align: "left", order: 3 },
    { id: "einleitung", label: "Einleitung", align: "left", order: 4 },
    { id: "hauptteil", label: "Hauptteil", align: "left", order: 5 },
    { id: "schluss", label: "Schluss", align: "left", order: 6 },
    { id: "gruss", label: "Grußformel", align: "left", order: 7 },
  ],

  levels: [
    {
      id: 1,
      sectionId: "datum",
      label: "Ort & Datum",
      question: "Was steht beim Leserbrief in der ersten Zeile?",
      context:
        "Ort und Datum zeigen, wann und wo du den Brief geschrieben hast. Das ist bei formellen Briefen Pflicht!",
      hint: 'Format: Ort, Tag. Monat Jahr — z.B. "Wien, 15. Januar 2025"',
      placeholder: "Wien, ...",
      align: "right",
      variantMode: false,
      validation: { type: "location-date" },
      points: { base: 100, firstTry: 20, hint: -20, examples: 0 },
    },
    {
      id: 2,
      sectionId: "titel",
      label: "Titel",
      question: "Finde einen packenden Titel mit Alliteration!",
      context:
        "Der Titel erregt Aufmerksamkeit. Eine Alliteration (Wörter mit gleichem Anfangsbuchstaben) macht ihn eingängig und professionell.",
      hint: "Mindestens 2 Wörter mit gleichem Anfangsbuchstaben. Denk an das Thema: Deutschrap im Unterricht.",
      placeholder: "Dein kreativer Titel...",
      align: "left",
      variantMode: true,
      maxVariants: 5,
      showExamples: true,
      examples: [
        "Kritische Klänge im Klassenzimmer",
        "Rapper, Regeln, Realität",
        "Haftbefehl im Hörsaal",
        "Deutschrap als Deutschstunde",
      ],
      validation: { type: "alliteration" },
      points: { base: 100, firstTry: 30, hint: -20, examples: -30 },
    },
    {
      id: 3,
      sectionId: "anrede",
      label: "Anrede",
      question: "An wen richtest du deinen Leserbrief?",
      context: "Die Anrede zeigt Respekt. Bei Zeitungen ist die Redaktion der Empfänger.",
      hint: 'Formell: "Sehr geehrte..." mit Komma am Ende!',
      placeholder: "Sehr geehrte...",
      align: "left",
      variantMode: true,
      maxVariants: 3,
      showExamples: true,
      examples: [
        "Sehr geehrte Redaktion,",
        "Sehr geehrte Damen und Herren,",
        "Geschätzte Redaktion der Kleinen Zeitung,",
      ],
      validation: { type: "formal-address" },
      points: { base: 80, firstTry: 20, hint: -15, examples: -20 },
    },
    {
      id: 4,
      sectionId: "einleitung",
      label: "Einleitung",
      question: "Schreibe eine Einleitung mit Bezug zum Artikel.",
      context:
        "Die Einleitung nennt den Artikel, auf den du reagierst, und zeigt warum dich das Thema interessiert. Das schafft Kontext!",
      hint: "Erwähne: 1) Artikelname/Thema, 2) wo erschienen, 3) dein Interesse am Thema",
      placeholder: "Mit großem Interesse habe ich Ihren Artikel...",
      align: "left",
      variantMode: true,
      maxVariants: 3,
      validation: { type: "min-words", params: { count: 15 } },
      points: { base: 120, firstTry: 30, hint: -20, examples: -30 },
    },
    {
      id: 5,
      sectionId: "hauptteil",
      label: "Hauptteil",
      question: "Formuliere dein Hauptargument mit Begründung und Beispiel.",
      context: "Der Hauptteil ist das Herzstück: Deine Meinung + warum du so denkst + ein konkretes Beispiel.",
      hint: 'Struktur: 1) Behauptung ("Ich finde..."), 2) Begründung ("weil..."), 3) Beispiel ("Zum Beispiel...")',
      placeholder: "Meiner Meinung nach...",
      align: "left",
      variantMode: false,
      validation: { type: "min-words", params: { count: 40 } },
      points: { base: 150, firstTry: 40, hint: -25, examples: 0 },
    },
    {
      id: 6,
      sectionId: "schluss",
      label: "Schluss",
      question: "Fasse zusammen und gib einen Ausblick.",
      context: "Der Schluss rundet ab: Was ist dein Fazit? Was wünschst du dir für die Zukunft?",
      hint: "Zusammenfassung deiner Position + Appell oder Wunsch",
      placeholder: "Zusammenfassend möchte ich...",
      align: "left",
      variantMode: false,
      validation: { type: "min-words", params: { count: 25 } },
      points: { base: 100, firstTry: 25, hint: -20, examples: 0 },
    },
    {
      id: 7,
      sectionId: "gruss",
      label: "Grußformel",
      question: "Beende deinen Brief mit einer passenden Grußformel.",
      context: "Die Grußformel ist der letzte Eindruck. Formell bleiben!",
      hint: '"Mit freundlichen Grüßen" + Zeilenumbruch + Dein vollständiger Name',
      placeholder: "Mit freundlichen Grüßen\n[Dein Name]",
      align: "left",
      variantMode: false,
      validation: { type: "greeting" },
      points: { base: 60, firstTry: 10, hint: -10, examples: 0 },
    },
  ],
}

// Registry aller Textsorten
export const textsorten: Record<string, TextsorteConfig> = {
  leserbrief: leserbriefConfig,
}

// Verfügbare Textsorten für UI
export function getAvailableTextsorten() {
  return Object.values(textsorten).map((t) => ({
    id: t.id,
    name: t.name,
    description: t.description,
    icon: t.icon,
    color: t.color,
    levelCount: t.levels.length,
  }))
}

// Textsorte laden
export function getTextsorte(id: string): TextsorteConfig | null {
  return textsorten[id] || null
}
