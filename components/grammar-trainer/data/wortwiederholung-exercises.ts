import type { Exercise } from "../types"

export const wortwiederholungExercises: Exercise[] = [
  // EASY: Einzelne Synonyme - synonym-replace type
  {
    id: "ww-1",
    type: "synonym-replace",
    difficulty: "easy",
    category: "synonym-easy",
    context: "Das Essen war sehr [gut].",
    originalWord: "gut",
    acceptedSynonyms: ["lecker", "köstlich", "schmackhaft", "ausgezeichnet", "vorzüglich", "delikat"],
    hint: 'Denk an Wörter, die "lecker" oder "schmackhaft" bedeuten.',
    rule: 'Für "gut" bei Essen: lecker, köstlich, schmackhaft, vorzüglich',
    ruleShort: 'Essen = "köstlich", "lecker"',
  },
  {
    id: "ww-2",
    type: "synonym-replace",
    difficulty: "easy",
    category: "synonym-easy",
    context: "Der Film war wirklich [gut].",
    originalWord: "gut",
    acceptedSynonyms: ["toll", "großartig", "fantastisch", "gelungen", "sehenswert", "fesselnd", "packend"],
    hint: "Wie beschreibt man einen tollen Film?",
    rule: 'Für "gut" bei Filmen/Büchern: großartig, fesselnd, packend, gelungen',
    ruleShort: 'Film = "fesselnd", "packend"',
  },
  {
    id: "ww-3",
    type: "synonym-replace",
    difficulty: "easy",
    category: "synonym-easy",
    context: "Er [sagte], dass er morgen kommt.",
    originalWord: "sagte",
    acceptedSynonyms: ["meinte", "erklärte", "antwortete", "erwiderte", "bemerkte", "äußerte", "verkündete"],
    hint: 'Es gibt viele Wörter für "sagen" - meinen, erklären...',
    rule: 'Alternativen zu "sagen": meinen, erklären, erwidern, bemerken, äußern',
    ruleShort: '"sagen" → "meinen", "erklären"',
  },
  {
    id: "ww-4",
    type: "synonym-replace",
    difficulty: "easy",
    category: "synonym-easy",
    context: "Ich [mache] meine Hausaufgaben.",
    originalWord: "mache",
    acceptedSynonyms: ["erledige", "bearbeite", "schreibe", "vervollständige"],
    hint: '"Machen" ist sehr allgemein - was passt besser zu Hausaufgaben?',
    rule: 'Statt "machen": erledigen, anfertigen, ausführen, erstellen',
    ruleShort: '"machen" → "erledigen"',
  },
  {
    id: "ww-5",
    type: "synonym-replace",
    difficulty: "easy",
    category: "synonym-easy",
    context: "Das Wetter ist heute [schön].",
    originalWord: "schön",
    acceptedSynonyms: ["herrlich", "wunderbar", "prächtig", "angenehm", "traumhaft", "sonnig"],
    hint: "Wie kann man gutes Wetter noch beschreiben?",
    rule: 'Für "schön" bei Wetter: herrlich, prächtig, traumhaft, wunderbar',
    ruleShort: 'Wetter = "herrlich", "traumhaft"',
  },

  // MEDIUM: Sätze umschreiben - rewrite type
  {
    id: "ww-6",
    type: "rewrite",
    difficulty: "medium",
    category: "satz-rewrite",
    originalSentence: "Ich gehe in die Schule. Dann gehe ich zum Sport. Danach gehe ich nach Hause.",
    correctAnswer: "Ich besuche die Schule. Dann fahre ich zum Sport. Danach kehre ich nach Hause zurück.",
    acceptableAnswers: [
      "Ich besuche die Schule. Anschließend fahre ich zum Sport. Danach kehre ich heim.",
      "Ich begebe mich zur Schule. Dann besuche ich das Training. Schließlich kehre ich zurück.",
    ],
    hint: "fahren, besuchen, zurückkehren, mich begeben...",
    rule: "Vermeide Wortwiederholungen: gehen → fahren, besuchen, sich begeben, zurückkehren",
    ruleShort: '"gehen" variieren',
  },
  {
    id: "ww-7",
    type: "rewrite",
    difficulty: "medium",
    category: "satz-rewrite",
    originalSentence: "Das Buch ist interessant. Die Geschichte ist interessant. Auch die Charaktere sind interessant.",
    correctAnswer: "Das Buch ist fesselnd. Die Geschichte ist spannend. Auch die Charaktere sind faszinierend.",
    acceptableAnswers: ["Das Buch ist packend. Die Geschichte ist mitreißend. Die Charaktere sind vielschichtig."],
    hint: "spannend, fesselnd, faszinierend, vielschichtig...",
    rule: 'Alternativen zu "interessant": spannend, fesselnd, faszinierend, packend, mitreißend',
    ruleShort: '"interessant" variieren',
  },
  {
    id: "ww-8",
    type: "rewrite",
    difficulty: "medium",
    category: "satz-rewrite",
    originalSentence:
      "Er sagte, dass er kommt. Sie sagte, dass sie auch kommt. Der Lehrer sagte, dass alle kommen sollen.",
    correctAnswer:
      "Er meinte, dass er kommt. Sie erklärte, dass sie auch kommt. Der Lehrer betonte, dass alle kommen sollen.",
    acceptableAnswers: [
      "Er verkündete, dass er kommt. Sie fügte hinzu, dass sie auch kommt. Der Lehrer erwiderte, dass alle kommen sollen.",
    ],
    hint: "meinte, erklärte, verkündete, betonte, fügte hinzu...",
    rule: "Redeeinleitungen variieren: sagte → meinte, erklärte, betonte, fügte hinzu, erwiderte",
    ruleShort: '"sagte" variieren',
  },

  // HARD: Längere Texte - rewrite type
  {
    id: "ww-9",
    type: "rewrite",
    difficulty: "hard",
    category: "text-advanced",
    originalSentence:
      "Es gibt viele Probleme. Es gibt auch Lösungen. Es gibt verschiedene Meinungen dazu. Es gibt keine einfache Antwort.",
    correctAnswer:
      "Viele Probleme existieren. Lösungen sind jedoch vorhanden. Verschiedene Meinungen bestehen dazu. Eine einfache Antwort lässt sich nicht finden.",
    acceptableAnswers: [
      "Zahlreiche Probleme bestehen. Lösungen existieren jedoch auch. Man findet verschiedene Meinungen. Keine einfache Antwort ist vorhanden.",
    ],
    hint: "existieren, vorhanden sein, bestehen, man findet...",
    rule: 'Statt "Es gibt": existieren, bestehen, vorhanden sein, man findet, wir sehen',
    ruleShort: '"Es gibt" ersetzen',
  },
  {
    id: "ww-10",
    type: "rewrite",
    difficulty: "hard",
    category: "text-advanced",
    originalSentence:
      "Ich finde, dass das falsch ist. Ich finde auch, dass man etwas tun sollte. Ich finde, wir müssen handeln.",
    correctAnswer:
      "Meiner Meinung nach ist das falsch. Ich bin auch überzeugt, dass man etwas tun sollte. Es scheint mir, wir müssen handeln.",
    acceptableAnswers: [
      "Meiner Ansicht nach ist das falsch. Ich denke auch, dass man etwas tun sollte. Ich bin der Überzeugung, wir müssen handeln.",
    ],
    hint: "Meiner Meinung nach, Ich bin überzeugt, Es scheint mir...",
    rule: "Meinungsäußerungen variieren: Ich denke, Meiner Ansicht nach, Es scheint mir, Ich bin der Überzeugung",
    ruleShort: '"Ich finde" variieren',
  },
]
