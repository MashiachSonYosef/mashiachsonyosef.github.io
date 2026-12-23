#!/usr/bin/env node
// Synthesis lane · title-card-rule-v1-a-title-word-on-the-door-opens-the-card-the-reader-opens-at-its-place
// LEDGER: -
// no frame letter. This reads what the page drew and decides nothing: no
// reading is chosen, ordered, joined or credited here.
//
// THE DOOR'S TITLE CARD IS THE READER'S CARD (2 December 2026). The door's
// card for a word of a book's title made a pill of every row the route store
// holds for the word's letters, matched by spelling, so UBS's definition
// lines stood there as readings («woman; ◄ from Moab; ► wife of Mahlon…»
// under Ruth, 90 such pills over the door's words), where the reader's card
// takes UBS's glosses alone. The owner: «can you fix the homepage to pull
// from the same as regular cards».
//
// So a title word that stands in its book's first verse (titlePlacesOf, the
// rule the door's column of readings already finds the title by) opens on
// the door the card the reader opens when that word is pressed there, at
// rest, read off the page and never worked out here (tools/card-readings-
// v1.mjs says why, and holds the one reading of a card): its pills in the
// card's own order, each with its title and the source whose card a press of
// it shows, and the one pressed. Each pill is then pressed, in a visit of its
// own that is thrown away, and the one row of the card its press shows is
// read: the source's name and license as the card prints them, the row's own
// words, and the source's line of the credits. A title that does not stand
// whole in its first verse has no place, so no card of the reader stands for
// it, and the door offers none (the column prints nothing under it, as since
// 30 November 2026).
//
// The record names the page it was read off and every file the page asked
// for, each by its sha256 (read_off.files), as the resting lines and the
// chain do; tools/build-front-door-v1.mjs refuses one that is not of the
// tree it builds from (whyNotOfThisTree).
//
// Run: node tools/build-title-cards-v1.mjs   (from reader/; writes data/title-cards-v1.json)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { zonesServed } from "./zones-on-disk-v1.mjs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";
import { readCards } from "./card-readings-v1.mjs";
import { sha256Of } from "./resting-lines-v1.mjs";
import { startedAs } from "./main-guard-v1.mjs";

export const TITLE_CARDS_RULE_ID = "title-card-rule-v1-a-title-word-on-the-door-opens-the-card-the-reader-opens-at-its-place";
export const TITLE_CARDS_SCHEMA = "TITLE_CARDS_V1";
export const TITLE_CARDS_PATH = join("data", "title-cards-v1.json");

/** WHERE A BOOK'S TITLE STANDS: each word of the title found in the book's
 *  first verse, as the whole word or as the word's core piece, by the zone's
 *  own piece readings from STEP (pg, s "tahot"). Every word of the title must
 *  stand there, or the title has no place: null. Each place is { k, at }, at
 *  the word's entry in the first section (the marks counted, as the zone
 *  counts its words). The door's column and its cards read the title here
 *  alone. */
export const titlePlacesOf = (z) => {
  const keys = (z.work_he_tokens || []).map((t) => t.k).filter(Boolean);
  const first = (z.sections || [])[0];
  if (!keys.length || !first || first.label !== "1:1") return null;
  const out = [];
  for (const k of keys) {
    const at = (first.words || []).findIndex((w) => { const pg = (w.pg || []).filter((p) => p.s === "tahot"); return pg.length > 0 && (w.k === k || pg.some((p) => p.r === "core" && p.k === k)); });
    if (at < 0) return null;
    out.push({ k, at });
  }
  return out;
};

/** IN THE PAGE. The card the address opened, each of its pills pressed in
 *  turn by its text, and the one row of the card its press shows read. Handed
 *  to the browser whole. */
const rowsInPage = async ([want, perPillMs]) => {
  const hud = document.getElementById("hud");
  const turn = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r(); }; c.port2.postMessage(0); });
  const pillsNow = () => [...hud.querySelectorAll(":scope > .rows > .b-read > .r-pills > button")];
  const cardOf = (x) => (window.__placeCard && typeof window.__placeCard.cardOf === "function" ? window.__placeCard.cardOf(x) : null);
  // a row's own words, the Hebrew apart: [["he", text] | ["t", text] | ["note", text] | ["br", ""]], the source's head, its
  // buttons and its unopened entry left out. A definition and the legend of its signs stand on lines of their own in the
  // reader (its classes defn and signs), so a break stands before each and after; what the page says about a row in its small
  // letters (the legend, the abbreviations that stand in the entry with the credit of their list, «cites this very word») is
  // a note (23 December 2026: one flat text ran them into one another)
  const segsOf = (row) => {
    const out = [];
    const put = (kind, t) => { if (!t) return; const last = out[out.length - 1]; if (last && last[0] === kind && kind === "t") last[1] += t; else out.push([kind, t]); };
    const walk = (n) => {
      if (n.nodeType === 3) { put("t", n.textContent); return; }
      if (n.nodeType !== 1 || n.hidden) return;
      if (n.tagName === "BUTTON" || n.classList.contains("entry") || n.classList.contains("src")) return;
      if (n.classList.contains("he")) { put("he", n.textContent); return; }
      // the sign between a word's parts, which the card spaces by its style alone
      if (n.classList.contains("plus")) { put("t", ` ${n.textContent.trim()} `); return; }
      if (n.classList.contains("cited-note")) { put("note", n.textContent); return; }
      if (n.classList.contains("signs") || n.classList.contains("abbr")) { put("br", " "); put("note", n.textContent.replace(/\s+/gu, " ").trim()); put("br", " "); return; }
      if (n.classList.contains("defn")) { put("br", " "); for (const c of n.childNodes) walk(c); put("br", " "); return; }
      for (const c of n.childNodes) walk(c);
    };
    for (const c of row.childNodes) walk(c);
    const segs = out.map(([k, t]) => [k, k === "t" ? t.replace(/\s+/gu, " ") : t]).filter(([k, t]) => k === "he" || k === "br" || t.trim())
      .filter(([k], i, all) => k !== "br" || (i > 0 && i < all.length - 1 && all[i + 1][0] !== "br"));
    const edge = (x) => !x || x[0] === "br";
    return segs.map(([k, t], i) => { if (k === "br") return [k, ""]; if (k !== "t") return [k, t]; let s = t; if (edge(segs[i - 1])) s = s.replace(/^\s+/u, ""); if (edge(segs[i + 1])) s = s.replace(/\s+$/u, ""); return [k, s]; });
  };
  const out = [];
  for (const w of want) {
    const btn = pillsNow().find((x) => x.textContent === w);
    if (!btn) return { fault: `no pill «${w}» on the card the address opened` };
    btn.click();
    const t0 = performance.now();
    while (performance.now() - t0 < perPillMs) { await turn(); const b = pillsNow().find((x) => x.textContent === w); if (b && b.getAttribute("aria-pressed") === "true" && cardOf(b) !== "wait") break; }
    const listing = hud.querySelector(":scope > .place-card");
    // (the abbreviations under an entry land after it, from files of their own: tools/place-card-v1.mjs putKey)
    const keysIn = () => !listing || !listing.querySelector('[data-key="asked"]');
    while (!keysIn() && performance.now() - t0 < perPillMs) await turn();
    if (!keysIn()) return { fault: `the abbreviations under «${w}» did not come` };
    // (BDB is one pill of two files, zone.html BDB IS ONE PILL: the press shows the entry its pill says and, under it, the
    // unabridged record of the same number; the pill's own entry is the card here)
    const shown = listing ? [...listing.querySelectorAll(".row")].filter((r) => r.querySelector(":scope > .src") && !r.hidden) : [];
    const srcs = shown.map((r) => r.querySelector(":scope > .src").dataset.src);
    const rows = shown.length === 2 && srcs[0] === "openscriptures_bdb_1906" && srcs[1] === "unabridged_bdb_1906" ? shown.slice(0, 1) : shown;
    if (rows.length > 1) return { fault: `the press of «${w}» shows ${rows.length} rows` };
    const row = rows[0] || null;
    const head = row ? row.querySelector(":scope > .src") : null;
    const credit = listing ? [...listing.querySelectorAll(".c-credit > span[data-src]")].filter((x) => !x.hidden && (!head || x.dataset.src === head.dataset.src)).map((x) => x.textContent.trim()).join(" ") : "";
    out.push(row ? { src: head.dataset.src || "", name: (head.querySelector(":scope > b") || {}).textContent || "", license: (head.querySelector(".lic") || {}).textContent || "", line: segsOf(row), credit } : null);
  }
  return { rows: out };
};

/** Each title word's card at its place, read at rest, its pills' rows read by
 *  pressing them. Throws, in words, where a card could not be read. */
const cardsOfBook = async (browser, base, slug, places, zone) => {
  const read = await readCards(browser, base, slug, "rest", { from: 0, to: 1 });
  const sec = read.sections[0];
  if (!sec || sec.label !== "1:1") throw new Error(`${slug}: the first section read is not 1:1`);
  const words = [];
  for (const { k, at } of places) {
    const card = sec.cards.find((c) => c.e === at);
    if (!card) throw new Error(`${slug} 1:1: no card was read at entry ${at}`);
    // the word's number in its verse, the marks not counted, as the card's head and the reader's address count it
    const n = (zone.sections[0].words || []).slice(0, at + 1).filter((w) => !w.mark).length;
    if (!(card.over[0] <= n && n <= card.over[1])) throw new Error(`${slug} 1:1: the card at entry ${at} stands on words ${card.over.join("–")}, not word ${n}`);
    const pills = card.pills.map(([t, title, by, on, shows]) => ({ t, title, by: shows && shows !== "wait" ? shows.by : [], on, shows: shows && shows !== "wait" ? shows.name : null }));
    // the rows each press shows, in a visit of its own (a press rules the line; this visit is thrown away)
    const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
    let legend = null;
    try {
      const p = await ctx.newPage();
      const errors = [];
      p.on("pageerror", (e) => errors.push(String(e && e.message)));
      await p.goto(`${base}/zone.html?b=${slug}#1:1:${n}`, { waitUntil: "networkidle" });
      // the card the address opens, once the files it waits for have come (as readCards waits for them by name)
      const same = await p.waitForFunction((want) => {
        const hud = document.getElementById("hud");
        const read = hud && hud.querySelector(":scope > .rows > .b-read");
        if (!read || !read.children.length || read.querySelector(":scope > .r-wait")) return false;
        const d = window.__default;
        if (d && d.book && !d.ready && !d.failed) return false;
        const bs = [...read.querySelectorAll(":scope > .r-pills > button")];
        if (bs.some((x) => window.__placeCard && window.__placeCard.cardOf && window.__placeCard.cardOf(x) === "wait")) return false;
        return JSON.stringify(bs.map((x) => x.textContent)) === JSON.stringify(want);
      }, pills.map((x) => x.t), { timeout: 60000, polling: 100 }).then(() => true, () => false);
      if (!same) throw new Error(`${slug} 1:1 word ${n}: the card its address opens does not hold the pills read at rest`);
      // STEP's key, where the card says it (zone.html stepLegend; the owner, 7 December 2026): its label and STEP's
      // own words, as the card prints them, read before any press
      legend = await p.evaluate(() => {
        const l = document.querySelector("#hud .step-legend");
        if (!l || l.hidden) return null;
        const lab = l.querySelector(":scope > b");
        const all = l.textContent, head = lab ? lab.textContent : "";
        return { lab: head, words: (head && all.startsWith(head) ? all.slice(head.length) : all).trim() };
      });
      const got = await p.evaluate(rowsInPage, [pills.map((x) => x.t), 15000]);
      if (got.fault) throw new Error(`${slug} 1:1 word ${n}: ${got.fault}`);
      if (errors.length) throw new Error(`${slug} 1:1 word ${n}: the page threw: ${errors[0]}`);
      got.rows.forEach((row, i) => { pills[i].card = row; });
    } finally { await ctx.close(); }
    words.push({ k, at, n, line: card.line, pills, ...(legend ? { legend } : {}) });
  }
  return { state: read.state, label: sec.label, words };
};

// run as a program, not imported (tools/main-guard-v1.mjs says why it is asked this way)
if (startedAs(import.meta.url)) {
  const READER = ".";
  const served = zonesServed();
  const plan = [], none = [];
  for (const slug of served) {
    const zone = JSON.parse(gunzipSync(readFileSync(join(READER, "data/zones", `${slug}.bin`))).toString("utf8"));
    const places = titlePlacesOf(zone);
    if (places) plan.push({ slug, places, zone }); else none.push(slug);
  }
  const pw = await loadPlaywright();
  const tree = await serveTree(READER);
  const browser = await pw.chromium.launch(launchOptions());
  const books = {};
  let state = null, fault = null;
  try {
    for (const { slug, places, zone } of plan) {
      try {
        const got = await cardsOfBook(browser, tree.base, slug, places, zone);
        if (state && JSON.stringify(state) !== JSON.stringify({ ...got.state, book: state.book })) throw new Error(`${slug}: the page stood otherwise than for the books before it`);
        state = state || got.state;
        books[slug] = { label: got.label, words: got.words };
        console.log(`  ${slug}  ·  ${got.words.map((w) => `word ${w.n}: ${w.pills.length} pills`).join(" · ")}`);
      } catch (e) { fault = String((e && e.message) || e).split("\n")[0]; break; }
    }
  } finally { await browser.close().catch(() => {}); await tree.close(); }
  if (fault) { console.log(`FAIL  ${fault}`); process.exit(1); }
  const files = {};
  for (const rel of [...tree.asked].sort()) files[rel] = sha256Of(join(READER, rel));
  const record = {
    schema_version: TITLE_CARDS_SCHEMA, rule_id: TITLE_CARDS_RULE_ID, generated_by: "tools/build-title-cards-v1.mjs",
    what_this_is: "each word of a book's title that stands in its first verse, and the card the reader opens when that word is pressed there, at rest: its pills in the card's order (t, the pill's title, the sources behind it by the card's names, on: the one pressed, shows: whose card its press shows) and the row of the card each press shows (its source, name and license as the card prints them, its own words, the Hebrew apart, and its line of the credits); and, where the card says it, STEP's key to its brackets (legend: the card's label and STEP's own words)",
    read_off: {
      address: "zone.html?b=<book>",
      how: "the first verse read at rest as the chain reads a book (tools/card-readings-v1.mjs readCards); then each title word's card opened by its address in a visit of its own, each pill pressed by its text, and the one row its press shows read",
      state: { ...state, book: null },
      files,
    },
    books,
    no_place: none,
  };
  const text = `${JSON.stringify(record, null, 1)}\n`;
  const same = existsSync(TITLE_CARDS_PATH) && readFileSync(TITLE_CARDS_PATH, "utf8") === text;
  if (!same) writeFileSync(TITLE_CARDS_PATH, text);
  const words = Object.values(books).reduce((a, b) => a + b.words.length, 0);
  console.log(`${Object.keys(books).length} books · ${words} title words with a card · ${none.length} books whose title has no place in its first verse · ${same ? "the same as kept" : `written ${TITLE_CARDS_PATH}`}`);
}
