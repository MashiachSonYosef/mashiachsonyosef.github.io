// Opens a word's card by its address (at rest, or with a query) and prints the bands, the pills, the listing's visible
// rows; then, with PRESS=1, presses each pill and prints the one card it shows. Usage: node cardshot.mjs <base> <book> <c:v:w> [query] [png]
import { loadPlaywright } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13/reader/tools/playwright-v1.mjs";
const { chromium } = await loadPlaywright();
const [base, book, at, query = "", png = ""] = process.argv.slice(2);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 430, height: 950 } });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto(`${base}/reader/zone.html?b=${book}${query}#${at}`, { waitUntil: "networkidle", timeout: 120000 });
await p.waitForFunction(() => document.querySelectorAll("#hud .b-read .r-pills button").length > 0 || !!document.querySelector("#hud .b-read p.kq-role, #hud .b-read .line-unoffered"), null, { timeout: 90000 }); await p.waitForTimeout(3000);
const state = () => p.evaluate(() => {
  const hud = document.getElementById("hud");
  const vis = (n) => !!n && n.getClientRects().length > 0 && getComputedStyle(n).visibility !== "hidden";
  const bands = [...hud.querySelectorAll(".rows .band")].filter(vis).map((bd) => ({ cls: bd.className, label: (bd.querySelector(".r-label") || {}).textContent || "", buttons: [...bd.querySelectorAll("button")].filter(vis).map((x) => (x.getAttribute("aria-pressed") === "true" ? `[${x.textContent.trim()}]` : x.textContent.trim())), ps: [...bd.querySelectorAll(":scope > p")].filter(vis).map((x) => x.textContent.trim().slice(0, 200)) }));
  const L = hud.querySelector(":scope > .place-card");
  const rows = L ? [...L.querySelectorAll(".row")].filter((r) => r.querySelector(":scope > .src") && vis(r)).map((r) => r.textContent.replace(/\s+/g, " ").trim().slice(0, 200)) : [];
  const other = L ? [...L.querySelectorAll("h3, .form-h, .say, p.sub")].filter(vis).map((x) => x.textContent.trim().slice(0, 120)) : [];
  return { title: document.title, head: [...hud.querySelectorAll(":scope > .head")].filter(vis).map((x) => x.textContent.trim().slice(0, 80)), bands, rows, other, credits: L ? [...L.querySelectorAll(".c-credit")].filter(vis).map((x) => x.textContent.trim().slice(0, 120)) : [] };
});
const s0 = await state(); console.log(JSON.stringify(s0, null, 1));
if (process.env.PRESS) {
  const n = await p.evaluate(() => document.querySelectorAll("#hud .b-read .r-pills button").length);
  for (let i = 0; i < n; i++) { await p.evaluate((i) => document.querySelectorAll("#hud .b-read .r-pills button")[i].click(), i); await p.waitForTimeout(900); const s = await state(); const pr = s.bands.find((x) => /b-read/.test(x.cls)); console.log(`pressed ${i + 1}: ${(pr ? pr.buttons : []).find((x) => x.startsWith("[")) || "?"} · cards ${s.rows.length}: ${s.rows.map((r) => r.slice(0, 110)).join(" || ")} · credits ${s.credits.length}`); }
}
if (png) await p.screenshot({ path: png });
console.log(`errors ${errs.length} ${errs.slice(0, 2).join(" || ")}`);
await b.close();
