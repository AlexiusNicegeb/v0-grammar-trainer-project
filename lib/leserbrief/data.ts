// Leserbrief Komplett Data

export const maturaAufgaben = [
  {
    id: "kl20-pt3",
    label: "KL20 PT3",
    url: "https://aufgabenpool.at/unterrichtssprache/aufgaben/39/KL20_PT3_DEU_1.2_AU.pdf",
    operatoren: [
      { id: "a1", name: "Wiedergeben", beschreibung: "Was steht im Text?" },
      { id: "a2", name: "Bewerten", beschreibung: "Deine Einschätzung" },
      { id: "a3", name: "Stellung nehmen", beschreibung: "Deine Position" },
    ],
  },
  {
    id: "kl21-pt3",
    label: "KL21 PT3",
    url: "https://aufgabenpool.at/unterrichtssprache/aufgaben/259/KL21_PT3_DEU_1.2_AU.pdf",
    operatoren: [
      { id: "a1", name: "Beschreiben", beschreibung: "Sachlich darstellen" },
      { id: "a2", name: "In Beziehung setzen", beschreibung: "Verbindungen zeigen" },
      { id: "a3", name: "Begründen", beschreibung: "Argumente liefern" },
    ],
  },
  {
    id: "kl23-pt2",
    label: "KL23 PT2",
    url: "https://aufgabenpool.at/unterrichtssprache/aufgaben/352/KL23_PT2_DEU_2.2_AU.pdf",
    operatoren: [
      { id: "a1", name: "Wiedergeben", beschreibung: "Was steht im Text?" },
      { id: "a2", name: "Bewerten", beschreibung: "Deine Einschätzung" },
      { id: "a3", name: "Stellung nehmen", beschreibung: "Deine Position" },
    ],
  },
  {
    id: "kl23-pt3",
    label: "KL23 PT3",
    url: "https://aufgabenpool.at/unterrichtssprache/aufgaben/356/KL23_PT3_DEU_1.2_AU.pdf",
    operatoren: [
      { id: "a1", name: "Zusammenfassen", beschreibung: "Kernaussagen bündeln" },
      { id: "a2", name: "Erläutern", beschreibung: "Genauer erklären" },
      { id: "a3", name: "Beurteilen", beschreibung: "Kritisch einordnen" },
    ],
  },
  {
    id: "kl25-pt1",
    label: "KL25 PT1",
    url: "https://aufgabenpool.at/unterrichtssprache/aufgaben/424/KL25_PT1_ALL_DEU_2.2_AU.pdf",
    operatoren: [
      { id: "a1", name: "Beschreiben", beschreibung: "Sachlich darstellen" },
      { id: "a2", name: "Bewerten", beschreibung: "Deine Einschätzung" },
      { id: "a3", name: "Stellung nehmen", beschreibung: "Deine Position" },
    ],
  },
]

export const freiesTrainingSkills = [
  { id: "formales", name: "Formales", beschreibung: "Ort, Datum, Anrede" },
  { id: "titel", name: "Titel", beschreibung: "Aussagekräftige Überschrift" },
  { id: "einleitung", name: "Einleitung", beschreibung: "Bezug zum Artikel" },
  { id: "schluss", name: "Schluss", beschreibung: "Fazit und Grußformel" },
  { id: "sprache", name: "Sprache", beschreibung: "Sachlich formulieren" },
]

export const skillInhalte: Record<
  string,
  {
    eduard: string
    tipps: string[]
    beispiele: string[]
  }
> = {
  formales: {
    eduard: "Ort, Datum und Anrede zeigen, dass du formelle Briefe beherrschst!",
    tipps: ["Ort und Datum rechtsbündig", "Format: Wien, 15. Jänner 2025", "Anrede endet mit Komma"],
    beispiele: ["Wien, 10. Jänner 2026", "Sehr geehrte Redaktion,"],
  },
  titel: {
    eduard: "Der Titel ist dein Köder! Alliterationen bleiben im Kopf.",
    tipps: ["Kurz und prägnant", "Alliteration nutzen", "Neugierig machen"],
    beispiele: ["Kritische Klänge im Klassenzimmer", "Medien machen Meinung"],
  },
  einleitung: {
    eduard: "Die Einleitung verbindet dich mit dem Artikel. Nenne Titel, Quelle, Interesse!",
    tipps: ["Artikel/Thema nennen", "Quelle erwähnen", "Eigenes Interesse zeigen"],
    beispiele: ["Mit großem Interesse habe ich Ihren Artikel '...' gelesen."],
  },
  schluss: {
    eduard: "Der Schluss ist dein letzter Eindruck! Fazit + Grußformel.",
    tipps: ["Position zusammenfassen", "Appell oder Wunsch", "Formelle Grußformel"],
    beispiele: ["Zusammenfassend möchte ich festhalten...", "Mit freundlichen Grüßen"],
  },
  sprache: {
    eduard: "Sachlich und formell! Nutze das 3B-Schema: Behauptung-Begründung-Beispiel.",
    tipps: ["Keine Umgangssprache", "3B-Schema nutzen", "Sachlich bleiben"],
    beispiele: ["Meiner Meinung nach ist dies relevant, weil..."],
  },
}

export const operatorTipps: Record<string, string> = {
  Wiedergeben: "Fasse zusammen was im Text steht – OHNE eigene Meinung!",
  Beschreiben: "Sachlich und strukturiert darstellen – keine Wertung!",
  Zusammenfassen: "Nur die Kernaussagen – kurz und prägnant!",
  Bewerten: "Dein Urteil mit Begründung! Pro und Contra abwägen.",
  Beurteilen: "Kritisch einordnen – verschiedene Perspektiven zeigen.",
  Erläutern: "Erkläre es so, dass es jeder versteht! Mit Beispielen.",
  "In Beziehung setzen": "Zeige Verbindungen zu deinen Erfahrungen!",
  Begründen: "Liefere Argumente und Belege!",
  "Stellung nehmen": "Deine klare Position mit mindestens 2 Argumenten!",
}

// Legacy exports for compatibility
export const missionen = maturaAufgaben
export const skills = freiesTrainingSkills
export const operatorenInfo = operatorTipps
