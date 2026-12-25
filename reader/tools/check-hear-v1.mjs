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
//   H12 a sound asked for with no signal is asked for again by itself and read from the place asked for; a chapter whose words did not
//       come while the sound went on gets them when they can be had
//   H13 closed and still reading, the chapters pass and the place kept is the right one; after a book's end play begins at its beginning;
//       Verse holds at a chapter's last verse
//   H14 with the screen off the page is not drawn, and when it is on again it stands at the words being read
//   H16 a line held open with nothing coming down it is let go and asked for again; pause stops the asking, and nothing starts after it; a
//       key pressed while no sound is in hand moves from the place asked for; a chapter heard to its end is heard again by play
//   H15 a page left open on a book still being recorded goes on into the chapter that came since
//   H17 where the book is read in Hebrew too the player offers English and Hebrew, and nowhere else; the other reading stands at the same
//       verse and goes on; in Hebrew the player shows the words as the page writes them, right to left, keeps a place of its own, and
//       opens in Hebrew the next time; no line of the reader's own is read into it
//   H10 closed and opened again, the player stands where it stopped, silent; H11 so does the page opened anew, by the place kept on
//       the device, and a whole book can be saved as its one file
//   H9  the pace goes from half to three times, and the reading keeps to it
//   H8  a book still being recorded, a chapter a file, runs on too
//   H7  a line that is not as recorded is read as it stands, in the device's voice, the recording held while it is
//   H6  one chapter runs on into the next with no other file asked for, where the book is one file; a press at another verse goes there and goes on reading; closing it is silence
// Usage: node tools/check-hear-v1.mjs   (about 150 seconds)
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
const index = (whole) => ({ books: [{ id: WORK, title: TITLE, of: whole ? 2 : 4, chapters: [1, 2].map((n) => ({ n, seconds: SECONDS })), ...(whole ? { whole: { seconds: 2 * SECONDS, from: [0, SECONDS] } } : {}) }] });
// a chapter of the check's: three verses, eight seconds each, two phrases of two words
const doc = (n) => ({ verses: [1, 2, 3].map((v, i) => ({ l: `${n}:${v}`, t: i * 8, p: [[i * 8, i * 8 + 4, "", [0, 1]], [i * 8 + 4, i * 8 + 8, "", [2, 3]]] })) });
const net = { sound: true, words: true, chapters: 2, hang: false, held: [] };   // what the check's network gives at this moment
const open = async (there, voice = false, whole = true, hebrew = false) => { Object.assign(net, { sound: true, words: true, chapters: 2, hang: false, held: [] }); const p = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(), errs = [], asked = []; p.on("pageerror", (e) => errs.push(String(e.message)));
  // the device's voice, where the page is to have one, is the check's: it keeps what it was given and is done at once
  await p.addInitScript((has) => { window.__spoke = []; delete window.speechSynthesis; if (has) { window.speechSynthesis = { cancel() {}, speak(u) { window.__spoke.push([u.text, window.__hear.a.paused]); setTimeout(() => u.onend && u.onend(), 150); } }; } }, voice);
  await p.route("**/audio/**", (r) => { const u = new URL(r.request().url()).pathname; asked.push(u.split("/audio/")[1]); if (!there) return r.fulfill({ status: 404, body: "" });
    if (u.endsWith("index.json")) return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(((d) => { d.books[0].chapters.length = net.chapters; return d; })(index(whole))) });
    const m = /(\d+|book)\.(json|webm|ogg)$/u.exec(u); if (!m) return r.fulfill({ status: 404, body: "" }); if (m[2] === "json" ? !net.words : !net.sound) return r.abort(); if (net.hang && m[2] !== "json") { net.held.push(r); return undefined; }
    if (m[2] === "json") return r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(doc(Number(m[1]))) });
    const wav = m[1] === "book" ? BOOK : CHAPTER, g = /bytes=(\d+)-(\d*)/u.exec(r.request().headers().range || ""), s = g ? Number(g[1]) : 0, e = g && g[2] ? Number(g[2]) : wav.length - 1;
    return r.fulfill({ status: g ? 206 : 200, contentType: "audio/wav", body: wav.subarray(s, e + 1), headers: { "accept-ranges": "bytes", ...(g ? { "content-range": `bytes ${s}-${e}/${wav.length}` } : {}) } }); });
  // the Hebrew, where the page is to have one: the same verses, six seconds each, so that a verse stands at a time of its own there
  await p.route("**/audiohebrew/**", (r) => { const u = new URL(r.request().url()).pathname, m = /(\d+|book)\.(json|ogg)$/u.exec(u); if (!hebrew) return r.fulfill({ status: 404, body: "" }); const json = (d) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(d) });
    if (u.endsWith("index.json")) return json(index(true)); if (m && m[2] === "json") return json({ verses: [1, 2, 3].map((v, i) => ({ l: `${Number(m[1])}:${v}`, t: i * 6, p: [[i * 6, i * 6 + 3, "", [0, 1]], [i * 6 + 3, i * 6 + 6, "", [2, 3]]] })) });
    const g = /bytes=(\d+)-(\d*)/u.exec(r.request().headers().range || ""), s = g ? Number(g[1]) : 0, e = g && g[2] ? Number(g[2]) : BOOK.length - 1; return r.fulfill({ status: g ? 206 : 200, contentType: "audio/wav", body: BOOK.subarray(s, e + 1), headers: { "accept-ranges": "bytes", ...(g ? { "content-range": `bytes ${s}-${e}/${BOOK.length}` } : {}) } }); });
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
const at = () => document.querySelector(".hr-at").textContent;
{
  const { p, errs } = await open(true); net.sound = false; await p.click("#hearBook"); await p.waitForTimeout(600); await p.click(".hr-shut"); await p.evaluate(() => [...document.querySelectorAll(".hear-at")].find((x) => x.title === "listen from 1:3").click()); await p.waitForTimeout(500); await p.click(".hr-play"); await p.waitForTimeout(1500);
  const dead = await p.evaluate(() => ({ error: !!window.__hear.a.error, note: document.querySelector(".hr-note").textContent, key: document.querySelector(".hr-play").getAttribute("aria-label") })); net.sound = true; const came = await until(p, () => !window.__hear.a.paused && !window.__hear.a.error && window.__hear.a.currentTime > 16.3, null, 14000), place = await p.evaluate(at);
  net.words = false; await p.evaluate(() => { const a = window.__hear.a; window.__hear.S.ahead = null; a.currentTime = a.duration - 1.5; }); const crossed = await until(p, () => window.__hear.S.cur.n === 2 && !window.__hear.a.paused), bare = await p.evaluate(at); net.words = true; const words = await until(p, () => document.querySelector(".hr-at").textContent.endsWith(" 2:1") || document.querySelector(".hr-at").textContent.endsWith(" 2:2"), null, 12000);
  check("H12 a sound asked for with no signal comes by itself when it can, at the place asked for; so do a chapter's words", dead.error && /Trying again/u.test(dead.note) && dead.key === "Pause" && came && place === `${TITLE} 1:3` && crossed && words && !errs.length, `${JSON.stringify(dead)} · came ${came} at ${place} · crossed ${crossed} still «${bare}», then its words ${words}${errs.length ? ` · ${errs[0]}` : ""}`);
  await p.context().close();
}
{
  const { p, errs } = await open(true); await p.click("#hearBook"); await p.waitForTimeout(700); await p.click(".hr-play"); await until(p, () => !window.__hear.a.paused); await p.evaluate(() => { window.__hear.a.currentTime = 21.5; }); await p.waitForTimeout(500); await p.click(".hr-shut"); await p.evaluate(() => window.__hear.a.play());
  const on = await until(p, () => window.__hear.S.cur.n === 2 && window.__hear.a.currentTime > 3.2); await p.waitForTimeout(400); const kept = await p.evaluate(() => localStorage.getItem(Object.keys(localStorage).find((k) => k.startsWith("heard-at."))));
  await p.click("#hearBook"); await p.evaluate(() => { const a = window.__hear.a; a.currentTime = a.duration - 1; }); const ended = await until(p, () => /end of the book/u.test(document.querySelector(".hr-note").textContent)); await p.click(".hr-play"); const anew = await until(p, () => !window.__hear.a.paused && window.__hear.S.cur.n === 1 && window.__hear.a.currentTime > 0.3), head = await p.evaluate(at);
  await p.evaluate(() => { window.__hear.a.currentTime = 20; }); await until(p, () => document.querySelector(".hr-at").textContent.endsWith(" 1:3")); await p.click('.hr-span button[data-k="verse"]'); await p.waitForTimeout(6000); const verse = await p.evaluate(() => ({ paused: window.__hear.a.paused, t: window.__hear.a.currentTime, n: window.__hear.S.cur.n }));
  check("H13 closed and still reading the place kept is right; after the end play begins the book; Verse holds at a chapter's last verse", on && /^2:[2-6]$/u.test(kept || "") && ended && anew && head === `${TITLE} 1:1` && verse.paused && verse.n === 1 && Math.abs(verse.t - 16) < 0.4 && !errs.length, `closed ${on} kept ${kept} · ended ${ended}, then ${head} · verse ${JSON.stringify(verse)}${errs.length ? ` · ${errs[0]}` : ""}`);
  await p.context().close();
}
{
  const { p, errs } = await open(true); await p.click("#hearBook"); await p.waitForTimeout(700); await p.click(".hr-play"); await until(p, () => !window.__hear.a.paused); const drawn = () => [...document.querySelectorAll("section.seg")].filter((x) => x.querySelector(".he-text .wb")).length;
  await p.evaluate(() => { window.__off = true; Object.defineProperty(document, "hidden", { get: () => window.__off, configurable: true }); }); const before = await p.evaluate(drawn); await p.evaluate(() => { window.__hear.a.currentTime = 21.5; }); const went = await until(p, () => window.__hear.S.cur.n === 2 && window.__hear.a.currentTime > 1), dark = await p.evaluate(drawn);
  await p.evaluate(() => { window.__off = false; document.dispatchEvent(new Event("visibilitychange")); }); await p.waitForTimeout(1200); const lit = await seen(p);
  check("H14 with the screen off nothing is drawn, and with it on again the page stands at the words being read", went && dark === before && lit.on === "2:1" && lit.lit > 0 && lit.sight && !errs.length, `${before} verses drawn, ${dark} after a chapter in the dark · ${JSON.stringify(lit)}${errs.length ? ` · ${errs[0]}` : ""}`);
  await p.context().close();
}
{
  const { p, errs } = await open(false); await p.context().close(); const q = await open(true, false, false); net.chapters = 1; await q.p.reload({ waitUntil: "domcontentloaded" }); await q.p.waitForFunction(() => window.__hear && document.querySelectorAll("section.seg .he-text .wb .g").length > 20, null, { timeout: 60000 }); await q.p.evaluate(() => window.__hear.ready); const had = await q.p.evaluate(() => window.__hear.S.book.list.length);
  await q.p.click("#hearBook"); await q.p.waitForTimeout(700); await q.p.click(".hr-play"); await until(q.p, () => !window.__hear.a.paused); net.chapters = 2; await q.p.evaluate(() => { window.__hear.S.asked = 0; const a = window.__hear.a; a.currentTime = a.duration - 3; }); const next = await until(q.p, () => document.querySelector(".hr-at").textContent.endsWith(" 2:1") && !window.__hear.a.paused);
  check("H15 a page left open on a book still being recorded goes on into the chapter that came since", had === 1 && next && !errs.length && !q.errs.length, `${had} chapter when it opened · went on ${next}${q.errs.length ? ` · ${q.errs[0]}` : ""}`); await q.p.context().close();
}
{
  const { p, errs } = await open(true); net.hang = true; await p.click("#hearBook"); await p.waitForTimeout(500); await p.click(".hr-play"); await p.waitForTimeout(1200); const first = net.held.length, silent = await p.evaluate(() => ({ error: !!window.__hear.a.error, ready: window.__hear.a.readyState }));
  await p.evaluate(() => { document.querySelectorAll(".hr-keys button")[3].click(); }); const moved = await p.evaluate(() => window.__hear.a.currentTime); await p.evaluate(() => { window.__hear.a.currentTime = 9; }); net.hang = false; const came = await until(p, () => !window.__hear.a.paused && window.__hear.a.currentTime > 9.3 && window.__hear.a.readyState > 2, null, 25000), place = await p.evaluate(at);
  net.sound = false; await p.evaluate(() => { window.__hear.a.src = "/audio/none.ogg"; window.__hear.a.play().catch(() => {}); }); await until(p, () => !!window.__hear.a.error); await p.waitForTimeout(300); await p.click(".hr-play"); net.sound = true; await p.evaluate(() => dispatchEvent(new Event("online"))); await p.waitForTimeout(9000); const still = await p.evaluate(() => window.__hear.a.paused && !window.__hear.S.meant);
  await p.click(".hr-play"); await until(p, () => !window.__hear.a.paused && window.__hear.a.readyState > 2); await p.click('.hr-span button[data-k="chapter"]'); await p.evaluate(() => { const a = window.__hear.a; a.currentTime = a.duration - 1; }); const end = await until(p, () => /end of the chapter/u.test(document.querySelector(".hr-note").textContent) && window.__hear.a.paused); await p.click(".hr-play"); const anew = await until(p, () => !window.__hear.a.paused && window.__hear.a.currentTime > 0.4 && window.__hear.a.currentTime < 6);
  check("H16 a line held open with nothing coming is let go and asked for again; pause ends the asking; the place asked for stands; a chapter heard is heard again", first > 0 && !silent.error && Math.abs(moved - (30 - SECONDS)) < 0.6 && came && place === `${TITLE} 2:2` && still && end && anew && !errs.length, `held ${first} ${JSON.stringify(silent)} · +30 s from the beginning stood ${moved} s into the next chapter · came ${came} at ${place} · paused stays so ${still} · chapter's end ${end}, again ${anew}${errs.length ? ` · ${errs[0]}` : ""}`);
  await p.context().close();
}
{
  const none = await open(true); await none.p.click("#hearBook"); await none.p.waitForTimeout(500); const alone = await none.p.evaluate(() => document.querySelector(".hr-lang").getClientRects().length === 0); await none.p.context().close();
  const { p, errs } = await open(true, false, true, true), now = () => p.evaluate(() => { const a = window.__hear.a, say = document.querySelector(".hr-say"), bare = (x) => x.replace(/\s+/gu, ""), sec = [...document.querySelectorAll("section.seg")].find((x) => x.__sec && x.__sec.label === "1:3"), ws = [...sec.querySelectorAll(".he-text .wb")].filter((w) => w.getClientRects().length).map((w) => w.querySelector(":scope > .w")).filter(Boolean).map((w) => w.textContent).join("");
    return { at: document.querySelector(".hr-at").textContent, t: a.currentTime, paused: a.paused, he: /\/audiohebrew\//u.test(a.src), words: bare(ws).length > 5 && bare(ws) === bare(say.textContent), way: getComputedStyle(say).direction, lit: document.querySelectorAll(".heard").length, on: (document.querySelector('.hr-lang [aria-pressed="true"]') || {}).textContent, shows: document.querySelector(".hr-lang").getClientRects().length > 0, save: document.querySelector(".hr-save").download }; });
  await p.click("#hearBook"); await p.waitForTimeout(500); await p.click(".hr-shut"); await p.evaluate(() => [...document.querySelectorAll(".hear-at")].find((x) => x.title === "listen from 1:3").click()); await p.waitForTimeout(500); await p.click(".hr-play"); await until(p, () => window.__hear.a.currentTime > 16.4); const en = await now();
  await p.click('.hr-lang [data-k="he"]'); await until(p, () => /audiohebrew/u.test(window.__hear.a.src) && !window.__hear.a.paused && window.__hear.a.currentTime > 12.4); const he = await now();
  await p.click('.hr-lang [data-k="en"]'); await until(p, () => !/audiohebrew/u.test(window.__hear.a.src) && !window.__hear.a.paused && window.__hear.a.currentTime > 16.2); const back = await now();
  await p.click('.hr-lang [data-k="he"]'); await until(p, () => /audiohebrew/u.test(window.__hear.a.src) && !window.__hear.a.paused && window.__hear.a.currentTime > 12.4); await p.click(".hr-play"); await p.waitForTimeout(300); await p.click('.hr-lang [data-k="en"]'); await p.waitForTimeout(700); const hush = await now(); await p.click('.hr-lang [data-k="he"]'); await p.waitForTimeout(700); await p.click(".hr-shut"); const kept = await p.evaluate(() => Object.fromEntries(Object.entries(localStorage).filter(([k]) => k.startsWith("heard"))));
  await p.reload({ waitUntil: "domcontentloaded" }); await p.waitForFunction(() => window.__hear && document.querySelectorAll("section.seg .he-text .wb .g").length > 20, null, { timeout: 60000 }); await p.evaluate(() => window.__hear.ready); await p.click("#hearBook"); await p.waitForTimeout(1200); const anew = await now(); await p.context().close();
  const v = await open(true, true, true, true); await v.p.click("#hearBook"); await v.p.waitForTimeout(400); await v.p.click('.hr-lang [data-k="he"]'); await v.p.waitForTimeout(400); await v.p.click(".hr-play"); const read = await until(v.p, () => window.__hear.a.currentTime > 4 && !window.__hear.a.paused), spoke = await v.p.evaluate(() => window.__spoke.length); await v.p.context().close();
  const third = `${TITLE} 1:3`, heRight = (x) => x.at === third && x.he && x.words && x.way === "rtl" && x.on === "Hebrew" && x.t >= 11.9 && x.t < 15 && x.save === `${TITLE} (Hebrew).ogg`, enRight = (x) => x.at === third && !x.he && x.way === "ltr" && x.on === "English" && x.t >= 15.9 && x.save === `${TITLE}.ogg`;
  check("H17 English and Hebrew are offered where both are read; the other stands at the same verse and goes on, in the page's own Hebrew; it is kept, with a place of its own", alone && en.shows && enRight(en) && heRight(he) && !he.paused && he.lit > 0 && enRight(back) && !back.paused && enRight(hush) && hush.paused && kept["heard-in"] === "he" && Object.keys(kept).filter((k) => /^heard-at\./u.test(k)).length === 2 && heRight(anew) && anew.paused && read && spoke === 0 && !errs.length && !v.errs.length, `alone ${alone} · ${JSON.stringify({ en, he, back, hush, kept, anew })} · read ${read}, own lines spoken ${spoke}${errs.length ? ` · ${errs[0]}` : ""}`);
}
await b.close(); await srv.close();
console.log(bad ? `\n${bad} FAILED` : "\nall passed"); process.exit(bad ? 1 : 0);
