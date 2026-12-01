// Opens a pair's card, presses its written half, and prints the readings band. Usage: node kqshot.mjs <base> <book> <c:v:w> [query]
import { loadPlaywright } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13/reader/tools/playwright-v1.mjs";
const { chromium } = await loadPlaywright();
const [base, book, at, query = ""] = process.argv.slice(2);
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 430, height: 950 } })).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto(`${base}/reader/zone.html?b=${book}${query}#${at}`, { waitUntil: "networkidle", timeout: 120000 });
await p.waitForFunction(() => document.querySelectorAll("#hud .b-read .r-pills button").length > 0, null, { timeout: 90000 }); await p.waitForTimeout(2500);
const read = () => p.evaluate(() => { const hud = document.getElementById("hud"); const vis = (n) => !!n && n.getClientRects().length > 0; const bd = hud.querySelector(".rows .b-read"); return { q: [...hud.querySelectorAll(".b-q button")].map((x) => (x.getAttribute("aria-pressed") === "true" ? `[${x.textContent.trim()}]` : x.textContent.trim())), label: (bd.querySelector(".r-label") || {}).textContent, pills: [...bd.querySelectorAll(".r-pills button")].map((x) => (x.getAttribute("aria-pressed") === "true" ? `[${x.textContent.trim()}]` : x.textContent.trim())), ps: [...bd.querySelectorAll(":scope > p")].filter(vis).map((x) => x.textContent.trim()), slot: [...hud.querySelectorAll(".line-unoffered")].map((x) => x.textContent) }; });
console.log("at rest", JSON.stringify(await read()));
await p.evaluate(() => { const k = [...document.querySelectorAll("#hud .b-q button")].find((x) => /ketiv/u.test(x.textContent)); if (k) k.click(); });
await p.waitForTimeout(3000);
console.log("written pressed", JSON.stringify(await read()));
console.log(`errors ${errs.length} ${errs.slice(0, 2).join(" || ")}`);
await b.close();
