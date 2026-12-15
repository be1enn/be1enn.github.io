import { local, book, media, privateFile } from "./collection";
// Solo derivados revisados. Las rutas privadas no forman parte del sitio.
export type Pair = [string, string];
export { records, categories } from "./academic";
export type Print = {
  title: string;
  kind: Pair;
  src: string;
  alt: Pair;
  context: Pair;
  credits: string;
  pages: string[];
  video?: string;
  tools?: string;
  role?: Pair;
  demo?: boolean;
};
const kinds: Record<string, Pair> = {
  poster: ["Carteles", "Posters"],
  identity: ["Marca", "Brand"],
  book: ["Editorial", "Editorial"],
  social: ["Redes", "Social"],
};
function piece(
  title: string,
  kind: string,
  credits: string,
  images: string | string[],
  alt: Pair,
  context: Pair,
): Print {
  const pages =
    typeof images === "string" ? images.split(" ").map(media) : images;
  return {
    title,
    kind: kinds[kind],
    credits,
    src: pages[0],
    pages,
    alt,
    context,
  };
}
export const prints: Print[] = [
  piece(
    "Pósters de Física",
    "poster",
    "CEFUNT",
    "posters",
    [
      "Cartel rojo y negro con tres pósteres de investigación",
      "Red and black composition with three research posters",
    ],
    [
      "Las órbitas doradas enmarcan tres trabajos científicos en la convocatoria del concurso de Física de 2026.",
      "Golden orbits frame three scientific posters in the call for the 2026 physics competition.",
    ],
  ),
  piece(
    "Belén Rengifo",
    "identity",
    "Belén Rengifo",
    book(4),
    [
      "Logotipo sobre marfil y ejes de construcción",
      "Logotype on ivory with construction lines",
    ],
    [
      "Universo, materia, origen y movimiento. Cuatro ideas que se encuentran en una estrella de cuatro puntas. El manual reúne la familia de signos y sus colores.",
      "Universe, matter, origin and motion meet in a four-pointed star. The manual brings together the family of marks and its colours.",
    ],
  ),
  piece(
    "Física computacional",
    "poster",
    "Belén Rengifo — Concepto",
    "computacion",
    [
      "Superficie ondulada en colores espectrales",
      "Undulating surface in spectral colours",
    ],
    [
      "Propuesta conceptual para el VI Workshop Estudiantil de Física Computacional. La forma de la onda organiza la lectura vertical.",
      "Concept for the sixth student workshop on computational physics. A waveform guides the eye down the poster.",
    ],
  ),
  piece(
    "Recetario BR",
    "book",
    "Belén Rengifo — Concepto",
    "receta pasos",
    [
      "Receta de cerdo aderezado en dos páginas",
      "Two-page seasoned pork recipe",
    ],
    [
      "Ingredientes, fotografía y tiempos comparten la primera página. La segunda reserva el ritmo de lectura para la preparación.",
      "The opening page pairs ingredients and timing with a photograph. The second follows the cooking sequence.",
    ],
  ),
  piece(
    "Jemjaf",
    "identity",
    "Jemjaf",
    [...book(33), media("p32")],
    ["Símbolo de nube sobre fondo azul", "Cloud symbol against dark blue"],
    [
      "Selección del manual de identidad. El naranja del símbolo contrasta con una escala de azules.",
      "Identity manual selection. An orange symbol contrasts with a range of blues.",
    ],
  ),
  piece(
    "EC2",
    "social",
    "Jemjaf",
    book(31),
    ["Diagramas sobre papel cuadriculado", "Diagrams on squared paper"],
    [
      "Diez láminas de un carrusel técnico. Los diagramas trazan la ruta de una instancia EC2 hacia internet.",
      "Ten slides from a technical carousel trace the path from an EC2 instance to the internet.",
    ],
  ),
  piece(
    "WSL",
    "social",
    "Jemjaf",
    book(29),
    [
      "Personajes ilustrados que representan distribuciones de Linux",
      "Illustrated characters representing Linux distributions",
    ],
    [
      "Una serie sobre el subsistema de Windows para Linux, con ilustración y secuencias de iconos.",
      "A series on Windows Subsystem for Linux using illustration and icon sequences.",
    ],
  ),
  piece(
    "Student Community Day",
    "book",
    "Jemjaf",
    book(34),
    ["Portada azul con la fecha del evento", "Blue cover with the event date"],
    [
      "Presentación para Student Community Day en Cochabamba.",
      "Presentation for Student Community Day in Cochabamba.",
    ],
  ),
  piece(
    "Matrícula SUV",
    "book",
    "CEFUNT",
    book(15),
    [
      "Portada amarilla del manual de matrícula",
      "Yellow enrolment manual cover",
    ],
    [
      "Diseño de la guía de matrícula de la Universidad Nacional de Trujillo.",
      "Design of the enrolment guide for Universidad Nacional de Trujillo.",
    ],
  ),
  piece(
    "Física teórica",
    "poster",
    "GRACOCC",
    "diplomado",
    [
      "Convocatoria en blanco y celeste",
      "White and sky-blue call for applications",
    ],
    [
      "Una retícula de tres columnas separa requisitos, evaluación y modalidad en la convocatoria del diplomado.",
      "A three-column grid separates requirements, assessment and format in the programme announcement.",
    ],
  ),
  piece(
    "Cosmología y gravitación",
    "poster",
    "GRACOCC",
    "encuentro",
    [
      "Vista de Lima y programa del encuentro",
      "Lima cityscape and meeting programme",
    ],
    [
      "Encuentro internacional de 2025 en Lima. La ciudad ocupa el horizonte bajo la lista de participantes.",
      "The 2025 international meeting in Lima. The city forms a horizon beneath the programme.",
    ],
  ),
  piece(
    "Signos de Belén Rengifo",
    "identity",
    "Belén Rengifo",
    "p0 p1 p2 p3 p54 p60 p5 p6 p7 p8 p9 p10",
    [
      "Familia de signos en positivo y negativo",
      "Family of positive and reversed marks",
    ],
    [
      "Una estrella une los trazos del nombre y del monograma. Recorre las versiones sobre fondo claro y oscuro, las dos paletas y los patrones.",
      "A star joins the strokes of the name and monogram. Explore the light and dark versions, colour palettes and patterns.",
    ],
  ),
  piece(
    "CEFUNTlatada",
    "poster",
    "CEFUNT",
    "p12",
    [
      "Pieza negra, roja y amarilla con un regalo",
      "Black, red and yellow artwork with a gift",
    ],
    [
      "La cinta de un regalo rodea el programa de actividades del centro de estudiantes.",
      "A ribbon wraps around the student centre’s programme of activities.",
    ],
  ),
  piece(
    "GRACOCC",
    "identity",
    "GRACOCC",
    "gracocc p20 p26",
    [
      "Logotipo de GRACOCC y símbolos orbitales",
      "GRACOCC logotype and orbital symbols",
    ],
    [
      "Del logotipo al icono del navegador y al símbolo de los coloquios. Tres escalas para explorar la línea orbital.",
      "From the logotype to the browser icon and the colloquium symbol. Three scales for exploring the orbital line.",
    ],
  ),
  piece(
    "Información cuántica",
    "poster",
    "GRACOCC",
    "p21",
    [
      "Cartel de un curso con fondo cósmico",
      "Course poster with a cosmic background",
    ],
    [
      "La espiral ocupa el centro de la convocatoria del curso de introducción a la información cuántica.",
      "A spiral anchors the course announcement for an introduction to quantum information.",
    ],
  ),
  piece(
    "Coloquios de Física",
    "poster",
    "UNT",
    [media("p40"), ...(local ? [privateFile("p23"), privateFile("p24")] : [])],
    [
      "Convocatoria de los coloquios de física",
      "Announcement of the physics colloquia",
    ],
    [
      "Una composición nocturna conecta el ciclo académico con la arquitectura de la ciudad.",
      "A night scene connects the academic programme to the city’s architecture.",
    ],
  ),
  piece(
    "Quantum Week",
    "poster",
    "UNT",
    [
      media("quantum25"),
      media("quantum"),
      ...(local ? [privateFile("p18"), privateFile("p25")] : []),
    ],
    ["Carteles de Quantum Week UNT", "Quantum Week UNT posters"],
    [
      "Dos ediciones, 2025 y 2026. El nombre del encuentro actúa como eje entre los fondos espaciales y el programa.",
      "Two editions, 2025 and 2026. The event title links the space imagery with the programme.",
    ],
  ),
  ...(local
    ? [
        piece(
          "¿Qué es AWS?",
          "social",
          "Jemjaf",
          book(30),
          [
            "Serie ilustrada sobre servicios en la nube",
            "Illustrated series on cloud services",
          ],
          [
            "Cinco láminas explican la nube a través de objetos cotidianos, mapas e iconos.",
            "Five slides explain the cloud through everyday objects, maps and icons.",
          ],
        ),
        piece(
          "Certificado",
          "book",
          "GRACOCC",
          [privateFile("p28")],
          ["Modelo de certificado", "Certificate template"],
          [
            "Modelo gráfico de certificado. Se muestra solo en la revisión local.",
            "Certificate design. Visible only in the local edition.",
          ],
        ),
        piece(
          "Ciclo Cero",
          "poster",
          "CEFUNT",
          [privateFile("p14")],
          ["Cartel negro y dorado", "Black and gold poster"],
          [
            "Convocatoria de preparación académica para estudiantes de Física.",
            "Academic preparation programme for physics students.",
          ],
        ),
        piece(
          "Workshop de pósteres",
          "poster",
          "CEFUNT",
          [privateFile("p16")],
          [
            "Composición verde y azul del taller",
            "Green and blue workshop composition",
          ],
          [
            "Cartel del taller sobre comunicación visual de la investigación en física.",
            "Poster for the workshop on visual communication in physics research.",
          ],
        ),
        piece(
          "Susana Landau",
          "poster",
          "GRACOCC",
          [privateFile("p22")],
          ["Cartel de charla abierta", "Open lecture poster"],
          [
            "La charla abierta combina retrato, resumen y datos del encuentro sobre un fondo cálido.",
            "The lecture announcement pairs a portrait and abstract with event information on a warm background.",
          ],
        ),
      ]
    : []),
];
export { sites } from "./sites";
export const skills: {
  known: string[];
  learning: string[];
  assisted: string[];
} = {
  known: [
    "Python",
    "MATLAB",
    "Wolfram Mathematica",
    "OriginPro",
    "LaTeX",
    "Git",
    "GitHub",
  ],
  learning: [],
  assisted: [],
};
export const profile = {
  photo: "/media/retrato.webp",
  email: "belenrengifo05@gmail.com",
  links: [
    { name: "LinkedIn", url: "https://www.linkedin.com/in/belen-rengifo/" },
    { name: "GitHub", url: "https://github.com/be1enn" },
    { name: "ORCID", url: "https://orcid.org/0009-0009-0537-2851" },
    { name: "Instagram", url: "https://www.instagram.com/belen.rengifo/" },
  ],
};
