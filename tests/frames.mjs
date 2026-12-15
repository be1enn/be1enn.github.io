import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 900 },
    });
    p.on("pageerror", (e) => console.log(e.message));
    p.setDefaultTimeout(7000);
    await p.goto("http://localhost:4321/", { waitUntil: "domcontentloaded" });
    await p.waitForTimeout(1750);
    for (const key of process.argv.slice(2)) {
      await p.evaluate((key) => {
        document.querySelectorAll("dialog[open]").forEach((d) => d.close());
        const target = document.getElementById(key);
        if (target.tagName === "DIALOG")
          document.querySelector('[data-open="' + key + '"]').click();
        else target.scrollIntoView({ behavior: "instant" });
      }, key);
      await p.waitForTimeout(key === "codigo" ? 2800 : 830);
      await sharp(await p.screenshot())
        .resize(width === 390 ? 260 : 660)
        .png()
        .toFile("qa/small" + width + key + ".png");
    }
    await p.close();
  }
} finally {
  await browser.close();
}
