#!/usr/bin/env node
// Page lane · place-answers-rule-v1-a-reading-stands-at-a-word-only-where-a-source-puts-it-there-by-that-sources-own-address
// LEDGER: -
// no frame letter. It reads the place card's files (data/place-answers-v1/page/) and writes
// data/card-source-fillout-v1.json; it updates no record of the frame.
//
// WHICH SOURCE'S CARD A PILL SHOWS (29 November 2026; the owner, of the card at Leviticus 1:1 word 5, «do you not
// see my point on the M/D?», and of the card a pill shows where several sources give its reading: «just default to
// the one with the best % fillout so usually STEP for now»). A pressed pill shows one card, the card of one of the
// sources that give its reading, and the one is the source with the best fill-out: the share of the 39 books' words
// at which that source gives a card. This measures that share, and the page ranks by what this writes; no order of
// the sources is typed in the page.
//
// HOW IT IS MEASURED. The place card's own block (tools/place-card-v1.mjs, the code both pages carry) draws the
// card's listing for every word of every chapter the place card's index lists, here in Node, with a stand-in for
// the browser's document and a fetch that reads the card's files from this disk (as
// tools/check-place-card-one-place-v1.mjs runs it). A word is every entry of a chapter's file that is not a mark
// (the marks are not counted, as the card's head counts a verse's words); a word written one way and read another
// is one word, both its forms drawn. A source gives a card at a word where the listing the block draws for it holds
// a row of that source (its head's data-src: «step», «macula», or a dictionary's key) carrying at least one line of
// reading (an element of class «line») that the row shows at rest, not inside a fold that rests shut, once every
// dictionary's file has landed. So a dictionary's row that says
// it has no entry under the number, or a row whose records all wait behind a press (the unabridged
// Brown-Driver-Briggs where no record has this word's headword), is no card. The share is the words covered over
// the words counted; the rank is by share, the largest first, and a tie goes to the source the card lists first (STEP,
// MACULA, then the dictionaries in the order of the index: Strong's and STEP's brief lexicon cover the same words).
//
// THE BEREAN STANDARD BIBLE (30 November 2026; the owner: «is it not just adding it as a 13th dictionary?»). The block
// is handed the BSB's cells as the reader hands them (host.suggested): its book file (data/source-suggested/<book>.json),
// a word's cell at its place over the zone's words (data/zones/<book>.bin, one-based over every entry, marks included,
// in section order). The block draws the BSB's row where the cell is words or exactly a dash, and that row is counted
// as any other.
//
// Usage: node tools/measure-card-source-fillout-v1.mjs [--out <path>]
//   --out  where to write (default data/card-source-fillout-v1.json)
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const READER = join(HERE, "..");
const PAGE_FILES = join(READER, "data", "place-answers-v1", "page");
const OUT = process.argv.includes("--out") ? process.argv[process.argv.indexOf("--out") + 1] : join(READER, "data", "card-source-fillout-v1.json");
if (!existsSync(join(PAGE_FILES, "index.json"))) { console.log("not measured: the place card's files are not made on this disk (tools/make-place-answers-v1.sh)"); process.exit(3); }

// ---- a stand-in for the browser's document: enough of an element to be drawn into and read back
const makeDocument = () => {
  class Text { constructor(t) { this.data = String(t); this.parent = null; } get textContent() { return this.data; } remove() { if (this.parent) this.parent.drop(this); } }
  class Element {
    constructor(tag) { this.tagName = tag; this.className = ""; this.kids = []; this.parent = null; this.dataset = {}; this.attrs = {}; this.hidden = false; this.listeners = {}; this.title = ""; this.scrollTop = 0; }
    get classList() { const el = this; const list = () => el.className.split(/\s+/u).filter(Boolean); return { add: (c) => { if (!list().includes(c)) el.className = [...list(), c].join(" "); }, remove: (c) => { el.className = list().filter((x) => x !== c).join(" "); }, contains: (c) => list().includes(c) }; }
    take(k) { const n = typeof k === "object" && k !== null ? k : new Text(k); if (n.parent) n.parent.drop(n); n.parent = this; return n; }
    drop(n) { this.kids = this.kids.filter((x) => x !== n); n.parent = null; }
    append(...ks) { for (const k of ks) this.kids.push(this.take(k)); }
    replaceChildren(...ks) { for (const k of this.kids) k.parent = null; this.kids = []; this.append(...ks); }
    remove() { if (this.parent) this.parent.drop(this); }
    get children() { return this.kids.filter((k) => k instanceof Element); }
    get childElementCount() { return this.children.length; }
    get lastChild() { return this.kids[this.kids.length - 1] || null; }
    get textContent() { return this.kids.map((k) => k.textContent).join(""); }
    set textContent(t) { this.replaceChildren(String(t)); }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return Object.hasOwn(this.attrs, k) ? this.attrs[k] : null; }
    addEventListener(what, fn) { (this.listeners[what] = this.listeners[what] || []).push(fn); }
    all(test, out = []) { for (const k of this.children) { if (test(k)) out.push(k); k.all(test, out); } return out; }
    is(cls) { return this.classList.contains(cls); }
  }
  return { createElement: (tag) => new Element(tag) };
};
const DATA_AT = "card-files/";
const fetchFromDisk = async (url) => {
  const rel = String(url).startsWith(DATA_AT) ? String(url).slice(DATA_AT.length) : null;
  const path = rel === null ? null : join(PAGE_FILES, rel);
  // (from outside its own folder the card asks the record of the books' numbers, the lines of an entry's abbreviations and UBS's legend)
  const OUTSIDE = /^\.\.\/(?:book-codes-v1\.json|\.\.\/(?:legend-keys-v1\/(?:bdb|strongs|o\/[a-z]+|u\/\d{3})\.json|legends\/ubs_sdbh_hebrew_v0_9_2\.json))$/u;
  if (!path || (rel.includes("..") && !OUTSIDE.test(rel)) || !existsSync(path)) return new Response("not here", { status: 404 });
  return new Response(readFileSync(path), { status: 200 });
};
// the block names the browser's document and fetch; here they are the stand-ins
globalThis.document = makeDocument();
globalThis.fetch = fetchFromDisk;
const { placeCardOf } = await import("./place-card-v1.mjs");
const faults = [];
// the BSB's cell at a verse's entry, as zone.html's bsbCellAt gives it: each section's label -> the places before it
const SUGGESTED = join(READER, "data", "source-suggested");
const bsbBooks = new Map();
const bsbBook = (book) => {
  if (!bsbBooks.has(book)) {
    const f = join(SUGGESTED, `${book}.json`), z = join(READER, "data", "zones", `${book}.bin`);
    let got = null;
    if (existsSync(f) && existsSync(z)) {
      const F = JSON.parse(readFileSync(f, "utf8")), Z = JSON.parse(gunzipSync(readFileSync(z)).toString("utf8"));
      const at = new Map(); let n = 0;
      for (const sec of Z.sections || []) { if (!at.has(sec.label)) at.set(sec.label, n); n += (sec.words || []).length; }
      if (F.book === book && Array.isArray(F.places) && F.places.length === n) got = { places: F.places, at }; else faults.push(`${book}: the BSB's file does not lay a place on every word of the zone`);
    }
    bsbBooks.set(book, got);
  }
  return bsbBooks.get(book);
};
const suggested = (book, label, i) => { const b = bsbBook(book); return b && b.at.has(label) && Number.isInteger(i) ? b.places[b.at.get(label) + i] || null : null; };
const card = placeCardOf({ data: DATA_AT, fault: (words) => faults.push(words), suggested });
const index = await card.index();

const settle = () => new Promise((r) => setImmediate(r));
// a line of a row the row shows at rest: not inside a fold of the row that rests shut (records behind a press)
const shownIn = (row, x) => { for (let y = x.parent; y && y !== row; y = y.parent) if (y.hidden) return false; return true; };
const covered = new Map();   // a source's key -> the words at which it gives a card
let words = 0, chapters = 0, unsettled = 0;
const t0 = Date.now();
for (const b of index.books) {
  let bookWords = 0;
  for (const n of b.chapters) {
    const doc = await card.chapter(b.book, n);
    chapters += 1;
    const drawn = [];
    for (const v of doc.verses) for (const e of v.e) {
      if (e.m !== undefined) continue;
      const at = card.entryAt(doc, v.l, e.i);
      if (!at) { faults.push(`${b.book} ${v.l} entry ${e.i}: the block finds no word there`); continue; }
      const body = document.createElement("div");
      card.draw(body, doc, at.v, at.e, () => true);
      drawn.push(body);
    }
    // the dictionaries land after their files: wait until every box of the chapter says it is drawn whole
    const boxes = () => drawn.flatMap((body) => body.all((x) => x.tagName === "h3" && x.textContent === "In the dictionaries").map((h) => h.parent));
    for (let spin = 0; spin < 4000; spin += 1) { await settle(); if (boxes().every((x) => x.dataset.ready === "1")) break; }
    unsettled += boxes().filter((x) => x.dataset.ready !== "1").length;
    for (const body of drawn) {
      words += 1; bookWords += 1;
      const gives = new Set();
      for (const row of body.all((x) => x.is("row"))) {
        const head = row.children.find((x) => x.is("src"));
        if (head && head.dataset.src && row.all((x) => x.is("line")).some((x) => shownIn(row, x))) gives.add(head.dataset.src);
      }
      for (const k of gives) covered.set(k, (covered.get(k) || 0) + 1);
    }
  }
  if (bookWords !== b.words) faults.push(`${b.book}: ${bookWords} words drawn, the index says ${b.words}`);
  process.stderr.write(`${b.book} ${bookWords} words · ${Math.round((Date.now() - t0) / 1000)} s\n`);
}
if (unsettled) faults.push(`${unsettled} dictionary boxes did not land`);

// a tie goes to the source the card lists first: STEP, MACULA, then the dictionaries in the index's order
const listed = ["step", "macula", ...index.dictionaries];
const listedAt = (k) => (listed.includes(k) ? listed.indexOf(k) : listed.length);
const keys = [...covered.keys()].sort((a, b) => covered.get(b) - covered.get(a) || listedAt(a) - listedAt(b) || a.localeCompare(b));
const sources = {};
keys.forEach((k, i) => { sources[k] = { words: covered.get(k), share: Number((covered.get(k) / words).toFixed(6)), rank: i + 1 }; });
const pinBytes = readFileSync(join(PAGE_FILES, "PIN.json"));
const out = {
  schema: "CARD_SOURCE_FILLOUT_V1",
  "rule-id": index.rule_id,
  "made-by": `tools/${relative(HERE, fileURLToPath(import.meta.url))}`,
  ruled: { by: "the owner", on: "2026-11-29", words: ["do you not see my point on the M/D?", "just default to the one with the best % fillout so usually STEP for now"] },
  what: "Which source's card a pressed reading pill shows on the place card, where several sources give the reading: the source with the best fill-out, the share of the 39 books' words at which that source gives a card. The page ranks the sources by this file (rank 1 first) and types no order of its own.",
  how: "The place card's own block (tools/place-card-v1.mjs) drew the card's listing for every word of every chapter in data/place-answers-v1/page/index.json, in Node, with a stand-in for the browser's document and the card's files read from disk, and the Berean Standard Bible's cells handed to it as the reader hands them (data/source-suggested/<book>.json, by the zone's numbering of the words). A word is a chapter entry that is not a mark; a word written one way and read another is one word, both its forms drawn. A source gives a card at a word where the drawn listing holds a row of that source (its head's data-src) with at least one line of reading (class «line») that the row shows at rest, outside any fold that rests shut, once every dictionary's file has landed: a row that says the dictionary has no entry under the number, or whose records all wait behind a press, is no card. share = words covered / words counted, to six places; rank by share, the largest first, and a tie goes to the source the card lists first (STEP, MACULA, then the dictionaries in the index's order).",
  "measured-on": { "place-answers-pin-sha256": createHash("sha256").update(pinBytes).digest("hex"), books: index.books.length, chapters, words },
  sources,
  faults,
};
writeFileSync(OUT, `${JSON.stringify(out, null, 1)}\n`);
console.log(`${words} words in ${chapters} chapters of ${index.books.length} books, ${Math.round((Date.now() - t0) / 1000)} s; ${faults.length} faults`);
for (const k of keys) console.log(`  ${String(sources[k].rank).padStart(2)}  ${k.padEnd(32)} ${String(sources[k].words).padStart(7)}  ${(sources[k].share * 100).toFixed(2)}%`);
process.exit(faults.length ? 1 : 0);
