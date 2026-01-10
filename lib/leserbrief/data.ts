// Leserbrief Simple Data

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
    done: false,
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
    done: false,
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
    done: true,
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
    done: false,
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
    done: false,
  },
]

export const freiesTrainingSkills = [
  {
    id: "formales",
    name: "Formales",
    beschreibung: "Ort, Datum, Anrede",
  },
  {
    id: "titel",
    name: "Titel",
    beschreibung: "Aussagekräftige Überschrift",
  },
  {
    id: "einleitung",
    name: "Einleitung",
    beschreibung: "Bezug zum Artikel",
  },
  {
    id: "schluss",
    name: "Schluss & Grußformel",
    beschreibung: "Fazit und Abschluss",
  },
  {
    id: "sprache",
    name: "Sprache & Stil",
    beschreibung: "Sachlich formulieren",
  },
]

export const missionen = maturaAufgaben
export const skills = freiesTrainingSkills
export const operatorenInfo = {
  wiedergeben: { name: "Wiedergeben", beschreibung: "Was steht im Text?" },
  bewerten: { name: "Bewerten", beschreibung: "Deine Einschätzung" },
  stellungnehmen: { name: "Stellung nehmen", beschreibung: "Deine Position" },
}
