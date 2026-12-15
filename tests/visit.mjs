import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({ channel: "chrome" });
const base = process.argv[2] || "http://localhost:4321/";
try {
  for (const width of [390, 1440]) {
    const p = await browser.newPage({
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(5500);
    await p.goto(base + "?ver=manual", { waitUntil: "domcontentloaded" });
    const l = (s) => p.locator(s),
      go = (s) => l(s).first().click(),
      esc = () => p.keyboard.press("Escape");
    await l("#piece0[open]").waitFor();
    assert.equal(await l("html").getAttribute("lang"), "es");
    assert.doesNotMatch(await p.content(), /Ana Belén|Ordoñez/i);
    if (!base.includes("4322"))
      assert.doesNotMatch(await p.content(), /\/owner\//);
    await go("#piece0 .advance");
    assert.match(
      await l("#piece0 output").innerText(),
      base.includes("4322") ? /02 . 22/ : /02 . 21/,
    );
    await go("#piece0 .expand");
    await go("#loupe .magnify button:last-of-type");
    assert.match(await l("#loupe output").innerText(), /150/);
    await esc();
    await l("#piece0 [data-part]").nth(1).click();
    assert.match(await l("#piece0 output").innerText(), /01 . 08/);
    await esc();
    const open = (id) =>
      p.evaluate(
        (id) => document.querySelector('[data-open="' + id + '"]').click(),
        id,
      );
    await open("archive");
    for (let i = 0; i < 4; i++) await l("[data-moment]").nth(i).click();
    for (let i = 1; i <= 6; i++) {
      await l("[data-panel]").nth(i).click();
      assert.ok(await l("[data-field]").nth(i).isVisible());
      if (i === 3) {
        await go("[data-congress]");
        await go("#meetings .advance");
        await esc();
      }
      if (i === 4) {
        await go("#archive summary");
        assert.ok(await l("#archive details[open]").count());
      }
    }
    await esc();
    await open("portraits");
    await go(".shot:visible .stillFrame");
    assert.equal(await l(".shot:visible h4").innerText(), "La mirada");
    await p.keyboard.press("ArrowRight");
    assert.equal(await l(".shot:visible h4").innerText(), "La luz");
    await esc();
    await open("credits");
    assert.match(await l("#credits .sun img").getAttribute("src"), /p52/);
    assert.deepEqual(errors, []);
    console.log(base, width, "OK");
    await p.close();
  }
} finally {
  await browser.close();
}
