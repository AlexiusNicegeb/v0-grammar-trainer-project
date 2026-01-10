export interface RechtschreibExercise {
  id: string
  sentence: string[]
  errorIndex: number
  correctWord: string
  rule: string
  explanation: string
}

export const rechtschreibExercises: RechtschreibExercise[] = [
  {
    id: "r1",
    sentence: ["Das", "Wiedersehen", "war", "sehr", "emozional"],
    errorIndex: 4,
    correctWord: "emotional",
    rule: "Fremdwort",
    explanation: "'Emotional' kommt vom lateinischen 'emotio' und wird mit 'e' am Anfang geschrieben.",
  },
  {
    id: "r2",
    sentence: ["Er", "hat", "das", "Buch", "vorrausgesagt"],
    errorIndex: 4,
    correctWord: "vorausgesagt",
    rule: "Zusammengesetzte Verben",
    explanation: "'Voraus' schreibt man mit einem 'r', nicht mit zwei.",
  },
  {
    id: "r3",
    sentence: ["Die", "Professorin", "ist", "sehr", "inteligent"],
    errorIndex: 4,
    correctWord: "intelligent",
    rule: "Fremdwort",
    explanation: "'Intelligent' wird mit doppeltem 'l' geschrieben.",
  },
  {
    id: "r4",
    sentence: ["Wir", "haben", "das", "villeicht", "vergessen"],
    errorIndex: 3,
    correctWord: "vielleicht",
    rule: "Häufiges Wort",
    explanation: "'Vielleicht' wird mit 'ie' geschrieben.",
  },
  {
    id: "r5",
    sentence: ["Das", "Resultat", "war", "sehr", "aggressiev"],
    errorIndex: 4,
    correctWord: "aggressiv",
    rule: "Fremdwort",
    explanation: "'Aggressiv' wird mit 'iv' am Ende geschrieben, nicht 'iev'.",
  },
  {
    id: "r6",
    sentence: ["Sie", "ist", "eine", "symphatische", "Person"],
    errorIndex: 3,
    correctWord: "sympathische",
    rule: "Fremdwort",
    explanation: "'Sympathisch' kommt vom griechischen 'sympatheia' und wird ohne 'h' nach dem 'p' geschrieben.",
  },
  {
    id: "r7",
    sentence: ["Das", "Gedächtniss", "funktioniert", "gut"],
    errorIndex: 1,
    correctWord: "Gedächtnis",
    rule: "Substantive auf -nis",
    explanation: "Substantive auf '-nis' werden mit einem 's' geschrieben.",
  },
  {
    id: "r8",
    sentence: ["Der", "Rythmus", "der", "Musik", "war", "schnell"],
    errorIndex: 1,
    correctWord: "Rhythmus",
    rule: "Fremdwort",
    explanation: "'Rhythmus' hat ein 'h' nach dem ersten 'R'.",
  },
  {
    id: "r9",
    sentence: ["Das", "ist", "eine", "Standart", "Lösung"],
    errorIndex: 3,
    correctWord: "Standard",
    rule: "Fremdwort",
    explanation: "'Standard' wird mit 'd' am Ende geschrieben, nicht mit 't'.",
  },
  {
    id: "r10",
    sentence: ["Er", "arbeitet", "sehr", "effizent"],
    errorIndex: 3,
    correctWord: "effizient",
    rule: "Fremdwort",
    explanation: "'Effizient' wird mit 'ie' geschrieben.",
  },
  {
    id: "r11",
    sentence: ["Die", "Adresse", "ist", "korrekt"],
    errorIndex: 1,
    correctWord: "Adresse",
    rule: "Kein Fehler - Ablenkung",
    explanation: "'Adresse' ist korrekt geschrieben.",
  },
  {
    id: "r12",
    sentence: ["Das", "Restorant", "ist", "sehr", "gut"],
    errorIndex: 1,
    correctWord: "Restaurant",
    rule: "Fremdwort",
    explanation: "'Restaurant' ist ein französisches Wort und behält seine Schreibweise.",
  },
  {
    id: "r13",
    sentence: ["Sie", "hat", "das", "Projekt", "organsiert"],
    errorIndex: 4,
    correctWord: "organisiert",
    rule: "Fremdwort",
    explanation: "'Organisieren' wird mit 'i' nach 'organ' geschrieben.",
  },
  {
    id: "r14",
    sentence: ["Das", "war", "eine", "Kathastrophe"],
    errorIndex: 3,
    correctWord: "Katastrophe",
    rule: "Fremdwort",
    explanation: "'Katastrophe' wird nur mit einem 'h' geschrieben.",
  },
  {
    id: "r15",
    sentence: ["Er", "ist", "sehr", "tollerant"],
    errorIndex: 3,
    correctWord: "tolerant",
    rule: "Fremdwort",
    explanation: "'Tolerant' wird mit einem 'l' geschrieben.",
  },
]

export function getRandomRechtschreibExercises(count: number): RechtschreibExercise[] {
  const shuffled = [...rechtschreibExercises].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
