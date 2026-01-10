export interface Operator {
  name: string
  definition: string
  aufgabenstellung: string
  kontext: {
    titel: string
    quelle: string
    jahr: string
  }
  aufgabenpoolUrl: string
  uebungenCount: number
  completedCount: number
}

export interface AFBSection {
  id: string
  afb: "I" | "II" | "III"
  label: string
  subtitle: string
  color: "blue" | "amber" | "rose"
  operatoren: Operator[]
}

export const reproduktionOperatoren: Operator[] = [
  {
    name: "wiedergeben",
    definition: "Inhalte, Aussagen, Zusammenhänge in eigenen Worten sachlich darlegen.",
    aufgabenstellung: "Geben Sie die Position des Autors zum Thema Musikstreaming wieder.",
    kontext: {
      titel: "Musikstreaming – Ende des gemeinsamen Hörens?",
      quelle: "Die Zeit",
      jahr: "2019",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 3,
    completedCount: 0,
  },
  {
    name: "beschreiben",
    definition: "Sachverhalte, Situationen, Vorgänge strukturiert und genau darlegen.",
    aufgabenstellung: "Beschreiben Sie, was laut Textbeilage unter 'Colorblind Casting' verstanden wird.",
    kontext: {
      titel: "Colorblind Casting",
      quelle: "Matura KL25 PT2",
      jahr: "2025",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/447/KL25_PT2_ALL_DEU_2.1_AU.pdf",
    uebungenCount: 3,
    completedCount: 0,
  },
  {
    name: "zusammenfassen",
    definition: "Inhalte, Aussagen, Zusammenhänge komprimiert und in sinnvoller Anordnung darlegen.",
    aufgabenstellung: "Fassen Sie die wichtigsten Thesen des Autors zusammen.",
    kontext: {
      titel: "Vom Wert der Klassiker",
      quelle: "Matura KL22",
      jahr: "2022",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 3,
    completedCount: 0,
  },
  {
    name: "nennen",
    definition: "Informationen, Aspekte, Fakten ohne nähere Erläuterungen knapp und strukturiert aufführen.",
    aufgabenstellung: "Nennen Sie die im Text angesprochenen Gründe für die Kritik am Streaming.",
    kontext: {
      titel: "Musikstreaming",
      quelle: "Matura KL23",
      jahr: "2023",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 2,
    completedCount: 0,
  },
]

export const transferOperatoren: Operator[] = [
  {
    name: "in Beziehung setzen",
    definition: "Zusammenhänge unter vorgegebenen oder selbst gewählten Gesichtspunkten herstellen und darlegen.",
    aufgabenstellung: "Setzen Sie die Studienergebnisse in Beziehung zu Ihren eigenen Erfahrungen mit Social Media.",
    kontext: {
      titel: "Viele Likes machen Teens glücklich",
      quelle: "OÖN",
      jahr: "2014",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 3,
    completedCount: 0,
  },
  {
    name: "vergleichen",
    definition:
      "Nach vorgegebenen oder selbst gewählten Gesichtspunkten Gemeinsamkeiten und Unterschiede herausarbeiten.",
    aufgabenstellung: "Vergleichen Sie die Position des Autors mit Ihrer eigenen Wahrnehmung.",
    kontext: {
      titel: "Geduld in der modernen Welt",
      quelle: "Salzburger Nachrichten",
      jahr: "2020",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 2,
    completedCount: 0,
  },
  {
    name: "erläutern",
    definition: "Komplexe Sachverhalte durch zusätzliche Informationen und/oder Beispiele veranschaulichen.",
    aufgabenstellung: "Erläutern Sie anhand eigener Beispiele, welche Folgen exzessive Mediennutzung haben kann.",
    kontext: {
      titel: "Bildschirmzeit und Jugendliche",
      quelle: "Der Standard",
      jahr: "2023",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 2,
    completedCount: 0,
  },
]

export const reflexionOperatoren: Operator[] = [
  {
    name: "Stellung nehmen",
    definition: "Die Einschätzung einer Problemstellung nach kritischer Prüfung formulieren.",
    aufgabenstellung:
      "Nehmen Sie abschließend Stellung zur Aussage, dass es wenig helfe, Geschichte einfach neu zu inszenieren.",
    kontext: {
      titel: "Colorblind Casting",
      quelle: "Matura KL25 PT2",
      jahr: "2025",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/447/KL25_PT2_ALL_DEU_2.1_AU.pdf",
    uebungenCount: 4,
    completedCount: 0,
  },
  {
    name: "bewerten",
    definition: "Zu einem selbstständigen Urteil gelangen, verbunden mit der Offenlegung eigener Wertmaßstäbe.",
    aufgabenstellung: "Bewerten Sie diese Besetzungspraxis.",
    kontext: {
      titel: "Colorblind Casting",
      quelle: "Matura KL25 PT2",
      jahr: "2025",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 3,
    completedCount: 0,
  },
  {
    name: "beurteilen",
    definition: "Zu einem selbstständigen Urteil gelangen und dieses argumentativ stützen.",
    aufgabenstellung: "Beurteilen Sie den Stellenwert von Musikstreaming für junge Menschen.",
    kontext: {
      titel: "Musikstreaming",
      quelle: "Matura KL23",
      jahr: "2023",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 3,
    completedCount: 0,
  },
  {
    name: "begründen",
    definition: "Urteile, Einschätzungen durch entsprechende Argumente, Belege, Beispiele absichern.",
    aufgabenstellung: "Begründen Sie Ihre eigene Position zum Thema Entschleunigung.",
    kontext: {
      titel: "Wozu brauchen wir noch Geduld?",
      quelle: "Matura KL20",
      jahr: "2020",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 3,
    completedCount: 0,
  },
  {
    name: "diskutieren / erörtern",
    definition: "Aussagen, Thesen anhand von Pro- und Kontraargumenten abwägen und eine Schlussfolgerung verfassen.",
    aufgabenstellung: "Diskutieren Sie die Vor- und Nachteile von Social Media für Jugendliche.",
    kontext: {
      titel: "Soziale Medien",
      quelle: "Matura KL22",
      jahr: "2022",
    },
    aufgabenpoolUrl: "https://aufgabenpool.at/unterrichtssprache/aufgaben/",
    uebungenCount: 2,
    completedCount: 0,
  },
]

export const afbSections: AFBSection[] = [
  {
    id: "reproduktion",
    afb: "I",
    label: "REPRODUKTION",
    subtitle: "Was steht im Text?",
    color: "blue",
    operatoren: reproduktionOperatoren,
  },
  {
    id: "transfer",
    afb: "II",
    label: "TRANSFER",
    subtitle: "Bezug zu eigenen Erfahrungen",
    color: "amber",
    operatoren: transferOperatoren,
  },
  {
    id: "reflexion",
    afb: "III",
    label: "REFLEXION",
    subtitle: "Deine Meinung",
    color: "rose",
    operatoren: reflexionOperatoren,
  },
]

export interface SimpleSection {
  id: string
  label: string
  icon: string
  status: "completed" | "available" | "locked"
}

export const simpleSections: SimpleSection[] = [
  { id: "formales", label: "Formales", icon: "📋", status: "completed" },
  { id: "einleitung", label: "Einleitung", icon: "📖", status: "available" },
  { id: "schluss", label: "Schluss & Grußformel", icon: "🏁", status: "locked" },
]
