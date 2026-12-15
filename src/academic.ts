import { local, signed } from "./collection";
import type { Pair } from "./content";
export const categories: Pair[] = [
  ["Trayectoria", "Timeline"],
  ["Certificados — 12", "Certificates — 12"],
  ["Manuscritos", "Manuscripts"],
  ["Investigación", "Research"],
  ["Eventos y congresos", "Events and conferences"],
  ["Organización", "Organization"],
  ["Fortalezas", "Strengths"],
  ["Computación científica", "Scientific computing"],
];
type Entry = {
  category: number;
  proof?: number;
  title: Pair;
  detail: Pair;
  date: string;
  role?: "attendance" | "organizer" | "author" | "speaker";
  status?: "submitted" | "review" | "accepted" | "published";
  url?: string;
  pdf?: string;
  image?: string;
};
function item(
  category: number,
  date: string,
  title: string,
  english: string,
  es: string,
  en: string,
  extra: Partial<Entry> = {},
): Entry {
  return {
    category,
    date,
    title: [title, english],
    detail: [es, en],
    ...extra,
  };
}
const certificates: Entry[] = [];
let credential = 0;
function event(
  date: string,
  title: string,
  en: string,
  info: Pair,
  roles: NonNullable<Entry["role"]>[],
  poster?: string,
) {
  for (const role of roles)
    certificates.push({
      category: 1,
      proof: local ? signed[credential++] : undefined,
      date,
      title: [title, en],
      detail: info,
      role,
    });
  if (roles.includes("organizer"))
    certificates.push({
      category: 5,
      date,
      title: [title, en],
      detail: info,
      role: "organizer",
    });
  if (poster)
    certificates.push({
      category: 4,
      date,
      title: [title, en],
      detail: info,
      image: "/media/" + poster + ".webp",
    });
}
event(
  "2023-10",
  "NANOday 2023",
  "NANOday 2023",
  ["Seminario internacional — 7 horas", "International seminar — 7 hours"],
  ["attendance"],
);
event(
  "2023-11",
  "I Congreso Trujillano de Gravitación y Cosmología",
  "First Trujillo Congress on Gravitation and Cosmology",
  [
    "UNT — 27 de noviembre al 8 de diciembre",
    "UNT — 27 November to 8 December",
  ],
  ["speaker", "attendance", "organizer"],
);
event(
  "2025-04",
  "Quantum Week UNT",
  "Quantum Week UNT",
  ["UNT — 20 horas académicas", "UNT — 20 academic hours"],
  ["speaker", "attendance", "organizer"],
  "quantum25",
);
event(
  "2025-10",
  "2nd International Joint Meeting on Cosmology and Gravitation",
  "2nd International Joint Meeting on Cosmology and Gravitation",
  ["PUCP, Lima — 14 al 17 de octubre", "PUCP, Lima — 14–17 October"],
  ["organizer"],
  "encuentro",
);
event(
  "2025-12",
  "Introducción a la Información Cuántica",
  "Introduction to Quantum Information",
  [
    "UNT — Diciembre de 2025 a abril de 2026 — 80 horas",
    "UNT — December 2025 to April 2026 — 80 hours",
  ],
  ["attendance", "organizer"],
);
event(
  "2026-04",
  "Quantum Week UNT",
  "Quantum Week UNT",
  [
    "UNT — 13 al 15 de abril — 20 horas académicas",
    "UNT — 13–15 April — 20 academic hours",
  ],
  ["attendance", "organizer"],
  "quantum",
);
export const records: Entry[] = [
  item(
    0,
    "",
    "Ana Belén Ordoñez",
    "Ana Belén Ordoñez",
    "Estudiante de Física en la Universidad Nacional de Trujillo, Perú.",
    "Physics undergraduate at Universidad Nacional de Trujillo, Peru.",
  ),
  item(
    0,
    "2024-10",
    "1st International Joint Meeting on Cosmology and Gravitation",
    "1st International Joint Meeting on Cosmology and Gravitation",
    "Participación como asistente.",
    "Attended the first meeting.",
  ),
  item(
    0,
    "2026",
    "GRACOCC",
    "GRACOCC",
    "Integrante del grupo de investigación en Gravitación, Cosmología, Campos y Cuerdas de la UNT.",
    "Member of the UNT research group on gravitation, cosmology, fields and strings.",
  ),
  item(
    0,
    "2026-04",
    "Información cuántica",
    "Quantum information",
    "Curso aprobado — 80 horas académicas, 5 créditos.",
    "Completed coursework — 80 academic hours, 5 credits.",
  ),
  ...certificates,
  item(
    2,
    "",
    "Future Singularities in Interacting Ricci-Type Holographic Dark Energy",
    "Future Singularities in Interacting Ricci-Type Holographic Dark Energy",
    "Coautora. Manuscrito pendiente de decisión editorial según el CV.",
    "Co-author. Awaiting an editorial decision according to the CV.",
    { status: "submitted" },
  ),
  item(
    3,
    "",
    "Materia y conciencia",
    "Matter and consciousness",
    "Estudio posibles relaciones entre la organización de la materia, las interacciones físicas y la emergencia de la conciencia en sistemas complejos.",
    "I study possible links between the organisation of matter, physical interactions and the emergence of consciousness in complex systems.",
  ),
  item(
    3,
    "",
    "Otras preguntas",
    "Further questions",
    "También me interesan la neurofísica, la teoría del caos y la teoría de la información.",
    "My interests also include neurophysics, chaos theory and information theory.",
  ),
  item(
    4,
    "2026-06",
    "Workshop de Pósteres en Física",
    "Physics Poster Workshop",
    "Actividad registrada en mi trayectoria académica.",
    "Workshop listed in my academic record.",
  ),
  item(
    4,
    "2026-10",
    "Concurso de Pósteres de Física",
    "Physics Poster Competition",
    "Universidad Nacional de Trujillo",
    "Universidad Nacional de Trujillo",
    { image: "/media/posters.webp" },
  ),
  item(
    6,
    "",
    "Modelado y docencia",
    "Modelling and teaching",
    "Modelado matemático, simulación numérica, análisis de datos y tutoría de matemáticas.",
    "Mathematical modelling, numerical simulation, data analysis and mathematics tutoring.",
  ),
  item(
    7,
    "",
    "Programación científica",
    "Scientific programming",
    "Python y MATLAB para simulaciones y resolución numérica de ecuaciones diferenciales. Mathematica para cálculo simbólico, OriginPro para datos y LaTeX para documentación.",
    "Python and MATLAB for simulations and numerical differential equations. Mathematica for symbolic calculations, OriginPro for data and LaTeX for documentation.",
  ),
];
