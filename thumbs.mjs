import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import { join } from "node:path";
for (const dir of [
  "public/media",
  ...(process.argv.includes("--local") ? ["../../work/owner"] : []),
]) {
  const dest = join(dir, "thumbs");
  await mkdir(dest, { recursive: true });
  for (const file of await readdir(dir)) {
    if (!file.endsWith(".webp")) continue;
    const src = join(dir, file),
      out = join(dest, file);
    if (
      (await stat(out).catch(() => null))?.mtimeMs >= (await stat(src)).mtimeMs
    )
      continue;
    await sharp(src)
      .resize({
        width: 180,
        height: 160,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 80 })
      .toFile(out);
  }
}
