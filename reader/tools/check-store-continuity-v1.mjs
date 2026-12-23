#!/usr/bin/env node
// RUN: tree
// GUARDS: store-continuity-rule-v1-every-row-the-store-lost-is-a-row-a-rule-removed
// GUARDS: row-strike-rule-v8-a-named-list-strikes-withholds-re-keys-rejoins-re-heads-retexts-restores-or-lands-a-row-the-hole-is-typed-and-a-landed-cut-is-counted-a-retext-from-words-back-keeps-the-rows-closes-and-facts-a-landing-writes-the-entries-its-line-names
//
// THE ROWS ARE ACCOUNTED FOR END TO END, OR THE STORE LOST SOMETHING.
//
// check-route-store-exact-k-v1 L9 already asks whether the index's counts are
// what the shards hold. That is CONSISTENCY, and it is not enough: a pass that
// drops rows and then re-emits the index from the shards it has left produces
// a perfectly consistent store that is missing rows. L9 passes. The loss
// becomes invisible the moment it is written down.
//
// That is not hypothetical. It happened here. The store before the language
// admission strike declared 774,277 routes; its shards held 773,847. The 430
// are one source's — Strong's Hebrew concordance via Hebrew Wikisource, a
// source the gate keeps — and they were never in this repository: the
// 2026-08-18 rebuild the index describes (store 7d3e04a9d270) was committed
// in three batches of shards and the middle one, shards 55..ac, never
// landed; those 88 shards still carry the previous store's bytes. No strike
// was handed those rows, so no strike can account for them. The witness
// beside the store records both figures — what the index declared and what
// its shards held — and the gap with its cause.
//
// So this asks the other question: is every row the store no longer holds a
// row that a NAMED RULE removed?
//
//   C0  the pre-strike index against its own shards: a gap at the store's
//       birth is not a strike's. It is recorded to the row — which batch,
//       which shards, how many — and it alarms until it is landed or ruled.
//       Landed (2026-10-24, tools/apply-route-delta-v1.mjs from the corpus
//       lane's relay v83): the witness carries the landing beside the gap,
//       and C0 asks that held plus landed is what the index declared
//   C1  the whole strike closes: rows the strike was handed − rows the strike
//       struck = rows served. A residue is rows lost with no rule behind
//       them, and it is named in routes, not in percentages
//   C2  round by round: each round's own routes_before is the round before
//       it, less what that round struck. A round whose input is smaller than
//       its predecessor's output is a round that was handed a short copy
//   C3  the struck-ranks record and the admission record agree on how many
//       routes the strike took, and name the same two store versions. A row
//       a list took from a hole that was already typed (a row that had
//       landed where an earlier strike left a rank, taken in its turn) adds
//       no rank to the record, and the row-strikes record counts those
//       rows (ranks_already_typed, as the strike tool's own rule counts them).
//       A rank a round took and a row still holds is no hole and is typed by
//       nothing (below, A RANK TAKEN AND HELD), and C3b asks the other side:
//       every rank a round's fold took is typed, or held
//   C4  every version in the store's history moved for a reason the store can
//       name, and a fold-identity move (the pointing store landing) moved no
//       rows at all
//   C5  the per-source figures the index carries are what the shards hold —
//       the cuts_by_source table, which is the one per-source count the index
//       keeps, and which localised the 430 to its source
//   C6  a row folded into another is not lost: every row a round folded
//       since the store of ship 43 names the row that holds its words, that
//       row stands (followed through the rounds after), and holds the words
//       letter for letter (tools/folded-rows-v1.mjs). 60 pieces do not stand
//       so, and are counted by source: 57 of BDB's, which the corpus lane
//       names (relay v236: 51 of the unabridged edition's in its list
//       bdb-pieces-not-in-their-entry-v1, and the 6 of the abridged one in
//       its letter, whose old words are another entry's), and Davidson's 3
//       rows of several senses, folded into each of them (relay v246,
//       RULE.md, point 7 at its foot)
//
// Where a number the arithmetic needs is not on the shelf, this says so and
// does not guess. It never invents a "before" from the store in front of it.
//
// A LANDING IS THE ONE MOVE THAT ADDS ROWS. The strikes only remove, so until
// 2026-10-24 every term here was a subtraction. The 88 shards' delta put 430
// rows back that the pre-strike shards never held; the witness records it
// (why_they_differ.landed_since), the index names the move
// (route_delta_landings, store_version_history), and the receipt beside the
// store names every row. The arithmetic carries it as one term: what the
// strike was handed, less what the strikes struck, plus what landed, is what
// is served. The three records must agree on the term before it is used.
//
// A RANK TAKEN AND HELD (ship 45, 23 December 2026; the corpus lane's round
// 28, relay v246). The reissue folds a row into the meaning that holds its
// words and lands that meaning, at some keys, at the very rank the folded row
// stood on; and at one it folds two rows of one source that shared a rank. A
// rank that a row holds is no hole, and a rank is typed once: the round's own
// count of ranks already typed names neither, so C3 fell short by them. They
// are recounted here from that round's rows and the shards as they stand,
// never from the struck-ranks record under test: a line lost from the record
// still breaks the sum. C3b is new, and is what the record is for: no rank a
// fold took stands empty with nothing typing it.
//
// Run: node tools/check-store-continuity-v1.mjs [--store data/route-store]
//        [--pre <a pre-strike store index.json, for C1/C2/C5>]
import { readRowStrikesFile, follower, FollowFault } from "./row-strikes-follow-v1.mjs";   // the record with the rounds kept beside it
import { openRouteStore } from "./gloss-store-v1.mjs";
import { foldedRows } from "./folded-rows-v1.mjs";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";

export const CONTINUITY_RULE_ID = "store-continuity-rule-v1-every-row-the-store-lost-is-a-row-a-rule-removed";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const note = (n, d) => console.log(`  --  ${n}  ·  ${d}`);
const arg = (f, d = null) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : d; };
const num = (v) => (Number.isFinite(Number(v)) ? Number(v) : null);
const n = (v) => (v === null || v === undefined ? "—" : Number(v).toLocaleString());

const STORE = arg("--store", "data/route-store");
if (!existsSync(join(STORE, "index.json"))) { console.log(`SKIPPED — no store at ${STORE}`); process.exit(3); }
const index = JSON.parse(readFileSync(join(STORE, "index.json"), "utf8"));
const la = index.language_admission || {};
const recPath = la.record && existsSync(la.record) ? la.record : "data/language-admission-v1.json";
const rec = existsSync(recPath) ? JSON.parse(readFileSync(recPath, "utf8")) : null;
const srPath = join(STORE, "struck-ranks-v1.json.gz");
const sr = existsSync(srPath) ? JSON.parse(gunzipSync(readFileSync(srPath)).toString("utf8")) : null;
console.log(`— ${STORE} · ${index.store_version} · ${n(index.counts && index.counts.routes)} routes —`);

// the pre-strike total: taken from a pre-strike index the caller names, or
// from the admission record's own first round if it carries one. Never from
// the store in front of us — that is the number under test.
const PRE = arg("--pre", "data/store-before-strike-witness-v1.json");
let preRoutes = null, preFrom = null, heldRoutes = null, witnessDoc = null;
if (PRE && existsSync(PRE)) { const p = JSON.parse(readFileSync(PRE, "utf8")); witnessDoc = p; preRoutes = num(p.counts && p.counts.routes); preFrom = `${p.recovered_from || PRE} (${p.store_version})`; heldRoutes = num(p.held_by_the_shards_beside_it && p.held_by_the_shards_beside_it.routes); }
else if (rec && rec.cumulative && rec.cumulative.routes_before !== undefined) { preRoutes = num(rec.cumulative.routes_before); preFrom = "the admission record's cumulative block"; }
// the rows the strike was HANDED are what the shards beside that index held,
// when the witness says so; the declared figure is what C0 tests them against
const handed = heldRoutes ?? preRoutes;
const handedFrom = heldRoutes === null ? preFrom : `the shards beside ${preFrom}`;

// the landing, from the witness, agreed by the receipt it names and the index
const landing = (witnessDoc && witnessDoc.why_they_differ && witnessDoc.why_they_differ.landed_since) || null;
let landedNet = 0;
if (landing) {
  const receiptPath = landing.receipt && existsSync(landing.receipt) ? landing.receipt : null;
  const receipt = receiptPath ? JSON.parse(readFileSync(receiptPath, "utf8")) : null;
  const receiptNet = receipt ? num(receipt.counts && receipt.counts.rows_net) : null;
  const indexLanding = ((index.route_delta_landings || {}).landings || []).find((l) => l.store_version && l.store_version.now === (landing.store_version || {}).now) || null;
  const indexNet = indexLanding ? num(indexLanding.rows_net) : null;
  const historyNames = (index.store_version_history || []).some((h) => h.now === (landing.store_version || {}).now);
  const agree = receiptNet !== null && receiptNet === num(landing.routes) && indexNet === num(landing.routes) && historyNames;
  check("C0a the landing the witness records is the one the receipt beside the store and the index name, to the row",
    agree,
    `witness ${n(landing.routes)} · receipt ${receipt ? n(receiptNet) : "MISSING " + (landing.receipt || "(unnamed)")} · index ${indexLanding ? n(indexNet) : "names no landing to " + ((landing.store_version || {}).now || "—")}${historyNames ? "" : " · store_version_history does not name the move"}`);
  if (agree) landedNet = num(landing.routes);
  console.log(`  landing on the shelf: ${n(landing.routes)} routes from ${landing.relay || "an unnamed relay"} on ${landing.on || "—"} · store ${(landing.store_version || {}).was || "—"} -> ${(landing.store_version || {}).now || "—"}`);
}
// the rows served before the landing: what the strikes' arithmetic must meet
const served0 = () => served - landedNet;

const served = num(index.counts && index.counts.routes);
// A SECOND KIND OF STRIKE (2026-10-17): a source struck for its licence
// posture, by tools/strike-source-v1.mjs, with its own cumulative record
// beside the admission record. The arithmetic below counts both: rows
// before, less what the admission struck, less what the licence strike
// struck, are the rows served.
const ssPath = (index.source_strikes && index.source_strikes.record && existsSync(index.source_strikes.record)) ? index.source_strikes.record : "data/source-strikes-v1.json";
const ss = existsSync(ssPath) ? JSON.parse(readFileSync(ssPath, "utf8")) : null;
const licenceStruck = num(ss && ss.cumulative && ss.cumulative.routes_struck) || 0;
const admissionStruck = num(rec && rec.cumulative && rec.cumulative.routes_struck) ?? num(la.cumulative && la.cumulative.routes_struck);
// A THIRD KIND (2026-11-06): store rows struck or re-keyed by a named list,
// by tools/strike-rows-v1.mjs, with its own cumulative record. A re-key moves
// a row from one key to another: the served count does not move, and the
// rank it left is typed in the struck-ranks record like a struck one. From
// version 2 of its rule, routes_struck counts every row a round took off the
// store (a strike, a withholding, a re-key whose text its new key already
// held, which folds, and the rows a rejoin joined beyond the one it kept),
// each with its rank typed, so the arithmetic below is unchanged. From
// version 4 a restore lands a folded row back (routes_restored), and the
// arithmetic takes it: rows before, less struck, plus restored.
const rwPath = (index.row_strikes && index.row_strikes.record && existsSync(index.row_strikes.record)) ? index.row_strikes.record : "data/row-strikes-v1.json";
const rw = existsSync(rwPath) ? readRowStrikesFile(rwPath) : null;
const rowStruck = num(rw && rw.cumulative && rw.cumulative.routes_struck) || 0;
const rowRekeyed = num(rw && rw.cumulative && rw.cumulative.routes_rekeyed) || 0;
const rowRestored = num(rw && rw.cumulative && rw.cumulative.routes_restored) || 0;   // rows a restore put back (version 4): counted with the rows, never with the ranks
const rowLanded = num(rw && rw.cumulative && rw.cumulative.routes_landed) || 0;       // rows a landing added that the store never held (version 5): counted with the rows, never with the ranks
const rowAlreadyTyped = num(rw && rw.cumulative && rw.cumulative.ranks_already_typed) || 0;   // rows a list took at a rank the struck-ranks record already typed (version 6): they add no rank to it
// A RANK TAKEN AND HELD (the head of this file): the ranks each key of the store holds now, and, over the rounds that
// land rows at ranks they took (the reissue's), the folded rows that leave no hole: their rank holds a row, or an
// earlier fold of the round took the same rank from the same source
const heldRanks = new Map();
for (const f of existsSync(join(STORE, "shards")) ? readdirSync(join(STORE, "shards")).filter((x) => x.endsWith(".bin")).sort() : []) for (const [k, rows] of Object.entries(JSON.parse(gunzipSync(readFileSync(join(STORE, "shards", f))).toString("utf8")))) heldRanks.set(k, new Set(rows.map((r) => r[0])));
const holds = (k, rank) => !!(heldRanks.get(k) && heldRanks.get(k).has(rank));
const foldsOf = (r) => (r.rows || []).filter((x) => x.action === "retext" && x.folded_into);
let ranksHeld = 0, ranksTakenTwice = 0;
for (const r of (rw && rw.rounds) || []) {
  if (r.rule_id !== "REISSUE_ROWS_V1") continue;
  const once = new Set();
  for (const x of foldsOf(r)) {
    const id = `${x.key}\u0001${x.rank}\u0001${x.m}`;
    if (holds(x.key, x.rank)) ranksHeld += 1; else if (once.has(id)) ranksTakenTwice += 1;
    once.add(id);
  }
}
const cumStruck = admissionStruck === null ? null : admissionStruck + licenceStruck + rowStruck;
if (ss) console.log(`  licence strike on the shelf: ${(ss.struck_sources || []).map((s) => s.m_id).join(", ")} · ${n(licenceStruck)} routes in ${(ss.rounds || []).length} round(s)`);
if (rw) console.log(`  row strike on the shelf: ${n(rowStruck)} routes struck, ${n(rowRekeyed)} re-keyed, ${n(rowRestored)} restored and ${n(rowLanded)} landed by list in ${(rw.rounds || []).length} round(s)`);

// C0 — the pre-strike index against the shards that shipped with it, plus
// what has landed since
if (preRoutes !== null && heldRoutes !== null && heldRoutes !== preRoutes) {
  const gap = preRoutes - heldRoutes, why = (witnessDoc && witnessDoc.why_they_differ) || {}, g = why.the_gap || {};
  const recorded = num(g.routes) === gap;
  const closed = recorded && landedNet === gap && !!why.ruled;
  check("C0  the rows the pre-strike index declared that its shards never held are recorded to the row, and landed or ruled",
    closed,
    closed
      ? `${n(preRoutes)} declared, ${n(heldRoutes)} held + ${n(landedNet)} landed = ${n(heldRoutes + landedNet)}: declared equals held · landed ${landing.on} from ${landing.relay}`
      : `${n(preRoutes)} declared, ${n(heldRoutes)} held${landedNet ? ` + ${n(landedNet)} landed = ${n(heldRoutes + landedNet)}` : ""}: ${n(gap - landedNet)} rows${recorded ? ` · ${why.never_landed || "recorded"}` : " · NO RECORD OF WHERE THEY WENT"}${recorded && !why.ruled ? " · OWED: not landed, not ruled" : ""}${landedNet && landedNet !== gap ? ` · the landing brought ${n(landedNet)} of ${n(gap)}` : ""}`);
}

// C1 — the whole strike closes
if (preRoutes === null) note("C1  the whole strike closes: rows before − rows struck = rows served",
  `no pre-strike total on the shelf, and this refuses to take one from the store under test — pass --pre <a pre-strike index.json>`);
else {
  const residue = handed - (cumStruck ?? 0) + landedNet + rowRestored + rowLanded - served;
  check("C1  the whole strike closes: rows the strike was handed, less the rows it struck, plus the rows that landed since, the rows a restore put back and the rows a list landed, are the rows served",
    residue === 0,
    `${n(handed)} handed (${handedFrom}) − ${n(cumStruck)} struck${landedNet ? ` + ${n(landedNet)} landed` : ""}${rowRestored ? ` + ${n(rowRestored)} restored` : ""}${rowLanded ? ` + ${n(rowLanded)} landed by list` : ""} = ${n(handed - (cumStruck ?? 0) + landedNet + rowRestored + rowLanded)}, served ${n(served)}${residue === 0 ? "" : ` · ${n(Math.abs(residue))} row${Math.abs(residue) === 1 ? "" : "s"} ${residue > 0 ? "LOST WITH NO RULE BEHIND THEM" : "MORE THAN THE ARITHMETIC ALLOWS"}`}`);
}

// C2 — round by round
const rounds = (rec && Array.isArray(rec.rounds)) ? rec.rounds : [];
const roundCounts = rec && rec.counts ? rec.counts : null;
if (!roundCounts || roundCounts.routes_before === undefined) note("C2  round by round, each round's input is the round before it", "the admission record carries no per-round routes_before");
else if (preRoutes === null) note("C2  round by round, each round's input is the round before it", "no pre-strike total to start the chain from");
else {
  // the record keeps the LAST round's own before/struck; the rounds before it
  // are the cumulative less that round. Two rounds is what this can check
  // without a per-round routes figure on every round.
  const lastBefore = num(roundCounts.routes_before), lastStruck = num(roundCounts.routes_struck);
  // the admission rounds ran before any licence strike: their chain is
  // judged on the store as it stood then, the licence strike's rows added
  // back to what is served now
  const earlierStruck = (admissionStruck ?? 0) - (lastStruck ?? 0);
  const shouldBe = handed - earlierStruck;
  const gap = shouldBe - lastBefore;
  check("C2  the last round was handed what the rounds before it left, not a shorter copy",
    gap === 0,
    `rounds before it struck ${n(earlierStruck)} of ${n(handed)}, leaving ${n(shouldBe)}; the last round records ${n(lastBefore)} in front of it${gap === 0 ? "" : ` · SHORT BY ${n(gap)} — the loss is at or before this round's input`}`);
  check("  and that round's own arithmetic closes", lastBefore - (lastStruck ?? 0) === served0() + licenceStruck + rowStruck - rowRestored - rowLanded,
    `${n(lastBefore)} − ${n(lastStruck)} = ${n(lastBefore - (lastStruck ?? 0))}, served ${n(served)}${landedNet ? ` − ${n(landedNet)} landed since` : ""}${licenceStruck ? ` + ${n(licenceStruck)} the licence strike took since` : ""}${rowStruck ? ` + ${n(rowStruck)} the row strike took since` : ""}${rowRestored ? ` − ${n(rowRestored)} it put back` : ""}`);
  // and the licence strike's own rounds, each handed what stood before it
  if (ss && Array.isArray(ss.rounds) && ss.rounds.length) {
    let stood = lastBefore - (lastStruck ?? 0), ok = true;
    for (const r of ss.rounds) { if (num(r.counts && r.counts.routes_before) !== stood) ok = false; stood -= num(r.counts && r.counts.routes_struck) || 0; }
    // the row strike's rounds ran after the landing: each was handed what
    // stood, the landing's rows included
    const rowRounds = (rw && Array.isArray(rw.rounds)) ? rw.rounds : [];
    for (const r of rowRounds) { if (num(r.counts && r.counts.routes_before) !== stood + landedNet) ok = false; stood -= num(r.counts && r.counts.routes_struck) || 0; stood += num(r.counts && r.counts.routes_restored) || 0; stood += num(r.counts && r.counts.routes_landed) || 0; }
    check("  and each licence round, and each row strike after it, was handed what the round before it left, down to the rows served", ok && stood === served0(),
      `${[...ss.rounds.map((r) => `${n(r.counts.routes_before)} − ${n(r.counts.routes_struck)} (${(r.struck_m_ids || []).join(",")})`), ...rowRounds.map((r) => `${n(r.counts.routes_before)} − ${n(r.counts.routes_struck)}${r.counts.routes_restored ? ` + ${n(r.counts.routes_restored)}` : ""}${r.counts.routes_landed ? ` + ${n(r.counts.routes_landed)}` : ""} (rows${r.counts.routes_rekeyed ? `, ${n(r.counts.routes_rekeyed)} re-keyed` : ""}${r.counts.routes_restored ? `, ${n(r.counts.routes_restored)} restored` : ""}${r.counts.routes_landed ? `, ${n(r.counts.routes_landed)} landed` : ""})`)].join(" → ")} = ${n(stood)}${landedNet ? ` + ${n(landedNet)} landed = ${n(stood + landedNet)}` : ""}, served ${n(served)}`);
  }
}

// C3 — the two records agree
if (!sr || !rec) note("C3  the struck-ranks record and the admission record agree", `${sr ? "" : "no struck-ranks record"}${!sr && !rec ? " and " : ""}${rec ? "" : "no admission record"} beside the store`);
else {
  const srRanks = num(sr.counts && sr.counts.ranks), made = (sr.made || [])[0] || {};
  // the admission strike's ranks, the license strike's and the row strike's (a re-keyed row's rank too), in the one
  // record; less the rows a list took at a rank already typed there, which the record keeps once, and less the rows a
  // reissue folded at a rank that a row holds or that its own round had just taken, which leave no hole of theirs
  const sameCount = srRanks === cumStruck + rowRekeyed - rowAlreadyTyped - ranksHeld - ranksTakenTwice;
  const sameAfter = made.after_store_version && (made.after_store_version === index.store_version || (index.store_version_history || []).some((h) => h.was === made.after_store_version || h.now === made.after_store_version));
  check("C3  the struck-ranks record and the admission record agree on the strike, and name the store it ran between",
    sameCount && !!made.before_store_version && !!sameAfter,
    `struck-ranks ${n(srRanks)} ranks · struck ${n(cumStruck)} routes${rowRekeyed ? ` + ${n(rowRekeyed)} re-keyed` : ""}${rowAlreadyTyped ? ` − ${n(rowAlreadyTyped)} taken at a rank already typed` : ""}${ranksHeld ? ` − ${n(ranksHeld)} folded at a rank a row still holds` : ""}${ranksTakenTwice ? ` − ${n(ranksTakenTwice)} at a rank its round had just taken` : ""} · between ${made.before_store_version || "—"} and ${made.after_store_version || "—"}`);
}

// C3b — every rank a round's fold took is typed, or a row holds it
if (sr && ((rw && rw.rounds) || []).some((r) => foldsOf(r).length)) {
  const loose = [];
  let took = 0, typedHere = 0, held = 0;
  const typedAt = new Map();
  const typed = (k, rank) => { if (!typedAt.has(k)) typedAt.set(k, new Set(((sr.keys || {})[k] || []).map((e) => e[0]))); return typedAt.get(k).has(rank); };
  for (const r of (rw && rw.rounds) || []) {
    for (const x of foldsOf(r)) { took += 1; if (typed(x.key, x.rank)) typedHere += 1; else if (holds(x.key, x.rank)) held += 1; else loose.push(`${x.m} rank ${x.rank}, folded in the round of ${r.ran_at}`); }
  }
  check("C3b every rank a round's fold took is typed in the struck-ranks record, or a row of the store holds it: no hole stands with nothing naming it",
    took > 0 && !loose.length, `${n(took)} folded rows read in the rounds' own lines · ${n(typedHere)} at a typed rank · ${n(held)} at a rank a row holds${loose.length ? ` · ${n(loose.length)} AT A HOLE NOTHING TYPES: ${loose.slice(0, 3).join(" · ")}` : ""}`);
}

// C4 — every version move names a reason, and a fold move moves no rows
const hist = index.store_version_history || [];
const unnamed = hist.filter((h) => !h.why);
const ps = index.pointing_store || {};
const foldMoves = hist.filter((h) => ps.rule && h.why === ps.rule);
check("C4  every version this store moved through names the rule that moved it",
  hist.length > 0 && unnamed.length === 0,
  `${hist.length} move(s)${unnamed.length ? ` · ${unnamed.length} with no rule named` : ""}${foldMoves.length ? ` · ${foldMoves.length} of them a fold-identity landing` : ""}`);
if (foldMoves.length) check("  and a fold-identity landing moved no rows: it is the same store with one slot added",
  ps.landable === true, `pointing_store.landable ${String(ps.landable)} — proved shard by shard by check-pointing-store-landing-v1`);

// C5 — the one per-source table the index keeps, against the shards
const witness = existsSync(PRE) ? JSON.parse(readFileSync(PRE, "utf8")) : null;
const cutsDeclared = (index.counts || {}).cuts_by_source || (witness && witness.cuts_by_source) || null;
if (!cutsDeclared) note("C5  the index's per-source cut counts are what the shards hold", "this index carries no cuts_by_source table");
else {
  const onDisk = new Map();
  let rows = 0;
  for (const f of readdirSync(join(STORE, "shards")).filter((x) => x.endsWith(".bin")).sort()) {
    const d = JSON.parse(gunzipSync(readFileSync(join(STORE, "shards", f))).toString("utf8"));
    for (const rs of Object.values(d)) for (const r of rs) { rows += 1; if (r.length > 5 && r[5] === 1) onDisk.set(r[3], (onDisk.get(r[3]) || 0) + 1); }
  }
  // scoped to the sources this store still admits: a source the strike removed
  // holds no rows and no cuts BY THE RULE, and counting that as a shortfall
  // would be this check calling a named removal a loss
  const admitted = new Set(Object.keys(index.m_sources || {}));
  const off = [], byStrike = [];
  for (const [m, c] of Object.entries(cutsDeclared)) {
    const got = onDisk.get(m) || 0;
    if (num(c) === got) continue;
    if (!admitted.has(m)) { byStrike.push(m); continue; }
    off.push(`${m}: index says ${n(c)}, shards hold ${n(got)} (short ${n(num(c) - got)})`);
  }
  for (const [m, c] of onDisk) if (cutsDeclared[m] === undefined) off.push(`${m}: shards hold ${n(c)}, the index names none`);
  check("C5  the index's per-source cut counts are what the shards hold, for every source this store still admits",
    off.length === 0, off.length ? off.slice(0, 4).join(" · ") : `${Object.keys(cutsDeclared).length} sources named · ${byStrike.length} of them removed by the strike and holding none by that rule · ${n(rows)} rows walked`);
}

// C6 — a row folded into another is not lost
{
  const FROM = "2882324f8ff3";   // the store of ship 43, the last before a round folded a piece into its entry
  // the pieces whose words are not letter for letter in the row they were folded into, by source
  const NOT_LETTER_FOR_LETTER = { M5: 6, M46: 51, M97: 3 };
  if (!rw || !(index.store_version_history || []).some((h) => h.now === FROM)) note("C6  a row folded into another is not lost", `the store's history does not hold ${FROM}, so no fold since is asked`);
  else {
    const faults = [], off = {};
    let folds = 0;
    try {
      const f = follower({ record: rw, index, readAt: FROM }), where = foldedRows({ store: openRouteStore(STORE), follow: f });
      for (const g of f.gone) {
        if (g.state !== "folded") continue;
        folds += 1;
        const x = where(g.name), said = `${g.name[2]} rank ${g.name[1]} (${g.name[3]})`;
        if (x.lost.length || !x.rows.length) faults.push(`${said}: the row it was folded into does not stand`);
        else if (!x.held) off[g.name[2]] = (off[g.name[2]] || 0) + 1;
      }
    } catch (e) { if (e instanceof FollowFault) faults.push(e.message); else throw e; }
    for (const m of new Set([...Object.keys(off), ...Object.keys(NOT_LETTER_FOR_LETTER)])) if ((off[m] || 0) !== (NOT_LETTER_FOR_LETTER[m] || 0)) faults.push(`${n(off[m] || 0)} piece(s) of ${m} are not letter for letter in the row they were folded into, and ${n(NOT_LETTER_FOR_LETTER[m] || 0)} are known`);
    check("C6  a row folded into another is not lost: the row that holds its words stands, and holds them letter for letter, but the pieces known by count", folds > 0 && !faults.length,
      `${n(folds)} rows folded since ${FROM}${faults.length ? ` · ${n(faults.length)} · ${faults.slice(0, 3).join(" · ")}` : `, each led to a row that stands · not letter for letter: ${Object.entries(off).map(([m, c]) => `${m} ${c}`).join(", ") || "none"}`}`);
  }
}

console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
