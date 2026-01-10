export interface SchachtelsatzExercise {
  id: string
  complexSentence: string
  simpleSolutions: string[][] // Array von akzeptablen Lösungs-Arrays
  hint: string
  explanation: string
}

export const schachtelsatzExercises: SchachtelsatzExercise[] = [
  {
    id: "s1",
    complexSentence:
      "Der Mann, der gestern im Park, der neben dem alten Rathaus liegt, spazieren ging, hat seinen Hund verloren.",
    simpleSolutions: [
      [
        "Der Mann ging gestern im Park spazieren.",
        "Der Park liegt neben dem alten Rathaus.",
        "Der Mann hat seinen Hund verloren.",
      ],
      ["Gestern ging ein Mann im Park spazieren.", "Der Park liegt beim Rathaus.", "Er verlor seinen Hund."],
    ],
    hint: "Teile den Satz in drei einfache Aussagen.",
    explanation: "Eingeschobene Relativsätze können als eigenständige Sätze formuliert werden für bessere Lesbarkeit.",
  },
  {
    id: "s2",
    complexSentence: "Die Schülerin, die, obwohl sie krank war, trotzdem zur Schule kam, bekam eine Auszeichnung.",
    simpleSolutions: [
      ["Die Schülerin war krank.", "Trotzdem kam sie zur Schule.", "Sie bekam eine Auszeichnung."],
      ["Eine Schülerin kam trotz Krankheit zur Schule.", "Dafür bekam sie eine Auszeichnung."],
    ],
    hint: "Welche Informationen stecken im Satz?",
    explanation: "Konzessive Einschübe (obwohl) können als eigene Sätze mit 'trotzdem' verbunden werden.",
  },
  {
    id: "s3",
    complexSentence: "Das Buch, das ich letzte Woche, als ich im Urlaub war, gekauft hatte, ist sehr spannend.",
    simpleSolutions: [
      ["Letzte Woche war ich im Urlaub.", "Dort kaufte ich ein Buch.", "Das Buch ist sehr spannend."],
      ["Im Urlaub kaufte ich ein Buch.", "Es ist sehr spannend."],
    ],
    hint: "Wann und wo wurde das Buch gekauft?",
    explanation: "Temporale Einschübe können als Hauptsätze die Chronologie verdeutlichen.",
  },
  {
    id: "s4",
    complexSentence:
      "Der Lehrer, der, nachdem er jahrelang an verschiedenen Schulen gearbeitet hatte, nun pensioniert wurde, schreibt ein Buch.",
    simpleSolutions: [
      ["Der Lehrer arbeitete jahrelang an verschiedenen Schulen.", "Nun ist er pensioniert.", "Er schreibt ein Buch."],
      ["Ein Lehrer ging nach langer Karriere in Pension.", "Jetzt schreibt er ein Buch."],
    ],
    hint: "Welche Lebensstationen werden beschrieben?",
    explanation: "Chronologische Informationen werden durch separate Sätze klarer.",
  },
  {
    id: "s5",
    complexSentence:
      "Die Firma, die, weil sie innovative Produkte entwickelt, sehr erfolgreich ist, expandiert nach Asien.",
    simpleSolutions: [
      ["Die Firma entwickelt innovative Produkte.", "Deshalb ist sie sehr erfolgreich.", "Sie expandiert nach Asien."],
      ["Eine Firma ist durch innovative Produkte erfolgreich.", "Nun expandiert sie nach Asien."],
    ],
    hint: "Warum ist die Firma erfolgreich?",
    explanation: "Kausale Zusammenhänge werden durch 'deshalb' oder 'darum' verbunden.",
  },
  {
    id: "s6",
    complexSentence:
      "Der Hund, der, obwohl er sehr alt und müde war, noch jeden Tag im Park herumlief, ist gestern gestorben.",
    simpleSolutions: [
      ["Der Hund war sehr alt und müde.", "Trotzdem lief er jeden Tag im Park.", "Gestern ist er gestorben."],
      ["Ein alter, müder Hund lief noch täglich im Park.", "Gestern starb er."],
    ],
    hint: "Was war besonders an diesem Hund?",
    explanation: "Gegensätze werden durch 'trotzdem' oder 'dennoch' verbunden.",
  },
  {
    id: "s7",
    complexSentence:
      "Das Restaurant, das, seit es vor zwei Jahren eröffnet wurde, immer gut besucht ist, hat einen Michelin-Stern bekommen.",
    simpleSolutions: [
      [
        "Das Restaurant wurde vor zwei Jahren eröffnet.",
        "Seitdem ist es immer gut besucht.",
        "Es hat einen Michelin-Stern bekommen.",
      ],
      [
        "Vor zwei Jahren eröffnete ein Restaurant.",
        "Es war stets gut besucht.",
        "Nun erhielt es einen Michelin-Stern.",
      ],
    ],
    hint: "Welche Entwicklung nahm das Restaurant?",
    explanation: "Temporale Entwicklungen werden durch 'seitdem' oder 'daraufhin' verbunden.",
  },
  {
    id: "s8",
    complexSentence:
      "Die Studentin, die, während sie gleichzeitig arbeitete, ihr Studium mit Auszeichnung abschloss, wurde sofort eingestellt.",
    simpleSolutions: [
      [
        "Die Studentin arbeitete während des Studiums.",
        "Sie schloss mit Auszeichnung ab.",
        "Danach wurde sie sofort eingestellt.",
      ],
      [
        "Eine Studentin arbeitete neben dem Studium.",
        "Sie schloss mit Auszeichnung ab.",
        "Sie bekam sofort eine Stelle.",
      ],
    ],
    hint: "Was machte die Studentin gleichzeitig?",
    explanation: "Gleichzeitige Handlungen können als separate Sätze mit 'dabei' oder 'gleichzeitig' verbunden werden.",
  },
]

export function getRandomSchachtelsatzExercises(count: number): SchachtelsatzExercise[] {
  const shuffled = [...schachtelsatzExercises].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
