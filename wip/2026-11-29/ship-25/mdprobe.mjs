// opens a word's card by its address and reports the pills, then for each pill pressed which source cards the listing shows
import { loadPlaywright } from "../s13/reader/tools/playwright-v1.mjs";
const { chromium } = await loadPlaywright();
const [base, book, at, query = ""] = process.argv.slice(2);
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 430, height: 950 } });
const p = await ctx.newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto(`${base}/reader/zone.html?b=${book}${query}#${at}`, { waitUntil: "networkidle", timeout: 120000 });
await p.waitForSelector("#hud .r-pills button", { timeout: 60000 }); await p.waitForTimeout(3000);
const state = () => p.evaluate(() => {
  const L = document.querySelector("#hud > .place-card");
  const vis = (n) => !!n && n.offsetParent !== null;
  const rows = L ? [...L.querySelectorAll(".row")].map((r) => ({ src: (r.querySelector(":scope > .src") || {}).dataset?.src, shown: vis(r), line: (r.querySelector(".line") || r).textContent.trim().slice(0, 70) })) : [];
  const heads = L ? [...L.querySelectorAll("h3")].map((h) => `${h.textContent}${vis(h) ? "" : " (hidden)"}`) : [];
  const pills = [...document.querySelectorAll("#hud .r-pills button")].map((x) => ({ t: x.textContent.trim(), on: x.getAttribute("aria-pressed") === "true" || x.classList.contains("on") }));
  const d = (document.querySelector("#hud .d-slot") || {}).innerText || "";
  return { pills, heads, rows, d: d.replace(/\n+/g, " | ").slice(0, 160) };
});
const say = (s, label) => {
  console.log(`== ${label}`);
  console.log("  pills:", s.pills.map((x) => (x.on ? `[${x.t}]` : x.t)).join(" · "));
  console.log("  heads:", s.heads.join(" / "));
  console.log("  shown:", s.rows.filter((r) => r.shown).map((r) => `${r.src}: ${r.line}`).join("\n         "));
  console.log("  hidden:", s.rows.filter((r) => !r.shown).map((r) => r.src).join(", "));
  console.log("  d-slot:", s.d);
};
const s0 = await state(); say(s0, "at rest");
const n = Math.min(s0.pills.length, Number(process.env.PRESSN || 6));
for (let i = 0; i < n; i++) {
  await p.evaluate((i) => document.querySelectorAll("#hud .r-pills button")[i].click(), i);
  await p.waitForTimeout(1200);
  say(await state(), `pressed pill ${i}: ${s0.pills[i].t}`);
}
console.log("errors:", errs.length, errs.slice(0, 3).join(" || "));
await b.close(); process.exit(0);
