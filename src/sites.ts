import type { Pair } from "./content";
type Site = {
  name: string;
  role: Pair;
  repo?: string;
  url?: string;
  source?: string;
  file?: string;
  code?: string;
  video?: string;
};
export const sites: Site[] = [
  {
    name: "CEFUNT",
    role: [
      "El portal del Centro de Estudiantes de Física de la UNT reúne la malla curricular, los sílabos y las oportunidades académicas.",
      "The UNT Physics Student Centre brings the curriculum, syllabi and academic opportunities together.",
    ],
    repo: "https://github.com/fisica-unt/cefunt-website",
    url: "https://fisica-unt.github.io/cefunt-website/",
    source:
      "https://github.com/fisica-unt/cefunt-website/blob/746825a1ce904cd438d1c9be453ee91b74b4db91/js/script.js#L16-L20",
    file: "js/script.js",
    code: '  const isRealUrl = (url) => url && url !== "#";\n  // Los JSON guardan las rutas internas desde la raíz del sitio.\n  const siteUrl = (url) => /^\\/(?!\\/)/.test(url)\n    ? new URL(url.slice(1), cefuntSiteRoot).href\n    : url;',
    video: "/media/cefunt.mp4",
  },
  {
    name: "GRACOCC",
    role: [
      "El grupo de Gravitación, Cosmología, Campos y Cuerdas comparte sus investigaciones, publicaciones y encuentros científicos.",
      "The Gravitation, Cosmology, Fields and Strings group shares its research, publications and scientific meetings.",
    ],
    repo: "https://github.com/gracocc/website",
    url: "https://gracocc.github.io/website/",
    source:
      "https://github.com/gracocc/website/blob/d7a8ccfdc97686b5137c4c1acdd9744e04678f89/src/pages/index.astro#L13-L14",
    file: "src/pages/index.astro",
    code: "const recent = [...events].filter(item => item.start).sort((a,b) => b.start.localeCompare(a.start)).slice(0,3);\nconst featured = publications.filter(item=>item.featured).slice(0,2);",
  },
  {
    name: "Escuela UNT",
    role: [
      "La Escuela Profesional de Física de la UNT conecta a futuros estudiantes y a la comunidad universitaria con el plan de estudios, la investigación y los servicios académicos.",
      "The UNT School of Physics connects prospective students and the university community with its curriculum, research and academic services.",
    ],
    repo: "https://github.com/fisica-unt/escuela-fisica-website",
    url: "https://fisica-unt.github.io/escuela-fisica-website/",
    source:
      "https://github.com/fisica-unt/escuela-fisica-website/blob/0e33b75d0fc678019fe687f6c0922f098a8fc8d8/src/pages/index.astro#L10-L11",
    file: "src/pages/index.astro",
    code: "const physicsStartYear = 1961;\nconst yearsTeachingPhysics = new Date().getUTCFullYear() - physicsStartYear;",
  },
  {
    name: "Lab",
    role: [
      "Transforma una función en movimiento. Escribe sin, cos o code en la terminal.",
      "Turn a function into motion. Enter sin, cos or code in the terminal.",
    ],
  },
];
