#!/usr/bin/env node
// RUN: page
// TABLED: spelling-card pieces
// GUARDS: stem-family-rule-v2-a-reading-of-another-stem-is-one-whose-stems-share-no-family-with-the-words
// GUARDS: unpointed-row-rule-v1-a-row-its-source-does-not-point-qualifies-for-no-pointing-and-rests-held-back-where-the-gate-acts
//
// THE POINTING GATE ASKS WHAT THE SOURCES SAY, AND NOTHING MORE (2026-11-06).
// Under "only this pointing", the default, two things withhold a record, and
// each is counted on the card. (Since 13 November 2026 two more are asked
// before them, of the word's place: its entry, and whether it is a name.
// tools/check-entry-gate-v1.mjs and tools/check-names-gate-v1.mjs hold
// those; here the rows they leave are counted as the page counts them: a
// row of another entry is out, a row given as a name is out where the place
// is not one, and a row of the place's own entry stays whatever its points.)
//   - the pointing: a record whose source points the word otherwise; but only
//     where some record of the store points the word as the text does. Where
//     none does (a word in pause, a headword pointed in half) the grade cannot
//     tell a different form from this one, and nothing is withheld. Where it
//     does, since 16 November 2026 a record its source does not point is
//     held back too, counted apart (unpointed-row-rule-v1: a row with no
//     pointing qualifies for none);
//   - the stem: a record whose stems are known (the corpus lane's binyan
//     ledger, version 2 of both files, v105.1, and its extension to three
//     more dictionaries, v173) and none of them is in the family of the
//     word's stems. It is asked of the store's records and, since the
//     extension, of the records of the dictionaries beside the store.
//
//   G1  the page's stem families are the module's, name for name, and the
//       Hebrew stem and its Aramaic name are one family (qal and peal,
//       hiphil and haphel and aphel, piel and pael; stem-family-rule-v2)
//   G2  a verb whose key carries records of another stem: under the default
//       its card withholds exactly those records for the stem, the store's
//       and those beside the store, after the place's gates and the pointing
//       have withheld their own, and says so on its withheld line, naming
//       the stem or stems the sidecar gives the word there
//   G3  the same card under "keep" withholds nothing for the stem, and
//       nothing for the pointing, otherwise pointed or not pointed
//   G4  a word no record of the store points as the text does: under the
//       default its card withholds nothing for the pointing and holds back
//       nothing as not pointed, and has readings
//   G5  a word its place divides, whose whole form carries records of another
//       stem: with its whole-form division pressed, the card says the stem's
//       count there too (the page keeps a filtered copy of the pool on that
//       division, and until 13 November 2026 the copy dropped this count)
//   G6  a word some record of the store points as the text does, with records
//       whose source does not point it: under the default its card holds
//       exactly those back, the store's and those beside the store, counts
//       them apart from the records pointed otherwise (which it withholds,
//       exactly, too), and says so on its withheld line
//       (unpointed-row-rule-v1, 16 November 2026)
//
// VERSION 1 OF THE BINYAN FILES IS WITHDRAWN (the corpus lane, Moses,
// 2026-11-06). A fresh reader checked both by hand and found them not fit to
// withhold with: row stems, M46's own labels 6 wrong and 2 partly wrong of 40
// read, and M5's finding rule takes right readings off qal cards; place
// stems, 7 of 73,843 lines wrong. From then until version 2 was reviewed no
// sidecar carried stems, and G2 held the suspension: a word's card withholds
// nothing for the stem under the default (G3 under "keep" as before). That
// branch stands for any build whose sidecars carry no ledger. A sidecar that
// carries a ledger is checked as G2 always checked it, unless the ledger is
// one of the withdrawn files, which fails.
//
// The words are found in the data, never named: G2's verb in the first served
// zone, in book order, whose sidecar carries the binyan ledger and has such a
// word; G4's word and the suspension's word in the first served zone that has
// one (Amos, first in that order, has no word of G4's kind).
import { allSources } from "./all-sources-v1.mjs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { readFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { gradeRow, isPointed, heldByPointing } from "./pointing-grade-v1.mjs";
import { STEM_FAMILY, isOtherStem } from "./stem-family-v1.mjs";
import { openRouteStore, factsOf } from "./gloss-store-v1.mjs";
import { placeEntry, placeTags, bdbEntriesAt, entryVerdict } from "./entry-gate-v1.mjs";
import { nameWithheld } from "./names-gate-v1.mjs";
import { openBesideTheStore, rowsBeside, besideAtAWord, restingOff } from "./rows-beside-the-store-v1.mjs";
import { defaultZoneUrl, zonesServed } from "./zones-on-disk-v1.mjs";

const pw = await loadPlaywright();
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const store = openRouteStore("data/route-store");
// the binyan files the corpus lane withdrew on 2026-11-06 (place stems v104, row stems v105)
const WITHDRAWN = new Map([
  ["1c54671b66f0207a7bcf9212cae2d6adb07a3b4a56acf3cc103cf7914a411569", "place-stems-v1.jsonl"],
  ["33d94ffb1c03a2407e7a503aaf7ac2d7ecea0a5199ed76477dff64cd526ecb36", "row-stems-v1.jsonl"],
]);
const rowsOf = (k) => (store.routesFor(k) || []).filter((r) => store.index.m_sources[r[3]]);
// what the place's gates and the pointing leave of a word's rows, as the page gates them: a row of another entry
// than the place's is out; a row its source gives as a name is out where the place is not one; a row of the
// place's own entry stays whatever its points; any other row is out where some row of the store points the word as
// the text does and this one points it otherwise or not at all (unpointed-row-rule-v1). A word with no tag is not
// asked its entry, and a book whose places were not read for names is not asked for names.
const gated = (w, rows, grades, isName) => {
  const attested = grades.includes("m");
  const place = placeTags(w) ? placeEntry(placeTags(w)) : null;
  const facts = rows.map(factsOf);
  const bdbHere = place ? bdbEntriesAt(place, facts) : null;
  const verdicts = rows.map((r, j) => (place ? entryVerdict(facts[j], place, bdbHere) : "none"));
  const left = (j) => verdicts[j] !== "other" && !nameWithheld(facts[j], isName);
  return {
    kept: rows.filter((r, j) => left(j) && (verdicts[j] === "this" || !attested || !heldByPointing(grades[j]))),
    byPointing: rows.filter((r, j) => left(j) && verdicts[j] === "none" && attested && heldByPointing(grades[j]) === "x").length,
    byUnpointed: rows.filter((r, j) => left(j) && verdicts[j] === "none" && attested && heldByPointing(grades[j]) === "n").length,
  };
};

// the records beside the store of another stem at a word, as the page counts them for a reader who has set nothing:
// the sources that rest off are out first, then those records' own pointing is asked, then their stem
const beside = openBesideTheStore(".");
const restsOff = restingOff(".", [store.index, ...beside.map((x) => x.index)]);
const besideOfAnotherStem = (w, attested, rs, st) => besideAtAWord(rowsBeside(beside, w.k), { surface: w.s, attested, rowStems: rs, wordStems: st, sourcesOff: restsOff }).ofAnotherStem.length;
// and what their own pointing withholds and holds back there
const besidePointing = (w, attested) => { const at = besideAtAWord(rowsBeside(beside, w.k), { surface: w.s, attested, sourcesOff: restsOff }); return { x: at.byPointing, n: at.byUnpointed }; };

// ---- the words, from the data -----------------------------------------------
const plain = (w) => w && !w.mark && w.k && typeof w.s === "string" && !w.kq && !w.s.includes("\u05BE") && isPointed(w.s);
let ledgered = 0, verb = null, unattested = null, any = null, divided = null, unpointedHere = null;
const withdrawnIn = [];
for (const z of zonesServed()) {
  const p = `data/zones/${z}.lattice.bin`;
  if (!existsSync(p)) continue;
  const side = JSON.parse(gunzipSync(readFileSync(p)).toString("utf8"));
  const hasLedger = !!(side.stems && side.binyan);
  if (hasLedger) {
    ledgered += 1;
    for (const f of side.binyan.files || []) if (WITHDRAWN.has(f.sha256)) withdrawnIn.push(`${z}: ${f.file}`);
  }
  if (unattested && any && unpointedHere && ((verb && divided) || !hasLedger)) continue;
  const zone = JSON.parse(gunzipSync(readFileSync(`data/zones/${z}.bin`)).toString("utf8"));
  // a place is a name where its word is marked; a book whose places were not read for names reads every place as one
  const namesRead = !!((((zone.emitted_from || {}).toggles || {}).lattice || {}).names);
  const isName = (w) => !namesRead || !!w.np;
  for (const sec of zone.sections || []) {
    const ws = (sec.words || []).filter((w) => !w.mark);
    ws.forEach((w, i) => {
      if (!plain(w) || (i > 0 && String(ws[i - 1].s || "").endsWith("\u05BE"))) return;
      const g = side.grades[w.s];
      const rows = rowsOf(w.k);
      if (!rows.length) return;
      const grades = rows.map((r) => gradeRow(r, w.s));
      const attested = grades.includes("m");
      if (!any && attested) any = { zone: z, label: sec.label, s: w.s, k: w.k };
      // G2's word is one its place does not divide, so its card opens on its whole form (a divided word's card
      // opens on its division; G5 holds its whole form). Found on 13 November 2026, when the entry was first
      // asked before the pointing: the first verb with a record of another stem left was then a divided one
      if (hasLedger && !verb && g && Array.isArray(g.st) && g.st.length && side.stems[w.k] && !(Array.isArray(w.pg) && w.pg.length > 1)) {
        const { kept, byPointing } = gated(w, rows, grades, isName(w));
        const rs = side.stems[w.k];
        const ofTheStore = kept.filter((r) => isOtherStem(rs[`${r[3]}\u0001${r[0]}\u0001${r[1]}`], g.st)).length;
        if (ofTheStore > 0) { const besideIt = besideOfAnotherStem(w, attested, rs, g.st); verb = { zone: z, label: sec.label, s: w.s, k: w.k, st: g.st, other: ofTheStore + besideIt, ofTheStore, besideIt, pointed: byPointing }; }
      }
      // G5's word: one its place divides into pieces that spell it, whose whole form's records the stem filters
      if (hasLedger && !divided && g && Array.isArray(g.st) && g.st.length && side.stems[w.k] && Array.isArray(w.pg) && w.pg.length > 1 && w.pg.map((x) => (x && x.k) || "").join("") === w.k) {
        const { kept } = gated(w, rows, grades, isName(w));
        const rs = side.stems[w.k];
        const ofTheStore = kept.filter((r) => isOtherStem(rs[`${r[3]}\u0001${r[0]}\u0001${r[1]}`], g.st)).length;
        if (ofTheStore > 0) { const besideIt = besideOfAnotherStem(w, attested, rs, g.st); divided = { zone: z, label: sec.label, s: w.s, k: w.k, st: g.st, other: ofTheStore + besideIt, ofTheStore, besideIt }; }
      }
      // G6's word: one its place does not divide, the gate acting, with store records its source does not point
      if (!unpointedHere && attested && !(Array.isArray(w.pg) && w.pg.length > 1)) {
        const gt = gated(w, rows, grades, isName(w));
        if (gt.byUnpointed > 0 && gt.kept.length > 0) { const bp = besidePointing(w, attested); unpointedHere = { zone: z, label: sec.label, s: w.s, k: w.k, x: gt.byPointing + bp.x, n: gt.byUnpointed + bp.n, storeX: gt.byPointing, storeN: gt.byUnpointed, besideX: bp.x, besideN: bp.n }; }
      }
      // G4's word keeps a row once its place is asked, so its card has readings to show
      if (!unattested && !attested && grades.includes("x") && (w.pg || []).length === 0 && gated(w, rows, grades, isName(w)).kept.length > 0) unattested = { zone: z, label: sec.label, s: w.s, k: w.k, x: grades.filter((x) => x === "x").length, rows: rows.length };
    });
    if (unattested && any && unpointedHere && ((verb && divided) || !hasLedger)) break;
  }
}

// the Hebrew stem and its Aramaic name: one family each (stem-family-rule-v2)
const JOINS = [["qal", "peal"], ["qal", "peil"], ["hiphil", "haphel"], ["hiphil", "aphel"], ["piel", "pael"], ["hophal", "hephal"]];
const g1 = (r) => {
  const wrong = (r.fam || []).filter(([n, f]) => f !== (STEM_FAMILY[n] || n));
  const famOf = new Map(r.fam || []);
  const apart = JOINS.filter(([a, b]) => (famOf.get(a) || a) !== (famOf.get(b) || b));
  check("G1  the page's stem families are the module's, name for name, and each Hebrew stem shares its family with its Aramaic name", !!r.fam && wrong.length === 0 && apart.length === 0,
    r.fam ? `${r.fam.length} names${wrong.length ? ` · ${wrong.map(([n, f]) => `${n}: ${f}`).join(", ")}` : ""} · ${apart.length ? `apart: ${apart.map((x) => x.join("/")).join(", ")}` : JOINS.map((x) => x.join("/")).join(", ")}` : "the page exposes no stem families");
};

const BASE = defaultZoneUrl().replace(/[?&]b=[^&#]+/, "").replace(/\?$/, "");
const b = allSources(await pw.chromium.launch(launchOptions()));
const open = async (w, masorah, wholeForm = false) => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  await ctx.addInitScript((m) => { try { localStorage.clear(); localStorage.setItem("fh.pointing-stands-2026-11-06", "1"); if (m) localStorage.setItem("fh.masorah", m); } catch { /* fresh reader */ } }, masorah || null);
  const p = await ctx.newPage();
  p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
  await p.goto(`${BASE}${BASE.includes("?") ? "&" : "?"}b=${w.zone}&card=spelling&rail=all&pieces=on&at=${encodeURIComponent(w.label)}`, { waitUntil: "networkidle", timeout: 90000 });
  await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 });
  await p.waitForTimeout(900);
  const r = await p.evaluate(async ({ s, label, wholeForm }) => {
    const strip = (t) => String(t || "").replace(/[\u0591-\u05C7]/gu, "").trim();
    const sec = [...document.querySelectorAll("section.seg")].find((x) => (x.querySelector(".vnum") || {}).textContent?.trim() === label);
    const wb = sec && [...sec.querySelectorAll(".he-text .wb")].find((x) => !x.closest(".wjoin") && strip(x.querySelector(".w")?.textContent) === strip(s));
    if (!wb) return { error: "word not on the page" };
    (wb.querySelector(".w span") || wb.querySelector(".w")).click();
    const t0 = Date.now(); while (Date.now() - t0 < 15000 && !document.querySelector("#hud .r-pills button")) await new Promise((x) => setTimeout(x, 50));
    await new Promise((x) => setTimeout(x, 600));
    // the whole-form division of a word its place divides: the one button of the divisions' row that joins nothing
    if (wholeForm) {
      const whole = [...document.querySelectorAll("#hud > .rows > .b-cut .s-pills button")].find((x) => !x.textContent.includes("+"));
      if (!whole) return { error: "the card offers no whole-form division" };
      whole.click();
      const settled = () => { const read = document.querySelector("#hud > .rows > .b-read"); return !!(read && read.children.length && !read.querySelector(":scope > .r-wait")); };
      const t1 = Date.now(); while (Date.now() - t1 < 15000 && !settled()) await new Promise((x) => setTimeout(x, 50));
      await new Promise((x) => setTimeout(x, 600));
    }
    const pills = document.querySelector("#hud .r-pills");
    return {
      none: (document.querySelector("#hud > .rows > .b-read > p.sources-withheld") || {}).textContent || "",
      pills: pills ? pills.querySelectorAll("button").length : 0,
      withheld: pills ? Number(pills.dataset.withheld || 0) : -1,
      unpointed: pills ? Number(pills.dataset.unpointedWithheld || 0) : -1,
      stem: pills ? Number(pills.dataset.stemWithheld || 0) : -1,
      stems: pills ? String(pills.dataset.stems || "") : "",
      line: (document.querySelector("#hud .withheld-line") || {}).textContent || "",
      families: window.__stemFamily ? null : "the page exposes no stem families",
    };
  }, { s: w.s, label: w.label, wholeForm });
  const fam = await p.evaluate((names) => (window.__stemFamily ? names.map((n) => [n, window.__stemFamily(n)]) : null), [...new Set([...Object.keys(STEM_FAMILY), ...Object.values(STEM_FAMILY), "qal", "niphal", "hiphil", "hophal", "hishtaphel"])]);
  await ctx.close();
  return { ...r, fam };
};

if (withdrawnIn.length) check("G2  no sidecar carries a binyan file the corpus lane withdrew", false, withdrawnIn.slice(0, 6).join(" · "));
else if (!ledgered) {
  // the suspension: no stems anywhere, so nothing is withheld for the stem
  if (!any) check("G2  the stem withholds nothing while the binyan files are withdrawn", false, "no served word has a record pointed as the text points it");
  else {
    const r = await open(any);
    g1(r);
    check("G2  the stem withholds nothing while the binyan files are withdrawn (Moses, 2026-11-06)", !r.error && r.stem === 0 && !/of another stem/u.test(r.line),
      r.error || `no served sidecar carries stems · ${any.zone} ${any.label} ${any.k}: stem ${r.stem} · "${r.line}"`);
    const k = await open(any, "keep");
    check("G3  under \"keep\" the same card withholds nothing for the stem", !k.error && k.stem === 0 && k.withheld === 0 && k.unpointed === 0, k.error || `stem ${k.stem} · pointing ${k.withheld} · not pointed ${k.unpointed} · ${k.pills} readings`);
  }
} else if (!verb) check("G2  a verb's card withholds exactly the records of another stem", false, "no word of a served zone has a record of another stem on its key");
else {
  const r = await open(verb);
  g1(r);
  // the pointing's own count also grades the records beside the store
  // (check-masorah-toggle-v1 holds that count); the stem's count is the
  // store's records and theirs together, counted above as the page counts
  check("G2  a verb's card withholds exactly the records of another stem, after the pointing's own, and names the stem it held them to", !r.error && r.stem === verb.other && r.withheld >= verb.pointed
    && r.line.includes(`${verb.other} of another stem than ${verb.st.join(" or ")}, withheld`) && r.stems === verb.st.join("|"),
    r.error || `${verb.zone} ${verb.label} ${verb.k} (${verb.st.join(", ")}) · stem ${r.stem} of ${verb.other} (${verb.ofTheStore} of the store, ${verb.besideIt} beside it) · pointing ${r.withheld} (the store's own ${verb.pointed}) · "${r.line}"`);
  const k = await open(verb, "keep");
  check("G3  under \"keep\" the same card withholds nothing for the stem, and nothing for the pointing", !k.error && k.stem === 0 && k.withheld === 0 && k.unpointed === 0, k.error || `stem ${k.stem} · pointing ${k.withheld} · not pointed ${k.unpointed} · ${k.pills} readings`);
}
if (!unattested) console.log("  --  G4  not judged: every word of the served zones has a place of its own (STEP's reader is laid on the last of them, step-reader-rule-v1)");
else {
  const u = await open(unattested);
  check("G4  a word no record points as the text does withholds nothing for the pointing, holds back nothing as not pointed, and has readings", !u.error && u.withheld === 0 && u.unpointed === 0 && u.pills > 0,
    u.error || `${unattested.zone} ${unattested.label} ${unattested.k}: ${unattested.x} of ${unattested.rows} records point it otherwise and none as the text does · withheld ${u.withheld} · held back ${u.unpointed} · ${u.pills} readings`);
}
if (ledgered && !withdrawnIn.length) {
  if (!divided) check("G5  a divided word's whole form says what the stem withheld", false, "no served word its place divides has a record of another stem on its whole form");
  else {
    const d = await open(divided, null, true);
    // with pills left the count stands on the withheld line; with none left, in the sentence that says why
    const named = `than ${divided.st.join(" or ")}`;
    const onLine = d.stem === divided.other && d.line.includes(`${divided.other} of another stem ${named}, withheld`);
    const inWords = d.pills === 0 && d.none.includes(`${divided.other} record${divided.other === 1 ? "" : "s"} withheld by the stem`) && d.none.includes(named);
    check("G5  a divided word's whole form says what the stem withheld, on its withheld line or in the sentence that says no record is left", !d.error && (onLine || inWords),
      d.error || `${divided.zone} ${divided.label} ${divided.k} (${divided.st.join(", ")}) · ${divided.other} of another stem (${divided.ofTheStore} of the store, ${divided.besideIt} beside it) · ${d.pills} readings · stem ${d.stem} · "${d.line || d.none}"`);
  }
}
if (!unpointedHere) check("G6  a word's card holds back the records their source does not point, and says how many", false, "no plain word of a served zone has, where some record points it as the text does, a record its source does not point");
else {
  const u = await open(unpointedHere);
  const said = new RegExp(`(^|\\D)${unpointedHere.n} of \\d+ not pointed by their source, held back`, "u");
  check("G6  where the gate acts, a word's card holds back exactly the records their source does not point, the store's and those beside it, withholds exactly those pointed otherwise, and says each apart on its withheld line",
    !u.error && u.unpointed === unpointedHere.n && u.withheld === unpointedHere.x && said.test(u.line),
    u.error || `${unpointedHere.zone} ${unpointedHere.label} ${unpointedHere.k}: held back ${u.unpointed} (counted ${unpointedHere.n}: ${unpointedHere.storeN} of the store, ${unpointedHere.besideN} beside it) · withheld ${u.withheld} (counted ${unpointedHere.x}: ${unpointedHere.storeX} and ${unpointedHere.besideX}) · "${u.line}"`);
}
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
