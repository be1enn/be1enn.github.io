import { book, media, privateFile, local } from "./collection";
const art = (...keys: string[]) =>
  keys.map((k) => (k.startsWith("!") ? privateFile(k.slice(1)) : media(k)));
const extra = (...keys: string[]) => (local ? keys.map(privateFile) : []);
const series = (name: string, images: string[]) => ({ name, images });
export const projects = [
  {
    title: "Belén Rengifo",
    type: "Identidad visual",
    tint: "#790f28",
    intro:
      "Una estrella de cuatro puntas une mis iniciales. De su centro salen las curvas, los ejes y los ritmos que atraviesan esta identidad.",
    cover: "marca1",
    side: ["p9", "marca14"],
    groups: [
      series("Manual de marca", book(4)),
      series(
        "Logotipos y signos",
        art("p0", "p1", "p2", "p3", "p54", "p60", "p5", "p6"),
      ),
      series("Color y patrones", art("p7", "p8", "p9", "p10")),
    ],
  },
  {
    title: "CEFUNT",
    type: "Comunicación estudiantil",
    tint: "#542118",
    intro:
      "Desde una convocatoria hasta una guía de matrícula, cada pieza responde a una pregunta de la comunidad de Física. ¿Qué sucede, cuándo y cómo participo?",
    cover: "posters",
    side: ["suv1", "p12"],
    groups: [
      series("Carteles", [
        ...art("posters"),
        ...extra("p16", "p14"),
        media("p12"),
      ]),
      series("Matrícula SUV", book(15)),
    ],
  },
  {
    title: "GRACOCC",
    type: "Comunicación científica",
    tint: "#12382b",
    intro:
      "Una órbita se convierte en símbolo, atraviesa los carteles y enmarca las conversaciones sobre gravitación, cosmología y teoría cuántica.",
    cover: "p21",
    side: ["p40", "encuentro"],
    groups: [
      series("Encuentros", [
        ...art("p21", "encuentro", "p40", "diplomado"),
        ...extra("p22", "p23", "p24"),
      ]),
      series("Semana cuántica", [
        ...art("quantum25", "quantum"),
        ...extra("p18", "p25"),
      ]),
      series("Identidad", [...art("gracocc", "p20", "p26"), ...extra("p28")]),
    ],
  },
  {
    title: "Jemjaf",
    type: "Marca y divulgación",
    tint: "#463225",
    intro:
      "Una libreta cuadriculada, un personaje y diagramas de ruta ayudan a contar cómo se conectan los servicios en la nube.",
    cover: "ec21",
    side: ["wsl1", "jemjaf1"],
    groups: [
      series("Redes en EC2", book(31)),
      series("Linux en Windows", book(29)),
      ...(local ? [series("Servicios de AWS", book(30))] : []),
      series("Identidad", [...book(33), media("p32")]),
      series("Presentación", book(34)),
    ],
  },
  {
    title: "Conceptos",
    type: "Proyectos conceptuales",
    tint: "#4a1824",
    intro:
      "En el cartel de información cuántica, la órbita enmarca una galaxia. En el de física computacional, una onda de color guía la mirada. El recetario explora el ritmo de la página impresa.",
    cover: "p44",
    side: ["computacion", "receta"],
    groups: [
      series("Información cuántica", art("p44")),
      series("Física computacional", art("computacion")),
      series("Recetario", art("receta", "pasos")),
    ],
  },
];
