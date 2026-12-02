// every word the home page prints with a card: open it, list its pills, flag a UBS pill that is a definition line
import { loadPlaywright } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13/reader/tools/playwright-v1.mjs";
const { chromium } = await loadPlaywright();
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage();
await p.goto(process.argv[2], { waitUntil: "networkidle", timeout: 120000 });
const out = await p.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const ws = [...document.querySelectorAll(".fw[data-k]")]; const res = []; const seen = new Set();
  for (const w of ws) {
    const k = w.dataset.k; if (seen.has(k)) continue; seen.add(k);
    w.click(); await wait(900);
    const card = document.getElementById("wcard");
    const pills = [...card.querySelectorAll(".r-pills button")].map((x) => ({ t: x.textContent.trim(), by: x.dataset.by || x.title || "" }));
    res.push({ k, head: (card.querySelector(".head b") || {}).textContent, pills });
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait(150);
  }
  return res;
});
const DEF = /◄|►|also known as|formerly referred|^(man|woman|town|people|territory|region|city|mountain|river);/u;
let n = 0;
for (const r of out) { const bad = r.pills.filter((x) => DEF.test(x.t)); n += bad.length; if (bad.length) console.log(`${r.head}: ${bad.map((x) => `«${x.t.slice(0, 100)}» [${x.by.slice(0, 40)}]`).join(" | ")}`); }
console.log(`${out.length} words opened · ${out.reduce((a, r) => a + r.pills.length, 0)} pills · ${n} definition-line pills`);
await b.close();
