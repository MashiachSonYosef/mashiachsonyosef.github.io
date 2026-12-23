// the run card of one place as the page draws it (NOT RUN by the planner: no browser runs were allowed)
// from the reader folder:  node <this> ezra 2:21 2        prints every pill of the joined rung, its record, credit and legend, and saves a picture
import { pathToFileURL } from "node:url"; import { resolve } from "node:path";
const at = (f) => import(pathToFileURL(resolve("tools", f)).href);
const { loadPlaywright, launchOptions } = await at("playwright-v1.mjs"); const { serveTree } = await at("serve-tree-v1.mjs");
const [book = "ezra", ref = "2:21", first = "2"] = process.argv.slice(2);
const tree = await serveTree(process.cwd()), pw = await loadPlaywright(), b = await pw.chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 } }); const errors = []; p.on("pageerror", (e) => errors.push(e.message));
await p.goto(`${tree.base}/zone.html?b=${book}&card=spelling#${ref}:${first}`, { waitUntil: "networkidle" });
await p.waitForSelector("#hud .r-pills button", { timeout: 30000 }); await p.waitForTimeout(800);
const key = await p.evaluate(([ref, first]) => { const s = window.__spanStore; const j = [...document.querySelectorAll(".wjoin")].find((x) => x.__run && x.__run.span && x.__run.span.ref === ref && x.__run.span.first === Number(first)); return j ? j.__run.spanKey : JSON.stringify(s); }, [ref, first]);
await p.evaluate((key) => { const r = [...document.querySelectorAll("#hud .b-chain .s-pills button, #hud .b-cut .s-pills button")].find((x) => x.textContent.trim() === key); if (r) r.click(); }, key);
await p.waitForTimeout(1200);
const n = await p.evaluate(() => document.querySelectorAll("#hud .r-pills button").length); const out = [];
for (let i = 0; i < n; i += 1) { await p.evaluate((i) => document.querySelectorAll("#hud .r-pills button")[i].click(), i); await p.waitForTimeout(250);
  out.push(await p.evaluate((i) => { const h = document.getElementById("hud"), t = (q) => ((h.querySelector(q) || {}).textContent || "").trim(); const x = h.querySelectorAll(".r-pills button")[i]; return { pill: x.textContent, by: x.dataset.by, record: t(".d-text"), credit: t(".d-foot .att"), more: t(".d-more"), also: t(".d-also"), body: t(".d-body").slice(0, 1600) }; }, i)); }
console.log(JSON.stringify({ key, spanLine: await p.evaluate((k) => window.__spanLine(k), key), folded: await p.evaluate(() => window.__spanRow && window.__spanRow("6bc7ff1ddb66d2cc")), out, errors }, null, 1));
await p.screenshot({ path: "build/span-card.png" }); await b.close(); await tree.close();
