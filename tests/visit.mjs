import { chromium } from "playwright";
import sharp from "sharp";
import assert from "node:assert/strict";
import fs from "node:fs";
fs.mkdirSync("qa", { recursive: true });
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
try {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
    [360, 740],
    [768, 1024],
    [1024, 768],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      reducedMotion: width === 360 ? "reduce" : "no-preference",
    });
    p.setDefaultTimeout(6500);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text());
    });
    await p.addInitScript((disable) => {
      if (disable) HTMLCanvasElement.prototype.getContext = () => null;
      window.metrics = { lcp: 0, cls: 0, eventMax: 0 };
      for (const type of ["largest-contentful-paint", "layout-shift", "event"])
        new PerformanceObserver((l) => {
          for (const e of l.getEntries()) {
            if (type === "event") {
              if (e.duration > metrics.eventMax)
                metrics.worst = e.name + " " + e.target?.id;
              metrics.eventMax = Math.max(metrics.eventMax, e.duration);
            } else if (type === "layout-shift") {
              if (!e.hadRecentInput) metrics.cls += e.value;
            } else metrics.lcp = e.startTime;
          }
        }).observe({ type, buffered: true, durationThreshold: 16 });
    }, width === 360);
    await p.goto("http://localhost:4321/");
    await p.addScriptTag({
      path: "node_modules/web-vitals/dist/web-vitals.iife.js",
    });
    await p.evaluate(() =>
      webVitals.onINP((m) => (metrics.inp = m.value), {
        reportAllChanges: true,
      }),
    );
    await p.waitForTimeout(width === 360 ? 350 : 1750);
    assert.equal(
      await p.locator("#motion").getAttribute("aria-pressed"),
      String(width === 360),
    );
    if (width === 1440) {
      console.log(
        "fps",
        await p.evaluate(
          () =>
            new Promise((resolve) => {
              let frames = 0,
                start = performance.now();
              function tick(t) {
                frames++;
                if (t - start > 1200) resolve((frames * 1000) / (t - start));
                else requestAnimationFrame(tick);
              }
              requestAnimationFrame(tick);
            }),
        ),
      );
    }
    for (const id of ["inicio", "arte", "codigo", "fisica", "ana"]) {
      await p
        .locator("#" + id)
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await p.waitForTimeout(290);
      const shot = await p.screenshot({
        path: "qa/" + width + "-" + id + ".png",
      });
      await sharp(shot)
        .resize(width < 500 ? 240 : 620)
        .png()
        .toFile("qa/small" + width + id + ".png");
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + width + id,
      );
    }
    console.log(
      width,
      await p.evaluate(() => [
        metrics,
        Array.from(document.querySelectorAll("section")).map(
          (s) => s.offsetHeight,
        ),
      ]),
    );
    if (width === 1440 || width === 360) {
      if (width === 1440) {
        await p.click("#full");
        await p.waitForFunction(() => !!document.fullscreenElement);
        await p.click("#full");
        await p.waitForFunction(() => !document.fullscreenElement);
      }
      await p.click("#motion");
      await p.click("#motion");
      await p.click("#sound");
      await p.click("#sound");
      await p.click('[data-open="credits"]');
      await p.keyboard.press("Escape");
      if (width === 360) await p.click("#menu");
      await p.click('nav a[href="#arte"]');
      await p.waitForTimeout(1200);
      await p.click("#next");
      await p.click(".wall button:visible");
      await p.keyboard.press("Escape");
      await p.click('[data-filter="Carteles"]');
      await p.click('[data-site="1"]');
      await p.click('[data-screen="2"]');
      await p.fill("#cli", "cos");
      await p.press("#cli", "Enter");
      assert.match(await p.innerText("#log"), /cos/);
      await p.click('[data-open="stack"]');
      await p.keyboard.press("Escape");
      await p.focus("#radius");
      await p.press("#radius", "ArrowRight");
      assert.match(await p.innerText("#period"), /2.6/);
      await p.click('[data-open="archive"]');
      await p.click("#archive details:nth-of-type(2) summary");
      await p.keyboard.press("Escape");
      await p
        .locator("#fisica")
        .evaluate((el) => el.scrollIntoView({ behavior: "instant" }));
      await p.waitForTimeout(450);
      await p.waitForTimeout(650);
      console.log("events", await p.evaluate(() => metrics));
      await p.click("#lang");
      await p.waitForURL(/en.*#fisica/);
      assert.equal(await p.getAttribute("html", "lang"), "en");
    }
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  console.log(errors);
  await browser.close();
}
