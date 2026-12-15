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

