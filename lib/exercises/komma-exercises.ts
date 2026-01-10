export interface KommaExercise {
  id: string
  sentence: string[]
  commaPositions: number[] // indices after which a comma should be placed
  rule: string
  explanation: string
}

export const kommaExercises: KommaExercise[] = [
  {
    id: "k1",
    sentence: ["Ich", "ging", "nach", "Hause", "weil", "es", "regnete"],
    commaPositions: [3],
    rule: "Nebensatz",
    explanation: "Vor 'weil' steht ein Beistrich, da ein Nebensatz eingeleitet wird.",
  },
  {
    id: "k2",
    sentence: ["Der", "Hund", "der", "im", "Garten", "spielte", "bellte", "laut"],
    commaPositions: [1, 5],
    rule: "Eingeschobener Relativsatz",
    explanation:
      "Der eingeschobene Relativsatz 'der im Garten spielte' wird durch Beistriche vom Hauptsatz abgetrennt.",
  },
  {
    id: "k3",
    sentence: ["Äpfel", "Birnen", "Bananen", "und", "Orangen", "liegen", "im", "Korb"],
    commaPositions: [0, 1],
    rule: "Aufzählung",
    explanation: "Bei Aufzählungen werden die Elemente durch Beistriche getrennt. Vor 'und' steht kein Beistrich.",
  },
  {
    id: "k4",
    sentence: ["Als", "ich", "ankam", "war", "niemand", "zu", "Hause"],
    commaPositions: [2],
    rule: "Nebensatz am Satzanfang",
    explanation: "Nach dem einleitenden Nebensatz 'Als ich ankam' steht ein Beistrich.",
  },
  {
    id: "k5",
    sentence: ["Mein", "Freund", "ein", "begabter", "Musiker", "spielt", "Klavier"],
    commaPositions: [1, 4],
    rule: "Apposition",
    explanation: "Die Apposition 'ein begabter Musiker' wird durch Beistriche vom Hauptsatz abgetrennt.",
  },
  {
    id: "k6",
    sentence: ["Er", "war", "müde", "aber", "er", "arbeitete", "weiter"],
    commaPositions: [2],
    rule: "Hauptsatzreihe mit aber",
    explanation: "Vor 'aber' steht ein Beistrich, wenn zwei Hauptsätze verbunden werden.",
  },
  {
    id: "k7",
    sentence: ["Sie", "versprach", "morgen", "früh", "aufzustehen"],
    commaPositions: [1],
    rule: "Erweiterter Infinitiv",
    explanation: "Der erweiterte Infinitiv 'morgen früh aufzustehen' wird durch einen Beistrich abgetrennt.",
  },
  {
    id: "k8",
    sentence: ["Obwohl", "es", "kalt", "war", "ging", "sie", "schwimmen"],
    commaPositions: [3],
    rule: "Nebensatz am Satzanfang",
    explanation: "Nach dem einleitenden Nebensatz mit 'obwohl' steht ein Beistrich.",
  },
  {
    id: "k9",
    sentence: ["Das", "Buch", "das", "ich", "gelesen", "habe", "war", "spannend"],
    commaPositions: [1, 5],
    rule: "Relativsatz",
    explanation: "Der Relativsatz 'das ich gelesen habe' wird durch Beistriche vom Hauptsatz abgetrennt.",
  },
  {
    id: "k10",
    sentence: ["Ich", "denke", "dass", "du", "recht", "hast"],
    commaPositions: [1],
    rule: "Nebensatz mit dass",
    explanation: "Vor 'dass' steht ein Beistrich, da ein Nebensatz eingeleitet wird.",
  },
  {
    id: "k11",
    sentence: ["Rot", "Blau", "Grün", "und", "Gelb", "sind", "Farben"],
    commaPositions: [0, 1],
    rule: "Aufzählung",
    explanation: "Bei Aufzählungen werden die Elemente durch Beistriche getrennt.",
  },
  {
    id: "k12",
    sentence: ["Mein", "Bruder", "der", "Arzt", "ist", "hilft", "mir", "oft"],
    commaPositions: [1, 4],
    rule: "Eingeschobener Relativsatz",
    explanation: "Der eingeschobene Relativsatz 'der Arzt ist' wird durch Beistriche abgetrennt.",
  },
]

export function getRandomExercises(count: number): KommaExercise[] {
  const shuffled = [...kommaExercises].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
