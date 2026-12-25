#!/usr/bin/env node
// RUN: page
// GUARDS: lines-rule-v2-a-words-hebrew-its-transliteration-and-its-english-each-on-or-off-and-the-hebrew-stays-as-the-reader-left-it, transliteration-rule-v1-a-words-transliteration-is-steps-own-at-its-place-laid-only-where-steps-letters-are-the-words
// LEDGER: -
// no frame letter. A check reads the page and judges it; it is not the
// ledger for one.
//
// THE THREE LINES OF A WORD (the owner, 12 December 2026: «make all 3
// toggleable: hebrew on/off, english on/off, transliteration on/off, but
// default to hebrew english each time you open the website so no cache
// because i dont want people stuck on a stupid UI. that way you can read raw
// english too»; «if hebrew is off dont even allow right to left as a selection
// just "grey it out"/unclickable»; «add it to the bar at the bottom
// somehow»). The transliteration is STEP's own, at the word's place
// (tools/bake-transliteration-v1.mjs).
//
//   T1  the record is of this tree: it names this work's zone by the sha256 it
//       has now, STEP's commit and file, and its counts are its entries
//   L1  a fresh visit: the Hebrew and the English on, the transliteration off,
//       no transliteration drawn and its file not asked for; the three stand as
//       checkboxes in one box, in the row, on the bar and in the bar's Menu
//       (the owner, 13 December 2026: «i think we should just make it 1 button
//       with all 3 listed and a checkbox next to them, 3 separate toggles is
//       hard to understand»)
//   L2  the transliteration on: its file asked for once, and every word the
//       page has built wears the record's string for its place, the words the
//       record leaves without one an empty line
//   L3  the Hebrew off: the words run left to right, the English reader's pill
//       pressed and not pressable, no letter and no scribes' mark shown; a press
//       on a word's English opens its card; the Hebrew on again gives back the
//       reader that stood before, its pill pressable
//   L4  one line at least stays on: the last one on cannot be pressed off
//   L5  the Hebrew stays as it was left (the owner, 25 December 2026: «i would
//       hard cache the hebrew toggle on or off. its still messing up the page
//       location»): turned off, the page opened again never shows a letter,
//       from its first verse on, and turned on again it opens on it; the other
//       two are not kept, and ?he=off&tr=on asks for a visit of its own, not
//       kept either
//   L6  the reset pill puts the three lines back
//   L8  every card carries STEP's transliteration under its Hebrew, whatever
//       the three lines show (the owner, 13 December 2026: «id add
//       transliteration to the top of every card right under hebrew when
//       opened too, so any of the 3 runners can be off but the card still
//       shows it»): a card opened at rest wears the record's string for its
//       word, its file asked for when the card opened and not before; a card
//       opened from the English alone, the Hebrew and the transliteration off,
//       wears it too
//   L9  the Hebrew off, the numbers on: every card's number hangs at the same
//       place, just under its card's foot at its left corner, clear of its
//       English (the owner, the same day: «the card numbering is slightly all
//       over the place»)
//   L7  no page errors
//
// The book is the first served zone, never named here (check-scope-derived
// S1).
//
// Usage: node tools/check-lines-of-a-word-v1.mjs [url]
import { readFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { defaultZoneUrl, zoneIdOf } from "./zones-on-disk-v1.mjs";
import { TRANSLIT_RULE_ID, TRANSLIT_SCHEMA, STEP_COMMIT, STEP_FILES, translitPath, readTranslit } from "./bake-transliteration-v1.mjs";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const READER = join(dirname(fileURLToPath(import.meta.url)), "..");
const URL0 = defaultZoneUrl(/^https?:/u.test(process.argv[2] || "") ? process.argv[2] : "");
const BASE = URL0.split("?")[0];
const BOOK = zoneIdOf(URL0);

// T1
const rec = readTranslit(translitPath(READER, BOOK));
const zpath = join(READER, "data", "zones", `${BOOK}.bin`);
const zsha = existsSync(zpath) ? createHash("sha256").update(readFileSync(zpath)).digest("hex") : "";
const zone = existsSync(zpath) ? JSON.parse(gunzipSync(readFileSync(zpath)).toString("utf8")) : null;
const laidIn = rec ? rec.sections.reduce((a, [, xs]) => a + xs.filter((x) => typeof x === "string").length, 0) : 0;
const sameShape = !!(rec && zone && rec.sections.length === zone.sections.length && rec.sections.every(([l, xs], i) => l === String(zone.sections[i].label) && xs.length === (zone.sections[i].words || []).length));
check("T1  the record is of this tree: this zone by its sha256 now, STEP's commit and file, its counts its entries",
  !!rec && rec.schema_version === TRANSLIT_SCHEMA && rec.rule_id === TRANSLIT_RULE_ID && rec.work === BOOK && rec.read_off && rec.read_off.sha256 === zsha
    && rec.source && rec.source.commit === STEP_COMMIT && Array.isArray(rec.source.files) && rec.source.files.length === STEP_FILES.length && rec.counts && rec.counts.laid === laidIn && sameShape,
  rec ? `${BOOK}: zone ${rec.read_off && rec.read_off.sha256 === zsha ? "as named" : "NOT AS NAMED"} · STEP ${String(rec.source && rec.source.commit).slice(0, 10)} · ${laidIn} of ${rec.counts && rec.counts.words} words laid · ${sameShape ? "every section and entry the zone's" : "SECTIONS OR ENTRIES NOT THE ZONE'S"}` : `no record for ${BOOK}`);

const pw = await loadPlaywright();
const b = await pw.chromium.launch(launchOptions());
const errors = [];
const visit = async (query = "") => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  await ctx.addInitScript(() => { try { if (!sessionStorage.getItem("check")) { localStorage.clear(); sessionStorage.setItem("check", "1"); } } catch { /* a fresh reader */ } });
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  let asked = 0;
  p.on("request", (r) => { if (r.url().includes(`/data/transliteration/${BOOK}.json.gz`)) asked += 1; });
  await p.goto(`${BASE}?b=${BOOK}${query}`, { waitUntil: "networkidle" });
  await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 });
  await p.waitForTimeout(1200);
  return { ctx, p, asked: () => asked };
};
const said = (p) => p.evaluate(() => {
  const pill = (id) => { const x = document.getElementById(id); return x ? { on: (x.getAttribute("aria-checked") ?? x.getAttribute("aria-pressed")) === "true", disabled: x.disabled, inRow: !!x.closest("#modeRow"), box: x.getAttribute("role") === "checkbox" && !!x.closest("#modeRow #lineBox") } : null; };
  const shown = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
  const words = [...document.querySelectorAll("section.seg .he-text .wb:not(.mark)")];
  return { lines: window.__lines, en: document.body.classList.contains("en"), he: pill("lineHe"), tr: pill("lineTr"), eng: pill("lineEn"), reader: pill("modeEn"),
    trDrawn: document.querySelectorAll("section.seg .he-text .wb > .tr").length, trShown: words.filter((w) => shown(w.querySelector(":scope > .tr"))).length,
    letters: words.filter((w) => shown(w.querySelector(":scope > .w"))).length, marks: [...document.querySelectorAll("section.seg .he-text .wb.mark:not(.mark-off):not([data-mark=\"EMPTY_VERSE\"])")].filter(shown).length,
    english: words.filter((w) => shown(w.querySelector(":scope > .g"))).length, words: words.length,
    menu: [...document.querySelectorAll("#menuPick .menu-lines button[role=checkbox]")].map((x) => x.dataset.for).filter((x) => /^line/.test(x || "")),
    bar: [...document.querySelectorAll("#navLines button[role=checkbox]")].map((x) => x.dataset.for).filter((x) => /^line/.test(x || "")),
    kept: Object.keys(localStorage).filter((k) => /line|translit|\.he$|\.tr$/u.test(k)) };
});

// L1
const v1 = await visit();
// the bar stands once the page is read past its head; its Menu opened from it
await v1.p.evaluate(() => window.scrollTo(0, 3000)); await v1.p.waitForTimeout(700);
await v1.p.click("#navMenu", { timeout: 5000 }).catch(() => {}); await v1.p.waitForTimeout(400);
const s1 = await said(v1.p);
const three = ["lineHe", "lineTr", "lineEn"];
check("L1  a fresh visit: the Hebrew and the English on, the transliteration off and not asked for; the three as checkboxes in one box, in the row, on the bar and in the Menu",
  !!s1.lines && s1.lines.he && s1.lines.en && !s1.lines.tr && s1.he && s1.he.on && s1.he.inRow && s1.eng && s1.eng.on && s1.tr && !s1.tr.on && s1.trDrawn === 0 && v1.asked() === 0 && !s1.en
    && [s1.he, s1.tr, s1.eng].every((x) => x.box) && three.every((id) => s1.menu.includes(id)) && three.every((id) => s1.bar.includes(id)),
  `lines ${JSON.stringify(s1.lines)} · ${s1.trDrawn} transliterations drawn · file asked ${v1.asked()} time(s) · the row's box holds ${[s1.he, s1.tr, s1.eng].filter((x) => x && x.box).length} of the three as checkboxes, the bar ${three.filter((id) => s1.bar.includes(id)).length}, the Menu ${three.filter((id) => s1.menu.includes(id)).length}`);
await v1.p.keyboard.press("Escape");
await v1.p.click("#navMenu", { timeout: 3000 }).catch(() => {});
await v1.p.evaluate(() => { const m = document.getElementById("menuPick"); if (m && !m.hidden) document.getElementById("navMenu").click(); window.scrollTo(0, 0); }); await v1.p.waitForTimeout(400);

// L2
await v1.p.click("#lineTr");
await v1.p.waitForFunction(() => document.querySelectorAll("section.seg .he-text .wb > .tr").length > 0, null, { timeout: 30000 }).catch(() => {});
await v1.p.waitForTimeout(600);
const drawn = await v1.p.evaluate(() => [...document.querySelectorAll("section.seg .he-text .wb:not(.mark)")].filter((w) => w.__entry != null)
  .map((w) => [String(w.closest("section.seg").__sec.label), w.__entry, (w.querySelector(":scope > .tr") || {}).textContent ?? null, !!(w.querySelector(":scope > .tr.bare"))]));
const byLabel = new Map(rec ? rec.sections : []);
const wrong = drawn.filter(([l, e, t, bare]) => { const want = (byLabel.get(l) || [])[e] ?? null; return want === null ? !(bare && t === " ") : t !== want; });
const s2 = await said(v1.p);
check("L2  the transliteration on: its file asked for once, every built word wears the record's string for its place, a word without one an empty line",
  v1.asked() === 1 && drawn.length > 0 && !wrong.length && s2.trShown === s2.words,
  `${drawn.length} words built · ${drawn.filter((x) => !x[3]).length} with STEP's transliteration · file asked ${v1.asked()} time(s)${wrong.length ? ` · WRONG at ${wrong.slice(0, 3).map(([l, e, t]) => `${l} entry ${e}: «${t}»`).join("; ")}` : ""}`);

// L3
await v1.p.click("#lineHe");
await v1.p.waitForTimeout(1200);
const s3 = await said(v1.p);
const card = await v1.p.evaluate(async () => {
  const g = [...document.querySelectorAll("section.seg .he-text .wb:not(.mark) > .g:not(.bare)")][0];
  if (!g) return null;
  const want = g.parentNode;
  g.click(); await new Promise((r) => setTimeout(r, 1500));
  const h = document.getElementById("hud");
  return { open: !h.hidden, head: ((h.querySelector(".wn") || {}).textContent || "").trim(), active: want.classList.contains("active") || !!want.querySelector(".on") };
});
await v1.p.keyboard.press("Escape"); await v1.p.waitForTimeout(300);
await v1.p.click("#lineHe"); await v1.p.waitForTimeout(1200);
const s3b = await said(v1.p);
check("L3  the Hebrew off: left to right, the English reader pressed and not pressable, no letter or mark shown, a press on the English opens its card; on again, the reader before",
  !s3.lines.he && s3.en && s3.reader && s3.reader.on && s3.reader.disabled && s3.letters === 0 && s3.marks === 0 && s3.english > 0 && !!card && card.open && card.active
    && s3b.lines.he && !s3b.en && s3b.reader && !s3b.reader.disabled && s3b.letters > 0,
  `off: ${s3.en ? "left to right" : "RIGHT TO LEFT"}, the reader's pill ${s3.reader && s3.reader.disabled ? "greyed" : "PRESSABLE"}, ${s3.letters} words' letters and ${s3.marks} marks shown · a press on the English: ${card ? (card.open ? `the card «${card.head}»` : "NO CARD") : "no English to press"} · on again: ${s3b.en ? "LEFT TO RIGHT" : "right to left"}, ${s3b.letters} words' letters`);

// L4
await v1.p.click("#lineEn"); await v1.p.waitForTimeout(500);
await v1.p.click("#lineHe"); await v1.p.waitForTimeout(800);
const s4 = await said(v1.p);
const stuck = await v1.p.evaluate(() => { const x = document.getElementById("lineTr"); x.click(); return { disabled: x.disabled, tr: window.__lines.tr }; });
check("L4  one line at least stays on: the last one on cannot be pressed off",
  !s4.lines.he && !s4.lines.en && s4.lines.tr && stuck.disabled && stuck.tr && s4.trShown > 0,
  `with only the transliteration on, its pill is ${stuck.disabled ? "not pressable" : "PRESSABLE"} and it stays ${stuck.tr ? "on" : "OFF"}`);

// L6 (before the visit closes): the reset pill puts the three back
await v1.p.click("#resetPill").catch(() => {}); await v1.p.waitForTimeout(1500);
const s6 = await said(v1.p);
check("L6  the reset pill puts the three lines back: the Hebrew and the English on, the transliteration off, right to left",
  s6.lines.he && s6.lines.en && !s6.lines.tr && !s6.en && s6.trShown === 0,
  `lines ${JSON.stringify(s6.lines)} · ${s6.en ? "LEFT TO RIGHT" : "right to left"}`);

// L5: nothing kept, on this device's next visit; and the address asks for its own visit alone
await v1.p.click("#lineTr"); await v1.p.waitForTimeout(800);
await v1.p.click("#lineHe"); await v1.p.waitForTimeout(800);
// every frame of the page's opening is asked whether a letter shows on it
await v1.p.addInitScript(() => { window.__letters = 0; const look = () => { if ([...document.querySelectorAll("section.seg .he-text .wb:not(.mark) > .w")].slice(0, 40).some((w) => w.getClientRects().length && getComputedStyle(w).visibility !== "hidden")) window.__letters += 1; requestAnimationFrame(look); }; requestAnimationFrame(look); });
const again = async () => { await v1.p.reload({ waitUntil: "networkidle" }); await v1.p.waitForSelector("section.seg .he-text .wb"); await v1.p.waitForTimeout(1000); return { ...(await said(v1.p)), flashed: await v1.p.evaluate(() => window.__letters) }; };
const s5 = await again();
await v1.p.click("#lineHe"); await v1.p.waitForTimeout(800);
const s5on = await again();
await v1.ctx.close();
const v5 = await visit("&he=off&tr=on");
await v5.p.waitForFunction(() => document.querySelectorAll("section.seg .he-text .wb > .tr").length > 0, null, { timeout: 30000 }).catch(() => {});
const s5b = await said(v5.p);
await v5.p.goto(`${BASE}?b=${BOOK}`, { waitUntil: "networkidle" }); await v5.p.waitForSelector("section.seg .he-text .wb"); await v5.p.waitForTimeout(1000);
const s5c = await said(v5.p);
await v5.ctx.close();
check("L5  the Hebrew stays as it was left: off, opened again with no letter in any frame; on, opened again on it; the other two not kept; ?he=off&tr=on asks for a visit of its own, not kept",
  !s5.lines.he && s5.lines.en && !s5.lines.tr && s5.en && s5.letters === 0 && s5.flashed === 0 && s5on.lines.he && !s5on.en && s5on.letters > 0 && s5.kept.join() === "fh.he" && !s5b.lines.he && s5b.lines.tr && s5b.en && s5b.trShown > 0 && s5c.lines.he && !s5c.lines.tr && !s5c.en,
  `left off: ${JSON.stringify(s5.lines)}, letters in ${s5.flashed} frame(s) · left on: ${JSON.stringify(s5on.lines)} · kept ${s5.kept.join(", ") || "NOTHING"} · ?he=off&tr=on: ${JSON.stringify(s5b.lines)}, ${s5b.en ? "left to right" : "RIGHT TO LEFT"} · after it: ${JSON.stringify(s5c.lines)}`);

// L8: the card's own transliteration, under its Hebrew, whatever the lines show
const v8 = await visit();
const headOf = (p, how) => p.evaluate(async (by) => {
  const wb = [...document.querySelectorAll("section.seg .he-text .wb:not(.mark)")].find((w) => w.__entry != null && !(w.__regionEls || []).length && w.querySelector(":scope > .g:not(.bare)"));
  if (!wb) return null;
  (by === "english" ? wb.querySelector(":scope > .g") : wb.querySelector(":scope > .w")).click();
  for (let i = 0; i < 40; i += 1) { const t = document.querySelector("#hud .head .tr-head"); if (t && t.textContent.trim()) break; await new Promise((r) => setTimeout(r, 150)); }
  const h = document.getElementById("hud"), b = h.querySelector(".head > b"), t = h.querySelector(".head > .tr-head");
  const B = b && b.getBoundingClientRect(), T = t && t.getBoundingClientRect();
  return { open: !h.hidden, label: String(wb.closest("section.seg").__sec.label), entry: wb.__entry, text: t ? t.textContent : null,
    under: !!(B && T && T.top >= B.top + B.height / 2 && Math.abs((T.left + T.width / 2) - (B.left + B.width / 2)) < 2), silver: t ? getComputedStyle(t).color : null };
}, how);
const askedBefore = v8.asked();
const c8 = await headOf(v8.p, "letters");
const want8 = c8 ? (byLabel.get(c8.label) || [])[c8.entry] ?? null : null;
await v8.p.keyboard.press("Escape"); await v8.p.waitForTimeout(300);
await v8.p.click("#lineHe"); await v8.p.waitForTimeout(1200);
const c8b = await headOf(v8.p, "english");
const want8b = c8b ? (byLabel.get(c8b.label) || [])[c8b.entry] ?? null : null;
const lines8 = await v8.p.evaluate(() => window.__lines);
await v8.ctx.close();
check("L8  every card carries STEP's transliteration under its Hebrew, whatever the lines show: at rest, and from the English alone",
  askedBefore === 0 && v8.asked() === 1 && !!c8 && c8.open && !!want8 && c8.text === want8 && c8.under
    && !!c8b && c8b.open && !!want8b && c8b.text === want8b && c8b.under && lines8 && !lines8.he && !lines8.tr,
  c8 ? `at rest: ${c8.label} entry ${c8.entry} «${c8.text}»${c8.text === want8 ? "" : ` NOT the record's «${want8}»`}${c8.under ? ", under its Hebrew" : ", NOT UNDER ITS HEBREW"} · file asked ${askedBefore} time(s) before the card, ${v8.asked()} in all`
    + ` · the English alone: ${c8b ? `«${c8b.text}»${c8b.text === want8b ? "" : " NOT THE RECORD'S"}${c8b.under ? ", under its Hebrew" : ", NOT UNDER"}` : "NO CARD"}` : "no card opened");

// L9: the Hebrew off, the numbers on: one place for every number
const v9 = await visit("&he=off&nums=on");
await v9.p.waitForTimeout(1500);
const n9 = await v9.p.evaluate(() => [...document.querySelectorAll("section.seg .he-text .wb:not(.mark)")].filter((wb) => !wb.closest(".wjoin")).map((wb) => {
  const C = wb.getBoundingClientRect(), cs = getComputedStyle(wb, "::after"), g = wb.querySelector(":scope > .g"), G = g ? g.getBoundingClientRect() : null;
  const top = cs.top !== "auto" ? C.top + parseFloat(cs.top) : C.bottom - parseFloat(cs.bottom) - parseFloat(cs.height), left = C.left + parseFloat(cs.left);
  return { x: Math.round((left - C.left) * 10) / 10, y: Math.round((top - C.bottom) * 10) / 10, onEnglish: !!(G && G.height && top < G.bottom && top + parseFloat(cs.height) > G.top), drawn: cs.content !== "none" && cs.content !== "normal" };
}));
await v9.ctx.close();
const places = [...new Set(n9.map((q) => `${q.x},${q.y}`))];
check("L9  the Hebrew off, the numbers on: every card's number at one place, under its card's foot at its left corner, clear of its English",
  n9.length > 0 && n9.every((q) => q.drawn && !q.onEnglish) && places.length === 1 && n9[0].y >= 0,
  `${n9.length} cards · ${places.length} place(s): ${places.slice(0, 4).join(" / ")} (left, below the foot)${n9.some((q) => q.onEnglish) ? ` · ${n9.filter((q) => q.onEnglish).length} ON THEIR ENGLISH` : ""}`);

// L7
check("L7  no page errors", errors.length === 0, errors.length ? errors[0].slice(0, 160) : `${BOOK}`);
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
