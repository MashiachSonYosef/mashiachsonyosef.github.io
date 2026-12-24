#!/usr/bin/env node
// RUN: page
// GUARDS: hear-rule-v1-the-voice-says-the-words-the-page-shows
// LEDGER: -
// no frame letter. A check reads the page and writes nothing.
//
// THE BOOK READ ALOUD, held with sound of the check's own (silence of known length, timed over the page's own words), so
// that it asks nothing of the recordings:
//   H1  where no recording answers, no button shows and the page raises no error
//   H2  a button for the book stands first beside the switches, one at each chapter's head and one at each verse; at rest
//       the audio's index is asked for and no sound is
//   H3  a press opens the player silent, and play starts it
//   H4  the words in the player are the lines of the page as they stand, in a verse the check has changed too, and the words
//       being read are marked on the page and in sight above the player
//   H5  a reader who scrolls the page is left where they went, and the place at the player's head is the way back
//   H10 closed and opened again, the player stands where it stopped, silent; H11 so does the page opened anew, by the place kept on
//       the device, and a whole book can be saved as its one file
//   H9  the pace goes from half to three times, and the reading keeps to it
//   H8  a book still being recorded, a chapter a file, runs on too
//   H7  a line that is not as recorded is read as it stands, in the device's voice, the recording held while it is
//   H6  one chapter runs on into the next with no other file asked for, where the book is one file; a press at another verse goes there and goes on reading; closing it is silence
// Usage: node tools/check-hear-v1.mjs   (about 40 seconds)
import { readFileSync, statSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";
let bad = 0; const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? `  ·  ${d}` : ""}`); };
// the shortest work on the shelf with three verses in each of its first two chapters: the page draws it soonest
const wanted = ["1:1", "1:2", "1:3", "2:1", "2:2", "2:3"], fits = (z) => { try { const l = new Map(JSON.parse(gunzipSync(readFileSync(`data/zones/${z}.bin`)).toString("utf8")).sections.map((s) => [s.label, s.words.length])); return wanted.every((x) => l.get(x) > 3); } catch { return false; } };
const WORK = zonesServed("data/zones").sort((x, y) => statSync(`data/zones/${x}.bin`).size - statSync(`data/zones/${y}.bin`).size).find(fits), TITLE = "The Check's Book";
if (!WORK) { console.log("SKIPPED — no work on this shelf has three verses in each of its first two chapters"); process.exit(3); }
const pw = await loadPlaywright(); if (!pw) { console.log("SKIPPED — no browser on this machine"); process.exit(3); }
const srv = await serveTree(new URL("..", import.meta.url).pathname), opts = launchOptions(), b = await pw.chromium.launch({ ...opts, args: [...(opts.args || []), "--autoplay-policy=no-user-gesture-required"] });
const SECONDS = 24, RATE = 8000, sound = (n) => { const w = Buffer.alloc(44 + n * RATE, 128); w.write("RIFF", 0); w.writeUInt32LE(36 + n * RATE, 4); w.write("WAVEfmt ", 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22);
  w.writeUInt32LE(RATE, 24); w.writeUInt32LE(RATE, 28); w.writeUInt16LE(1, 32); w.writeUInt16LE(8, 34); w.write("data", 36); w.writeUInt32LE(n * RATE, 40); return w; }, CHAPTER = sound(SECONDS), BOOK = sound(2 * SECONDS);
const index = (whole) => ({ books: [{ id: WORK, title: TITLE, of: 4, chapters: [1, 2].map((n) => ({ n, seconds: SECONDS })), ...(whole ? { whole: { seconds: 2 * SECONDS, from: [0, SECONDS] } } : {}) }] });
// a chapter of the check's: three verses, eight seconds each, two phrases of two words
const doc = (n) => ({ verses: [1, 2, 3].map((v, i) => ({ l: `${n}:${v}`, t: i * 8, p: [[i * 8, i * 8 + 4, "", [0, 1]], [i * 8 + 4, i * 8 + 8, "", [2, 3]]] })) });
const open = async (there, voice = false, whole = true) => { const p = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(), errs = [], asked = []; p.on("pageerror", (e) => errs.push(String(e.message)));
  // the device's voice, where the page is to have one, is the check's: it keeps what it was given and is done at once
  await p.addInitScript((has) => { window.__spoke = []; delete window.speechSynthesis; if (has) { window.speechSynthesis = { cancel() {}, speak(u) { window.__spoke.push([u.text, window.__hear.a.paused]); setTimeout(() => u.onend && u.onend(), 150); } }; } }, voice);
  await p.route("**/audio/**", (r) => { const u = new URL(r.request().url()).pathname; asked.push(u.split("/audio/")[1]); if (!there) return r.fulfill({ status: 404, body: "" });
    if (u.endsWith("index.json")) return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(index(whole)) });
    const m = /(\d+|book)\.(json|webm|ogg)$/u.exec(u); if (!m) return r.fulfill({ status: 404, body: "" });
    if (m[2] === "json") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(doc(Number(m[1]))) });
    const wav = m[1] === "book" ? BOOK : CHAPTER, g = /bytes=(\d+)-(\d*)/u.exec(r.request().headers().range || ""), s = g ? Number(g[1]) : 0, e = g && g[2] ? Number(g[2]) : wav.length - 1;
    return r.fulfill({ status: g ? 206 : 200, contentType: "audio/wav", body: wav.subarray(s, e + 1), headers: { "accept-ranges": "bytes", ...(g ? { "content-range": `bytes ${s}-${e}/${wav.length}` } : {}) } }); });
  await p.goto(`${srv.base}/zone.html?b=${WORK}`, { waitUntil: "domcontentloaded" }); await p.waitForFunction(() => document.querySelectorAll("section.seg .he-text .wb .g").length > 20, null, { timeout: 60000 }); await p.evaluate(() => window.__hear.ready); await p.waitForTimeout(600); await p.evaluate(() => { window.__files = 0; window.__hear.a.addEventListener("loadstart", () => { window.__files += 1; }); }); return { p, errs, asked }; };
const seen = (p) => p.evaluate(() => { const h = document.getElementById("hear"), w = document.querySelector(".heard"), r = w && w.getBoundingClientRect(), a = window.__hear.a, sec = w && w.closest("section.seg");
  return { paused: a.paused, t: a.currentTime, y: Math.round(scrollY), at: h && h.querySelector(".hr-at").textContent, away: !!h && h.querySelector(".hr-at").classList.contains("away"), lit: document.querySelectorAll(".heard").length, on: sec && sec.__sec ? sec.__sec.label : null, sight: !!r && r.top >= 0 && r.bottom <= h.getBoundingClientRect().top + 2, open: !!h && !h.hidden }; });
const until = (p, f, arg, ms = 15000) => p.waitForFunction(f, arg, { timeout: ms }).then(() => true, () => false);
{
  const { p, errs } = await open(false), n = await p.evaluate(() => [...document.querySelectorAll(".hear-at")].filter((x) => x.getClientRects().length).length);
  check("H1  where no recording answers, no button shows and the page raises no error", !n && !errs.length, `${n} buttons · ${errs.length} errors`); await p.context().close();
}
{
  const { p, errs, asked } = await open(true);
  const h2 = await p.evaluate(() => { const vis = (x) => !!x && !x.hidden, row = document.getElementById("modeRow"), top = document.getElementById("hearBook"), segs = [...document.querySelectorAll("section.seg")].filter((s) => s.__sec && String(s.__sec.label).includes(":") && s.querySelector(".he-text .wb .g"));
    return { first: vis(top) && row.firstElementChild === top, heads: [...document.querySelectorAll(".hear-at")].filter((x) => /chapter \d+$/u.test(x.title)).length, verses: segs.length, with: segs.filter((s) => [...document.querySelectorAll(".hear-at")].some((x) => vis(x) && x.title === `listen from ${s.__sec.label}`)).length }; });
  check("H2  a button for the book first beside the switches, one at each chapter's head and each verse; at rest only the index is asked for", h2.first && h2.heads > 0 && h2.verses > 0 && h2.with === h2.verses && asked.length === 1 && asked[0] === "index.json", `${JSON.stringify(h2)} · asked ${asked.join(", ")}`);
  await p.click("#hearBook"); await p.waitForTimeout(900); const still = await seen(p); await p.click(".hr-play"); const goes = await until(p, () => !window.__hear.a.paused && window.__hear.a.currentTime > 0.6);
  check("H3  a press opens the player silent, and play starts it", still.open && still.paused && still.t < 0.1 && goes, JSON.stringify(still));
  const page = () => p.evaluate(() => { const sec = [...document.querySelectorAll("section.seg")].find((x) => x.__sec && x.__sec.label === "1:1"), plain = (t) => t.toLowerCase().replace(/<[^>]*>/gu, "").replace(/[^a-z]/gu, "").split("").sort().join("");
    const line = [...sec.querySelectorAll(".he-text .wb")].slice(0, 4).map((w) => { const g = w.querySelector(":scope > .g"); if (!g) return ""; const c = g.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return c.textContent.trim() === "[the]" ? "" : c.textContent; }).join(" ");
    return { same: plain(line) === plain(document.querySelector(".hr-say").textContent) && plain(line).length > 3, says: document.querySelector(".hr-say").textContent.trim() }; });
  const before = await page(), lit = await seen(p);
  await p.evaluate(() => { const sec = [...document.querySelectorAll("section.seg")].find((x) => x.__sec && x.__sec.label === "1:1"); for (const w of [...sec.querySelectorAll(".he-text .wb")].slice(0, 4)) { const g = w.querySelector(":scope > .g"); if (g) { g.textContent = "a line the check wrote"; break; } } }); await until(p, () => /the check wrote/u.test(document.querySelector(".hr-say").textContent), null, 4000);
  const after = await page();
  check("H4  the player's words are the page's lines as they stand, one just changed too, and the words read are marked and in sight", before.same && after.same && /the check wrote/u.test(after.says) && lit.lit === 2 && lit.on === "1:1" && lit.sight, `${before.same} «${before.says}» · ${after.same} «${after.says}» · ${JSON.stringify(lit)}`);
  await p.mouse.move(200, 60); await p.mouse.wheel(0, 2600); await until(p, (y) => scrollY > y + 1500, lit.y, 5000); await p.waitForTimeout(700); const gone = await seen(p); await until(p, () => window.__hear.a.currentTime > 9); await p.waitForTimeout(700); const stays = await seen(p); await p.click(".hr-at"); await p.waitForTimeout(1600); const back = await seen(p);
  check("H5  a reader who scrolls is left where they went, and the place at the player's head is the way back", gone.away && stays.away && Math.abs(stays.y - gone.y) < 4 && stays.on !== "1:1" && !back.away && back.sight, `${gone.y} · ${stays.y} at ${stays.at} · back ${back.y} ${back.sight}`);
  await p.evaluate(() => { const a = window.__hear.a; a.currentTime = a.duration - 1.2; }); await p.waitForTimeout(300); const files = await p.evaluate(() => window.__files); const next = await until(p, (T) => document.querySelector(".hr-at").textContent === `${T} 2:1` && !window.__hear.a.paused, TITLE), one = await p.evaluate((n) => window.__files === n, files);
  await p.evaluate(() => [...document.querySelectorAll(".hear-at")].find((x) => x.title === "listen from 1:3").click()); const jump = await until(p, (T) => document.querySelector(".hr-at").textContent === `${T} 1:3` && !window.__hear.a.paused && window.__hear.a.currentTime >= 16, TITLE);
  const kept = await p.evaluate(async () => { const a = window.__hear.a, h = document.getElementById("hear"), top = document.getElementById("hearBook"), at = () => document.querySelector(".hr-at").textContent, wait = (n) => new Promise((r) => setTimeout(r, n));
    a.currentTime = 9.5; await wait(700); document.querySelector(".hr-shut").click(); await wait(200); const was = at(), key = Object.keys(localStorage).find((k) => k.startsWith("heard-at.")), v = key && localStorage.getItem(key); top.click(); await wait(500); const back = { at: at(), t: a.currentTime, quiet: a.paused }; document.querySelector(".hr-play").click(); await wait(600); return { was, v, back, on: !a.paused, open: !h.hidden }; });
  check("H10 closed and opened again, the player stands where it stopped, silent, and play goes on from there; the place is kept on the device", kept.was === kept.back.at && kept.back.t > 9 && kept.back.quiet && kept.on && /^\d+:\d+$/u.test(kept.v || ""), JSON.stringify(kept));
  const paced = await p.evaluate(async () => { const s = document.querySelector(".hr-pace"), a = window.__hear.a, left = () => document.querySelectorAll(".hr-time span")[1].textContent, set = async (v) => { s.value = v; s.onchange(); const t = a.currentTime, n = performance.now(); await new Promise((r) => setTimeout(r, 1200)); return (a.currentTime - t) / ((performance.now() - n) / 1000); };
    const all = [...s.options].map((o) => o.value).join(" "), slow = await set("0.5"), fast = await set("3"); s.value = "1"; s.onchange(); return { all, slow: Number(slow.toFixed(2)), fast: Number(fast.toFixed(2)), left: left() }; });
  check("H9  the pace goes from half to three times, and the reading keeps to it", paced.all === "0.5 0.75 1 1.25 1.5 2 2.5 3" && Math.abs(paced.slow - 0.5) < 0.3 && Math.abs(paced.fast - 3) < 0.9, JSON.stringify(paced));
  await p.click(".hr-shut"); await p.waitForTimeout(300); const shut = await seen(p);
  { const v = await p.evaluate(() => localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith("heard-at.")))); await p.reload({ waitUntil: "domcontentloaded" }); await p.waitForFunction(() => window.__hear && document.querySelectorAll("section.seg .he-text .wb .g").length > 20, null, { timeout: 60000 }); await p.evaluate(() => window.__hear.ready); await p.click("#hearBook"); await p.waitForTimeout(1500);
    const got = await p.evaluate(() => ({ n: window.__hear.S.cur.n, t: window.__hear.a.currentTime, quiet: window.__hear.a.paused, says: document.querySelector(".hr-say").textContent.length, save: (document.querySelector(".hr-save") || {}).download })); const [n, t] = String(v).split(":").map(Number);
    check("H11 the page opened anew stands at the place kept; a whole book can be saved as its one file", got.n === n && Math.abs(got.t - t) < 1.5 && got.quiet && got.save === `${TITLE}.ogg`, `${v} · ${JSON.stringify(got)}`); }
  check("H6  a chapter runs on into the next within the book's one file; a press at a verse goes there and reads on; closing it is silence", next && one && jump && shut.paused && !shut.open && !shut.lit && !errs.length, `next ${next}, in one file ${one} · jump ${jump} · closed ${JSON.stringify(shut)}${errs.length ? ` · ${errs[0]}` : ""}`);
}
{
  // the check's chapter was recorded over no words, so every line of the page is other than recorded
  const { p, errs } = await open(true, true); await p.click("#hearBook"); await p.waitForTimeout(900); await p.click(".hr-play"); await until(p, () => window.__spoke.length > 1);
  const got = await p.evaluate(() => ({ spoke: window.__spoke.slice(0, 2), says: document.querySelector(".hr-say").textContent.replace(/\s+/gu, " ").trim() }));
  check("H7  a line that is not as recorded is read as it stands, in the device's voice, the recording held while it is", got.spoke.length === 2 && got.spoke.every((x) => x[0] && x[1]) && !errs.length, JSON.stringify(got));
  await p.context().close();
}
{
  const { p, errs } = await open(true, false, false); await p.click("#hearBook"); await p.waitForTimeout(900); await p.click(".hr-play"); await until(p, () => !window.__hear.a.paused); await p.evaluate(() => { const a = window.__hear.a; a.currentTime = a.duration - 3; });
  const next = await until(p, (T) => document.querySelector(".hr-at").textContent === `${T} 2:1` && !window.__hear.a.paused && window.__hear.a.currentTime > 0.4, TITLE);
  check("H8  a book still being recorded, a chapter a file, runs on too", next && !errs.length, `${await p.evaluate(() => document.querySelector(".hr-at").textContent)}${errs.length ? ` · ${errs[0]}` : ""}`); await p.context().close();
}
await b.close(); await srv.close();
console.log(bad ? `\n${bad} FAILED` : "\nall passed"); process.exit(bad ? 1 : 0);
