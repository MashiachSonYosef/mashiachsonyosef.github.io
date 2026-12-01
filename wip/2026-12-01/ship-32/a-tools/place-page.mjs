// Opens the trial page (reader/place.html) at a chapter, presses its second word and reports errors and the card's rows
import { loadPlaywright } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13/reader/tools/playwright-v1.mjs";
const { chromium } = await loadPlaywright();
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 430, height: 950 } })).newPage(); const errs = []; p.on("pageerror", (e) => errs.push(e.message));
await p.goto(`${process.argv[2]}/reader/place.html`, { waitUntil: "networkidle", timeout: 120000 }); await p.waitForTimeout(3000);
const s = await p.evaluate(() => ({ title: document.title, words: document.querySelectorAll("[data-i], .w, button").length, text: document.body.innerText.slice(0, 300) }));
console.log(JSON.stringify(s)); console.log(`errors ${errs.length} ${errs.slice(0, 3).join(" || ")}`); await b.close();
