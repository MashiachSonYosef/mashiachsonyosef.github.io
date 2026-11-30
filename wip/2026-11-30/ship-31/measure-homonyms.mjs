#!/usr/bin/env node
// Ship 31 (adapted from ship 30's): what the homonym keys change, and what the BSB's pills are, over every word of the 39 books. The place card's block is lifted from two
// module files (live, and the ship tree) and run in Node as tools/measure-card-source-fillout-v1.mjs runs it: each word's
// listing drawn (the records each dictionary's card holds), and each word's pills at rest asked as the reader asks them
// (the whole word's cell, with the root's cells for the dictionaries, then the reader's leadPills, copied from zone.html).
// Ship 31 adds: every lost and gained pill's text tallied; and the BSB's pill at each word (its cell, words, as the
// reader's block gives it with the BSB's cells handed to it), whether another source's pill at rest prints the same
// reading (the card's readingKey: «/» drawn « + », case folded), and whether it carries a source's own sign, which
// the signs switch holds back at rest for every source (zone.html SOURCE_SIGN).
// Usage: node measure-homonyms.mjs <old place-card-v1.mjs> <new place-card-v1.mjs> <page data dir> <out.json> [<reader dir>]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

const [OLD, NEW, PAGE_FILES, OUT, READER = null] = process.argv.slice(2);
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
  if (!path || rel.includes("..") || !existsSync(path)) return new Response("not here", { status: 404 });
  return new Response(readFileSync(path), { status: 200 });
};
const HEAD = /\n[ \t]*(?:export )?const placeCardOf = \(host\) => \{\n/gu;
const END = "// end of the place card (tools/place-card-v1.mjs)";
const STAND_IN = makeDocument();
const cardOf = (path) => {
  const src = readFileSync(path, "utf8"); const a = [...src.matchAll(HEAD)][0].index + 1; const z = src.indexOf(END, a);
  const body = src.slice(a, z).replace(/^([ \t]*)export const /mu, "$1const ");
  return new Function("document", "fetch", `"use strict";\n${body}\nreturn placeCardOf;`)(STAND_IN, fetchFromDisk)({ data: DATA_AT, fault: (w) => { throw new Error(w); } });
};
// the reader's leadPills, as zone.html holds it
const leadPills = (pills) => {
  const by = new Map();
  for (const x of pills || []) { if (!by.has(x.src)) by.set(x.src, []); by.get(x.src).push(x); }
  const keep = new Set();
  for (const [src, xs] of by) {
    if (src === "step" || src === "macula") { xs.forEach((x) => keep.add(x)); continue; }
    const cited = xs.filter((x) => x.cites);
    const first = xs.filter((x) => x.first);
    (cited.length ? cited : first.length ? first : [xs.find((x) => !x.colloc) || xs[0]]).forEach((x) => keep.add(x));
  }
  return (pills || []).filter((x) => keep.has(x));
};
const LET = (s) => [...String(s || "")].filter((c) => c >= "א" && c <= "ת").length;
const spans = (hebs) => { let a = 0; return hebs.map((h) => { const n = LET(h); const r = n ? [a, a + n - 1] : null; a += n; return r; }); };
const settle = () => new Promise((r) => setImmediate(r));

const cards = { old: cardOf(OLD), new: cardOf(NEW) };
const bsbBooks = new Map();
const bsbCell = (book, label, i) => {
  if (!READER) return null;
  if (!bsbBooks.has(book)) {
    const F = JSON.parse(readFileSync(join(READER, "data", "source-suggested", `${book}.json`), "utf8")), Z = JSON.parse(gunzipSync(readFileSync(join(READER, "data", "zones", `${book}.bin`))).toString("utf8"));
    const at = new Map(); let n = 0; for (const sec of Z.sections) { if (!at.has(sec.label)) at.set(sec.label, n); n += (sec.words || []).length; }
    bsbBooks.set(book, { places: F.places, at });
  }
  const b = bsbBooks.get(book); return b.at.has(label) ? b.places[b.at.get(label) + i] || null : null;
};
const SIGNED = [/^(X|\u00d7|\+) /u, /\u00bf/u, /<[^>]*>/u, /\[[^\]]*\]/u, / ~ /u];
const keyOf = (t) => String(t).split("/").map((x) => x.trim()).join(" + ").toLowerCase();
const lostText = {}, gainedText = {};
// the sources the fill-out record ranks below the BSB, whose card the BSB's outranks on a shared pill (the record given)
const FILL = READER ? JSON.parse(readFileSync(join(READER, "data", "card-source-fillout-v1.json"), "utf8")).sources : {};
const RANK_BELOW = new Set(Object.keys(FILL).filter((k) => FILL.bsb && FILL[k].rank > FILL.bsb.rank));
const B = { words: 0, pills: 0, dashPills: 0, dashGain: 0, dashShared: 0, alone: 0, shared: 0, sharedWith: {}, signed: 0, signedAlone: 0, cardShows: 0, dash: 0, examplesShared: [], examplesAlone: [] };
const index = await cards.new.index(); await cards.old.index();
const restAt = async (card, doc, v, e, n) => {
  const out = new Set();
  for (const f of e.f) {
    const reading = e.f.length === 1 ? "form" : f.r === 2 ? "ketiv" : "qere";
    const tp = (f.t && f.t.p) || []; const t = tp.reduce((s, p) => s + LET(p[3]), 0); if (!t) continue;
    const got = await card.pillsAt(doc, v.l, n, reading, 0, t - 1, t);
    const ss = spans(tp.map((p) => p[3])); const roots = tp.length > 1 ? ss.filter((r, i) => r && tp[i][2] === 1) : [];
    const seen = new Set(got.pills.map((x) => `${x.src}\u0001${x.text}`)); let pills = got.pills.slice();
    for (const [a, b] of roots) { const g = await card.pillsAt(doc, v.l, n, reading, a, b, t); for (const x of g.pills) { const k = `${x.src}\u0001${x.text}`; if (x.src === "step" || x.src === "macula" || seen.has(k)) continue; seen.add(k); pills.push(x); } }
    for (const x of leadPills(pills)) out.add(`${x.src}\u0001${x.text}`);
  }
  return out;
};
const heldOf = (body) => { const m = {}; for (const box of body.all((x) => x.dataset.part === "entries")) for (const row of box.children.filter((x) => x.is("row"))) { const src = (row.children.find((x) => x.is("src")) || { dataset: {} }).dataset.src; const n = row.all((x) => x.tagName === "button" && x.is("open")).length; m[`${box.dataset.tag}|${src}`] = n; } return m; };
const R = { words: 0, wordsLosing: 0, pillsLost: 0, pillsGained: 0, lostBySource: {}, wordsLosingBySource: {}, gainedBySource: {}, cards: { several_before: 0, one_after: 0, still_several: 0, by_source: {} }, examples: [], gainedExamples: [], ps23: null };
const t0 = Date.now();
for (const b of index.books) {
  if (process.env.ONLY && b.book !== process.env.ONLY) continue;
  for (const ch of b.chapters) {
    const docs = { old: await cards.old.chapter(b.book, ch), new: await cards.new.chapter(b.book, ch) };
    const drawn = [];
    for (const v of docs.new.verses) { let n = 0; for (const e of v.e) { if (e.m !== undefined) continue; n += 1;
      const bodies = {}; for (const k of ["old", "new"]) { bodies[k] = STAND_IN.createElement("div"); const at = cards[k].entryAt(docs[k], v.l, e.i); cards[k].draw(bodies[k], docs[k], at.v, at.e, () => true); }
      drawn.push({ v, e, n, bodies }); } }
    for (let spin = 0; spin < 4000; spin += 1) { await settle(); if (drawn.every((w) => ["old", "new"].every((k) => w.bodies[k].all((x) => x.dataset.part === "entries").every((x) => x.dataset.ready === "1")))) break; }
    for (const w of drawn) {
      R.words += 1;
      const ho = heldOf(w.bodies.old), hn = heldOf(w.bodies.new);
      for (const k of Object.keys(ho)) if (ho[k] > 1) { R.cards.several_before += 1; const src = k.split("|")[1]; const s = (R.cards.by_source[src] = R.cards.by_source[src] || { several_before: 0, one_after: 0, still_several: 0 }); s.several_before += 1; if (hn[k] === 1) { R.cards.one_after += 1; s.one_after += 1; } else { R.cards.still_several += 1; s.still_several += 1; } }
      const po = await restAt(cards.old, docs.old, w.v, w.e, w.n), pn = await restAt(cards.new, docs.new, w.v, w.e, w.n);
      const lost = [...po].filter((x) => !pn.has(x)), gained = [...pn].filter((x) => !po.has(x));
      const where = `${b.book} ${w.v.l} word ${w.n}`;
      if (lost.length) { R.wordsLosing += 1; R.pillsLost += lost.length; const srcs = new Set(); for (const x of lost) { const s = x.split("\u0001")[0]; srcs.add(s); R.lostBySource[s] = (R.lostBySource[s] || 0) + 1; } for (const s of srcs) R.wordsLosingBySource[s] = (R.wordsLosingBySource[s] || 0) + 1; if (R.examples.length < 60) R.examples.push([where, lost.map((x) => x.replace("\u0001", ": "))]); }
      if (gained.length) { R.pillsGained += gained.length; for (const x of gained) { const s = x.split("\u0001")[0]; R.gainedBySource[s] = (R.gainedBySource[s] || 0) + 1; } if (R.gainedExamples.length < 30) R.gainedExamples.push([where, gained.map((x) => x.replace("\u0001", ": "))]); }
      if (process.env.WHERE && process.env.WHERE.split(";").includes(where)) console.error(`WHERE ${where} · lost ${JSON.stringify(lost)} · gained ${JSON.stringify(gained)} · before ${JSON.stringify([...po].filter((x) => x.startsWith("unabridged")))}`);
      for (const x of lost) { const t = x.replace("\u0001", ": "); lostText[t] = (lostText[t] || 0) + 1; }
      for (const x of gained) { const t = x.replace("\u0001", ": "); gainedText[t] = (gainedText[t] || 0) + 1; }
      // the BSB at this word: its cell's words, the pill the block gives the whole word with the cell handed to it
      if (READER) {
        const c = bsbCell(b.book, w.v.l, w.e.i);
        B.words += 1;
        const t0 = c ? String(c[0]).trim() : "";
        if (c && t0 && (c[1] === "WORDS" || (c[1] === "DASH" && t0 === "-"))) {
          const t = t0, k = keyOf(t);
          B.pills += 1;
          // a dash: the BSB's «-», a pill another source may give too (UBS's «-»); counted apart, and the words it
          // gives a «-» pill that had none
          if (c[1] === "DASH") { B.dashPills += 1; if ([...pn].some((x) => keyOf(x.split("\u0001")[1]) === k)) B.dashShared += 1; else B.dashGain += 1; }
          const others = [...pn].map((x) => x.split("\u0001")).filter(([s, tx]) => keyOf(tx) === k).map(([s]) => s);
          const signed = SIGNED.some((re) => re.test(t));
          if (signed) B.signed += 1;
          if (others.length) { B.shared += 1; for (const s of new Set(others)) B.sharedWith[s] = (B.sharedWith[s] || 0) + 1; if (B.examplesShared.length < 20) B.examplesShared.push([where, t, [...new Set(others)]]); if (others.every((s) => RANK_BELOW.has(s))) B.cardShows += 1; }
          else { B.alone += 1; if (signed) B.signedAlone += 1; else B.cardShows += 1; if (B.examplesAlone.length < 20) B.examplesAlone.push([where, t]); }
        } else if (c) B.dash += 1;
      }
      if (b.book === "psalms" && w.v.l === "23:1" && w.n === 4) R.ps23 = { before: [...po], after: [...pn], heldBefore: ho, heldAfter: hn };
    }
  }
  process.stderr.write(`${b.book} · ${R.words} words · ${R.wordsLosing} losing · ${Math.round((Date.now() - t0) / 1000)} s\n`);
}
R.lostText = Object.fromEntries(Object.entries(lostText).sort((a, b) => b[1] - a[1]));
R.gainedText = Object.fromEntries(Object.entries(gainedText).sort((a, b) => b[1] - a[1]));
R.bsb = B;
writeFileSync(OUT, `${JSON.stringify(R, null, 1)}\n`);
console.log(JSON.stringify({ lostTop: Object.entries(R.lostText).slice(0, 15), gainedText: R.gainedText, bsb: { ...B, examplesShared: B.examplesShared.slice(0, 5), examplesAlone: B.examplesAlone.slice(0, 5) } }, null, 1));
console.log(JSON.stringify({ words: R.words, wordsLosing: R.wordsLosing, pillsLost: R.pillsLost, pillsGained: R.pillsGained, lostBySource: R.lostBySource, wordsLosingBySource: R.wordsLosingBySource, gainedBySource: R.gainedBySource, cards: R.cards }, null, 1));
