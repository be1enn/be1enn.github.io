import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage();
page.on("pageerror", console.error);
page.on("console", (m) => {
  if (m.type() === "error") console.log(m.text());
});
for (const width of [1440, 390]) {
  await page.setViewportSize({ width, height: width === 390 ? 844 : 900 });
  await page.goto("http://localhost:4321/");
  await page.waitForTimeout(2200);
  for (const p of [0, 0.5, 1]) {
    await page.evaluate(
      (p) => scrollTo({ top: innerHeight * p, behavior: "instant" }),
      p,
    );
    await page.waitForTimeout(300);
    await sharp(await page.screenshot())
      .resize(width === 390 ? 280 : 750)
      .png()
      .toFile("../../work/" + width + "-" + p + ".png");
  }
}
await browser.close();
