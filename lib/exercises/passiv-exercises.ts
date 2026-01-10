export interface PassivExercise {
  id: string
  passivSentence: string
  aktivSolutions: string[] // mehrere akzeptable Lösungen
  subject: string // Wer handelt?
  hint: string
  explanation: string
}

export const passivExercises: PassivExercise[] = [
  {
    id: "p1",
    passivSentence: "Das Buch wurde von Maria gelesen.",
    aktivSolutions: ["Maria las das Buch.", "Maria hat das Buch gelesen."],
    subject: "Maria",
    hint: "Wer ist die handelnde Person?",
    explanation: "Im Aktiv steht das Subjekt (Maria) am Anfang und führt die Handlung aus.",
  },
  {
    id: "p2",
    passivSentence: "Der Kuchen wird von der Mutter gebacken.",
    aktivSolutions: ["Die Mutter backt den Kuchen.", "Die Mutter bäckt den Kuchen."],
    subject: "die Mutter",
    hint: "Wer backt hier eigentlich?",
    explanation: "Die handelnde Person (Mutter) wird zum Subjekt im Aktivsatz.",
  },
  {
    id: "p3",
    passivSentence: "Die Hausaufgaben wurden von den Schülern gemacht.",
    aktivSolutions: ["Die Schüler machten die Hausaufgaben.", "Die Schüler haben die Hausaufgaben gemacht."],
    subject: "die Schüler",
    hint: "Wer hat die Arbeit erledigt?",
    explanation: "Im Aktivsatz führen die Schüler die Handlung aktiv aus.",
  },
  {
    id: "p4",
    passivSentence: "Das Fenster wurde vom Wind zerbrochen.",
    aktivSolutions: ["Der Wind zerbrach das Fenster.", "Der Wind hat das Fenster zerbrochen."],
    subject: "der Wind",
    hint: "Was hat das Fenster zerbrochen?",
    explanation: "Auch unbelebte Subjekte können im Aktivsatz handeln.",
  },
  {
    id: "p5",
    passivSentence: "Der Brief wird vom Postboten zugestellt.",
    aktivSolutions: ["Der Postbote stellt den Brief zu."],
    subject: "der Postbote",
    hint: "Wer liefert den Brief?",
    explanation: "Der Postbote ist der aktiv Handelnde.",
  },
  {
    id: "p6",
    passivSentence: "Das Tor wurde vom Stürmer geschossen.",
    aktivSolutions: ["Der Stürmer schoss das Tor.", "Der Stürmer hat das Tor geschossen."],
    subject: "der Stürmer",
    hint: "Wer hat das Tor erzielt?",
    explanation: "Der Stürmer wird zum aktiven Subjekt.",
  },
  {
    id: "p7",
    passivSentence: "Die Prüfung wurde von allen bestanden.",
    aktivSolutions: ["Alle bestanden die Prüfung.", "Alle haben die Prüfung bestanden."],
    subject: "alle",
    hint: "Wer hat die Prüfung geschafft?",
    explanation: "Das unbestimmte 'alle' wird zum Subjekt im Aktivsatz.",
  },
  {
    id: "p8",
    passivSentence: "Das Lied wird von der Sängerin gesungen.",
    aktivSolutions: ["Die Sängerin singt das Lied."],
    subject: "die Sängerin",
    hint: "Wer performt das Lied?",
    explanation: "Die Sängerin ist die aktiv Handelnde.",
  },
  {
    id: "p9",
    passivSentence: "Der Patient wurde vom Arzt untersucht.",
    aktivSolutions: ["Der Arzt untersuchte den Patienten.", "Der Arzt hat den Patienten untersucht."],
    subject: "der Arzt",
    hint: "Wer führt die Untersuchung durch?",
    explanation: "Der Arzt handelt aktiv am Patienten.",
  },
  {
    id: "p10",
    passivSentence: "Die Stadt wurde von Touristen besucht.",
    aktivSolutions: ["Touristen besuchten die Stadt.", "Touristen haben die Stadt besucht."],
    subject: "Touristen",
    hint: "Wer kam in die Stadt?",
    explanation: "Die Touristen sind die aktiv Handelnden.",
  },
]

export function getRandomPassivExercises(count: number): PassivExercise[] {
  const shuffled = [...passivExercises].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, count)
}
