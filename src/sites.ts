type Site = {
  name: string;
  role: string;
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
    role: "Centro de Estudiantes de Física de la UNT. Una guía de cursos, sílabos y oportunidades académicas.",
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
    role: "El grupo de Gravitación, Cosmología, Campos y Cuerdas comparte sus investigaciones, publicaciones y encuentros científicos.",
    repo: "https://github.com/gracocc/website",
    url: "https://gracocc.github.io/website/",
    source:
      "https://github.com/gracocc/website/blob/d7a8ccfdc97686b5137c4c1acdd9744e04678f89/src/pages/index.astro#L13-L14",
    file: "src/pages/index.astro",
    code: "const recent = [...events].filter(item => item.start).sort((a,b) => b.start.localeCompare(a.start)).slice(0,3);\nconst featured = publications.filter(item=>item.featured).slice(0,2);",
  },
  {
    name: "Escuela UNT",
    role: "Escuela Profesional de Física de la UNT. Plan de estudios, investigación y servicios para estudiantes.",
    repo: "https://github.com/fisica-unt/escuela-fisica-website",
    url: "https://fisica-unt.github.io/escuela-fisica-website/",
    source:
      "https://github.com/fisica-unt/escuela-fisica-website/blob/0e33b75d0fc678019fe687f6c0922f098a8fc8d8/src/pages/index.astro#L10-L11",
    file: "src/pages/index.astro",
    code: "const physicsStartYear = 1961;\nconst yearsTeachingPhysics = new Date().getUTCFullYear() - physicsStartYear;",
  },
  {
    name: "Laboratorio",
    role: "Transforma una función en movimiento. Escribe seno, coseno o código en la terminal.",
  },
];
