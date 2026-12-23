#!/usr/bin/env node
// Synthesis lane · lattice-projection-rule-v1-the-lattice-is-projected-over-a-zones-own-positions-and-never-replaces-the-store
// GUARDS: lattice-projection-rule-v1-the-lattice-is-projected-over-a-zones-own-positions-and-never-replaces-the-store, dictionary-kinds-rule-v1-each-dictionary-is-filed-by-what-it-says-it-is-and-a-kind-or-a-category-it-marks-in-its-own-data-may-rest-shut, line-rule-v1-a-line-under-a-word-is-a-reading-never-an-entry
// LEDGER: R D
// R because every order this tool projects is a SELECTION over readings the
// store already holds — masoretic, vowels differ, cites here, licence,
// names as sound — and rule 1 above is that it adds, removes and reorders
// nothing in the store itself. D because the parts band carries a named
// source's English for a COMPcell, two witnesses per piece, carried and
// never composed into a reading of the word. It creates no M and no S; it
// carries the ones the card it grades already names.
//
// THE LATTICE (relay v251, 23 December 2026: lattice v13, pinned in
// data/lattice-v13/ and read through tools/lattice-v13-v1.mjs) says of every
// word of the 39 canonical books which keys it is read by, which cards stand
// at each key, how each card's pointing meets the word's, and which cards
// name this very verse; and on every ON position the headword's stack under
// THE RULE of lemma-sort v3, the affix pieces, and whether the Leningrad
// codex spells the word differently. Until ship 45 this tool projected
// lattice v12, made over cut cards, with the corpus lane's delta (relay v208)
// laid over it; v13 is v12's words over the whole rows of the reissued store
// (relay v246), with the delta's names and grades inside it, and the delta is
// retired.
//
// This tool follows the toggle pipeline (tools/TOGGLE-PIPELINE-v1.md): it
// reads ONE zone and that book's lattice files, joins on the zone's own
// positions, and writes (a) the zone again with three small per-word fields
// and a typed receipt, and (b) a sidecar, <slug>.lattice.bin, that the card
// fetches only when a reader chooses an order the lattice can answer.
//
// The rule, declared before output:
//   1. The store stays the store. Nothing here adds, removes or reorders a
//      reading of the catalog. A CARD IS A ROW OF THE STORE: card n of a key
//      is row n of that key in the store the lattice names, and the hash of
//      the row's words proves it. Where the store served is that store and a
//      key's rows are not its cards, the projection is refused. Where the
//      store has moved since, a card finds its row by its source, its rank
//      and its hash; one with no row is counted, never shown, and a row with
//      no card is graded by its own headwords, never dropped.
//   2. The join is by position, verse by verse, in order, proved by the key:
//      the n-th ON word of a verse in the zone is the n-th ON position of
//      that verse in the lattice, and its key must equal the zone's — a
//      verse that does not prove is held whole and counted.
//   3. On the word:
//        hg  the headword's first reading under lemma-sort v3 (vowel tier,
//            then witness score, then file order) that a line may read
//            (rules 7 and 9): only where the word carries the headword (h,
//            from the headword projection), the lattice's lemma is that same
//            key, and its stack is in the lattice;
//        hm  that reading's source, license key and wording year, so its chip
//            can say who;
//        ld  where the Leningrad codex differs: the kind and its letters.
//        tg  the tag of the word's core piece, as the lattice writes it:
//            the entry TAHOT reads at this place (entry-gate-rule-v1). At a
//            place written one way and read another it rides on the half
//            whose letters the pieces spell; a place whose pieces spell
//            neither, or whose core carries no tag, carries none.
//        np  1 where the place is a name: the corpus lane's list of name
//            places (data/names/, relay v177: TAHOT's grammar or MACULA's
//            type says so), by the verse and the word's number in it as
//            the card's head counts it (names-gate-rule-v1). A tree that
//            holds no list marks none, and its receipt says so.
//   4. In the sidecar, per key how many cards it has, card n being the
//      store's row n of the key, with the transliteration flags (over a store
//      that has moved since the lattice was made, each row's fingerprint
//      instead: lattice-lib-v1, cardOfRow), and per pointed
//      surface the tier of each card (m vowel match · n normalized · x vowel
//      mismatch) and which cards cite this verse. Keyed by the pointed
//      surface, because the grade is a fact about the pointing and repeats
//      wherever the pointing does. THE CITATIONS DO NOT: which cards name a
//      verse is a fact about the verse. The record carries the list of the
//      surface's first verse in the book (n, and its leader o.c), and for
//      every other verse of that surface whose list differs, that verse's
//      own list and leader (v[<verse label>] = { n, c }). A verse not named
//      there reads the first verse's, which is then also its own.
//   5. THE PARTS OF A WORD NOBODY DEFINES. The lattice carries, per position, the
//      word's own pieces — prefix, core, suffix — each with its role and with
//      an English from TAHOT and from MACULA. They are taken for ONE case and
//      counted for the rest: a word the catalog answers nothing for.
//
//      The frame's ruling stands and is not touched: "a word with no
//      admissible definition sits at its place with no key, in quote form: a
//      finding, not an error" (serving-rulings-v1, m-is-the-fortress). So the
//      LINE never changes — a bare word stays bare, because a definition
//      composed here out of pieces would be this lane supplying the displayed
//      answer for a key no source answered, which is the folded edge rule 5
//      and rule 9 of the frame forbid. What the CARD may do is show the
//      reader what the two witnesses say about each PIECE, as pieces, named
//      and licensed. That is not a definition of the word; it is the reason
//      the word has none, made legible.
//
//      1,642 words on the 39 books have no English under their form, and 134
//      of those have none under their headword either. 96 of the 134 have
//      pieces the lattice can name; 92 of the 96 have both witnesses on every
//      piece. The other 38 carry nothing and are counted as carrying nothing.
//
//      The witnesses differ at 205,953 of 466,981 pieces — TAHOT gives the
//      English this position reads, MACULA the headword's — so BOTH ride and
//      neither is chosen. The maqaf toggle is a different question and still
//      waits on the welded-form ruling; nothing here touches it.
//   6. THE LEADERS ARE THE REST'S (dictionary-kinds-rule-v1, 15 November
//      2026). A book the record of what each dictionary is rests shut
//      (data/dictionary-kinds-v1.json, its scope asked of the zone's own
//      fields) is projected over the store at rest: every leader baked here
//      from the store's rows (o.m, o.x, o.c, the filter's l, la and s, the
//      leaders at each kind of place, nl) reads the rows that rest open and
//      no other, so a word whose leader a shut dictionary carried reads the
//      next open reading, as its card does, and the line under it at rest
//      never reads a shut row. The lattice's own cards (their numbers,
//      grades and citations) are the corpus lane's and are read whole. The
//      headword's lemma-sorted reading hg is the corpus lane's card too, but
//      it is a line, the line under "the headword", and never reads a row
//      that rests shut (the review of 15 November 2026: 300 words of the 39
//      books read a shut source's reading under the headword while their
//      cards held it back, Genesis 19:25 Hebrew WordNet's «be an inhabitant
//      of or reside in»). Until ship 45 a word whose top card rests shut
//      carried none, 31 words of Genesis, and read the headword's own column.
//      Lattice v13 orders the cards of one tier and score as the store does,
//      and one that rests shut now heads the stack at 2,584 words of
//      Genesis; so hg is the first card of the stack that rests open, as
//      every other leader here reads the next open reading
//      (hg_stepped_past_a_shut_card counts the words it moves), and a word
//      whose every card rests shut carries none. The
//      zone must have been projected at rest under the same record
//      (emitted_from.rests_off, tools/regloss-zone.mjs), since nl reads its
//      table; a zone that was not, or one stamped and outside the scope, is
//      refused. The sidecar names the record (rests_off: its version and
//      sha256). Every other zone is projected over the store whole.
//   7. STRONG'S SIGN FOLLOWS (zone-gloss-rule-v8, rule 7 of
//      tools/gloss-store-v1.mjs; the lead's calls 1 to 3 of 15 November 2026).
//      On the same books, and on no other, the store is opened with the sign
//      last as well, so every leader baked here from the store's pool (o.l,
//      o.la, o.s, o.c, v[...].c, e[...]) puts a reading that carries Strong's
//      sign after every reading that does not, as the table does. Two
//      leaders are not drawn from the pool's own order and take the same
//      key here: o.m and o.x rank the pool's groups by the tier of the cards
//      that carry them, and sort by (the sign, that rank, the pool's order),
//      so a signed reading does not lead because its tier ranks better; and
//      hg, the line under "the headword", is the first card of the lattice's
//      stack, in the stack's own order (the lattice's lemma-sorts), whose text does
//      not open with the sign, the top card where every card does, with
//      the gates above (a source the store holds, a card that does not rest
//      shut) asked of that card as they were of the top one
//      (hg_stepped_past_a_signed_card counts the words it moves). The zone
//      must have been projected so (emitted_from.signs_rest_last, written by
//      tools/regloss-zone.mjs), and the sidecar carries the same stamp
//      (emitted_from.signs_rest_last); a zone of the scope without it, or
//      with another, and a zone outside the scope that carries one, are
//      refused. Every other zone keeps today's order and carries none.
//   8. A LEADER IS WRITTEN ONCE (ZONE_LATTICE_V2, ship 45). The sidecar keeps
//      each leader once in its list (leads) and every record names it by its
//      number (packLeaders, tools/lattice-lib-v1.mjs); the page and the checks
//      read it through unpackLeaders, which gives the records back whole.
//   9. A LINE IS A READING, NEVER AN ENTRY (line-rule-v1,
//      tools/line-rule-v1.mjs; the lead, 23 December 2026). A row of the
//      reissued store is its source's whole entry, so the oldest row of a key
//      can be a page of a dictionary. Every leader baked here is what a line
//      reads, so a reading a gloss row gives leads before every reading only
//      an entry, a definition or a list gives, and that is the first key of
//      every order, before Strong's sign (rule 7). Under the orders that sort
//      the whole pool (o.m, o.x, o.c, v[...].c) an entry leads only where the
//      key has nothing but entries; elsewhere the leader is null and the line
//      stands as it rests, while the card shows the entry. Under a filter
//      (o.l, o.la, o.s, e[...]) an entry leads only where the rows the filter
//      keeps hold nothing but entries. hg is the first card of the
//      headword's stack that gives a gloss, and an entry only where every
//      open card is one (hg_stepped_past_an_entry counts the words it moves).
//
// Run: node tools/project-lattice-v13-v1.mjs --zone data/zones/genesis.bin
//        --lattice <dir with the lattice's files, as data/lattice-v13/lattice-v13/lattice-v13.json names them>
//        --stamp YYYY-MM-DD --out build/lattice/genesis.bin [--sidecar data/zones/genesis.lattice.bin]
//        [--place-stems <place-stems-v2.jsonl> --row-stems <row-stems-v2.jsonl> --row-stems-extension <row-stems-extension-v1.jsonl>]
import { readFileSync, writeFileSync, statSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { gzipSync, gunzipSync } from "node:zlib";
import { join } from "node:path";

import { LATTICE_RULE_ID, SIDECAR_SCHEMA, fnv1a, leadersTable, packLeaders } from "./lattice-lib-v1.mjs";
import { openRouteStore, factsOf, opensWithStrongSign, readingKey, signsRestLastStamp } from "./gloss-store-v1.mjs";
import { LINE_RULE_ID, isEntryRow, glossKeys, glossesFirst } from "./line-rule-v1.mjs";
import { gradeRow, heldByPointing, POINTING_GRADE_RULE_ID, UNPOINTED_ROW_RULE_ID } from "./pointing-grade-v1.mjs";
import { isOtherStem, stemsOfPlaceLine, STEM_FAMILY_RULE_ID } from "./stem-family-v1.mjs";
import { readStemsExtension, stemsId, STEMS_EXTENSION_RULE_ID, STEMS_EXTENSION_HOME } from "./stems-extension-v1.mjs";
import { STEMS_CARRIED_RULE_ID, keysAskedWithStems, followStems } from "./stems-carried-v1.mjs";
import { ENTRY_GATE_RULE_ID, ENTRY_BY_LEMMA_RULE_ID, placeEntry, placeTags, lemmaEntries, bdbEntriesAt, entryVerdict } from "./entry-gate-v1.mjs";
import { NAMES_GATE_RULE_ID, nameWithheld } from "./names-gate-v1.mjs";
import { leadersKey, PLACE_IS_A_NAME } from "./place-leaders-v1.mjs";
import { PinFault } from "./pinned-v1.mjs";
import { namePlaces } from "./name-lists-v1.mjs";
import { RECORD_FILE, readRowStrikes } from "./row-strikes-follow-v1.mjs";
import { typePostBuildWrite, writeZone } from "./zone-post-build-v1.mjs";
import { readKinds, restsOffIn, restsOffIds, DICTIONARY_KINDS_RECORD } from "./dictionary-kinds-v1.mjs";
import { LATTICE_HOME, CORPUS_FILES, positionsFile, readLatticePin, openLattice, readPositions, rowsOfCards } from "./lattice-v13-v1.mjs";
export { LATTICE_RULE_ID, SIDECAR_SCHEMA, fnv1a };

const arg = (f, d = null) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : d; };
const zonePath = arg("--zone"), latticeDir = arg("--lattice"), outPath = arg("--out"), stamp = arg("--stamp");
for (const [f, v] of [["--zone", zonePath], ["--lattice", latticeDir], ["--out", outPath], ["--stamp", stamp]])
  if (!v) { console.error(`missing ${f}`); process.exit(2); }

const zone = JSON.parse(gunzipSync(readFileSync(zonePath)).toString("utf8"));
const slug = zonePath.split("/").pop().replace(/\.bin$/u, "");
const sidecarPath = arg("--sidecar", join(zonePath.replace(/[^/]+$/u, ""), `${slug}.lattice.bin`));
const sha256File = (p) => createHash("sha256").update(readFileSync(p)).digest("hex");
// the lattice's pin and receipt, kept in the tree: every file of the lattice is read only as the bytes the receipt names
const dataDir = join(zonePath.replace(/data\/zones\/.*$/u, ""), "data");
const latticeRefused = (e) => { console.error(`REFUSED — the lattice: ${String((e && e.message) || e)}`); process.exit(1); };
let lattice = null;
try { lattice = readLatticePin(join(dataDir, LATTICE_HOME.replace(/^data\//u, ""), "PIN.json")); } catch (e) { latticeRefused(e); }
const latticeReceipt = lattice.receipt;

// the store, for the reading pool a card is grouped into, and the witness
// ids its labels stand for — a lattice card names its source by label; at
// rest where the record rests this book shut (rule 6), and the zone said to
// have been projected under the same record
const storeDir = arg("--store", join(zonePath.replace(/data\/zones\/.*$/u, ""), "data", "route-store"));
let kinds = null, atRest = false, store = null, signsStamp = null;
try {
  kinds = readKinds(join(storeDir, ".."));
  atRest = restsOffIn(kinds.rec, zone);
  store = openRouteStore(storeDir, { atRest, signLast: atRest });
  if (atRest) signsStamp = signsRestLastStamp(kinds.rec);
} catch (e) { console.error(`REFUSED — ${String((e && e.message) || e)}`); process.exit(1); }
{
  const said = (zone.emitted_from || {}).rests_off || null;
  if (atRest && (!said || said.sha256 !== kinds.sha256)) { console.error(`REFUSED — ${slug} rests shut under ${DICTIONARY_KINDS_RECORD} (sha256 ${kinds.sha256.slice(0, 12)}…) and its zone ${said ? `was projected at rest under another record (${String(said.sha256).slice(0, 12)}…)` : "was not projected at rest"}: run tools/regloss-zone.mjs on it first`); process.exit(1); }
  if (!atRest && said) { console.error(`REFUSED — ${slug}'s zone says it was projected at rest, and ${DICTIONARY_KINDS_RECORD} does not rest it shut: run tools/regloss-zone.mjs on it first`); process.exit(1); }
  // rule 7: the zone's stamp of Strong's sign last is the one this projection makes, or the zone carries none off the scope
  const signs = (zone.emitted_from || {}).signs_rest_last || null;
  if (atRest && JSON.stringify(signs) !== JSON.stringify(signsStamp)) { console.error(`REFUSED — ${slug} is baked with Strong's sign last (${DICTIONARY_KINDS_RECORD}'s scope) and its zone ${signs ? "carries another stamp of it" : "was not projected so (no emitted_from.signs_rest_last)"}: run tools/regloss-zone.mjs on it first`); process.exit(1); }
  if (!atRest && signs) { console.error(`REFUSED — ${slug}'s zone says it was projected with Strong's sign last, and ${DICTIONARY_KINDS_RECORD}'s scope does not reach it: run tools/regloss-zone.mjs on it first`); process.exit(1); }
}
const labelToM = new Map(Object.entries(store.index.m_sources || {}).map(([id, m]) => [m.label, id]));

// THE TWO WITNESSES BEHIND A PIECE, and the licence they are served under.
// The lattice names them "TAHOT" and "MACULA" and carries no M id, so the
// identification below is OURS: these are the store's own sources of that
// data, and the tool refuses rather than guesses if the store stops carrying
// them or stops declaring them under one posture. The card prints the
// licence from data/license-postures-v1.json, never from this file.
const PIECE_WITNESSES = {
  english_tahot: "STEP Bible Translators Amalgamated Hebrew OT aligned component translation",
  english_macula: "MACULA exact Hebrew morph surfaces with Cherith English definitions",
};
const pieceWitness = {};
for (const [field, label] of Object.entries(PIECE_WITNESSES)) {
  const id = labelToM.get(label);
  if (!id) { console.error(`PIECE_WITNESS_NOT_IN_STORE ${field}: ${label}`); process.exit(1); }
  const posture = store.index.m_sources[id].licensePosture;
  if (posture !== "cc_by_4_0") { console.error(`PIECE_WITNESS_POSTURE_MOVED ${field}: ${label} is ${posture}, not cc_by_4_0`); process.exit(1); }
  pieceWitness[field] = { m: id, label, licence: posture };
}

// ---- the zone's own keys, so only their routes are kept ------------------
const keysOf = (w) => (w.w ? w.w.map((r) => r.k).filter(Boolean) : w.k ? [w.k] : []);
const wanted = new Set();
for (const sec of zone.sections || []) for (const w of sec.words || []) { for (const k of keysOf(w)) wanted.add(k); if (w.h) wanted.add(w.h); }

// ---- the cards of the wanted keys, each the store's own row -----------------
// CARD N OF A KEY IS ROW N OF THE KEY in the store the lattice names, and the hash of the row's words proves it. Where
// the store served now is that store and a key's rows are not its cards, this is not the lattice of this store: refused.
// Where the store has moved since (its version says so), a card finds its row by its source, its rank and that hash;
// one with no row is counted and never shown, and a row with no card is graded by its own headwords and named nowhere.
let opened = null;
try { opened = openLattice(latticeDir, latticeReceipt, wanted); } catch (e) { latticeRefused(e); }
const sameStore = store.index.store_version === latticeReceipt.store_version;
const labelOfM = (m) => (store.index.m_sources[m] || {}).label || "";
const routes = new Map();   // key -> [{ row, fp, tr }], in the lattice's order
const ixOfRow = new Map();  // a store row -> its card's number at its key
const joined = { store_version: store.index.store_version, the_lattices_store: latticeReceipt.store_version, keys: 0, keys_with_no_card: 0, cards: 0, cards_with_no_row: 0, rows_with_no_card: 0 };
for (const k of wanted) {
  const c = opened.cards.get(k), whole = store.routesWhole(k) || [];
  // the lattice holds the keys its own words name: a key only this zone reads by (a read word of a read form of
  // several, which the lattice keeps as one word: ve-tarmit at Jeremiah 14:14) has no card, and its rows are graded by their own headwords. A key a word of the
  // lattice names is asked for its cards below, where the word is
  if (!c) { joined.keys_with_no_card += 1; joined.rows_with_no_card += whole.length; continue; }
  const { rows, inPlace } = rowsOfCards(c.rows, whole);
  if (sameStore && !inPlace) latticeRefused(`the cards under ${k} are not the rows of the store ${store.index.store_version} in their order`);
  const tr = new Set(c.translit);
  // the fingerprint a page finds a row's card by where the store has moved since the lattice, from the row's own words and its source's label; none where no row stands
  routes.set(k, rows.map((row, n) => { if (row) ixOfRow.set(row, n); return { row, fp: row && !sameStore ? fnv1a(`${row[1]}|${labelOfM(row[3])}`) : "", tr: tr.has(n) }; }));
  joined.keys += 1; joined.cards += rows.length; joined.cards_with_no_row += rows.filter((r) => !r).length; joined.rows_with_no_card += whole.filter((r) => !ixOfRow.has(r)).length;
}
const NO_CARDS = [];

// ---- the positions, grouped by verse, ON only, in file order --------------
const byRef = new Map();
let posLines = 0, posOn = 0;
try {
  posLines = await readPositions(latticeDir, latticeReceipt, slug, (p) => {
    if (p.c0 !== "ON") return;      // rule 1 of the lattice: join on kind, not rule; an ink mark is not a word
    posOn += 1;
    if (!byRef.has(p.ref)) byRef.set(p.ref, []);
    byRef.get(p.ref).push(p);
  });
} catch (e) { latticeRefused(e); }

// ---- the binyan ledger (the corpus lane's v104 and v105), when given --------
// File 1 names the stem of every verb at its place, file 2 the stems of every
// store row on a verb's letters that a source names. Both are baked into the
// sidecar: per pointed surface the stems of its places in this book (st), per
// key the rows whose stems are known (stems), so the card can withhold a
// reading of another stem under "only" and the line under a word baked here
// says what its first pill says. A row whose stem no source names is never
// another stem's.
const placeStemsPath = arg("--place-stems"), rowStemsPath = arg("--row-stems");
// WITHDRAWN (the corpus lane, Moses, 2026-11-06): a fresh reader checked the
// stems of version 1 of both files by hand and found them not fit to withhold
// with (row stems: M46's own labels 6 wrong and 2 partly wrong of 40 read,
// and M5's finding rule takes right readings off qal cards; place stems: 7 of
// 73,843 lines wrong). These exact files are refused. Version 2 of both
// (v105.1: place-stems-v2.jsonl, row-stems-v2.jsonl) was reviewed by the page
// lane and is the one the sidecars carry, under stem-family-rule-v2.
const WITHDRAWN_BINYAN = new Map([
  ["1c54671b66f0207a7bcf9212cae2d6adb07a3b4a56acf3cc103cf7914a411569", "place-stems-v1.jsonl (v104)"],
  ["33d94ffb1c03a2407e7a503aaf7ac2d7ecea0a5199ed76477dff64cd526ecb36", "row-stems-v1.jsonl (v105)"],
]);
for (const p of [placeStemsPath, rowStemsPath].filter(Boolean)) {
  const h = sha256File(p);
  if (WITHDRAWN_BINYAN.has(h)) { console.error(`refused: ${WITHDRAWN_BINYAN.get(h)} was withdrawn by the corpus lane on 2026-11-06; project with version 2 (v105.1)`); process.exit(1); }
}
const stemsByPlace = new Map();       // "c:v:n" (marks not counted) -> [stem]
const stemsByKey = {};                // key -> { "m\u0001rank\u0001route": [stem] }
const binyanFiles = [];
if (placeStemsPath) {
  for (const line of readFileSync(placeStemsPath, "utf8").split("\n")) {
    if (!line) continue;
    const l = JSON.parse(line);
    if (l.book === slug) stemsByPlace.set(l.place, stemsOfPlaceLine(l));
  }
  binyanFiles.push({ file: placeStemsPath.split("/").pop(), sha256: sha256File(placeStemsPath) });
}
if (rowStemsPath) {
  for (const line of readFileSync(rowStemsPath, "utf8").split("\n")) {
    if (!line) continue;
    const l = JSON.parse(line);
    if (!wanted.has(l.key) || !Array.isArray(l.stems) || !l.stems.length) continue;
    (stemsByKey[l.key] ||= {})[`${l.m}\u0001${l.rank}\u0001${l.route}`] = l.stems;
  }
  binyanFiles.push({ file: rowStemsPath.split("/").pop(), sha256: sha256File(rowStemsPath) });
}
// THE STEMS EXTENSION (the corpus lane's relay v173; the owner's ruling 2 of
// 13 November 2026). File 2 names stems where BDB, TAHOT and MACULA say
// them. The extension is the same format for three more dictionaries: the
// UBS dictionary and the SDBH, whose rows the store serves, and Jastrow,
// whose rows stand in the dictionary beside the store. It is read through
// tools/stems-extension-v1.mjs: the file only as the bytes its pin names
// (data/stems-extension/), and each of its two branches as the lane's own
// pin of the owner's ruling sets it. Its stems join the same record under
// the same id, so the page finds the stems of a row beside the store where
// it finds the store's. A row both files name is a fault and is refused.
const extensionPath = arg("--row-stems-extension");
let extensionSaid = null;   // what the sidecar says of the extension, or null where none was read
const extensionIdsByKey = new Map();   // key -> the ids of its rows the extension gave stems
if (extensionPath) {
  if (!rowStemsPath) { console.error("refused: --row-stems-extension extends the binyan ledger's file 2 and is read with it (--row-stems)"); process.exit(1); }
  let ext;
  try { ext = readStemsExtension(extensionPath); } catch (e) { console.error(`refused: the stems extension: ${e.message}`); process.exit(1); }
  let given = 0;
  for (const l of ext.lines) {
    if (!wanted.has(l.key) || !l.stems.length) continue;
    const held = (stemsByKey[l.key] ||= {});
    const id = stemsId(l.m, l.rank, l.route);
    if (Object.prototype.hasOwnProperty.call(held, id)) { console.error(`refused: the stems extension and file 2 both name the row ${l.m} rank ${l.rank} under «${l.key}»`); process.exit(1); }
    held[id] = l.stems;
    if (!extensionIdsByKey.has(l.key)) extensionIdsByKey.set(l.key, new Set());
    extensionIdsByKey.get(l.key).add(id);
    given += 1;
  }
  binyanFiles.push({ file: ext.pin.lines.file, sha256: ext.pin.lines.sha256 });
  extensionSaid = { rule: STEMS_EXTENSION_RULE_ID, pin: `${STEMS_EXTENSION_HOME}/PIN.json`, relay: ext.pin.relay, lines_sha256: ext.pin.lines.sha256, ruling: ext.cited, branches: Object.fromEntries(ext.resting), rows_given_stems_in_this_book: given };
}
// THE STEMS FOLLOW A RETEXT (ship 6, the design of ships 5 and 6, section 6).
// File 2 and the extension name a row by its source, its rank and its route
// text as they read it, and the page asks a row's stems by the words it
// serves now (its m, rank and route text). A round of the row-strikes record
// that retexted a row without folding it left the row at its key and rank
// under other words: the unabridged BDB's openings of a sense that took
// their words back (relay v187), and the retexts before them. Each such name
// is followed through every such round, in the record's order, to the words
// the row serves now, so its stems still find it. A re-key moved the row to
// another key and rank and is not followed here. A name followed onto another
// name either file gives is refused.
//
// WHAT ELSE A ROUND DID (ship 45, relays v236 and v246; followStems,
// tools/stems-carried-v1.mjs says it whole): a retext that gave a row of BDB,
// one sense until then, its WHOLE ENTRY is not followed, since the entry reads
// under every stem BDB gives it; a row folded into another, which says its
// words, gives that row its stems beside its own; and a line that names a row
// the store no longer serves is let go, so the sidecar carries no stems
// nothing asks. The rows of a dictionary beside the store are not the store's
// to move.
let stemsFollowed = 0, stemsLetGo = 0, stemsFoldedInto = 0;
if (rowStemsPath) {
  const moved = (k, from, to) => { const ext = extensionIdsByKey.get(k); if (ext && ext.delete(from) && to) ext.add(to); };
  try {
    const said = followStems(stemsByKey, readRowStrikes(join(storeDir, "..")), (k) => store.routesWhole(k), (m) => !!store.index.m_sources[m], moved);
    stemsFollowed = said.followed; stemsLetGo = said.let_go; stemsFoldedInto = said.folded_into;
  } catch (e) { console.error(`refused: ${e.message}`); process.exit(1); }
  for (const k of [...extensionIdsByKey.keys()]) if (!stemsByKey[k]) extensionIdsByKey.delete(k);
}
// a pointed surface's stems: the union over its places in this book, the
// place counted as the piece store counts it (the verse's words, marks not
// counted). A place written one way and read another gives its stems to the
// READ half (kq-grade-rule-v1-the-read-half-is-graded-by-its-own-vowels-the-written-half-by-letters-only;
// the owner, 7 November 2026, adopting the corpus lane's v151): the stem
// file's parse there stands on the read form, a parse needs vowels, and the
// vowels are the reading's. The read half is keyed as the lattice keys it,
// the pointed form inside the source's brackets. A read half of several words
// gives none (the stem is one word's, and the file does not say which), and
// the written half never takes one: a stem of the written letters is a
// reconstruction, not the place's.
const stemsBySurface = new Map();
const kqStems = { places_with_a_stem: 0, given_to_the_read_half: 0, read_half_of_several_words: 0, no_read_half: 0 };
const addStems = (surface, st) => { if (!stemsBySurface.has(surface)) stemsBySurface.set(surface, new Set()); for (const x of st) stemsBySurface.get(surface).add(x); };
if (stemsByPlace.size) for (const sec of zone.sections || []) {
  const [c, v] = String(sec.label || "").split(":");
  if (!v) continue;
  let n = 0;
  for (const w of sec.words || []) {
    if (w.mark) continue;
    n += 1;
    const st = stemsByPlace.get(`${c}:${v}:${n}`);
    if (!st || !st.length || typeof w.s !== "string") continue;
    if (!w.kq) { addStems(w.s, st); continue; }
    kqStems.places_with_a_stem += 1;
    const reads = (Array.isArray(w.w) ? w.w : []).filter((r) => r && r.role === "QERE" && typeof r.s === "string" && r.s);
    if (!reads.length) { kqStems.no_read_half += 1; continue; }
    if (reads.length > 1) { kqStems.read_half_of_several_words += 1; continue; }
    addStems(reads[0].s.replace(/^\[+|\]+$/gu, ""), st);
    kqStems.given_to_the_read_half += 1;
  }
}

// ---- rule 2 · the join, verse by verse, proved by the key ------------------
const stats = { rows_graded_from_headwords: 0, rows_graded_from_lattice: 0, rows_ungraded: 0, verses: 0, verses_joined: 0, verses_held: 0, verses_absent_from_lattice: 0, words_on: 0,
  surfaces_unattested: 0, surfaces_with_stems: 0, surfaces_name_leads_under_only: 0, surfaces_with_lenient_leader: 0, surfaces_with_lenient_alternate: 0,
  hg: 0, hm_year_unsaid: 0, ...(store.signLast ? { hg_stepped_past_a_signed_card: 0 } : {}), hg_stepped_past_an_entry: 0, ...(atRest ? { hg_stepped_past_a_shut_card: 0 } : {}), hg_skipped_card_has_no_row: 0, hg_skipped_prints_no_pill: 0, ...(atRest ? { hg_skipped_rests_shut: 0 } : {}), hg_skipped_same_as_form: 0, hg_skipped_lemma_not_in_routes: 0, hg_skipped_lemma_differs_from_h: 0, hg_skipped_no_h: 0, hg_skipped_witnesses_differ: 0,
  ld: 0, grades: 0, verses_with_their_own_citations: 0, verses_held_j_not_sound: 0, grades_not_the_rows_own: 0,
  bare: 0, bare_without_pieces: 0, pc: 0, pc_pieces: 0, pc_both_witnesses: 0, pc_skipped_word_has_an_english: 0,
  places_tagged: 0, places_with_no_core_tag: 0, places_whose_pieces_spell_no_key_of_the_word: 0,
  places_untagged_asked_by_lemma: 0, places_entry_by_lemma: 0, places_entry_by_lemma_several: 0, places_lemma_of_several_words: 0,
  name_places_listed: 0, name_places_marked: 0, name_places_with_no_word: 0, leaders_asked_at_a_kind_of_place: 0, leaders_the_place_moves: 0,
  held_examples: [] };
const leaders = leadersTable();   // each leader once (ZONE_LATTICE_V2)
const grades = {};          // pointed surface -> { k, g, n, o, v? }
// what the sidecar prints of a reading's credit: its text, its oldest
// carrier's label and license key, and that row's wording year
const credit = (text, row) => { const src = store.index.m_sources[row[3]]; const y = store.wordingYear(row); return [text, src.label, src.licensePosture, Number.isFinite(y) ? y : null]; };
// THE POOL A LINE READS (line-rule-v1, rule 9 above): the store's own pool, every reading a gloss row gives before every
// reading only an entry, a definition or a list gives
const linePool = (rows) => glossesFirst(store.readingPool(rows, "oldest"), rows, store.readingsOf, readingKey);
// WHO LEADS UNDER "CITES HERE", for one key and one verse's list of citing
// cards: the first reading of the store's pool, oldest first, that a citing
// card carries, credited to its oldest carrier — what the card puts first
// when it sorts the citing readings ahead. Asked once for the surface's
// first verse and again for every verse whose list differs. The pool and the
// cards behind each reading are the key's, so they are kept per key.
const citeGroupsByKey = new Map();
const citeGroupsOf = (key) => {
  if (!citeGroupsByKey.has(key)) {
    const srows = store.routesFor(key) || [];
    const gloss = glossKeys(srows, store.readingsOf, readingKey);
    citeGroupsByKey.set(key, linePool(srows).map((grp) => {
      const carriers = store.carriersOf(srows, grp.text);
      return { text: grp.text, entry: gloss.size > 0 && !gloss.has(readingKey(grp.text)), first: carriers[0] || null, cards: carriers.map((row) => ixOfRow.get(row) ?? -1).filter((ix) => ix >= 0) };
    }));
  }
  return citeGroupsByKey.get(key);
};
const citesLeader = (key, names) => {
  if (!names.length) return null;
  const hit = citeGroupsOf(key).find((g) => g.cards.some((ix) => names.includes(ix)));
  // an entry leads no line of a key that has a gloss: the line then stands as it rests, and the card shows the entry
  return hit && hit.first && !hit.entry ? credit(hit.text, hit.first) : null;
};
const sameList = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
// THE LEADERS AT EACH KIND OF PLACE (entry-gate-rule-v1, names-gate-rule-v1;
// tools/place-leaders-v1.mjs says what the keys are). Under "only this
// pointing" the page asks two things of a place before it asks the pointing.
// Its entry: a row whose own source files it under another entry than the
// place's is withheld, a row of the place's entry stands whatever its
// headword's points, and a row with no number goes to the pointing as
// before (since 16 November 2026 the pointing keeps such a row only where it
// is graded a match, unpointed-row-rule-v1). And whether the place is a
// name: where it is not, a row its own
// source gives as a name is withheld. The leaders baked for the filter (o.l,
// its alternate o.la, and nl, whether the name still leads) are computed
// with the pointing and the stem alone, and they stay so: they are what a
// place with no tag that is a name reads. For each kind of place a pointed
// surface stands at in this book they are computed again, row by row with
// the gates, and kept where they are not the same: grades[surface].e[<the
// place's key>] = { l, la, nl }. What a surface's rows grade as, and which
// stems part them, is the surface's and is kept from its first verse.
//
// BDB'S ENTRIES ARE GATHERED FROM EVERY ROW OF THE KEY (ship 19, 23 November
// 2026). The page gathers them (bdbEntriesAt) from every row of the word's
// key, before the pointing and the kinds hold any back (relay v212's reading
// 1), and so does this: from the key's whole rows (whole), while the leaders
// are drawn from the rows that rest open (srows). Until relay v218 only
// BDB's own rows, which rest open, carried b, and the two came to the same;
// the entry lists land b on rows that rest shut, and a leader gathered from
// the open rows alone could be a BDB row the card withholds (Hosea 2:7).
const sameJson = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
const surfaceRows = new Map();   // pointed surface -> { srows, whole, gradeOfRow, attested, otherStem, nameText, asked: the kinds of place asked so far }
const leadersAt = ({ srows, whole, gradeOfRow, attested, otherStem, nameText }, place, isName) => {
  const bdbHere = place ? bdbEntriesAt(place, whole.map(factsOf)) : null;
  const verdict = new Map(srows.map((row) => [row, place ? entryVerdict(factsOf(row), place, bdbHere) : "none"]));
  const keeps = (row) => { const v = verdict.get(row); return v !== "other" && !nameWithheld(factsOf(row), isName) && (v === "this" || !attested || !heldByPointing(gradeOfRow(row))) && !otherStem(row); };
  const leader = (omit) => {
    const kept = srows.filter((row) => store.index.m_sources[row[3]] && !(omit && omit.has(String(row[3]))) && keeps(row));
    const pool = linePool(kept);
    if (!pool.length) return null;
    const carriers = store.carriersOf(kept, pool[0].text);
    return carriers.length ? [...credit(pool[0].text, carriers[0]), [...new Set(carriers.map((row) => String(row[3])))].sort()] : null;
  };
  const l = leader(null);
  return { l, la: l ? leader(new Set(l[4])) : null, nl: !!nameText && store.carriersOf(srows.filter(keeps), nameText).length > 0 };
};
// ---- the name places of this book (names-gate-rule-v1) --------------------
// The corpus lane's list names each name place by its book, its verse and the
// word's number in the verse as the card's head counts it (the marks not
// counted). The list is kept under a pin in data/names/ and read only as those
// bytes. Every word's mark is cleared first, so a place an earlier list named
// and this one does not carries none. Since ship 20 (23 November 2026) the
// list read is names v1's with the corpus lane's addition laid on it (relay
// v219: Ezekiel 27:6 word 11 added, TAHOT a witness at 6 more places), as
// tools/name-lists-v1.mjs lays it, and the receipt names both files.
const namesDir = arg("--names", join(zonePath.replace(/data\/zones\/.*$/u, ""), "data", "names"));
let namesSaid = null;   // what the receipt says of the list, or null where the tree holds none
for (const sec of zone.sections || []) for (const w of sec.words || []) delete w.np;
if (existsSync(join(namesDir, "PIN.json"))) {
  const pin = JSON.parse(readFileSync(join(namesDir, "PIN.json"), "utf8"));
  if (pin.schema_version !== "NAMES_PIN_V1" || !pin.place_names) { console.error(`the pin of the names names no list of name places (${join(namesDir, "PIN.json")})`); process.exit(1); }
  const here = new Map();   // verse label -> the numbers of its words that are a name
  // the list of places stands in its own folder where the pin says so (names v1's places beside names v2's rows,
  // relay v198: «the places stay v1's»), else in the pin's
  let laidPlaces;
  try { laidPlaces = namePlaces(namesDir, pin); } catch (e) { if (e instanceof PinFault) { console.error(`the list of name places: ${e.message}`); process.exit(1); } throw e; }
  for (const l of laidPlaces.laid) {
    if (l.book !== slug) continue;
    const cut = String(l.place).lastIndexOf(":");
    const verse = String(l.place).slice(0, cut), n = Number(String(l.place).slice(cut + 1));
    if (cut < 1 || !Number.isInteger(n) || n < 1) { console.error(`the list of name places names a place that is no verse and word number: ${JSON.stringify(l.place)}`); process.exit(1); }
    (here.get(verse) || here.set(verse, new Set()).get(verse)).add(n);
    stats.name_places_listed += 1;
  }
  for (const sec of zone.sections || []) {
    const listed = here.get(String(sec.label));
    if (!listed) continue;
    const words = (sec.words || []).filter((w) => !w.mark);
    for (const n of listed) { if (words[n - 1]) { words[n - 1].np = 1; stats.name_places_marked += 1; } }
  }
  stats.name_places_with_no_word = stats.name_places_listed - stats.name_places_marked;
  const added = laidPlaces.addition;
  namesSaid = { rule: NAMES_GATE_RULE_ID, relay: pin.place_names.relay || pin.relay, place_names: { file: pin.place_names.file, sha256: pin.place_names.sha256, lines: pin.place_names.lines },
    ...(added ? { additions: { relay: added.relay, file: added.file, sha256: added.sha256, lines: added.lines, places_listed: laidPlaces.laid.length } } : {}),
    listed_for_this_book: stats.name_places_listed, marked: stats.name_places_marked, with_no_word: stats.name_places_with_no_word };
}
// a place is a name where the list marks it; a book whose places were not read for names treats every place as one,
// so its names stand as they did before the gate
const isNamePlace = (w) => !namesSaid || !!w.np;

for (const sec of zone.sections || []) {
  const on = (sec.words || []).filter((w) => !w.mark && keysOf(w).length);
  if (!on.length) continue;
  // NOTHING OF AN EARLIER PROJECTION STANDS ON A WORD THIS ONE DOES NOT
  // REACH. What this tool writes on a word is cleared here, before the verse
  // is proved, so a verse held whole or absent from the lattice carries no
  // reading, credit or difference a run before this one wrote (until 10
  // November 2026 they were cleared only inside a joined verse).
  for (const w of on) { delete w.hg; delete w.hm; delete w.ld; delete w.pc; delete w.tg; for (const r of w.w || []) delete r.tg; }
  stats.verses += 1; stats.words_on += on.length;
  const rows = byRef.get(sec.label);
  if (!rows) { stats.verses_absent_from_lattice += 1; continue; }
  // a position proves when any of its entries (the form; at a pair, the
  // form and the qere) keys as one of the zone's keys for that word
  const keysOfRow = (p) => (p.megacompspan || []).map((m) => m.key).filter(Boolean);
  const matches = (w, p) => keysOfRow(p).some((k) => keysOf(w).includes(k));
  // J IS THE POSITION, NOT I. The corpus lane's warning (2026-09-13): i
  // repeats across the parts of a maqaf compound — 2,951 times inside a
  // verse in Genesis alone — so anything keyed on i silently merges the
  // pieces of a joined word. This tool never keyed on i; it binds the n-th
  // ON word of a verse to the n-th ON row. That is the same binding as j
  // only while the rows arrive in j order with j distinct, so it is proved
  // here rather than assumed, and a verse whose rows do not is held whole
  // like any other verse that does not prove.
  const js = rows.map((p) => p.j);
  const jSound = new Set(js).size === js.length && js.every((v, i) => i === 0 || v > js[i - 1]);
  const proved = jSound && rows.length === on.length && on.every((w, i) => matches(w, rows[i]));
  if (!jSound) stats.verses_held_j_not_sound += 1;
  if (!proved) {
    stats.verses_held += 1;
    if (stats.held_examples.length < 6) stats.held_examples.push(`${sec.label}: zone ${on.length} words, lattice ${rows.length} positions${rows.length === on.length ? `, first mismatch at ${on.findIndex((w, i) => !matches(w, rows[i])) + 1}` : ""}`);
    continue;
  }
  stats.verses_joined += 1;
  on.forEach((w, i) => {
    const p = rows[i];
    const pieces = p.pieces || [];
    // the entry at the place: the tags of its core pieces, on the word, or on the half the pieces spell
    const cores = pieces.filter((x) => x && x.role === "core" && x.tag).map((x) => String(x.tag));
    const spelled = pieces.map((x) => (x && x.consonants) || "").join("");
    const tagged = !cores.length ? null : w.w ? w.w.find((r) => r.k === spelled) || null : w.k === spelled ? w : null;
    if (tagged) { tagged.tg = cores.length === 1 ? cores[0] : cores; stats.places_tagged += 1; }
    else if (cores.length) stats.places_whose_pieces_spell_no_key_of_the_word += 1;
    else stats.places_with_no_core_tag += 1;
    // rule 4 · the grades, per pointed surface, over the lattice's own order
    for (const m of p.megacompspan || []) {
      if (!m.key) continue;
      // a key the store has no row under has no card: its surface is recorded all the same, for its stems and its leaders beside the store
      const list = routes.get(m.key) || NO_CARDS;
      if (sameStore && list === NO_CARDS && (store.routesWhole(m.key) || []).length) latticeRefused(`${slug} ${sec.label}: the lattice names ${m.key} and has no card there, and the store it was made over has ${store.routesWhole(m.key).length} row(s)`);
      const names = (m.names_this_verse || []).filter((ix) => ix < list.length);
      // the surface is graded already, at its first verse: this verse adds
      // only what is its own, the cards that name it, where they are not
      // the first verse's
      if (grades[m.surface]) {
        const base = grades[m.surface];
        if (!sameList(base.n, names) && !(base.v && Object.prototype.hasOwnProperty.call(base.v, sec.label))) {
          (base.v ||= {})[sec.label] = { n: names, c: citesLeader(m.key, names) };
          stats.verses_with_their_own_citations += 1;
        }
        continue;
      }
      const letters = list.length ? opened.gradesOf(m.key, m.surface) : "";
      if (letters === null || letters.length !== list.length) latticeRefused(`${slug} ${sec.label}: ${m.surface} under ${m.key} has ${list.length} card(s), and the lattice's grades give it ${letters === null ? "no line" : `${letters.length} letter(s)`}`);
      const g = [...letters];
      // the lattice grades by the page's own rule: a letter that is not what the row's own headwords say is counted (0 by the lane's check)
      for (const [ix, c] of list.entries()) if (c.row) { const own = gradeRow(c.row, m.surface, true); if (own !== "-" && own !== g[ix]) stats.grades_not_the_rows_own += 1; }
      // THE LINE MOVES, NOT ONLY THE CARD (owner, 2026-09-09): under each
      // lattice order the first card is baked here — the oldest card of the
      // order's leading set, ties in lattice order — so the reading under the
      // word can change without a fetch of the store. Null where the leading
      // set is empty: the order then changes nothing and the line stands.
      // The first card of a set is what the CARD would put first for that
      // set: the store's own reading pool over those cards, oldest first —
      // readings split from route text and grouped across cards, exactly as
      // the page groups them — so the line and the first pill say one thing.
      // The M is the oldest card of the set that carries that reading.
      // The card groups readings across cards (the store's own pool, oldest
      // first), gives each group the best tier any card carrying it earned,
      // and sorts groups by that tier and then their oldest card. The same
      // arithmetic here, so the line and the first pill say one thing; the M
      // is the oldest card carrying the reading, as the card prints it.
      // The rows are the STORE's rows for this key — the same rows, the same
      // years, the same pool the page builds — and each row finds its lattice
      // grade as the card it is; a row the lattice did not grade ranks after the
      // graded ones, as on the page.
      const srows = store.routesFor(m.key) || [];
      const rowIx = (row) => ixOfRow.get(row) ?? -1;
      const pool = linePool(srows), glossed = glossKeys(srows, store.readingsOf, readingKey);
      const TIER = { m: 0, n: 1, x: 2 };
      // THE GRADE OF A ROW — pointing-grade-rule-v5, the same two steps the
      // page takes: a row that carries its source's own headwords at [6] is
      // graded by them against this pointed surface; a row that does not
      // falls to its lattice card's grade; "-" when neither
      // can say. On a v1 store every row falls through, and nothing here
      // moves; on the v2 store the leaders baked below say what the card's
      // first pill says under each position, per source and not merged.
      const gradeCache = new Map();
      const gradeOfRow = (row) => {
        if (gradeCache.has(row)) return gradeCache.get(row);
        let gc;
        // a surface the lattice grades is a whole word: the form, or the read half (pointing-grade-rule-v5: it begins its word)
        const sg = gradeRow(row, m.surface, true);
        if (sg !== "-") { stats.rows_graded_from_headwords += 1; gc = sg; }
        else { const ix = rowIx(row); if (ix < 0) { stats.rows_ungraded += 1; gc = "-"; } else { stats.rows_graded_from_lattice += 1; gc = g[ix] || "-"; } }
        gradeCache.set(row, gc); return gc;
      };
      // WHO CARRIES A GROUP is the store's answer (carriersOf: every admitted
      // row whose readings print as the group prints, oldest wording first),
      // the same rows the page puts behind the pill. Until 10 November 2026
      // this matched the reading as written, so a row that closes the reading
      // with a stop was not among its carriers.
      const groupInfo = pool.map((grp) => {
        const carriers = store.carriersOf(srows, grp.text);
        let tier = 3;
        for (const row of carriers) { const t = TIER[gradeOfRow(row)]; if (t !== undefined && t < tier) tier = t; }
        return { text: grp.text, tier, carriers, entry: glossed.has(readingKey(grp.text)) ? 0 : 1 };
      });
      // rule 7: on a book whose store puts Strong's sign last, the sign is the first key here too, before the rank
      const signedOf = store.signLast ? (gi) => Number(opensWithStrongSign(gi.text)) : () => 0;
      const firstUnder = (rank, only) => {
        const ordered = groupInfo.map((gi, at) => ({ gi, at, r: rank(gi), sg: signedOf(gi) })).sort((a, b) => a.gi.entry - b.gi.entry || a.sg - b.sg || a.r - b.r || a.at - b.at);
        const top = ordered[0];
        if (!top || !only(top.gi)) return null;
        // the M the card prints for that reading: its oldest record
        return top.gi.carriers.length ? credit(top.gi.text, top.gi.carriers[0]) : null;
      };
      // THE FILTER LEADERS, at the ROW grain. The three above lead a
      // re-order of the whole pool; a group takes the best tier any card
      // carrying it earned, which is right for sorting. The masorah toggle's
      // "only" position is not a sort — it withholds the rows the lattice
      // graded as contradicting this pointing BEFORE the pool is built, and
      // the page does that row by row. So the leader baked for it has to be
      // computed row by row too, or the line under the word and the first
      // pill on the card say two different things:
      //   l  lenient — rows graded VOWEL_MISMATCH withheld; until 16
      //      November 2026 a NORMALIZED row (the source's headword is
      //      unpointed) and an ungraded row stayed, because silence was not
      //      contradiction and unknown was not later
      //   s  strict  — only rows graded VOWEL_MATCH stay
      // Measured over the 39 books before this was written (6 November
      // 2026): lenient moves the printed line at 13.2% of graded words and
      // bares 2.0%; strict moves 61.5% and bares 5.2%, blacking out the
      // divine name at its Elohim-pointing, whose 60 cards hold 26
      // NORMALIZED and 0 matches.
      // A POINTING NO SOURCE ATTESTS WITHHOLDS NOTHING (2026-11-06), as on the
      // page: the lenient filter applies only where some store row points the
      // word as the text does. And THE BINYAN: a row whose stems are known
      // and share no family with this surface's stems is withheld under both
      // filters, as the page withholds it.
      // A ROW WITH NO POINTING QUALIFIES FOR NONE (unpointed-row-rule-v1;
      // the owner, 16 November 2026: «if its no pointing why would that in
      // your head auto qualify it for all pointings rather than none»).
      // Where the filter acts, a NORMALIZED or ungraded row is held back as
      // a VOWEL_MISMATCH row is withheld (heldByPointing), so l keeps only
      // the rows graded VOWEL_MATCH there, and is "lenient" now only in that
      // it withholds nothing where no row points the word as the text does
      // (strict asks the match everywhere). A row of the place's own entry
      // still stands whatever its grade (leadersAt, e[...]). The keys the
      // page reads (l, la, nl, e) keep their names. Measured the same day
      // against live main (8797fa4d5b), at rest over the 39 books, the
      // store's rows the place's entry and the names gate leave, with the
      // text's joining dagesh set aside (pointing-grade-rule-v5) and English
      // Wiktionary's own pointed head forms laid on its bare rows
      // (own-pointing-rule-v1): 713,285 row-and-place pairs withheld as
      // pointed otherwise (517,418 before) and 297,777 held back as not
      // pointed by their source (none before; 775,207 without the laid
      // forms); 8,783 come back; the places whose card keeps no row of the
      // store go from 243 to 251.
      const st = stemsBySurface.has(m.surface) ? [...stemsBySurface.get(m.surface)].sort() : null;
      const rs = st ? stemsByKey[m.key] || null : null;
      const otherStem = (row) => !!(rs && isOtherStem(rs[`${row[3]}\u0001${row[0]}\u0001${row[1]}`], st));
      const attested = srows.some((row) => store.index.m_sources[row[3]] && gradeOfRow(row) === "m");
      if (!attested) stats.surfaces_unattested += 1;
      // omit: rows of these sources are out of the kept set (the reader's
      // source switches, one step); withBy: the leader names its carriers,
      // the ids of every kept row carrying the reading, as the table names
      // a reading's carriers in gloss_m[k].by — what a source switch removes
      const rowLeader = (keep, onlyWhereAttested, omit = null, withBy = false) => {
        const kept = srows.filter((row) => store.index.m_sources[row[3]] && !(omit && omit.has(String(row[3]))) && (onlyWhereAttested && !attested ? true : keep(gradeOfRow(row))) && !otherStem(row));
        const p = linePool(kept);
        if (!p.length) return null;
        const top = p[0];
        // its M: the oldest kept row carrying the reading, as the card prints it
        const carriers = store.carriersOf(kept, top.text);
        if (!carriers.length) return null;
        const out = credit(top.text, carriers[0]);
        return withBy ? [...out, [...new Set(carriers.map((row) => String(row[3])))].sort()] : out;
      };
      // THE FILTER'S OWN ALTERNATE (7 November 2026). The table's alternate
      // (gloss_m[k].alt) is the next reading with the line's carriers off,
      // baked over every row, filter or no filter: under "only this
      // pointing" it names a row the filter withholds at 28,542 of 122,146
      // graded words (Amos's Amos with Strong's off read BDB's «Amos the
      // prophet», pointed otherwise, while the card pressed «amos»). So the
      // lenient leader carries its carriers, and la is the lenient leader
      // among the kept rows with every carrier of l out: what the line reads
      // when the reader switches off every source carrying l, one step, as
      // the table's alternate is one step. Null where l is null, or where
      // nothing kept remains past l's carriers.
      const lenient = (gc) => !heldByPointing(gc);
      const l = rowLeader(lenient, true, null, true);
      const o = {
        m: firstUnder((gi) => gi.tier, (gi) => gi.tier === 0),
        x: firstUnder((gi) => ({ 2: 0, 1: 1, 0: 2 }[gi.tier] ?? 3), (gi) => gi.tier === 2),
        c: citesLeader(m.key, names),
        l,
        la: l ? rowLeader(lenient, true, new Set(l[4]), true) : null,
        s: rowLeader((gc) => gc === "m", false),
      };
      if (l) stats.surfaces_with_lenient_leader += 1;
      if (o.la) stats.surfaces_with_lenient_alternate += 1;
      // A NAME LEADS UNDER "ONLY" TOO (proper-name-rule-v1). Where the zone's
      // line under this key is its name (gloss_names, baked by regloss-zone),
      // and a row the lenient filter keeps carries that name, the line under
      // "only" reads the name as the table does; nl says so, so the page
      // needs no fetch to know it (o.l stays the filter's own leader, for a
      // reader who turned names off). Before this the name yielded to o.l
      // everywhere "only" stood, and "only" is the default (2026-11-06):
      // under "oldest first" Amos's Israel read "he will rule as God".
      const nameText = zone.gloss_names && zone.gloss && Object.prototype.hasOwnProperty.call(zone.gloss_names, m.key) && zone.gloss[m.key] === zone.gloss_names[m.key]
        ? String(zone.gloss_names[m.key]) : null;
      const nl = !!nameText && store.carriersOf(srows.filter((row) => (attested ? !heldByPointing(gradeOfRow(row)) : true) && !otherStem(row)), nameText).length > 0;
      if (nl) stats.surfaces_name_leads_under_only += 1;
      grades[m.surface] = { k: m.key, g: g.join(""), n: names, o, ...(st ? { st } : {}), ...(nl ? { nl: 1 } : {}) };
      if (st) stats.surfaces_with_stems += 1;
      stats.grades += 1;
      surfaceRows.set(m.surface, { srows, whole: (store.routesWhole(m.key) || []).filter((row) => store.index.m_sources[row[3]]), gradeOfRow, attested, otherStem, nameText, asked: new Set() });
    }
    // rule 3 · hg, the headword's first reading under lemma-sort v3
    const entry = (p.megacompspan || []).find((m) => m.lemma) || null;
    const L = entry && entry.lemma;
    if (!w.h) stats.hg_skipped_no_h += 1;
    else if (!L || L.agree !== "same") stats.hg_skipped_witnesses_differ += 1;
    else if (L.key !== w.h) stats.hg_skipped_lemma_differs_from_h += 1;
    // the headword IS the form: the line already reads under it, and the
    // lattice sorts no stack there (in_routes false at 112,309
    // such positions is not a gap)
    else if (L.same_as_form === true) stats.hg_skipped_same_as_form += 1;
    else if (!Number.isInteger(L.sort) || !routes.get(L.key)) stats.hg_skipped_lemma_not_in_routes += 1;
    else {
      // the lemma's order is written once for its key, its pointing and the two witnesses at the place (rule 18 of the lattice)
      const order = opened.sortOf(L.sort), stack = routes.get(L.key);
      if (order.key !== L.key || order.lemma !== L.macula || order.order.length !== stack.length) latticeRefused(`${slug} ${sec.label}: the lemma ${L.macula} names order ${L.sort}, which is of ${order.lemma} over ${order.order.length} card(s)`);
      // rules 6, 7 and 9: the first card of the stack, in the stack's own order, whose row rests open and gives a reading a line may read:
      // a gloss, and on a book whose store puts Strong's sign last one that does not open with the sign; where every
      // card is an entry, the first whose text does not open with the sign, and the top one where every card's does
      const says = (ix) => (stack[ix].row ? store.readingsOf(stack[ix].row)[0] ?? null : null);
      const open = (ix) => says(ix) !== null && !(atRest && store.restsOff(stack[ix].row));   // it gives a reading, and rests open (rule 6)
      const plain = (ix) => open(ix) && !(store.signLast && opensWithStrongSign(says(ix)));
      const first = order.order[0];
      const at = order.order.find((ix) => plain(ix) && !isEntryRow(stack[ix].row)) ?? order.order.find(plain) ?? order.order.find(open) ?? first;
      const top = stack[at];
      if (at !== first && stack[first].row && says(first) !== null) {
        if (!open(first)) stats.hg_stepped_past_a_shut_card += 1;
        else if (isEntryRow(stack[first].row)) stats.hg_stepped_past_an_entry += 1;
        else if (!plain(first)) stats.hg_stepped_past_a_signed_card += 1;
      }
      // RULE 1 HOLDS FOR THE HEADWORD TOO: a card with no row in the served store is counted and never shown; the line
      // under "the headword" then reads the headword's own baked column, as at every other word without one. A row that
      // prints no pill (its source's remark, a cut the owner's answer holds back) gives no line either
      if (!top.row) stats.hg_skipped_card_has_no_row += 1;
      else if (says(at) === null) stats.hg_skipped_prints_no_pill += 1;
      // and on a book at rest, a card whose row rests shut is not the line under the headword either (rule 6)
      else if (atRest && store.restsOff(top.row)) stats.hg_skipped_rests_shut += 1;
      // THE CREDIT IS THE ROW'S: its source's label and license, and the year of its own words, said only where the row states one
      else {
        const src = store.index.m_sources[top.row[3]], y = String(top.row[4] ?? "");
        w.hg = says(at); w.hm = { m: src.label, lic: src.licensePosture, y: /^\d{4}$/u.test(y) ? Number(y) : null };
        stats.hg += 1; if (w.hm.y === null) stats.hm_year_unsaid += 1;
      }
    }
    // rule 3 · ld, where the Leningrad codex differs
    const ln = p.leningrad;
    if (ln && ln.differs === true) { w.ld = { kind: ln.kind || null, mam: ln.letters_mam || null, other: ln.letters_macula || ln.letters_tahot || null }; stats.ld += 1; }
    // rule 5 · the parts, for a word the catalog answers nothing for
    const g = zone.gloss || {};
    const answered = keysOf(w).some((k) => g[k]) || !!(w.h && g[w.h]);
    if (answered) stats.pc_skipped_word_has_an_english += 1;
    else {
      stats.bare += 1;
      const pcs = (p.pieces || []).filter((x) => x && (x.english_tahot || x.english_macula));
      if (!pcs.length) { stats.bare_without_pieces += 1; return; }
      w.pc = pcs.map((x) => ({ r: x.role, s: x.hebrew, ...(x.english_tahot ? { t: x.english_tahot } : {}), ...(x.english_macula ? { m: x.english_macula } : {}) }));
      stats.pc += 1; stats.pc_pieces += w.pc.length;
      if (w.pc.every((x) => x.t && x.m)) stats.pc_both_witnesses += 1;
    }
  });
}

// ---- the entry where STEP gives no tag (entry-by-lemma-rule-v1) -------------
// A plain word (no halves, no read form apart) that carries no tag after the
// join, in a verse joined or held, takes the entries of MACULA's lemma (hp),
// read from the store's rows headed by the lemma as MACULA points it
// (tools/entry-gate-v1.mjs, lemmaEntries). Written as te, apart from tg; the
// gate reads tg, else te (placeTags). Cleared first on every word, so a word
// a later projection tags carries no te of an earlier one.
for (const sec of zone.sections || []) for (const w of sec.words || []) {
  delete w.te;
  if (w.mark || w.tg || w.w || w.kq || w.kqw || !w.k || typeof w.hp !== "string" || !w.hp) continue;
  stats.places_untagged_asked_by_lemma += 1;
  if (/\s/u.test(w.hp.trim())) { stats.places_lemma_of_several_words += 1; continue; }
  const te = lemmaEntries(w.hp, (k) => store.routesFor(k), factsOf);
  if (!te.length) continue;
  w.te = te.length === 1 ? te[0] : te;
  stats.places_entry_by_lemma += 1;
  if (te.length > 1) stats.places_entry_by_lemma_several += 1;
}

// ---- the leaders at each kind of place, asked once every surface is graded --
// Every word of the book, and at a place written one way and read another
// each half, is a form the page may read leaders for: by its pointed surface
// (a read half's without the source's brackets), its own tags and whether its
// place is a name. A form whose surface the lattice graded under its own key
// is asked once for each kind of place it stands at.
for (const sec of zone.sections || []) for (const w of sec.words || []) {
  if (w.mark) continue;
  const isName = isNamePlace(w);
  for (const form of [w, ...(w.w || [])]) {
    if (!form || typeof form.s !== "string" || !form.k) continue;
    const surface = form === w ? form.s : form.s.replace(/^\[+|\]+$/gu, "");
    const rec = grades[surface], held = surfaceRows.get(surface);
    if (!rec || !held || rec.k !== form.k) continue;
    const tags = placeTags(form);
    const key = leadersKey(tags, isName);
    if (key === PLACE_IS_A_NAME || held.asked.has(key)) continue;   // no tag and a name: the surface's own leaders
    held.asked.add(key);
    stats.leaders_asked_at_a_kind_of_place += 1;
    const now = leadersAt(held, tags ? placeEntry(tags) : null, isName);
    if (sameJson(now.l, rec.o.l) && sameJson(now.la, rec.o.la) && now.nl === !!rec.nl) continue;
    (rec.e ||= {})[key] = { l: now.l, la: now.la, ...(now.nl ? { nl: 1 } : {}) };
    stats.leaders_the_place_moves += 1;
  }
}

// ---- the stems carried -----------------------------------------------------
// THE STEMS A CARD CAN ASK (stems-carried-rule-v1, tools/stems-carried-v1.mjs):
// a key's rows' stems where a card of this book or a leader baked here asks
// them, and nothing else. The leaders above were baked from every key's.
const keysAsked = keysAskedWithStems(zone, grades);
const stemsCarried = {};
const stemsCarriedSaid = { rule: STEMS_CARRIED_RULE_ID, names_of_no_served_row: stemsLetGo, rows_with_a_folded_rows_stems: stemsFoldedInto, keys_with_stems: 0, keys_carried: 0, rows_with_stems: 0, rows_carried: 0 };
for (const [k, held] of Object.entries(stemsByKey)) {
  const n = Object.keys(held).length;
  stemsCarriedSaid.keys_with_stems += 1;
  stemsCarriedSaid.rows_with_stems += n;
  if (!keysAsked.has(k)) continue;
  stemsCarried[k] = held;
  stemsCarriedSaid.keys_carried += 1;
  stemsCarriedSaid.rows_carried += n;
}
// the extension's count is of the rows the sidecar carries; the rows it named on this book's keys are said beside it
if (extensionSaid) {
  let carried = 0;
  for (const [k, ids] of extensionIdsByKey) if (keysAsked.has(k)) carried += ids.size;
  extensionSaid.rows_named_on_this_books_keys = extensionSaid.rows_given_stems_in_this_book;
  extensionSaid.rows_given_stems_in_this_book = carried;
}

// ---- the sidecar ----------------------------------------------------------
const sideRoutes = {};
let trCards = 0;
for (const [k, list] of routes) {
  const t = []; list.forEach((c, i) => { if (c.tr) { t.push(i); trCards += 1; } });
  // a card is its row's number (lattice-lib-v1); over a store that has moved since the lattice, each row's fingerprint says which it is
  sideRoutes[k] = { ...(sameStore ? { c: list.length } : { f: list.map((c) => c.fp) }), ...(t.length ? { t } : {}) };
}
const sidecar = {
  schema_version: SIDECAR_SCHEMA, rule_id: LATTICE_RULE_ID, work: slug,
  source: { ledger: "v2/ledgers/all/lattice-v13/", relay: lattice.pin.relay, pin: `${LATTICE_HOME}/PIN.json`, schema: latticeReceipt.name, generated: latticeReceipt.written, store_version: latticeReceipt.store_version,
    positions: { path: positionsFile(slug), sha256: latticeReceipt.files[positionsFile(slug)].sha256, bytes: latticeReceipt.files[positionsFile(slug)].bytes },
    ...Object.fromEntries(Object.entries(CORPUS_FILES).map(([k, f]) => [k, { path: f, sha256: latticeReceipt.files[f].sha256, bytes: latticeReceipt.files[f].bytes }])),
    receipt: { path: lattice.pin.receipt.file, sha256: lattice.pin.receipt.sha256 }, joined },
  cards_say: sameStore ? "routes[key].c: how many cards the key has. Card n is row n of the key in the store this was projected over (source.joined.store_version), counted from 0 over all its rows, and in no other store" : "routes[key].f: each card's fingerprint, fnv1a-32 over the UTF-16 code units of `${text}|${label}`, 8 hex digits, of the store row the card is: its text and its source's label. An empty string is a card with no row in the store served",
  leads_say: "each leader once, [reading, source label, license key, year]: o.m, o.x, o.c, o.s and v[...].c name one by its number; o.l, o.la, e[...].l and e[...].la are [its number, the sorted ids of the kept rows carrying it] (unpackLeaders, tools/lattice-lib-v1.mjs)",
  line: { rule: LINE_RULE_ID, says: "a leader here is what a line reads: a reading a gloss row gives leads before every reading only an entry, a definition or a list gives. Under the orders that sort the whole pool (o.m, o.x, o.c, v[...].c) an entry leads only where the key has nothing but entries, and is null otherwise: the line then stands as it rests; under a filter (o.l, o.la, o.s, e[...]) it leads where the rows the filter keeps hold nothing but entries" },
  grade_chars: { m: "VOWEL_MATCH", n: "NORMALIZED", x: "VOWEL_MISMATCH", "-": "ungraded" },
  first_under: {
    m: "masoretic — the oldest VOWEL_MATCH card", x: "vowels differ — the oldest VOWEL_MISMATCH card", c: "cites here — the oldest card naming this verse: o.c for the surface's first verse in the book, v[<verse>].c for every other verse whose citing cards differ",
    l: "masorah · only (lenient) — the oldest reading among the rows the pointing keeps, computed row by row as the page filters: where some store row is graded VOWEL_MATCH, only rows graded VOWEL_MATCH (a row graded VOWEL_MISMATCH is withheld, and since 16 November 2026 a NORMALIZED or ungraded row is held back too: a row its source does not point qualifies for no pointing, unpointed-row-rule-v1); where none is, the pointing withholds nothing; a row of another stem (the binyan ledger) is withheld",
    s: "masorah · only (strict) — the oldest reading among rows graded VOWEL_MATCH only, row by row, whether or not any row is; a row of another stem is withheld",
    la: "masorah · only (lenient), the alternate — the lenient leader among the kept rows with every carrier of l out: what the line reads when the reader switches off every source carrying l (or the name, where it led), one step, as gloss_m[k].alt is one step for the table; null where l is null or nothing kept remains",
    gate: { rule: UNPOINTED_ROW_RULE_ID, says: "what l, la, nl and e[...] keep where some store row is graded VOWEL_MATCH: rows graded VOWEL_MATCH, and rows of the place's own entry (e[...]) whatever their grade; a row graded VOWEL_MISMATCH is withheld and a row graded NORMALIZED or ungraded is held back (heldByPointing, tools/pointing-grade-v1.mjs)" },
    shape: "[route text, source label, licence key, year] or null when the leading set is empty; l and la carry a fifth element, the sorted ids of the kept rows carrying the reading (the carriers a source switch removes)",
    row_grade: { rule: POINTING_GRADE_RULE_ID, from: "a store row that carries its source's own headwords at [6] is graded by them against this pointed surface, any one matching headword a match; a row without the slot takes the lattice card's grade by fingerprint; the leaders m, x, l, s all rest on that one grade — per source, not merged" },
  },
  counts: { keys: Object.keys(sideRoutes).length, cards: joined.cards, transliteration_cards: trCards, surfaces_graded: Object.keys(grades).length, lattice_positions: posLines, lattice_on: posOn },
  emitted_from: { rule: LATTICE_RULE_ID, projected_on: stamp, projected_by: "tools/project-lattice-v13-v1.mjs", join: { ...stats }, ...(signsStamp ? { signs_rest_last: signsStamp } : {}) },
  routes: sideRoutes, grades,
  entry: { rule: ENTRY_GATE_RULE_ID, by_lemma: ENTRY_BY_LEMMA_RULE_ID, row_entries: store.index.row_entries ? { relay: store.index.row_entries.relay, ledger_sha256: store.index.row_entries.ledger.sha256, ...(store.index.row_entries.lists ? { lists: store.index.row_entries.lists.map((l) => ({ relay: l.relay, list_sha256: l.list.sha256 })) } : {}) } : null },
  names: namesSaid ? { rule: NAMES_GATE_RULE_ID, relay: namesSaid.relay, place_names_sha256: namesSaid.place_names.sha256, ...(namesSaid.additions ? { place_additions_sha256: namesSaid.additions.sha256 } : {}),
    name_rows: store.index.name_rows ? { relay: store.index.name_rows.relay, list_sha256: store.index.name_rows.name_rows.sha256, ...(Array.isArray(store.index.name_rows.more_lists) ? { more: store.index.name_rows.more_lists.map((x) => ({ relay: x.relay, list_sha256: x.name_rows.sha256 })) } : {}) } : null } : null,
  // rule 6: the record the leaders were baked at rest under; absent where the book does not rest shut
  ...(atRest ? { rests_off: { ...store.atRest, what: "every leader here baked from the store's rows (o.m, o.x, o.c, o.l, o.la, o.s, v[…].c, e[…], nl) read the rows that rest open under the record and no other; the lattice's own cards, grades and citations are the corpus lane's and were read whole; a word's hg (the zone's) is the first card of its headword's stack that rests open" } } : {}),
  leaders_at_a_place: "grades[surface].e[<key>] = { l, la, nl }: the leaders under \"only\" at a kind of place, where the place's gates make them other than o.l, o.la and nl. The key is the place's core tags as the lattice writes them, joined by a space (none where the place carries no tag), with \"|n\" after them where the place is a name: at a place that is not a name a row its source gives as a name is withheld, and at a tagged place a row of another entry is. A place whose key e does not hold, and a place with no tag that is a name, reads o.l, o.la and nl. The key of a place with no tag is the entries of MACULA's lemma where the word carries them (te). The word carries its place's tags (tg) and its name mark (np); where the tree holds no list of name places every place is read as a name",
  ...(binyanFiles.length ? { stems: stemsCarried, binyan: { rule: STEM_FAMILY_RULE_ID, files: binyanFiles, carried: stemsCarriedSaid, ...(extensionSaid ? { extension: extensionSaid } : {}), ...(stemsFollowed ? { followed_through_retexts: { record: `reader/data/${RECORD_FILE}`, rows_on_this_books_keys: stemsFollowed, what: "rows of this book's keys whose stems the binyan files name by route text a round of the record has since retexted without folding: named here by the words the row serves now" } } : {}), kq: { rule: "kq-grade-rule-v1-the-read-half-is-graded-by-its-own-vowels-the-written-half-by-letters-only", ...kqStems }, what: "grades[surface].st: the stems of the surface's places in this book (both sources' where they disagree); stems[key]: the known stems of each row on a key a card of this book asks them under (carried, stems-carried-rule-v1: a word's, a read half's or a piece's key whose pointed surface has a known stem here, or a graded surface's own key with one), by m, rank and route: the store's rows, and where the extension was read the rows of the dictionary beside the store that it names; on a key carried, a row not listed has no known stem" } } : {}),
};
writeFileSync(sidecarPath, gzipSync(Buffer.from(JSON.stringify(packLeaders(sidecar, leaders))), { level: 9 }));

// ---- the receipt on the zone, typed -----------------------------------------
const ef = zone.emitted_from = zone.emitted_from || {};
ef.toggles = ef.toggles || {};
ef.toggles.lattice = {
  rule: LATTICE_RULE_ID,
  source: sidecar.source,
  sidecar: { path: `data/zones/${slug}.lattice.bin`, schema: SIDECAR_SCHEMA },
  join: "verse by verse, ON positions only (kind, not rule); the n-th ON word takes the n-th ON row, proved by key at every position AND by j being distinct and ascending across the verse's rows (j is the position identity — i repeats across the parts of a maqaf compound); a verse that does not prove is held whole",
  projected_on: stamp, projected_by: "tools/project-lattice-v13-v1.mjs",
  counts: { ...stats },
  names: namesSaid,
  what_the_word_carries: "np: 1 where the place is a name by the corpus lane's list of name places (names-gate-rule-v1), absent where it is not or where the tree holds no list; tg: the tag of the word's core piece as the lattice writes it, the entry TAHOT reads at this place (on a place written one way and read another, on the half whose letters the pieces spell), which the entry gate reads against each row's own entries; te: where the word carries no tag, is no pair and has no read form apart, the entries of MACULA's lemma (hp), the numbers of the store's rows headed by the lemma as MACULA points it, one or a list (entry-by-lemma-rule-v1), which the gate reads where tg is absent; hg: the headword's first reading under lemma-sort v3 that a line may read, with hm (source, license key, year) — only where h is the lattice's lemma and its stack is in the lattice: the first card of the stack that gives a gloss (line-rule-v1) not opening with Strong's sign (zone-gloss-rule-v8), on a book the record of dictionary kinds rests shut one that rests open, an entry only where every such card is one, and none where no card has a row in the served store that rests open; ld: the Leningrad difference where the codex spells the word otherwise; pc: the word's own pieces with their roles and BOTH witnesses' English, on words the catalog answers nothing for and on no others",
  pieces: {
    rule: "a word with no English under its form or its headword carries its pieces, so the card can show the reader what the two witnesses say about each part. The LINE is untouched: a bare word stays bare, because composing a definition out of pieces would supply the displayed answer for a key no source answered (the frame's folded-edge rule, and its ruling that a word with no admissible definition is a finding, not an error).",
    witnesses: pieceWitness,
    both_witnesses_ride: "TAHOT gives the English this position reads and MACULA the headword's; they differ at 205,953 of 466,981 pieces over the 39 books, so both are carried and neither is chosen",
  },
  what_the_sidecar_carries: "per key how many cards it has, card n the store's row n of the key (or, over a store that has moved since the lattice, each row's fingerprint), with transliteration flags; each leader once (leads) and in the records its number; per pointed surface the tier of each card, which cite its first verse (n) and, for every other verse of the surface whose citing cards differ, that verse's own (v[<verse>].n, with its cites-here leader v[<verse>].c), and the first reading under each order (o.m, o.x, o.c) and under each masorah filter (o.l lenient, o.s strict) so the line under the word can move without a fetch; nl: 1 where the zone's line under the key is its name (proper-name-rule-v1) and a row the lenient filter keeps carries it, so under \"only\" the name leads as under \"keep\"",
  rulings_owed: "the welded-form ruling is still owed and is a separate question from these affix pieces: it governs the maqaf toggle, which nothing here touches; licence_class puts cc0 in class 0 as the corpus lane's reading, and the page derives its own classes from the posture keys",
};
// the tool this one replaced (ship 45) leaves the zone's list of writers: all it wrote was cleared or written again here
{
  const pb = ef.post_build, OLD = "tools/project-lattice-v12-v1.mjs", without = (by) => String(by || "").split(" + ").filter((x) => x && x !== OLD).join(" + ");
  if (pb) { pb.by = without(pb.by); for (const f of Object.keys(pb.by_field || {})) pb.by_field[f] = without(pb.by_field[f]); }
}
typePostBuildWrite(zone, {
  tool: "tools/project-lattice-v13-v1.mjs",
  fields: ["emitted_from.toggles"],
  why: "the lattice's grades, headword order and edition differences are projected over this zone's own positions",
  expires: "with this zone's rebuild by a build-zone run that projects the lattice in its single pass",
  stamp,
});
writeZone(outPath, zone);
const s = stats;
console.log(`${outPath} · ${s.hg.toLocaleString()} of ${s.words_on.toLocaleString()} words carry the headword's lemma-sorted reading · ${s.ld} differ in Leningrad · verses ${s.verses_joined} joined, ${s.verses_held} held, ${s.verses_absent_from_lattice} absent`);
console.log(`  ${sidecarPath} · ${Object.keys(sideRoutes).length.toLocaleString()} keys, ${joined.cards.toLocaleString()} cards (${trCards} transliterations) · ${Object.keys(grades).length.toLocaleString()} pointed surfaces graded · ${(statSync(sidecarPath).size / 1024).toFixed(0)} KB`);
console.log(`  parts: ${s.pc} of ${s.bare} words with no English of their own carry their pieces (${s.pc_pieces} pieces, ${s.pc_both_witnesses} with both witnesses) · ${s.bare_without_pieces} bare words the lattice has no pieces for · ${s.pc_skipped_word_has_an_english.toLocaleString()} words answered by the catalog and not carried`);
console.log(`  hg skipped: ${s.hg_skipped_no_h} no headword · ${s.hg_skipped_witnesses_differ} witnesses differ · ${s.hg_skipped_lemma_differs_from_h} lemma is not h · ${s.hg_skipped_same_as_form} headword is the form · ${s.hg_skipped_lemma_not_in_routes} stack has no cards in this book · ${s.hg_skipped_card_has_no_row} card with no row${atRest ? ` · ${s.hg_skipped_rests_shut} rest shut` : ""}${store.signLast ? ` · ${s.hg_stepped_past_a_signed_card} stepped past a card carrying Strong's sign` : ""}`);
console.log(`  cards: ${joined.keys.toLocaleString()} keys, card for row${joined.cards_with_no_row || joined.rows_with_no_card ? ` · ${joined.cards_with_no_row} card(s) with no row, ${joined.rows_with_no_card} row(s) with no card` : ""} · grades not the row's own: ${s.grades_not_the_rows_own}`);
console.log(`  places: ${s.places_tagged.toLocaleString()} carry their entry's tag · ${namesSaid ? `${s.name_places_marked.toLocaleString()} of ${s.name_places_listed.toLocaleString()} listed name places marked` : "no list of name places in this tree"} · leaders asked at ${s.leaders_asked_at_a_kind_of_place.toLocaleString()} kinds of place, ${s.leaders_the_place_moves.toLocaleString()} moved`);
if (s.held_examples.length) console.log(`  held: ${s.held_examples.join(" | ")}`);
if (stemsLetGo) console.log(`  stems: ${stemsLetGo} line(s) on this book's keys name a row the store no longer serves, let go`);
if (stemsFollowed) console.log(`  stems: ${stemsFollowed} row(s) of this book's keys named by the binyan files under words a round has since retexted, followed to the words they serve now`);
if (stemsFoldedInto) console.log(`  stems: ${stemsFoldedInto} row(s) of this book's keys take a stem of a row folded into them`);
