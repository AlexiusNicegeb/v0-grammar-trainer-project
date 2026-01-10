import type { WordClickExercise } from "../../types"

export const entgegensetzendExercises: WordClickExercise[] = [
  // ABER
  {
    id: "ent-001",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "easy",
    words: ["Ich", "wollte", "lernen", "aber", "Netflix", "war", "verlockender"],
    correctIndices: [2],
    rule: "Vor 'aber' steht ein Beistrich.",
    ruleShort: "Vor 'aber' → Beistrich",
  },
  {
    id: "ent-002",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "easy",
    words: ["Das", "Essen", "war", "gut", "aber", "teuer"],
    correctIndices: [3],
    rule: "Vor 'aber' steht ein Beistrich.",
    ruleShort: "Vor 'aber' → Beistrich",
  },
  {
    id: "ent-003",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "easy",
    words: ["Er", "ist", "nett", "aber", "manchmal", "nervt", "er"],
    correctIndices: [2],
    rule: "Vor 'aber' steht ein Beistrich.",
    ruleShort: "Vor 'aber' → Beistrich",
  },

  // SONDERN
  {
    id: "ent-004",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "easy",
    words: ["Er", "ist", "nicht", "faul", "sondern", "überfordert"],
    correctIndices: [3],
    rule: "Vor 'sondern' steht ein Beistrich.",
    ruleShort: "Vor 'sondern' → Beistrich",
  },
  {
    id: "ent-005",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "easy",
    words: ["Das", "war", "nicht", "ich", "sondern", "mein", "Bruder"],
    correctIndices: [3],
    rule: "Vor 'sondern' steht ein Beistrich.",
    ruleShort: "Vor 'sondern' → Beistrich",
  },
  {
    id: "ent-006",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Ich", "hab", "nicht", "geschlafen", "sondern", "gezockt"],
    correctIndices: [3],
    rule: "Vor 'sondern' steht ein Beistrich.",
    ruleShort: "Vor 'sondern' → Beistrich",
  },

  // JEDOCH
  {
    id: "ent-007",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Sie", "versprach", "zu", "kommen", "jedoch", "kam", "sie", "nicht"],
    correctIndices: [3],
    rule: "Vor 'jedoch' steht ein Beistrich.",
    ruleShort: "Vor 'jedoch' → Beistrich",
  },
  {
    id: "ent-008",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Das", "Wetter", "war", "schlecht", "jedoch", "gingen", "wir", "raus"],
    correctIndices: [3],
    rule: "Vor 'jedoch' steht ein Beistrich.",
    ruleShort: "Vor 'jedoch' → Beistrich",
  },

  // DENNOCH
  {
    id: "ent-009",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Sie", "hatte", "Angst", "dennoch", "ging", "sie", "auf", "die", "Bühne"],
    correctIndices: [2],
    rule: "Vor 'dennoch' steht ein Beistrich.",
    ruleShort: "Vor 'dennoch' → Beistrich",
  },
  {
    id: "ent-010",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Der", "Chef", "war", "dagegen", "dennoch", "setzten", "wir", "die", "Idee", "um"],
    correctIndices: [3],
    rule: "Vor 'dennoch' steht ein Beistrich.",
    ruleShort: "Vor 'dennoch' → Beistrich",
  },

  // DOCH
  {
    id: "ent-011",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Ich", "wollte", "aufgeben", "doch", "dann", "schaffte", "ich", "es"],
    correctIndices: [2],
    rule: "Vor 'doch' (entgegensetzend) steht ein Beistrich.",
    ruleShort: "Vor 'doch' → Beistrich",
  },
  {
    id: "ent-012",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Er", "versprach", "pünktlich", "zu", "sein", "doch", "kam", "zu", "spät"],
    correctIndices: [4],
    rule: "Vor 'doch' steht ein Beistrich.",
    ruleShort: "Vor 'doch' → Beistrich",
  },

  // VIELMEHR
  {
    id: "ent-013",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "hard",
    words: ["Er", "ist", "nicht", "arrogant", "vielmehr", "schüchtern"],
    correctIndices: [3],
    rule: "Vor 'vielmehr' steht ein Beistrich.",
    ruleShort: "Vor 'vielmehr' → Beistrich",
  },

  // ALLERDINGS
  {
    id: "ent-014",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "hard",
    words: ["Das", "Handy", "ist", "gut", "allerdings", "sehr", "teuer"],
    correctIndices: [3],
    rule: "Vor 'allerdings' steht ein Beistrich.",
    ruleShort: "Vor 'allerdings' → Beistrich",
  },

  // Nicht nur... sondern auch
  {
    id: "ent-015",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "hard",
    words: ["Sie", "ist", "nicht", "nur", "klug", "sondern", "auch", "witzig"],
    correctIndices: [4],
    rule: "Vor 'sondern' steht ein Beistrich, auch bei 'nicht nur... sondern auch'.",
    ruleShort: "'nicht nur... sondern auch' → Beistrich vor sondern",
  },

  // Kombination mit Nebensatz
  {
    id: "ent-016",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "hard",
    words: ["Er", "sagt", "dass", "er", "kommt", "aber", "ich", "glaub", "ihm", "nicht"],
    correctIndices: [4],
    rule: "Nach dem Nebensatz UND vor 'aber' steht ein Beistrich.",
    ruleShort: "Nebensatz + aber → Beistrich",
  },

  // Kein Beistrich (kurze Aufzählung)
  {
    id: "ent-017",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "medium",
    words: ["Das", "ist", "klein", "aber", "fein"],
    correctIndices: [2],
    rule: "Auch bei kurzen Wendungen: vor 'aber' kommt ein Beistrich.",
    ruleShort: "Vor 'aber' → Beistrich",
  },

  // Mischung
  {
    id: "ent-018",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "hard",
    words: ["Ich", "hab", "keine", "Zeit", "aber", "Lust", "hätte", "ich", "schon"],
    correctIndices: [3],
    rule: "Vor 'aber' steht ein Beistrich.",
    ruleShort: "Vor 'aber' → Beistrich",
  },
  {
    id: "ent-019",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "hard",
    words: ["Sie", "redete", "viel", "jedoch", "sagte", "sie", "nichts", "Wichtiges"],
    correctIndices: [2],
    rule: "Vor 'jedoch' steht ein Beistrich.",
    ruleShort: "Vor 'jedoch' → Beistrich",
  },
  {
    id: "ent-020",
    type: "word-click",
    category: "comma-entgegensetzend",
    difficulty: "hard",
    words: ["Er", "versuchte", "es", "immer", "wieder", "dennoch", "klappte", "es", "nie"],
    correctIndices: [4],
    rule: "Vor 'dennoch' steht ein Beistrich.",
    ruleShort: "Vor 'dennoch' → Beistrich",
  },
]
