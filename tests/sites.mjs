import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1440, 360, 390, 768, 1024]) {
    const p = await browser.newPage({
      viewport: {
        width,
        height:
          width === 360
            ? 740
            : width === 768
              ? 1024
              : width === 1024
                ? 768
                : 850,
      },
      reducedMotion: width === 1440 ? "no-preference" : "reduce",
    });
    p.setDefaultTimeout(14000);
    p.on("pageerror", (e) => console.log(e.message));
    p.on("requestfailed", (r) => {
      if (r.resourceType() === "document") console.log(r.url(), r.failure());
    });
    await p.goto("http://localhost:4321/#codigo", {
      waitUntil: "domcontentloaded",
    });
    await p.waitForTimeout(1100);
    assert.equal(await p.locator("#cursor").count(), 0);
    const shot = async (name) => {
      await p.waitForTimeout(450);
      await sharp(await p.screenshot())
        .resize(width > 500 ? 670 : 280)
        .png()
        .toFile("qa/small" + width + name + ".png");
    };
    for (const i of width > 390 && width < 1440 ? [0] : [0, 1, 2]) {
      await p.click('[data-site="' + i + '"]');
      const url = await p
        .locator(".site:visible a")
        .first()
        .getAttribute("href");
      await p.waitForFunction(
        (url) => document.querySelector("#live iframe").src === url,
        url,
      );
      const inner = p.frameLocator("#live iframe");
      await inner.locator("h1").first().waitFor({ state: "attached" });
      await p.locator("#loading").waitFor({ state: "hidden" });
      await inner.locator("h1").first().waitFor({ state: "visible" });
      await p.waitForTimeout(600);
      for (const [j, size] of [1440, 768, 390].entries()) {
        await p.click('[data-screen="' + j + '"]');
        const fw = await inner.locator("body").evaluate(() => innerWidth);
        assert.equal(fw, size);
        await shot("web" + i + j);
      }
      await p.click("#zoom");
      await shot("zoom" + i);
      await p.click("#zoom");
      await p.click('[data-open="source' + i + '"]');
      assert.ok((await p.innerText("dialog[open] pre")).length > 30);
      await p.keyboard.press("Escape");
      console.log(width, url);
    }
    await p.close();
  }
} finally {
  await browser.close();
}
