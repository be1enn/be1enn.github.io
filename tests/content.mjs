import assert from "node:assert/strict";
import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch({ channel: "chrome" });
try {
  for (const width of [1280, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(6500);
    await p.goto("http://localhost:4321/#arte");
    const shot = async (name) => {
      await p.waitForTimeout(240);
      await sharp(await p.screenshot())
        .resize(width > 500 ? 640 : 290)
        .png()
        .toFile("qa/small" + width + name + ".png");
    };
    await p.click("#next");
    await shot("wide");
    await p.click(".wall button:visible");
    await p.locator("dialog[open] [data-page]").nth(2).click();
    assert.match(
      await p.getAttribute("dialog[open] .original", "href"),
      /d4-3/,
    );
    await shot("brand");
    await p.keyboard.press("Escape");
    await p.click('[data-open="credits"]');
    await shot("portrait");
    await p.keyboard.press("Escape");
    await p.click('[data-open="archive"]');
    await p.click("#archive details:nth-of-type(2)>summary");
    assert.equal(
      await p.locator("#archive details:nth-of-type(2) h4").count(),
      12,
    );
    await shot("archive");
    await p.keyboard.press("Escape");
    await p.evaluate(async () => {
      const v = document.querySelector("video");
      v.muted = true;
      await v.play();
    });
    await p.waitForFunction(
      () => document.querySelector("video").currentTime > 0.15,
    );
    console.log(
      width,
      await p.evaluate(() => document.querySelector("video").duration),
    );
    await p.click('[data-site="1"]');
    await p.fill("#cli", "sin");
    await p.press("#cli", "Enter");
    assert.ok(await p.locator(".signal").isVisible());
    await p.close();
  }
} finally {
  await browser.close();
}
