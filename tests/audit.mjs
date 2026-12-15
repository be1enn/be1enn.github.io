import { chromium } from "playwright";
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ reducedMotion: "reduce" });
await p.goto("http://localhost:4321/");
await p.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
const violations = await p.evaluate(async () =>
  (await window.axe.run()).violations.map((v) => [
    v.id,
    v.nodes.slice(0, 4).map((n) => n.target),
  ]),
);
console.log(JSON.stringify(violations));
await b.close();
