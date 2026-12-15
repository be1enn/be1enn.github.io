import { media, privateFile, local } from "./collection";
export const credentials = [
  [
    "2023",
    "Seminario internacional NANOday",
    "9 de octubre. Participé como asistente en siete horas de seminario.",
    [["Asistencia", 72]],
  ],
  [
    "2023",
    "I Congreso Trujillano de Gravitación y Cosmología",
    "Universidad Nacional de Trujillo, del 27 de noviembre al 8 de diciembre. Participé como ponente, organizadora y asistente.",
    [
      ["Ponencia", 68],
      ["Organización", 74],
      ["Asistencia", 69],
    ],
  ],
  [
    "2025",
    "Semana Cuántica UNT",
    "Abril. Veinte horas académicas dedicadas a la física cuántica. Participé en la organización y como ponente y asistente.",
    [
      ["Ponencia", 70],
      ["Organización", 67],
      ["Asistencia", 71],
    ],
  ],
  [
    "2025",
    "II Encuentro Internacional de Cosmología y Gravitación",
    "Organización del encuentro en la PUCP, Lima, del 14 al 17 de octubre.",
    [["Organización", 65]],
  ],
  [
    "2025 — 2026",
    "Introducción a la Información Cuántica",
    "Participé en la organización y aprobé el curso de la UNT. Ochenta horas académicas y cinco créditos, de diciembre a abril.",
    [
      ["Curso aprobado", 75],
      ["Organización", 66],
    ],
  ],
  [
    "2026",
    "Semana Cuántica UNT",
    "Del 13 al 15 de abril. Participé en la organización y asistí a veinte horas académicas.",
    [
      ["Organización", 64],
      ["Asistencia", 73],
    ],
  ],
] as const;
export const moments = [
  {
    year: "2023",
    title: "Gravitación y cosmología",
    text: "En Trujillo participé como ponente, organizadora y asistente en el primer congreso de gravitación y cosmología. En octubre asistí al seminario NANOday.",
    image: "p42",
  },
  {
    year: "2024",
    title: "Un encuentro internacional",
    text: "Asistí al primer Encuentro Internacional de Cosmología y Gravitación.",
    image: "p43",
  },
  {
    year: "2025",
    title: "De Trujillo a Lima",
    text: "Fui ponente y organizadora en la Semana Cuántica de la UNT. En octubre participé en la organización del segundo encuentro de cosmología y gravitación en la PUCP.",
    image: "p39",
  },
  {
    year: "2026",
    title: "Dentro de GRACOCC",
    text: "Me integré al grupo de Gravitación, Cosmología, Campos y Cuerdas de la UNT. También aprobé el curso de Información Cuántica y colaboré en la organización de la Semana Cuántica.",
    image: "quantum",
  },
];
export const meetings = [
  ["2023", "I Congreso Trujillano de Gravitación y Cosmología", "p42"],
  ["2024", "I Encuentro Internacional de Cosmología y Gravitación", "p43"],
  ["2025", "Semana Cuántica UNT", "quantum25"],
  ["2025", "II Encuentro Internacional de Cosmología y Gravitación", "p39"],
  ...(local ? [["2025", "Fotografía del encuentro en Lima", "p41"]] : []),
  ["2025 — 2026", "Introducción a la Información Cuántica", "p44"],
  ["2026", "Semana Cuántica UNT", "quantum"],
  ["2026", "Coloquios de Física UNT", "p40"],
  ["2026", "Concurso de pósteres de Física", "posters"],
].map(([year, name, key]) => ({
  label: year + " — " + name,
  url: key === "p41" ? privateFile(key) : media(key),
}));
export const questions = [
  [
    "Cosmología",
    "¿Cómo cambia el destino del universo al cambiar el modelo de energía oscura?",
    "Expansión y evolución cósmica",
  ],
  [
    "Gravitación",
    "¿Cómo se relacionan la geometría del espacio-tiempo y el movimiento de la materia?",
    "Geometría y física teórica",
  ],
  [
    "Sistemas complejos",
    "¿Cómo surgen propiedades colectivas a partir de interacciones locales?",
    "Caos, información y neurofísica",
  ],
];
