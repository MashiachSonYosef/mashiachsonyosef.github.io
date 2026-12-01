#!/usr/bin/env node
// Ship 32 (adapted from ship 31's measure-homonyms.mjs): what the senses by stem and the one-entry rule change in the
// pills at rest, over every word of the 39 books. The place card's block is lifted from two module files (live, and
// the ship tree) and run in Node as tools/measure-card-source-fillout-v1.mjs runs it, each handed the BSB's cells and
// the stems the lattice sidecar carries for a form's places in its book (grades[surface].st), as the reader hands
// them; each word's pills at rest asked as the reader asks them (the whole word's cell, with the root's cells for the
// dictionaries, then the reader's leadPills, copied from zone.html). Every pill that leaves or comes is tallied by
// source and text, and each change put to its cause.
// Usage: node measure-senses.mjs <old place-card-v1.mjs> <new place-card-v1.mjs> <page data dir> <out.json> <reader dir>
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";
const [OLD, NEW, PAGE_FILES, OUT, READER] = process.argv.slice(2);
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
const lattices = new Map();
const stems = (book, s) => { if (!lattices.has(book)) { const f = join(READER, "data", "zones", `${book}.lattice.bin`); lattices.set(book, existsSync(f) ? JSON.parse(gunzipSync(readFileSync(f)).toString("utf8")).grades || {} : {}); } const g = lattices.get(book)[String(s).replace(/[\[\]()]/gu, "")]; return g && Array.isArray(g.st) && g.st.length ? g.st : null; };
const bsbBooks = new Map();
const suggested = (book, label, i) => {
  if (!bsbBooks.has(book)) {
    const F = JSON.parse(readFileSync(join(READER, "data", "source-suggested", `${book}.json`), "utf8")), Z = JSON.parse(gunzipSync(readFileSync(join(READER, "data", "zones", `${book}.bin`))).toString("utf8"));
    const at = new Map(); let n = 0; for (const sec of Z.sections) { if (!at.has(sec.label)) at.set(sec.label, n); n += (sec.words || []).length; }
    bsbBooks.set(book, { places: F.places, at });
  }
  const b = bsbBooks.get(book); return b.at.has(label) && Number.isInteger(i) ? b.places[b.at.get(label) + i] || null : null;
};
const faults = [];
const cardOf = (path) => {
  const src = readFileSync(path, "utf8"); const a = [...src.matchAll(HEAD)][0].index + 1; const z = src.indexOf(END, a);
  const body = src.slice(a, z).replace(/^([ \t]*)export const /mu, "$1const ");
  return new Function("document", "fetch", `"use strict";\n${body}\nreturn placeCardOf;`)(STAND_IN, fetchFromDisk)({ data: DATA_AT, fault: (w) => faults.push(w), suggested, ...(process.env.NOSTEMS ? {} : { stems }) });
};
const leadPills = (pills) => {
  const by = new Map();
  for (const x of pills || []) { if (!by.has(x.src)) by.set(x.src, []); by.get(x.src).push(x); }
  const keep = new Set();
  for (const [src, xs] of by) {
    if (src === "step" || src === "macula") { xs.forEach((x) => keep.add(x)); continue; }
    const cited = xs.filter((x) => x.cites); const first = xs.filter((x) => x.first);
    (cited.length ? cited : first.length ? first : [xs.find((x) => !x.colloc) || xs[0]]).forEach((x) => keep.add(x));
  }
  return (pills || []).filter((x) => keep.has(x));
};
const LET = (s) => [...String(s || "")].filter((c) => c >= "א" && c <= "ת").length;
const spans = (hebs) => { let a = 0; return hebs.map((h) => { const n = LET(h); const r = n ? [a, a + n - 1] : null; a += n; return r; }); };
const cards = { old: cardOf(OLD), new: cardOf(NEW) };
const index = await cards.new.index(); await cards.old.index();
const restAt = async (card, doc, v, e, n) => {
  const out = new Map();
  for (const f of e.f) {
    const reading = e.f.length === 1 ? "form" : f.r === 2 ? "ketiv" : "qere";
    const tp = (f.t && f.t.p) || []; const t = tp.reduce((s, p) => s + LET(p[3]), 0); if (!t) continue;
    const got = await card.pillsAt(doc, v.l, n, reading, 0, t - 1, t);
    const ss = spans(tp.map((p) => p[3])); const roots = tp.length > 1 ? ss.filter((r, i) => r && tp[i][2] === 1) : [];
    const seen = new Set(got.pills.map((x) => `${x.src}\u0001${x.text}`)); const pills = got.pills.slice();
    for (const [a, b] of roots) { const g = await card.pillsAt(doc, v.l, n, reading, a, b, t); for (const x of g.pills) { const k = `${x.src}\u0001${x.text}`; if (x.src === "step" || x.src === "macula" || seen.has(k)) continue; seen.add(k); pills.push(x); } }
    for (const x of leadPills(pills)) out.set(`${x.src}\u0001${x.text}`, x);
  }
  return out;
};
const STEM_SAYS = "its section of this word's stem";
const causeOf = (side, x) => {
  if (side === "gained" && String(x.how).includes(STEM_SAYS)) return "the stem's own section";
  if (side === "lost" && x.src === "unfoldingword_uhal") return "the Unlocked lexicon's deeper senses";
  if (side === "lost" && x.cites && (x.src === "unabridged_bdb_1906" || x.src === "openscriptures_bdb_1906")) return "a line citing the verse from a record the card does not hold";
  if (side === "lost" && x.src === "unabridged_bdb_1906" && x.first) return "the unabridged BDB's first line, the stem's own section standing in its place";
  return "another";
};
const keyOf = (t) => String(t).split("/").map((x) => x.trim()).join(" + ").toLowerCase();
const R = { shown: { textsLost: 0, textsGained: 0, wordsLosing: 0, wordsGaining: 0, lostText: {}, gainedText: {}, examples: [] }, words: 0, wordsChanged: 0, pillsLost: 0, pillsGained: 0, bySource: {}, byCause: {}, wordsByCause: {}, stemPlaces: 0, stemPlacesByStem: {}, lostText: {}, gainedText: {}, examples: {}, witnesses: {} };
const WITNESS = new Set(["genesis 1:1 word 2", "genesis 1:1 word 3", "genesis 1:1 word 4", "joshua 17:15 word 11", "joshua 17:18 word 8", "leviticus 20:17 word 18", "ruth 4:19 word 2", "joshua 3:10 word 9", ...(process.env.WHERE ? process.env.WHERE.split(";") : [])]);
const bump = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const t0 = Date.now();
for (const b of index.books) {
  if (process.env.ONLY && !process.env.ONLY.split(",").includes(b.book)) continue;
  for (const ch of b.chapters) {
    const docs = { old: await cards.old.chapter(b.book, ch), new: await cards.new.chapter(b.book, ch) };
    for (const v of docs.new.verses) {
      let n = 0; const ve = docs.old.verses.find((x) => x.l === v.l);
      for (const e of v.e) {
        if (e.m !== undefined) continue; n += 1; R.words += 1;
        const eo = ve.e.find((x) => x.m === undefined && x.i === e.i);
        const po = await restAt(cards.old, docs.old, ve, eo, n), pn = await restAt(cards.new, docs.new, v, e, n);
        const lost = [...po.keys()].filter((k) => !pn.has(k)), gained = [...pn.keys()].filter((k) => !po.has(k));
        const where = `${b.book} ${v.l} word ${n}`;
        if (WITNESS.has(where)) R.witnesses[where] = { before: [...po.keys()].map((k) => k.replace("\u0001", ": ")), after: [...pn.keys()].map((k) => k.replace("\u0001", ": ")) };
        if (!lost.length && !gained.length) continue;
        R.wordsChanged += 1;
        // what a reader sees: a pill's text once, whoever gives it (the card shows one pill a reading)
        { const to = new Set([...po.values()].map((x) => keyOf(x.text))), tn = new Set([...pn.values()].map((x) => keyOf(x.text)));
          const tl = [...to].filter((t) => !tn.has(t)), tg = [...tn].filter((t) => !to.has(t));
          if (tl.length) { R.shown.wordsLosing += 1; R.shown.textsLost += tl.length; for (const t of tl) bump(R.shown.lostText, t); }
          if (tg.length) { R.shown.wordsGaining += 1; R.shown.textsGained += tg.length; for (const t of tg) bump(R.shown.gainedText, t); }
          if ((tl.length || tg.length) && R.shown.examples.length < 60) R.shown.examples.push(`${where} · leave ${JSON.stringify(tl)} · come ${JSON.stringify(tg)}`); }
        const causes = new Set();
        for (const [side, ks, m] of [["lost", lost, po], ["gained", gained, pn]]) for (const k of ks) {
          const x = m.get(k); const c = causeOf(side, x); causes.add(c);
          R[side === "lost" ? "pillsLost" : "pillsGained"] += 1;
          const s = (R.bySource[x.src] = R.bySource[x.src] || { lost: 0, gained: 0 }); s[side] += 1;
          const bc = (R.byCause[c] = R.byCause[c] || { lost: 0, gained: 0 }); bc[side] += 1;
          bump(side === "lost" ? R.lostText : R.gainedText, `${x.src}: ${x.text}`);
          const ex = (R.examples[c] = R.examples[c] || []); if (ex.length < 40) ex.push(`${where} · ${side} ${x.src}: «${x.text}»`);
        }
        for (const c of causes) bump(R.wordsByCause, c);
        if ([...pn.values()].some((x) => String(x.how).includes(STEM_SAYS))) { R.stemPlaces += 1; const st = stems(b.book, (e.f.find((f) => f.s !== undefined) || e).s); bump(R.stemPlacesByStem, (st || ["?"]).join("|")); }
      }
    }
  }
  process.stderr.write(`${b.book} · ${R.words} words · ${R.wordsChanged} changed · ${Math.round((Date.now() - t0) / 1000)} s\n`);
}
const top = (o, n = 40) => Object.fromEntries(Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n));
R.shown.lostText = top(R.shown.lostText, 300); R.shown.gainedText = top(R.shown.gainedText, 300); R.lostText = top(R.lostText, 300); R.gainedText = top(R.gainedText, 300); R.faults = faults.slice(0, 20); R.faultCount = faults.length;
writeFileSync(OUT, `${JSON.stringify(R, null, 1)}\n`);
console.log(JSON.stringify({ shown: { ...R.shown, lostText: top(R.shown.lostText, 25), gainedText: top(R.shown.gainedText, 25), examples: R.shown.examples.slice(0, 10) } }, null, 1));
console.log(JSON.stringify({ words: R.words, wordsChanged: R.wordsChanged, pillsLost: R.pillsLost, pillsGained: R.pillsGained, bySource: R.bySource, byCause: R.byCause, wordsByCause: R.wordsByCause, stemPlaces: R.stemPlaces, stemPlacesByStem: R.stemPlacesByStem, lostTop: top(R.lostText, 15), gainedTop: top(R.gainedText, 15), faults: faults.length }, null, 1));
