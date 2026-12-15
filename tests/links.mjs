import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = () => null;
  });
  for (const path of ["/en/#codigo", "/#fisica", "/#arte"]) {
    await page.goto("http://localhost:4321" + path);
    await page.waitForTimeout(500);
    const top = await page
      .locator(path.slice(path.indexOf("#")))
      .evaluate((el) => el.getBoundingClientRect().top);
    console.log(path, top);
    assert(Math.abs(top) < 3);
  }
  await page.tap("#next");
  await page.tap(".wall button:visible");
  assert(await page.locator("dialog[open]").isVisible());
  await page.keyboard.press("Escape");
  await page.tap("#menu");
  await page.tap("nav a[href='#ana']");
  await page.waitForURL("**/#ana");
  await page.tap("[data-open=credits]");
  assert(await page.locator("#credits").isVisible());
} finally {
  await browser.close();
}
