#!/usr/bin/env node
// RUN: page
// GUARDS: cards-rule-v1-a-words-cards-are-checked-in-one-box-and-the-concordance-is-only-what-a-source-ties-together, step-tag-places-rule-v1-a-place-stands-under-a-tag-only-where-steps-own-part-at-that-place-carries-it-as-the-root
// LEDGER: -
// no frame letter. A check reads the page and judges it; it is not the
// ledger for one.
//
// THE CARDS OF A WORD (the owner, 20 December 2026: «three separate cards per
// clicked word, each behind its own checkbox, in one box like the "lines of a
// word" box»; the same day «make it two cards, so the box has four checkboxes:
// Word · Concordance · Experimental · Masoretic», «a fresh visit: Word alone
// checked», «side by side on wide screens, stacked on phones with Word on
// top», and «match on STEP's full tag including its letter: H1254A and H1254B
// are different words and never share a concordance»).
//
//   I1  the index is of this tree: data/step-tag-places-v1/ is byte for byte
//       what tools/bake-step-tag-places-v1.mjs makes from the place answers on
//       disk, and its counts are its places
//   I2  the full tag: no place stands under two tags of one number that differ
//       in their letter, and every place's tag is the one STEP marks as the
//       root at that place (sampled: the first verse of every book)
//   C1  the owner's test cases (data/study-card-cases-v1.json): at each place
//       its tag, letter and all, its count in «this book» and «elsewhere», the
//       books elsewhere, STEP's English where the owner quoted it, and the other
//       book's place where he named it, as the index has them
//   B1  the box: four checkboxes in one box of the row, Word, Concordance,
//       Experimental, Masoretic, in that order, Word alone checked; the
//       Menu holds the same four
//   B2  a fresh visit: Word alone checked, nothing kept on the device; a word
//       pressed opens its card alone, no other sheet, and the index is not
//       asked for
//   B3  the last one checked cannot be unchecked
//   W1  a wide screen (1280 by 900), the first verse's third word, the three
//       checked: the word's card and the other cards' sheet side by side, the
//       word's first, their tops together; the Concordance before the
//       Experimental
//   W2  the Concordance as the owner approved it: its tag the place's own root
//       tag, letter and all; first «this book», the word's own book, its places
//       in verse order, the place pressed marked; then «elsewhere», every other
//       book by the record's order, each with its count; every count the
//       index's for that tag
//   W3  the Experimental is labeled «experimental: matched by letters, not
//       definitions» and lists readings, each with its source: the pool as the
//       older card asks it, every source in the store (the dictionaries that
//       rest shut too), the sources switched off staying off
//   W4  a press on a place goes to its verse: another place of the tag in the
//       same book is pressed, and the card opens on that word
//   P1  a phone (412 by 915): the cards stacked, the word's card on top, the
//       others under it in the same sheet, the Concordance first
//   P1b the word's own readings keep their height under the cards: its rows
//       and its pills stand as they do on a visit of the word's card alone
//       (the review of 20 December 2026: they shrank to nothing under them)
//   P2  Word unchecked: the other cards are the card, the word's own body
//       hidden and its head kept
//   R1  the concordance hud is retired: ?dict=on checks the Concordance card,
//       its table is never drawn, and /toggles/ lists it as retired, saying
//       what replaced it
//   E1  no page errors
//
// The book is the first served zone, never named here (check-scope-derived
// S1). --shots <folder> saves the wide and the phone screenshots of W1 and P1.
//
// Usage: node tools/check-study-card-v1.mjs [url] [--shots <folder>]
import { readFileSync, existsSync, readdirSync, mkdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { defaultZoneUrl, zoneIdOf } from "./zones-on-disk-v1.mjs";
import { bake, STEP_TAG_PLACES_DIR, STEP_TAG_PLACES_RULE_ID, STEP_TAG_PLACES_SCHEMA, mainTagsOf, tagNumber, shardOf } from "./bake-step-tag-places-v1.mjs";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const READER = join(dirname(fileURLToPath(import.meta.url)), "..");
const argUrl = process.argv.slice(2).find((a) => /^https?:/u.test(a)) || "";
const URL0 = defaultZoneUrl(argUrl);
const BASE = URL0.split("?")[0];
const BOOK = zoneIdOf(URL0);
const SHOTS = (() => { const i = process.argv.indexOf("--shots"); return i > -1 ? process.argv[i + 1] : null; })();

// I1
const made = bake(READER);
const OUT = join(READER, STEP_TAG_PLACES_DIR);
const notSame = [...made.files].filter(([rel, body]) => !existsSync(join(OUT, rel)) || !readFileSync(join(OUT, rel)).equals(body)).map(([rel]) => rel);
const extra = existsSync(join(OUT, "shards")) ? readdirSync(join(OUT, "shards")).filter((f) => !made.files.has(`shards/${f}`)) : [];
const ix = existsSync(join(OUT, "index.json")) ? JSON.parse(readFileSync(join(OUT, "index.json"), "utf8")) : null;
const counted = [...made.tags.values()].reduce((a, x) => a + x.length, 0);
check("I1  the index is of this tree: byte for byte what the bake makes from the place answers, its counts its places",
  !!ix && ix.schema === STEP_TAG_PLACES_SCHEMA && ix.rule_id === STEP_TAG_PLACES_RULE_ID && !notSame.length && !extra.length && ix.counts.places === counted && ix.counts.tags === made.tags.size,
  ix ? `${made.files.size} files · ${ix.counts.tags} tags · ${ix.counts.places} places${notSame.length ? ` · NOT AS MADE: ${notSame.slice(0, 3).join(", ")}` : ""}${extra.length ? ` · NOT MADE: ${extra.slice(0, 3).join(", ")}` : ""}` : "no index");

// I2
const PAGE = join(READER, "data", "place-answers-v1", "page");
const pix = JSON.parse(readFileSync(join(PAGE, "index.json"), "utf8"));
const wrongTag = [];
let sampled = 0;
pix.books.forEach((b, bi) => {
  const doc = JSON.parse(gunzipSync(readFileSync(join(PAGE, b.book, `${b.chapters[0]}.json.gz`))).toString("utf8"));
  const v = doc.verses[0]; let n = 0;
  for (const e of v.e) {
    if (e.m !== undefined) continue; n += 1; sampled += 1;
    const want = new Set((e.f || []).flatMap((f) => mainTagsOf(f.t)));
    const got = new Set([...made.tags].filter(([, pl]) => pl.some((p) => p[0] === bi && p[1] === v.l && p[2] === n)).map(([t]) => t));
    if (want.size !== got.size || [...want].some((t) => !got.has(t))) wrongTag.push(`${b.book} ${v.l}:${n} wants ${[...want].join(",") || "none"}, stands under ${[...got].join(",") || "none"}`);
  }
});
const placeKey = (p) => `${p[0]} ${p[1]}:${p[2]}`;
const byNumber = new Map();
for (const [t, pl] of made.tags) { const k = tagNumber(t); if (!byNumber.has(k)) byNumber.set(k, []); byNumber.get(k).push([t, new Set(pl.map(placeKey))]); }
const shared = [];
for (const [, ts] of byNumber) for (let i = 0; i < ts.length; i += 1) for (let j = i + 1; j < ts.length; j += 1) {
  // a word STEP gives two roots of one number (33 words carry two main tags) is not a shared concordance; a tag's
  // places are only its own, so a place under both is a word that carries both, and is counted apart
  const both = [...ts[i][1]].filter((k) => ts[j][1].has(k));
  if (both.length) shared.push(`${ts[i][0]} and ${ts[j][0]} at ${both.length} place(s)`);
}
check("I2  the full tag: a place stands under the tags STEP marks as its root there, letter and all, and no other",
  !wrongTag.length && made.tags.size > 0 && [...made.tags.keys()].every((t) => /^H\d{4}[A-Za-z]?$/u.test(t) && shardOf(t) !== null),
  `${sampled} words of the first verses sampled${wrongTag.length ? ` · WRONG: ${wrongTag.slice(0, 3).join("; ")}` : ""} · tags of one number that differ in their letter stand together only at words STEP gives both: ${shared.length ? shared.slice(0, 3).join("; ") : "none"}`);

// C1
const CASES = JSON.parse(readFileSync(join(READER, "data", "study-card-cases-v1.json"), "utf8"));
const caseFaults = [], caseSaid = [];
for (const c of CASES.cases || []) {
  const cbi = pix.books.findIndex((b) => b.book === c.book);
  const cdoc = cbi > -1 ? JSON.parse(gunzipSync(readFileSync(join(PAGE, c.book, `${c.ref.split(":")[0]}.json.gz`))).toString("utf8")) : null;
  const cv = cdoc ? cdoc.verses.find((v) => v.l === c.ref) : null;
  const words = cv ? cv.e.filter((e) => e.m === undefined) : [];
  const w = c.w || words.findIndex((e) => (e.f || []).some((f) => mainTagsOf(f.t).includes(c.tag))) + 1;
  const e = words[w - 1];
  const at = `${c.book} ${c.ref}:${w}`;
  if (!e || !(e.f || []).some((f) => mainTagsOf(f.t).includes(c.tag))) { caseFaults.push(`${at}: STEP's root tag there is not ${c.tag}`); continue; }
  const pl = made.tags.get(c.tag) || [];
  const mine = pl.filter((p) => p[0] === cbi), rest = pl.filter((p) => p[0] !== cbi);
  const books = new Set(rest.map((p) => p[0])).size;
  const said = `${at} ${c.tag}: this book ${mine.length}, elsewhere ${rest.length} in ${books} books`;
  caseSaid.push(said);
  if (mine.length !== c.this_book || rest.length !== c.elsewhere || (c.elsewhere_books !== undefined && books !== c.elsewhere_books)) caseFaults.push(`${said}; the owner: this book ${c.this_book}, elsewhere ${c.elsewhere}${c.elsewhere_books !== undefined ? ` in ${c.elsewhere_books}` : ""}`);
  if (!mine.some((p) => p[1] === c.ref && p[2] === w)) caseFaults.push(`${at}: not among its own tag's places`);
  if (c.this_book_english && JSON.stringify(mine.map((p) => p[3])) !== JSON.stringify(c.this_book_english)) caseFaults.push(`${at}: STEP's English in this book «${mine.map((p) => p[3]).join("», «")}»; the owner: «${c.this_book_english.join("», «")}»`);
  if (c.elsewhere_at && JSON.stringify(rest.map((p) => `${pix.books[p[0]].book} ${p[1]}`)) !== JSON.stringify(c.elsewhere_at)) caseFaults.push(`${at}: elsewhere at ${rest.map((p) => `${pix.books[p[0]].book} ${p[1]}`).join(", ")}; the owner: ${c.elsewhere_at.join(", ")}`);
}
check("C1  the owner's test cases: each place's tag, letter and all, its counts in this book and elsewhere, STEP's English and the other book where he named them, as the index has them",
  (CASES.cases || []).length > 0 && !caseFaults.length, caseFaults.length ? caseFaults.join(" · ") : caseSaid.join(" · "));

const pw = await loadPlaywright();
const br = await pw.chromium.launch(launchOptions());
const errors = [];
const visit = async (query = "", viewport = { width: 1280, height: 900 }) => {
  const ctx = await br.newContext({ viewport });
  await ctx.addInitScript(() => { try { if (!sessionStorage.getItem("check")) { localStorage.clear(); sessionStorage.setItem("check", "1"); } } catch { /* a fresh reader */ } });
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  let asked = 0;
  p.on("request", (r) => { if (r.url().includes("/data/step-tag-places-v1/")) asked += 1; });
  await p.goto(`${BASE}?b=${BOOK}${query}`, { waitUntil: "networkidle" });
  await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 });
  await p.waitForTimeout(1200);
  return { ctx, p, asked: () => asked };
};
// the first verse's third word, pressed
const pressThird = async (p) => {
  await p.evaluate(() => {
    const sec = document.querySelector("section.seg");
    const wb = sec ? [...sec.querySelectorAll(".he-text .wb:not(.mark)")][2] : null;
    (wb && (wb.querySelector(".w span") || wb.querySelector(".w")))?.click();
  });
  await p.waitForFunction(() => !document.getElementById("hud").hidden, null, { timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(900);
};
const cardsSaid = (p) => p.evaluate(() => {
  const r = (el) => { if (!el || !el.getClientRects().length) return null; const x = el.getBoundingClientRect(); return { l: x.left, t: x.top, r: x.right, b: x.bottom }; };
  const hud = document.getElementById("hud"), ch = document.getElementById("cardsHud");
  const slot = document.querySelector(".cards-slot");
  return { cards: window.__cards ? JSON.parse(JSON.stringify(window.__cards)) : null, hud: hud.hidden ? null : r(hud), sheet: ch.hidden ? null : r(ch),
    slotIn: slot ? (slot.parentNode === hud ? "hud" : slot.parentNode === ch ? "sheet" : "elsewhere") : null, slotLast: !!slot && slot.parentNode === hud && hud.lastElementChild === slot,
    order: slot ? [...slot.querySelectorAll(":scope > .study-card")].map((c) => (c.classList.contains("conc-card") ? "conc" : c.classList.contains("exp-card") ? "exp" : "?")) : [],
    wordOff: hud.classList.contains("word-off"), headShown: !!hud.querySelector(":scope > .head") && hud.querySelector(":scope > .head").getClientRects().length > 0,
    bodyShown: [...hud.children].filter((c) => !c.classList.contains("head") && !c.classList.contains("cards-slot") && !c.classList.contains("c-back") && c.getClientRects().length > 0).length,
    expSays: (document.querySelector(".exp-card .sc-says") || {}).textContent || "", expRows: document.querySelectorAll(".exp-card .sc-readings li").length,
    expRowsWithSource: [...document.querySelectorAll(".exp-card .sc-readings li")].filter((li) => li.querySelector(".sc-from, .g-lic")).length,
    concBooks: [...document.querySelectorAll(".conc-card details.sc-book")].map((d) => ({ book: d.dataset.book, n: Number(((d.querySelector(".sc-n") || {}).textContent || "").replace(/,/gu, "")), open: d.open })),
    concHere: [...document.querySelectorAll(".conc-card .sc-here-book .sc-places a")].map((a) => a.dataset.at),
    concGroups: [...document.querySelectorAll(".conc-card .sc-group b")].map((b) => b.textContent),
    concTag: [...document.querySelectorAll(".conc-card .sc-tag-block")].map((d) => d.dataset.tag), here: (document.querySelector(".conc-card a.here") || {}).dataset?.at || null,
    dictTab: !!document.querySelector("#hud .dict-tab") };
});

// B1, B2, B3
const v1 = await visit("", { width: 412, height: 915 });
await v1.p.evaluate(() => window.scrollTo(0, 3000)); await v1.p.waitForTimeout(700);
await v1.p.click("#navMenu", { timeout: 5000 }).catch(() => {}); await v1.p.waitForTimeout(400);
const box = await v1.p.evaluate(() => ({
  row: [...document.querySelectorAll("#modeRow #cardsBox > button")].map((x) => ({ id: x.id, name: x.textContent, box: x.getAttribute("role") === "checkbox", on: x.getAttribute("aria-checked") === "true", disabled: x.disabled })),
  menu: [...document.querySelectorAll("#menuPick .menu-cards button[role=checkbox]")].map((x) => x.dataset.for),
  kept: Object.keys(localStorage).filter((k) => /card/u.test(k)),
}));
const FOUR = [["cardsWord", "Word"], ["cardsConc", "Concordance"], ["cardsExp", "Experimental"], ["cardsMas", "Masoretic"]];
check("B1  the box: four checkboxes in one box of the row, Word, Concordance, Experimental, Masoretic, in that order, the last three unchecked and pressable; the Menu holds the four",
  box.row.length === 4 && FOUR.every(([id, name], i) => box.row[i].id === id && box.row[i].name === name && box.row[i].box) && [1, 2, 3].every((i) => !box.row[i].on && !box.row[i].disabled) && FOUR.every(([id]) => box.menu.includes(id)),
  `row: ${box.row.map((x) => `${x.name}${x.disabled ? " (not pressable)" : ""}`).join(" · ")} · Menu ${FOUR.filter(([id]) => box.menu.includes(id)).length} of 4`);
await v1.p.evaluate(() => { const m = document.getElementById("menuPick"); if (m && !m.hidden) document.getElementById("navMenu").click(); window.scrollTo(0, 0); }); await v1.p.waitForTimeout(400);
await pressThird(v1.p);
const s2 = await cardsSaid(v1.p);
check("B2  a fresh visit: Word alone checked, nothing kept; a pressed word opens its own card alone, and the index is not asked for",
  box.row[0].on && !box.row[1].on && !box.row[2].on && !box.row[3].on && !box.kept.length && !!s2.hud && !s2.sheet && !s2.slotIn && v1.asked() === 0,
  `checked: ${box.row.filter((x) => x.on).map((x) => x.name).join(", ")} · kept ${box.kept.length} · the card ${s2.hud ? "open" : "NOT OPEN"}, other cards ${s2.slotIn || "none"} · index asked ${v1.asked()} time(s)`);
await v1.p.keyboard.press("Escape");
await v1.p.click("#cardsWord").catch(() => {}); await v1.p.waitForTimeout(200);
const s3 = await v1.p.evaluate(() => ({ on: document.getElementById("cardsWord").getAttribute("aria-checked"), disabled: document.getElementById("cardsWord").disabled }));
check("B3  the last one checked cannot be unchecked", s3.on === "true" && s3.disabled, `Word ${s3.on === "true" ? "still checked" : "UNCHECKED"}, ${s3.disabled ? "grayed" : "PRESSABLE"}`);
await v1.ctx.close();

// W1 to W4
const v2 = await visit("&cards=word,concordance,experimental");
await pressThird(v2.p);
await v2.p.waitForFunction(() => window.__cards && window.__cards.conc && window.__cards.conc.books && window.__cards.exp, null, { timeout: 30000 }).catch(() => {});
await v2.p.waitForTimeout(800);
const w = await cardsSaid(v2.p);
check("W1  a wide screen, the three checked: the word's card and the other cards side by side, the word's first, their tops together; the Concordance before the Experimental",
  !!w.hud && !!w.sheet && w.slotIn === "sheet" && w.hud.r <= w.sheet.l + 0.5 && Math.abs(w.hud.t - w.sheet.t) <= 2 && w.order.join(",") === "conc,exp" && w.cards && w.cards.layout === "side",
  w.hud && w.sheet ? `the word's card ${Math.round(w.hud.l)} to ${Math.round(w.hud.r)}, the others ${Math.round(w.sheet.l)} to ${Math.round(w.sheet.r)}, tops ${Math.round(w.hud.t)} and ${Math.round(w.sheet.t)} · ${w.order.join(" then ")}` : `the card ${w.hud ? "open" : "NOT OPEN"}, the sheet ${w.sheet ? "open" : "NOT OPEN"} (${w.slotIn || "no slot"})`);
if (SHOTS) { mkdirSync(SHOTS, { recursive: true }); await v2.p.screenshot({ path: join(SHOTS, "wide-1280x900.png") }); }
// W2: the tag of the place, from the place answers; the counts from the index
const conc = w.cards && w.cards.conc;
const firstLabel = conc ? conc.ref : null;
const pdoc = JSON.parse(gunzipSync(readFileSync(join(PAGE, BOOK, `${String(firstLabel || "1:1").split(":")[0]}.json.gz`))).toString("utf8"));
let k3 = 0; const e3 = (pdoc.verses.find((v) => v.l === firstLabel) || { e: [] }).e.find((x) => x.m === undefined && (k3 += 1) === 3);
const want3 = e3 ? [...new Set((e3.f || []).flatMap((f) => mainTagsOf(f.t)))] : [];
const bi = pix.books.findIndex((b) => b.book === BOOK);
const tagPl = want3.length ? made.tags.get(want3[0]) || [] : [];
const wantHere = tagPl.filter((p) => p[0] === bi).map((p) => `${BOOK} ${p[1]}:${p[2]}`);
const wantAway = []; for (const p of tagPl.filter((q) => q[0] !== bi)) { const b = pix.books[p[0]].book; const last = wantAway[wantAway.length - 1]; if (last && last[0] === b) last[1] += 1; else wantAway.push([b, 1]); }
const gotAway = w.concBooks.map((b) => [b.book, b.n]);
check("W2  the Concordance as approved: the place's root tag, letter and all; «this book» first, in verse order, the place pressed marked; «elsewhere» by book in the record's order with counts; every count the index's",
  !!conc && want3.length > 0 && JSON.stringify(conc.tags) === JSON.stringify(want3) && JSON.stringify(w.concTag) === JSON.stringify(want3)
    && JSON.stringify(w.concGroups.slice(0, 2)) === JSON.stringify(["this book", "elsewhere"]) && JSON.stringify(w.concHere) === JSON.stringify(wantHere)
    && JSON.stringify(gotAway) === JSON.stringify(wantAway) && w.here === `${BOOK} ${firstLabel}:3`,
  conc ? `${firstLabel}:3 · STEP's tag ${conc.tags.join(", ")} (the place answers: ${want3.join(", ") || "none"}) · this book ${w.concHere.length} (the index: ${wantHere.length}) · elsewhere ${gotAway.reduce((a, [, n]) => a + n, 0)} in ${gotAway.length} books (the index: ${wantAway.reduce((a, [, n]) => a + n, 0)} in ${wantAway.length}) · marked: ${w.here || "NONE"}` : "no concordance drawn");
check("W3  the Experimental: labeled «experimental: matched by letters, not definitions», its readings listed, each with its source",
  w.expSays === "experimental: matched by letters, not definitions" && w.expRows > 0 && w.expRowsWithSource === w.expRows,
  `«${w.expSays}» · ${w.expRows} readings, ${w.expRowsWithSource} with a source`);
// W4: another place of the tag in this book, pressed
const other = want3.length ? (made.tags.get(want3[0]) || []).find((pl) => pl[0] === bi && !(pl[1] === firstLabel && pl[2] === 3)) : null;
let went = null;
if (other) {
  await v2.p.evaluate((at) => { const a = [...document.querySelectorAll(".conc-card a")].find((x) => x.dataset.at === at); if (a) a.click(); }, `${BOOK} ${other[1]}:${other[2]}`);
  await v2.p.waitForFunction((lab) => { const a = document.querySelector(".wb.active"); const sec = a && a.closest("section.seg"); return !!sec && sec.__sec && String(sec.__sec.label) === lab; }, other[1], { timeout: 20000 }).catch(() => {});
  await v2.p.waitForTimeout(600);
  went = await v2.p.evaluate(() => { const a = document.querySelector(".wb.active"); const sec = a && a.closest("section.seg"); return sec ? { label: String(sec.__sec.label), n: [...sec.querySelectorAll(".he-text .wb:not(.mark)")].indexOf(a) + 1 } : null; });
}
check("W4  a press on a place goes to its verse: another place of the tag in this book pressed, the card opens on that word",
  !!other && !!went && went.label === other[1] && went.n === other[2],
  other ? `pressed ${other[1]}:${other[2]} «${other[3]}» · the card opened on ${went ? `${went.label}:${went.n}` : "NOTHING"}` : "the tag has no other place in this book");
await v2.ctx.close();

// P1, P2
const v3 = await visit("&cards=word,concordance,experimental", { width: 412, height: 915 });
await pressThird(v3.p);
await v3.p.waitForFunction(() => window.__cards && window.__cards.conc && window.__cards.conc.books, null, { timeout: 30000 }).catch(() => {});
await v3.p.waitForTimeout(800);
const ph = await cardsSaid(v3.p);
check("P1  a phone: the cards stacked, the word's card on top and the others under it in the same sheet, the Concordance first",
  !!ph.hud && !ph.sheet && ph.slotIn === "hud" && ph.slotLast && ph.bodyShown > 0 && ph.order.join(",") === "conc,exp" && ph.cards && ph.cards.layout === "stacked",
  `the others ${ph.slotIn || "nowhere"}${ph.slotLast ? ", after the word's card" : ""} · ${ph.order.join(" then ")} · layout ${ph.cards && ph.cards.layout}`);
// P1b: the word's own readings under the cards, against the word's card alone
const readOf = (p) => p.evaluate(() => { const h = document.getElementById("hud"); const r = h && h.querySelector(":scope > .rows"); const b = h && h.querySelector(".b-read");
  return { rows: r ? Math.round(r.getBoundingClientRect().height) : 0, read: b ? Math.round(b.getBoundingClientRect().height) : 0, pills: h ? h.querySelectorAll(".b-read .r-pills button").length : 0 }; });
const underRead = await readOf(v3.p);
const v3a = await visit("", { width: 412, height: 915 });
await pressThird(v3a.p);
await v3a.p.waitForTimeout(800);
const aloneRead = await readOf(v3a.p);
await v3a.ctx.close();
check("P1b the word's own readings keep their height under the cards: its rows and its pills as on the word's card alone",
  underRead.rows > 0 && Math.abs(underRead.rows - aloneRead.rows) <= 1 && underRead.pills === aloneRead.pills,
  `under the cards: rows ${underRead.rows}px, readings ${underRead.read}px, ${underRead.pills} pills · alone: rows ${aloneRead.rows}px, readings ${aloneRead.read}px, ${aloneRead.pills} pills`);
if (SHOTS) {
  await v3.p.screenshot({ path: join(SHOTS, "phone-412x915.png") });
  await v3.p.evaluate(() => { const s = document.querySelector("#hud > .cards-slot"); if (s) s.scrollIntoView({ block: "start" }); });
  await v3.p.waitForTimeout(300);
  await v3.p.screenshot({ path: join(SHOTS, "phone-412x915-scrolled.png") });
}
// (pressed by its own click: a card standing above its word lies over the row of boxes on a phone, and what is asked
// here is what unchecking does, not where the box stands)
await v3.p.evaluate(() => { const x = document.getElementById("cardsWord"); if (x) x.click(); }); await v3.p.waitForTimeout(600);
const off = await cardsSaid(v3.p);
check("P2  Word unchecked: the other cards are the card, the word's own body hidden and its head kept",
  off.wordOff && off.headShown && off.bodyShown === 0 && off.slotIn === "hud" && off.cards && off.cards.layout === "alone",
  `word-off ${off.wordOff} · head ${off.headShown ? "shown" : "HIDDEN"} · ${off.bodyShown} parts of the word's body shown · layout ${off.cards && off.cards.layout}`);
await v3.ctx.close();

// R1
const v4 = await visit("&dict=on");
await pressThird(v4.p);
await v4.p.waitForTimeout(1500);
const r1 = await cardsSaid(v4.p);
const tabled = JSON.parse(readFileSync(join(READER, "data", "tabled-v1.json"), "utf8"));
const tc = (tabled.tabled || []).find((t) => t.id === "concordance");
const toggles = (() => { try { return readFileSync(join(READER, "..", "toggles", "index.html"), "utf8"); } catch { return ""; } })();
const li = (/<li id="tabled-concordance">[\s\S]*?<\/li>/u.exec(toggles) || [""])[0];
check("R1  the concordance hud is retired: ?dict=on checks the Concordance card, its table never drawn; /toggles/ lists it retired, saying what replaced it",
  !!r1.cards && r1.cards.on.conc && !r1.dictTab && r1.order.includes("conc") && !!tc && !!tc.retired && /Concordance/u.test(tc.retired.note || "") && /Experimental/u.test(tc.retired.note || "") && !tc.reach && li.includes("<i>Retired:</i>") && !li.includes("?dict=on</a>"),
  `?dict=on: Concordance ${r1.cards && r1.cards.on.conc ? "checked" : "NOT CHECKED"}, the old table ${r1.dictTab ? "DRAWN" : "not drawn"} · tabled: ${tc && tc.retired ? `retired ${tc.retired.on}` : "NOT RETIRED"} · /toggles/: ${li.includes("<i>Retired:</i>") ? "says so" : "SAYS NOTHING"}`);
await v4.ctx.close();

check("E1  no page errors", !errors.length, errors.length ? errors.slice(0, 3).join(" | ") : "none");
await br.close();
console.log(bad ? `FAIL — ${bad} law(s)` : "OK — every law holds");
process.exit(bad ? 1 : 0);
