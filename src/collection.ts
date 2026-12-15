// This module is evaluated at build time in Astro, never in the live player.
export const local = false;
export const privateFile = (id: string) => "/owner/" + id + ".webp";
export const media = (id: string) => "/media/" + id + ".webp";
const books: Record<number, [number, string, number[], number[]]> = {
  4: [22, "marca", [1, 4, 6, 14, 15], [21]],
  15: [9, "suv", [1], [2, 3, 4, 5, 6, 7, 8, 9]],
  29: [5, "wsl", [1, 2, 3], []],
  30: [5, "aws", [], [1, 2, 3, 4, 5]],
  31: [10, "ec2", [1, 2, 3], []],
  33: [19, "jemjaf", [1, 10], [3, 18, 19]],
  34: [36, "scd", [1], Array.from({ length: 35 }, (_, i) => i + 2)],
};
export function book(id: number) {
  const [count, prefix, existing, restricted] = books[id];
  return Array.from({ length: count }, (_, i) => i + 1)
    .filter((n) => local || !restricted.includes(n))
    .map((n) => {
      const key = "d" + id + "-" + n;
      return restricted.includes(n)
        ? privateFile(key)
        : media(existing.includes(n) ? prefix + n : key);
    });
}
export const events = [
  ["2023", "I Congreso Trujillano de Gravitación y Cosmología", "p42"],
  ["2024", "International Joint Meeting on Cosmology and Gravitation", "p43"],
  ["2025", "Quantum Week UNT", "quantum25"],
  [
    "2025",
    "2nd International Joint Meeting on Cosmology and Gravitation",
    "p39",
  ],
  ...(local ? [["2025", "2nd IJMCG — Lima", "p41"]] : []),
  ["2025 — 2026", "Introducción a la Información Cuántica", "p44"],
  ["2026", "Quantum Week UNT", "quantum"],
  ["2026", "Coloquios de Física UNT", "p40"],
].map(([date, title, key]) => ({
  date,
  title,
  url: key === "p41" ? privateFile(key) : media(key),
}));
export const photos = [
  { key: "retrato", es: "Retrato profesional", en: "Professional portrait" },
  { key: "p52", es: "Luz de la tarde", en: "Afternoon light" },
  { key: "p51", es: "La ciudad de noche", en: "City at night" },
  { key: "p53", es: "Retrato académico", en: "Academic portrait" },
];
export const signed = [72, 68, 69, 74, 70, 71, 67, 65, 75, 66, 73, 64];

