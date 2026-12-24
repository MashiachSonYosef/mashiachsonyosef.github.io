#!/usr/bin/env node
// RUN: tree
// GUARDS: lattice-projection-rule-v1-the-lattice-is-projected-over-a-zones-own-positions-and-never-replaces-the-store, line-rule-v1-a-line-under-a-word-is-a-reading-never-an-entry
// LEDGER: -
// no frame letter. A check reads the record and judges it; it is not the
// ledger for one.
//
// The lattice (v13, relay v251, pinned in data/lattice-v13/) is projected over a zone by
// tools/project-lattice-v13-v1.mjs: small fields on the word (hg, hm, ld), a typed receipt, and a sidecar <slug>.lattice.bin the card fetches on
// demand. This reads what was written and asks the file the questions the
// rule makes:
//
//   L1  the projector still declares the rule this check enforces
//   L2  every layered zone carries the receipt the rule names, and its
//       sidecar is beside it, pinned, and of the schema the receipt names
//   L3  hg stands only on a word that carries a headword, and is what a row of
//       that headword in the served store reads, credited to that row's source,
//       license key and year (rule 1: a card the store does not hold is never
//       shown); the receipt's counts are the zone's counts, recounted. With
//       the lattice on this machine it is the first card of the stack the
//       lattice sorts at the place, in that order, that rests open and gives
//       a gloss without Strong's sign, rebuilt by this check's own road (an
//       entry, or a signed one, only where no such card is there), and a word
//       whose headword has such a card carries it
//   L4  in the sidecar every graded surface grades exactly the cards its key
//       carries, in the lattice's order, and every first-under entry names a
//       card of that key
//   L4b every order's leader is credited to a row that carries its reading
//       under the store's own rule (carriersOf: the printed form), with that
//       row's wording year; under the orders that sort the whole pool
//       (masoretic, vowels differ, cites here) it is the OLDEST such row —
//       the source the card credits for the same pill. (Until 10 November
//       2026 the projector found carriers by the text as written, and 16,816
//       leaders on the 39 books stood on part of their carriers.)
//   L4c the citations are the verse's: a surface's entry for another verse
//       (v[<verse>]) lists cards of its key, differs from the first verse's
//       list, and names a leader the store holds; and where the corpus
//       lane's lattice is on this machine (--lattice <dir>, or LATTICE_DIR)
//       every graded word place reads exactly the cards that name its own
//       verse. Without the lattice that half says it was not judged.
//   L4e a card's letter is its row's own grade: g[n] is what the headwords of
//       row n of the key say of the surface (pointing-grade-rule-v5), and with
//       the lattice on this machine it is the lattice's own line for the key
//       and the surface
//   L4d the two leaders that rank the whole pool by the pointing (o.m, the
//       first group a matching card carries; o.x, the first a contradicting
//       one does) are rebuilt by this check's own road: every group of the
//       store's pool for the key, its tier the best grade of any row carrying
//       it (the row's own headwords, else its lattice card's grade by
//       fingerprint), sorted by that rank and the pool's own order, the
//       leader the top group where it is of the tier the order asks and none
//       where it is not, credited to its oldest carrier. On a book the record
//       of dictionary kinds reaches (its scope, the thirty-nine books) the
//       pool is read with Strong's sign last and the sign is the first key
//       of that sort (zone-gloss-rule-v8, the lead's calls of 15 November
//       2026), so a group carrying the sign does not lead because its tier
//       ranks better; on any other book, today's order. Before either key, on
//       every book, stands the line rule's: a reading a gloss row gives comes
//       before every reading only an entry, a definition or a list gives
//       (ship 45; which row is one is asked of line-rule-v1)
//   L5  a card is a row of the store: where the store served is the one the
//       lattice names a key's record counts the key's rows, one card for each,
//       and with the lattice on this machine card n is row n by its source,
//       its rank and the hash of its words. Where the store has moved since,
//       a record carries a fingerprint for each card, every one finds its
//       row, and the cards with no row and the rows with no card are the
//       counts the sidecar says; a record that only counts is refused there
//   L6  the sidecar's sources are the lattice files the corpus lane sealed, by
//       the sha256 its pinned receipt gives each, and the zone's receipt says
//       the same
//   L9  a line is a reading, never an entry (line-rule-v1, ship 45): under the
//       orders that sort the whole pool (o.m, o.x, o.c, v[...].c), and as hg,
//       no reading only an entry, a definition or a list gives stands where
//       the key has a gloss that rests open; under the filters (o.l, o.la,
//       o.s) none stands where a gloss row the filter keeps is there to lead
//   L7  the reader's positions read the layer, so a projected zone is drawn
//       live and an unprojected one dead
//   L8  the parts ride ONLY on a word the catalog answers nothing for, every
//       piece names a role and at least one witness, the witnesses named on
//       the receipt are in the store under the posture it records, and the
//       line of such a word is still bare — the frame's finding stands
//
// THE STORE A SIDECAR'S LEADERS WERE BAKED OVER (dictionary-kinds-rule-v1,
// 15 November 2026): a book the record of what each dictionary is rests shut
// (the thirty-nine books) is projected over the rows that rest open, and its
// sidecar says so (rests_off), so L4 and L4b ask its leaders of the store
// opened at rest; any other book's, of the store whole. L5 joins the
// lattice's own cards, which the corpus lane wrote over the store whole, and
// asks the store whole.
//
// Run: node tools/check-lattice-projection-v1.mjs [--zones data/zones]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { openRouteStore, opensWithStrongSign } from "./gloss-store-v1.mjs";
import { gradeRow } from "./pointing-grade-v1.mjs";
import { readKinds, restsOffIn } from "./dictionary-kinds-v1.mjs";
import { isOtherStem } from "./stem-family-v1.mjs";
import { isEntryRow } from "./line-rule-v1.mjs";
import { fnv1a, LATTICE_RULE_ID, SIDECAR_SCHEMA, unpackLeaders, cardsIn, cardOfRow } from "./lattice-lib-v1.mjs";
import { isSidecar } from "./zones-on-disk-v1.mjs";
import { PinFault } from "./pinned-v1.mjs";
import { LATTICE_HOME, CORPUS_FILES, positionsFile, readLatticePin, openLattice, readPositions, hash16 } from "./lattice-v13-v1.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const K3 = join(HERE, "..");
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const ZONES = arg("zones", join(K3, "data", "zones"));
// the corpus lane's lattice, where this machine holds it (it is too large to
// keep beside the door): L4c's second half reads it
const LATTICE = arg("lattice", process.env.LATTICE_DIR || null);
const PROJECTOR = join(HERE, "project-lattice-v13-v1.mjs");

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const note = (arr, s) => { arr.push(arr.length < 12 ? s : null); };
const few = (arr, n = 3) => arr.filter(Boolean).slice(0, n).join(" · ");

// L1
{
  const src = readFileSync(PROJECTOR, "utf8");
  const gone = [];
  if (!src.includes(LATTICE_RULE_ID)) gone.push("the rule id");
  for (const [name, re] of [["the store clause", /The store stays the store/u], ["the join clause", /proved by the key/u], ["the parts clause", /a bare word stays bare/u], ["the maqaf clause", /maqaf toggle is a different question/u]])
    if (!re.test(src)) gone.push(name);
  check("L1  the projector still declares the rule this check enforces", gone.length === 0, gone.length ? `${gone.join(", ")} gone from ${PROJECTOR.split("/").pop()}` : "quoted from the rule declared before output");
}

if (!existsSync(ZONES)) { console.log(`\nSKIPPED — no zones at ${ZONES}`); process.exit(bad ? 1 : 3); }
const load = (f) => { try { return JSON.parse(gunzipSync(readFileSync(join(ZONES, f))).toString("utf8")); } catch { return null; } };
const store = openRouteStore(join(K3, "data", "route-store"));
const kinds = readKinds(join(K3, "data"));
// a book the record rests shut is baked with Strong's sign last as well (zone-gloss-rule-v8): the same scope
const storeAtRest = openRouteStore(join(K3, "data", "route-store"), { atRest: true, signLast: true });
const labels = new Set(Object.values(store.index.m_sources || {}).map((m) => m.label));
const pins = existsSync(join(K3, "data", "zone-store-v1.json")) ? (JSON.parse(readFileSync(join(K3, "data", "zone-store-v1.json"), "utf8")).pins || {}) : {};
const layered = [];
for (const f of readdirSync(ZONES).filter((x) => x.endsWith(".bin") && !isSidecar(x)).sort()) {
  const z = load(f); if (!z) continue;
  const t = z.emitted_from && z.emitted_from.toggles && z.emitted_from.toggles.lattice;
  if (t) layered.push({ slug: f.replace(/\.bin$/u, ""), z, t });
}
if (!layered.length) { console.log("\nSKIPPED — no zone on this shelf carries the lattice layer"); process.exit(bad ? 1 : 3); }
console.log(`\n— ${layered.length} zones carry the lattice layer —`);
// the pinned receipt every file of the lattice is named by, and the lattice's whole-corpus files where they are here
let pinned = null, lat = null, pinFault = null;
try { pinned = readLatticePin(join(K3, LATTICE_HOME, "PIN.json")); if (LATTICE && existsSync(LATTICE)) lat = openLattice(LATTICE, pinned.receipt, null); } catch (e) { if (!(e instanceof PinFault)) throw e; pinFault = e.message; }

// whether a row is an entry, a definition or a list is asked in its one home (line-rule-v1); what follows from it, the
// order and the leader, this check works out for itself
const entryRow = isEntryRow;
const said = (t) => String(t).trim().toLowerCase().replace(/\s*\/\s*/gu, " + ").replace(/\.$/u, "");
const l9 = []; let entriesLead = 0, linesJudged = 0;
const l2 = [], l3 = [], l4 = [], l4b = [], l4c = [], l4d = [], l4e = [], l5 = [], l6 = [], l8 = [];
if (pinFault) note(l6, pinFault);
let lettersHeld = 0, linesRead = 0, headwordsRead = 0;
let rebuiltLeaders = 0, signedFirstBooks = 0;
let leadersHeld = 0, versesOwn = 0, placesRead = 0, booksRead = 0;
const labelOfRow = (row) => (store.index.m_sources[row[3]] || {}).label;
const yearOfRow = (row) => { const y = store.wordingYear(row); return Number.isFinite(y) ? y : null; };
let hgAll = 0, ldAll = 0, surfacesAll = 0, joinRows = 0, joinHits = 0, cardsAll = 0, rowsLeft = 0, pcAll = 0, pcPieces = 0, bareAll = 0;
const ROLES = new Set(["prefix", "core", "suffix", "between_cores"]);
for (const { slug, z, t } of layered) {
  // L2
  const sp = join(ZONES, `${slug}.lattice.bin`);
  if (t.rule !== LATTICE_RULE_ID || !t.projected_by || !t.projected_on || !t.counts || !t.source) note(l2, `${slug}: receipt incomplete`);
  if (!existsSync(sp)) { note(l2, `${slug}: no ${slug}.lattice.bin beside it`); continue; }
  if (!pins[`${slug}.lattice.bin`]) note(l2, `${slug}: ${slug}.lattice.bin is not pinned in the store record`);
  const s = unpackLeaders(load(`${slug}.lattice.bin`));
  if (!s || s.schema_version !== SIDECAR_SCHEMA || s.rule_id !== LATTICE_RULE_ID) { note(l2, `${slug}: sidecar is ${s ? s.schema_version : "unreadable"}`); continue; }
  const pb = z.emitted_from.post_build;
  if (!(pb && Array.isArray(pb.wrote) && pb.wrote.includes("emitted_from.toggles") && String(pb.by || "").includes("project-lattice-v13-v1"))) note(l2, `${slug}: the write is not typed under the single-pass exemption`);
  // L3
  let hg = 0, ld = 0, hgNoH = 0, hgNoM = 0, hgNotHeld = 0, hgEntry = 0;
  const heldAs = new Map();   // headword, reading and credit -> the rows of the headword that read so
  const bakedHere = restsOffIn(kinds.rec, z) ? storeAtRest : store;
  for (const sec of z.sections || []) for (const w of sec.words || []) {
    if (w.ld) ld += 1;
    if (w.hg === undefined) continue;
    hg += 1;
    if (!w.h) { hgNoH += 1; continue; }
    if (typeof w.hg !== "string" || !w.hg.trim() || !w.hm || !w.hm.m || !w.hm.lic) { hgNoM += 1; continue; }
    const id = `${w.h}\t${w.hg}\t${w.hm.m}\t${w.hm.y}`;
    if (!heldAs.has(id)) heldAs.set(id, (bakedHere.routesFor(w.h) || []).filter((row) => labelOfRow(row) === w.hm.m && (store.index.m_sources[row[3]] || {}).licensePosture === w.hm.lic
      && (/^\d{4}$/u.test(String(row[4])) ? Number(row[4]) : null) === w.hm.y && store.readingsOf(row)[0] === w.hg));
    const rows = heldAs.get(id);
    if (!rows.length) hgNotHeld += 1;
    // L9 on the headword: an entry only where its whole stack is entries
    else { linesJudged += 1; if (rows.every(entryRow)) { entriesLead += 1; if ((bakedHere.routesFor(w.h) || []).some((r) => !entryRow(r) && store.readingsOf(r).length && !(bakedHere.signLast && opensWithStrongSign(store.readingsOf(r)[0])))) hgEntry += 1; } }
  }
  if (hgEntry) note(l9, `${slug}: ${hgEntry} words read an entry under the headword where the headword has a gloss`);
  if (hgNoH) note(l3, `${slug}: ${hgNoH} words carry hg without a headword`);
  if (hgNoM) note(l3, `${slug}: ${hgNoM} words carry an hg with no text or no credit`);
  if (hgNotHeld) note(l3, `${slug}: ${hgNotHeld} words carry an hg no row of their headword in the served store reads`);
  if (t.counts.hg !== hg || t.counts.ld !== ld) note(l3, `${slug}: receipt says hg ${t.counts.hg} / ld ${t.counts.ld}, the zone carries ${hg} / ${ld}`);
  hgAll += hg; ldAll += ld;
  // L8 — the parts, and the finding they stand on
  {
    const wit = (t.pieces || {}).witnesses || {};
    if (!t.pieces || !Object.keys(wit).length) note(l8, `${slug}: the receipt records no piece witnesses`);
    for (const [field, w] of Object.entries(wit)) {
      const src = Object.values(store.index.m_sources || {}).find((m) => m.label === w.label);
      if (!src) note(l8, `${slug}: ${field} names ${String(w.label).slice(0, 40)}…, which the store does not carry`);
      else if (src.licensePosture !== w.licence) note(l8, `${slug}: ${field} says ${w.licence}, the store says ${src.licensePosture}`);
    }
    let pc = 0, pieces = 0, bare = 0;
    for (const sec of z.sections || []) for (const w of sec.words || []) {
      if (w.mark) continue;
      const ks = w.w ? w.w.map((r) => r.k).filter(Boolean) : w.k ? [w.k] : [];
      if (!ks.length) continue;
      const answered = ks.some((k) => z.gloss[k]) || !!(w.h && z.gloss[w.h]);
      if (!answered) bare += 1;
      if (!w.pc) continue;
      pc += 1; pieces += w.pc.length;
      // the whole of the rule, on the file: only on a word nothing answers,
      // every piece with a role and a witness, and the line still bare
      if (answered) note(l8, `${slug}: ${sec.label} carries parts on a word the catalog answers`);
      if (!w.pc.length) note(l8, `${slug}: ${sec.label} carries an empty parts list`);
      for (const x of w.pc) {
        if (!ROLES.has(x.r)) note(l8, `${slug}: ${sec.label} has a piece with role ${JSON.stringify(x.r)}`);
        if (!x.s) note(l8, `${slug}: ${sec.label} has a piece with no Hebrew`);
        if (!x.t && !x.m) note(l8, `${slug}: ${sec.label} has a piece no witness answers for`);
      }
    }
    const c = t.counts || {};
    if (c.pc !== pc || c.pc_pieces !== pieces) note(l8, `${slug}: receipt says ${c.pc} words / ${c.pc_pieces} pieces, the zone carries ${pc} / ${pieces}`);
    if (c.bare !== bare) note(l8, `${slug}: receipt says ${c.bare} bare words, the zone carries ${bare}`);
    pcAll += pc; pcPieces += pieces; bareAll += bare;
  }
  // L4
  const routes = s.routes || {}, grades = s.grades || {};
  let badLen = 0, badFirst = 0;
  // since the pointing grade (now pointing-grade-rule-v5) a leader rests on
  // the row's own grade where the store row carries its headwords, and on
  // the lattice card's grade where it does not — so the tier a leader leads
  // must exist among the
  // key's cards OR among the key's store rows graded by their own headwords
  // against this surface. The sidecar says which rule it was projected under.
  const rowGraded = !!(s.first_under && s.first_under.row_grade);
  // the store this book's leaders were baked over: at rest where the record rests the book shut, else whole
  const baked = restsOffIn(kinds.rec, z) ? storeAtRest : store;
  for (const [surface, gr] of Object.entries(grades)) {
    // a key the store has no row under carries no card, and its surface is recorded with none
    const r = routes[gr.k] || (store.routesWhole(gr.k) ? null : { c: 0 });
    if (!r || cardsIn(r) !== gr.g.length) { badLen += 1; continue; }
    if (!/^[mnx-]*$/u.test(gr.g)) badLen += 1;
    if ((gr.n || []).some((ix) => ix >= cardsIn(r))) badFirst += 1;
    const own = rowGraded ? new Set((baked.routesFor(gr.k) || []).filter((row) => store.index.m_sources[row[3]]).map((row) => gradeRow(row, surface)).filter((g) => g !== "-")) : new Set();
    const has = (ch) => gr.g.includes(ch) || own.has(ch);
    // a first-under entry is [reading, source label, licence key, year]:
    // the reading is one the card would group, its witness is a source the
    // store holds, and the tier it leads must exist among the key's cards
    for (const [ch, first] of Object.entries(gr.o || {})) {
      if (first === null) continue;
      // l and la carry their carriers as a fifth element: ids the store
      // holds, at least one, la's disjoint from l's (la is the leader with
      // l's carriers out); la stands only beside a leader
      const withBy = ch === "l" || ch === "la";
      if (!Array.isArray(first) || first.length !== (withBy ? 5 : 4) || !String(first[0] || "").trim() || !labels.has(first[1])) badFirst += 1;
      else if (withBy && (!Array.isArray(first[4]) || !first[4].length || first[4].some((id) => !store.index.m_sources[id]))) badFirst += 1;
      else if (ch === "la" && (!Array.isArray(gr.o.l) || !Array.isArray(gr.o.l[4]) || gr.o.l[4].some((id) => first[4].includes(id)))) badFirst += 1;
      // the tier a leader leads must exist among the key's cards. The two
      // masorah filter leaders lead a set, not a tier: strict needs a match
      // card; lenient needs any card that is not a mismatch, and an ungraded
      // row counts, so only an all-mismatch grade string refuses it
      // strict keeps only rows graded m, so its leader implies an m card.
      // Lenient keeps ungraded rows too — store rows the lattice never
      // carded — so an all-mismatch grade string can still have a lenient
      // leader; there is nothing in g alone that refuses it. The first
      // draft refused it and was wrong at 92 surfaces across three books.
      // Since 16 November 2026 (unpointed-row-rule-v1) lenient keeps only
      // rows graded m where any row is, and every row where none is: still
      // nothing in g alone refuses it, since the rows' own grades decide
      // whether any row is m, not the lattice's cards.
      else if (ch === "s" && !has("m")) badFirst += 1;
      else if (!["c", "l", "la", "s"].includes(ch) && !has(ch)) badFirst += 1;
    }
  }
  // L4b — who a leader is credited to
  {
    let notACarrier = 0, notTheOldest = 0;
    const WHOLE_POOL = new Set(["m", "x", "c"]);
    const judge = (k, ch, first) => {
      if (!Array.isArray(first)) return;
      leadersHeld += 1;
      const carriers = baked.carriersOf(baked.routesFor(k) || [], first[0]);
      if (!carriers.some((row) => labelOfRow(row) === first[1] && yearOfRow(row) === (first[3] ?? null))) { notACarrier += 1; return; }
      if (WHOLE_POOL.has(ch) && !(labelOfRow(carriers[0]) === first[1] && yearOfRow(carriers[0]) === (first[3] ?? null))) notTheOldest += 1;
    };
    for (const gr of Object.values(grades)) {
      for (const [ch, first] of Object.entries(gr.o || {})) judge(gr.k, ch, first);
      for (const own of Object.values(gr.v || {})) judge(gr.k, "c", own && own.c);
    }
    if (notACarrier) note(l4b, `${slug}: ${notACarrier} leaders credited to a row that does not carry the reading`);
    if (notTheOldest) note(l4b, `${slug}: ${notTheOldest} leaders of a whole-pool order credited to another carrier than the oldest`);
  }
  // L4d — o.m and o.x, rebuilt by the check's own road: the pool's groups ranked by the best grade any carrier earns,
  // Strong's sign first on a book of the scope
  {
    const signFirst = baked === storeAtRest && baked.signLast;
    if (signFirst) signedFirstBooks += 1;
    const TIER = { m: 0, n: 1, x: 2 };
    let off = 0, ex = "";
    for (const [surface, gr] of Object.entries(grades)) {
      const r = routes[gr.k];
      if (!r || !gr.o) continue;
      const srows = baked.routesFor(gr.k) || [], cardOf = cardOfRow(s, baked, gr.k);
      const gradeOf = (row) => { const sg = gradeRow(row, surface); if (sg !== "-") return sg; const ix = cardOf(row); return ix < 0 ? "-" : gr.g[ix] || "-"; };
      const info = baked.readingPool(srows, "oldest").map((grp, at) => {
        const carriers = baked.carriersOf(srows, grp.text);
        let tier = 3;
        for (const row of carriers) { const t = TIER[gradeOf(row)]; if (t !== undefined && t < tier) tier = t; }
        return { text: grp.text, tier, carriers, at, en: carriers.every(entryRow) ? 1 : 0, sg: signFirst && opensWithStrongSign(grp.text) ? 1 : 0 };
      });
      const firstUnder = (rank, only) => {
        const top = [...info].sort((a, b) => a.en - b.en || a.sg - b.sg || rank(a) - rank(b) || a.at - b.at)[0];
        if (!top || !only(top) || !top.carriers.length) return null;
        const row = top.carriers[0], src = store.index.m_sources[row[3]];
        return [top.text, src.label, src.licensePosture, yearOfRow(row)];
      };
      for (const [ch, want] of [["m", firstUnder((g) => g.tier, (g) => g.tier === 0)], ["x", firstUnder((g) => ({ 2: 0, 1: 1, 0: 2 })[g.tier] ?? 3, (g) => g.tier === 2)]]) {
        rebuiltLeaders += 1;
        if (JSON.stringify(gr.o[ch] ?? null) !== JSON.stringify(want)) { off += 1; if (!ex) ex = `${surface} o.${ch}: the sidecar ${JSON.stringify(gr.o[ch] ?? null).slice(0, 60)}, rebuilt ${JSON.stringify(want).slice(0, 60)}`; }
      }
    }
    if (off) note(l4d, `${slug}: ${off} of o.m and o.x are not the first group under the pointing's rank${signFirst ? ", Strong's sign first" : ""} (${ex})`);
  }
  // L9 — a line is a reading, never an entry: the leaders of the whole-pool orders, then the filters'
  {
    let wrong = 0, ex = "";
    const say = (surface, ch, first) => { wrong += 1; if (!ex) ex = `${surface} ${ch}: ${JSON.stringify(first).slice(0, 80)}`; };
    for (const [surface, gr] of Object.entries(grades)) {
      const rows = (baked.routesFor(gr.k) || []).filter((r) => store.index.m_sources[r[3]] && baked.readingsOf(r).length), gloss = rows.filter((r) => !entryRow(r));
      const onlyAnEntry = (first) => { const t = said(first[0]); return !gloss.some((r) => baked.readingsOf(r).some((x) => said(x) === t)); };
      const whole = [["o.m", (gr.o || {}).m], ["o.x", (gr.o || {}).x], ["o.c", (gr.o || {}).c], ...Object.entries(gr.v || {}).map(([v, x]) => [`v[${v}].c`, x.c])];
      for (const [ch, first] of whole) { if (!Array.isArray(first)) continue; linesJudged += 1; if (!onlyAnEntry(first)) continue; entriesLead += 1; if (gloss.length) say(surface, ch, first); }
      // the filters: the gloss rows that point the word as the text does (every gloss row where no row does, but for the
      // strict one), of no other stem, less the carriers the alternate leaves out
      const graded = new Map(rows.map((r) => [r, gradeRow(r, surface, true)])), cardOf = cardOfRow(s, baked, gr.k);
      const letter = (r) => { const g = graded.get(r); if (g !== "-") return g; const ix = cardOf(r); return ix < 0 ? "-" : gr.g[ix] || "-"; };
      const attested = rows.some((r) => letter(r) === "m"), stems = gr.st && s.stems ? s.stems[gr.k] : null;
      const another = (r) => !!(stems && isOtherStem(stems[`${r[3]}\u0001${r[0]}\u0001${r[1]}`], gr.st));
      const keeps = (r, strict) => (strict || attested ? letter(r) === "m" : true) && !another(r);
      for (const [ch, first, out, strict] of [["o.l", (gr.o || {}).l, [], false], ["o.la", (gr.o || {}).la, ((gr.o || {}).l || [])[4] || [], false], ["o.s", (gr.o || {}).s, [], true]]) {
        if (!Array.isArray(first)) continue;
        linesJudged += 1; if (!onlyAnEntry(first)) continue; entriesLead += 1;
        if (gloss.some((r) => !out.includes(String(r[3])) && keeps(r, strict))) say(surface, ch, first);
      }
    }
    if (wrong) note(l9, `${slug}: ${wrong} leaders are entries where a gloss stands (${ex})`);
  }
  // L4c — the verse's own citations, as written
  {
    let malformed = 0;
    for (const gr of Object.values(grades)) {
      const r = routes[gr.k];
      for (const own of Object.values(gr.v || {})) {
        versesOwn += 1;
        const ok = own && Array.isArray(own.n) && r && own.n.every((ix) => Number.isInteger(ix) && ix >= 0 && ix < cardsIn(r))
          && JSON.stringify(own.n) !== JSON.stringify(gr.n || [])
          && (own.c === null || (Array.isArray(own.c) && own.c.length === 4 && labels.has(own.c[1])))
          && (own.n.length > 0 || own.c === null);
        if (!ok) malformed += 1;
      }
    }
    if (malformed) note(l4c, `${slug}: ${malformed} per-verse entries are not a list of the key's cards that differs from the first verse's, with a leader the store holds`);
  }
  // ... and against the lattice itself, place by place, where it is here
  if (lat) {
    booksRead += 1;
    let wrong = 0, hgOff = 0, hgEx = "";
    // the zone's words by verse, the n-th ON word the n-th ON place, and what each headword's order leads with
    const onOf = new Map((z.sections || []).map((sec) => [sec.label, (sec.words || []).filter((w) => !w.mark && (w.w ? w.w.some((r) => r.k) : w.k))])), nth = new Map(), leadOf = new Map();
    const leads = (key, sort) => {
      const id = `${key}\t${sort}`;
      if (!leadOf.has(id)) {
        const rows = baked.routesWhole(key) || [], open = new Set(baked.routesFor(key) || []);
        const cards = lat.sortOf(sort).order.map((ix) => rows[ix]).filter((r) => r && open.has(r) && store.index.m_sources[r[3]] && baked.readingsOf(r).length);
        const plain = (r) => !(baked.signLast && opensWithStrongSign(baked.readingsOf(r)[0]));
        const top = cards.find((r) => plain(r) && !entryRow(r)) || cards.find(plain) || cards[0];
        leadOf.set(id, top ? baked.readingsOf(top)[0] : null);
      }
      return leadOf.get(id);
    };
    try {
      await readPositions(LATTICE, pinned.receipt, slug, (p) => {
        if (p.c0 !== "ON") return;
        if (store.index.store_version === pinned.receipt.store_version) {
          const at = nth.get(p.ref) || 0; nth.set(p.ref, at + 1);
          const w = (onOf.get(p.ref) || [])[at], L = ((p.megacompspan || []).find((m) => m.lemma) || {}).lemma;
          const due = w && w.h && L && L.agree === "same" && L.key === w.h && L.same_as_form !== true && Number.isInteger(L.sort) && routes[L.key] ? leads(L.key, L.sort) : null;
          if (w) { headwordsRead += 1; if ((w.hg ?? null) !== due) { hgOff += 1; if (!hgEx) hgEx = `${p.ref} ${w.s} (${w.h}): ${JSON.stringify(w.hg ?? null).slice(0, 50)}, the lattice's stack gives ${JSON.stringify(due).slice(0, 50)}`; } }
        }
        for (const m of p.megacompspan || []) {
          const gr = grades[m.surface], r = routes[m.key];
          if (!gr || !r || gr.k !== m.key) continue;
          placesRead += 1;
          const ours = gr.v && Object.prototype.hasOwnProperty.call(gr.v, p.ref) ? gr.v[p.ref].n : (gr.n || []);
          if (JSON.stringify(m.names_this_verse || []) !== JSON.stringify(ours)) wrong += 1;
        }
      });
    } catch (e) { if (!(e instanceof PinFault)) throw e; note(l4c, `${slug}: ${e.message}`); }
    if (hgOff) note(l3, `${slug}: ${hgOff} words do not read the first open gloss of their headword's stack (${hgEx})`);
    if (wrong) note(l4c, `${slug}: ${wrong} graded word places read another verse's citing cards`);
  }
  if (badLen) note(l4, `${slug}: ${badLen} surfaces grade a different number of cards than their key carries`);
  if (badFirst) note(l4, `${slug}: ${badFirst} first-under entries name no card or own-graded row of their key`);
  if (s.counts.surfaces_graded !== Object.keys(grades).length || s.counts.keys !== Object.keys(routes).length) note(l4, `${slug}: sidecar counts do not match its tables`);
  surfacesAll += Object.keys(grades).length;
  // L5 — a card is a row of the store; L4e — and its letter is that row's own grade
  {
    const j = (s.source || {}).joined || {}, sameStore = pinned && store.index.store_version === pinned.receipt.store_version;
    const rowOfCard = new Map();
    let notTheRow = 0, noRow = 0, left = 0;
    for (const [k, r] of Object.entries(routes)) {
      const rows = store.routesWhole(k) || [];
      cardsAll += cardsIn(r); joinRows += rows.length;
      if (sameStore) {
        // the record counts the cards, and with the lattice here each is the row of its number, by its source, its rank and its words
        const theirs = lat ? (lat.cards.get(k) || { rows: [] }).rows : null;
        if (Array.isArray(r.f) || r.c !== rows.length || (theirs && (theirs.length !== rows.length || theirs.some((c, n) => c[0] !== rows[n][0] || c[1] !== String(rows[n][3]) || c[2] !== hash16(rows[n][1]))))) notTheRow += 1; else joinHits += rows.length;
        rowOfCard.set(k, rows); continue;
      }
      if (!Array.isArray(r.f)) { notTheRow += 1; continue; }   // counted over another store than the one served: no row can be told its card
      const fps = rows.map((row) => fnv1a(`${row[1]}|${labelOfRow(row)}`));
      // two rows of one source may say the same words (Kaikki's two nouns «hole» under one spelling, pointed two ways): the
      // print they share names both, so the first card of it is held to the first of them and the next to the next
      const at = new Map(), nth = new Map(), has = new Set(r.f);
      fps.forEach((fp, n) => { if (!at.has(fp)) at.set(fp, []); at.get(fp).push(rows[n]); });
      const rowOf = (fp) => { const same = at.get(fp); if (!same) return null; const k = nth.get(fp) || 0; nth.set(fp, k + 1); return same[Math.min(k, same.length - 1)]; };
      if (r.f.some((fp) => fp && !at.has(fp))) notTheRow += 1;
      noRow += r.f.filter((fp) => !fp).length; left += fps.filter((fp) => !has.has(fp)).length; joinHits += fps.filter((fp) => has.has(fp)).length;
      rowOfCard.set(k, r.f.map(rowOf));
    }
    rowsLeft += left;
    if (notTheRow) note(l5, `${slug}: the cards under ${notTheRow} key(s) are not the store's rows${sameStore ? ", in their order" : ""}`);
    if (!sameStore && (j.cards_with_no_row !== noRow || !(j.rows_with_no_card >= left))) note(l5, `${slug}: the sidecar says ${j.cards_with_no_row} card(s) with no row and ${j.rows_with_no_card} row(s) with no card; a recount gives ${noRow} and ${left}`);
    let offRow = 0, offLine = 0;
    for (const [surface, gr] of Object.entries(grades)) {
      const rows = rowOfCard.get(gr.k); if (!rows) continue;
      rows.forEach((row, n) => { if (!row) return; lettersHeld += 1; const own = gradeRow(row, surface, true); if (own !== "-" && own !== gr.g[n]) offRow += 1; });
      if (lat && gr.g.length) { linesRead += 1; if (lat.gradesOf(gr.k, surface) !== gr.g) offLine += 1; }
    }
    if (offRow) note(l4e, `${slug}: ${offRow} letter(s) are not what the row's own headwords say`);
    if (offLine) note(l4e, `${slug}: ${offLine} surface(s) carry other letters than the lattice's line`);
  }
  // L6
  const src = s.source || {};
  const files = pinned ? pinned.receipt.files : {};
  for (const [part, file] of [["positions", positionsFile(slug)], ...Object.entries(CORPUS_FILES)]) {
    const a = src[part] && src[part].sha256, b = t.source && t.source[part] && t.source[part].sha256;
    if (!a || a !== (files[file] || {}).sha256) note(l6, `${slug}: ${part} is not the file the lattice's receipt names`);
    if (a !== b) note(l6, `${slug}: ${part} sha256 differs between sidecar and receipt`);
  }
  if (pinned && (src.receipt || {}).sha256 !== pinned.pin.receipt.sha256) note(l6, `${slug}: the sidecar names another receipt of the lattice than the pin`);
}

check("L2  every layered zone carries the receipt, and its sidecar is beside it, pinned, of the named schema", !l2.length, l2.length ? few(l2) : `${layered.length} sidecars, each pinned`);
check("L3  hg stands only on a word with a headword, and is what a row of it in the store reads, credited to it; the counts are recounted", !l3.length, l3.length ? few(l3) : `${hgAll.toLocaleString()} headword readings, ${ldAll.toLocaleString()} Leningrad differences, as recorded${headwordsRead ? `; ${headwordsRead.toLocaleString("en-US")} words read against the lattice's own stacks` : ""}`);
check("L4  every graded surface grades its key's cards in the lattice's order; every first-under names a card", !l4.length, l4.length ? few(l4) : `${surfacesAll.toLocaleString()} pointed surfaces graded`);
check("L4b every leader is credited to a carrier of its reading by the store's own rule, and under a whole-pool order to the oldest", !l4b.length,
  l4b.length ? few(l4b) : `${leadersHeld.toLocaleString("en-US")} leaders`);
check("L4c the citations are the verse's: every per-verse entry lists its key's cards, differs from the first verse's, and names a held leader", !l4c.length,
  l4c.length ? few(l4c) : `${versesOwn.toLocaleString("en-US")} verses carry their own list beside their surface's first${booksRead ? `; ${placesRead.toLocaleString("en-US")} graded word places on ${booksRead} books read against the lattice, each its own verse's cards` : ""}`);
check("L4d o.m and o.x are the first group of the store's pool under the pointing's rank, rebuilt by this check's own road, Strong's sign first on a book the record's scope reaches", !l4d.length,
  l4d.length ? few(l4d) : `${rebuiltLeaders.toLocaleString("en-US")} leaders rebuilt on ${layered.length} books, ${signedFirstBooks} of them with Strong's sign first`);
check("L4e each card's letter is what its row's own headwords say of the surface, and the lattice's own", !l4e.length,
  l4e.length ? few(l4e) : `${lettersHeld.toLocaleString("en-US")} letters${lat ? `; ${linesRead.toLocaleString("en-US")} lines the lattice's` : ""}`);
if (!lat) console.log(`  --  L3's last half, L4c's second half and L4e's were not judged here: the corpus lane's lattice is not on this machine (--lattice <dir> or LATTICE_DIR), so no word place was read against the lattice's own list for its verse`);
check("L5  a card is a row of the store", !l5.length && joinHits > 0, l5.length ? few(l5) : `${cardsAll.toLocaleString()} cards, ${joinHits.toLocaleString()} of ${joinRows.toLocaleString()} rows with a card${rowsLeft ? `; ${rowsLeft.toLocaleString()} rows landed since the lattice, graded by their own headwords` : ""}`);
check("L6  the sidecar's sources are the sealed lattice files, by hash, as the receipt records them", !l6.length, l6.length ? few(l6) : `the words of each book and the ${Object.keys(CORPUS_FILES).length} files of the whole corpus, by the pinned receipt`);
check("L9  a line is a reading, never an entry: an entry leads only where no gloss is there to lead", !l9.length && linesJudged > 0, l9.length ? few(l9) : `${linesJudged.toLocaleString("en-US")} lines judged, ${entriesLead.toLocaleString("en-US")} of them an entry with no gloss beside it`);
check("L8  the parts ride only on a word nothing answers, each piece named and witnessed", !l8.length,
  l8.length ? `${l8.filter(Boolean).length}: ${few(l8)}`
    : `${pcAll.toLocaleString()} of ${bareAll.toLocaleString()} words with no English of their own carry ${pcPieces.toLocaleString()} pieces; every other word carries none`);
const reader = existsSync(join(K3, "zone.html")) ? readFileSync(join(K3, "zone.html"), "utf8") : "";
check("L7  the reader's positions read the layer", /needs: "lattice"/u.test(reader) && /emitted_from\.toggles\.lattice/u.test(reader) && /const latticeReady = /u.test(reader),
  "zone.html: DEF_POS needs the lattice, liveness reads emitted_from.toggles.lattice, the sidecar is fetched on demand");
// and the parts are drawn as parts: the card renders them, and no code path
// joins them into the line — the reading a bare word shows is still nothing
check("  and it draws the parts without ever joining them into a reading",
  /const renderParts = /u.test(reader) && /not a reading of the word/u.test(reader) && !/\.pc\b[^\n]*join\(/u.test(reader),
  "zone.html: renderParts draws each piece with its role and both witnesses; nothing joins pc into a line");

console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
