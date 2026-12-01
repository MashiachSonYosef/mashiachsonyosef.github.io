import { loadPlaywright } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13/reader/tools/playwright-v1.mjs";
const { chromium } = await loadPlaywright();
const [base, book, at, query = ""] = process.argv.slice(2);
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 430, height: 950 } })).newPage();
p.on("pageerror", (e) => console.log("PAGEERROR", e.message, e.stack && e.stack.split("\n").slice(0, 3).join(" | ")));
p.on("console", (m) => { if (m.type() === "error") console.log("CONSOLE", m.text().slice(0, 300)); });
await p.goto(`${base}/reader/zone.html?b=${book}${query}#${at}`, { waitUntil: "networkidle", timeout: 120000 });
for (let i = 0; i < 20; i++) { await p.waitForTimeout(1000); const s = await p.evaluate(() => ({ pills: document.querySelectorAll("#hud .b-read .r-pills button").length, wait: !!document.querySelector("#hud .r-wait"), faults: (window.__placeCard || {}).faults, read: (document.querySelector("#hud .b-read") || {}).textContent })); if (s.pills || i === 19) { console.log(JSON.stringify(s).slice(0, 800)); break; } }
await b.close();
