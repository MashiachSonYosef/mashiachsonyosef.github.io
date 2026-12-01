// Keeps choices on the device, then opens Genesis at rest and under ?rail=all, and reports what the page reads and
// whether anything kept was deleted or written over. Usage: node kept-probe.mjs <base>
import { loadPlaywright } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13/reader/tools/playwright-v1.mjs";
const { chromium } = await loadPlaywright();
const [base] = process.argv.slice(2);
const KEPT = { "fh.mode": "en", "fh.nums": "on", "fh.blobs": "off", "fh.sources.off": "[\"M4\"]", "fh.at.genesis": "3:5", "fh.kinds": "open@x", "fh.sources.shelve": "license", "fh.masorah": "keep", "scheme": "dark", "fh.signs": "printed", "fh.dict.back": "{\"href\":\"zone.html?b=ruth\",\"label\":\"Ruth 1:1\"}" };
const b = await chromium.launch();
for (const q of ["", "&rail=all"]) {
  const ctx = await b.newContext({ viewport: { width: 430, height: 950 } }); const p = await ctx.newPage();
  await p.goto(`${base}/reader/zone.html?b=genesis`, { waitUntil: "domcontentloaded" });
  await p.evaluate((kv) => { localStorage.clear(); for (const [k, v] of Object.entries(kv)) localStorage.setItem(k, v); }, KEPT);
  await p.goto(`${base}/reader/zone.html?b=genesis${q}`, { waitUntil: "networkidle", timeout: 120000 });
  await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 }); await p.waitForTimeout(3000);
  const s = await p.evaluate((kv) => {
    const after = Object.fromEntries(Object.keys(kv).map((k) => [k, localStorage.getItem(k)]));
    const extra = Object.keys(localStorage).filter((k) => !(k in kv));
    return { mode: document.body.classList.contains("en") || document.documentElement.classList.contains("en") || !!document.querySelector(".mode-en, body.mode-en"), modeAttr: document.body.className.slice(0, 120), sourcesOff: window.__sourcesOff, nums: (document.getElementById("numsPill") || {}).getAttribute?.("aria-pressed"), blob: (document.getElementById("blobPill") || {}).getAttribute?.("aria-pressed"), masorah: window.__masorah, kinds: window.__kinds, firstVerse: (document.querySelector(".vnum.at") || {}).textContent || null, dictBack: !!document.getElementById("dictBack"), changed: Object.entries(after).filter(([k, v]) => v !== kv[k]), extra };
  }, KEPT);
  console.log(`== genesis${q || " (at rest)"}: ${JSON.stringify(s)}`);
  await ctx.close();
}
await b.close();
