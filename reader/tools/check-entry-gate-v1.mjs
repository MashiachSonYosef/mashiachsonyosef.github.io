#!/usr/bin/env node
// RUN: tree
// GUARDS: entry-gate-rule-v1-a-row-of-another-entry-than-the-words-is-withheld-and-a-row-of-its-own-entry-stands-whatever-its-points
// GUARDS: entry-by-lemma-rule-v1-where-step-gives-a-word-no-tag-the-place-takes-the-entries-of-the-rows-headed-by-maculas-lemma
// GUARDS: row-strikes-follow-rule-v2-a-name-read-at-an-older-store-is-followed-through-the-rounds-since-and-never-guessed-a-retexted-row-is-followed-to-its-new-words
// LEDGER: -
// no frame letter. A check reads the ledger's pin, the store, the zones and
// the pages and judges them; it is not the ledger for one.
//
// A ROW OF ANOTHER ENTRY THAN THE WORD'S IS WITHHELD, AND A ROW OF ITS OWN
// ENTRY STANDS WHATEVER ITS POINTS. The store keys a row by bare letters and
// several words share a key. The corpus lane's row entries ledger (relay
// v172, reissued as v1.1 in relay v190; data/row-entries/PIN.json names the
// one in force) gives each row the entry its own source files it under;
// tools/apply-row-entries-v1.mjs writes that on the row (the facts slot);
// the lattice gives each place the entry that stands there, and
// tools/project-lattice-v13-v1.mjs writes that on the word (tg) and bakes
// the leaders at each kind of place (grades[surface].e, keyed as
// tools/place-leaders-v1.mjs says: the place's tags, and whether it is a
// name, which the names gate asks beside this one); the page asks the entry
// before it asks the pointing (tools/entry-gate-v1.mjs holds the gate's own
// functions, and the page carries them under the same names).
//
// What is held here, each recomputed and none read from a tool's receipt:
//
//   E1  the ledger's rule and receipt are the bytes their pin names, the
//       receipt names the ledger by the pin's sha256, size and lines, and
//       each parting's sources are sources of the store under those ids
//   E2  every row's facts are well formed: an object of known facts only,
//       none empty; n a list of Strong's numbers with no repeat; t a list of
//       lettered tags, each of a number in n, on a row of the first
//       parting's sources, or of a source whose list of the pin lands t
//       (relay v211: English Wiktionary's, its letters read from TBESH's own
//       columns, 22 November 2026); b a list of entries, on a row of the second
//       parting's source, or of a source whose list of the pin lands b (relay
//       v218: both entry lists, BDB's own entries joined by the row's own
//       pointed head form, 23 November 2026); opens an entry and the point of the numbered sense
//       the row opens (tools/apply-sense-openings-v1.mjs; which rows carry it
//       is check-sense-openings-v1's to hold); and no row ends in an empty
//       slot. The facts the corpus lane's reissue wrote (relay v246; ship 45,
//       23 December 2026) are known by name in tools/gloss-store-v1.mjs
//       (FACTS_OF_THE_REISSUE), each on the sources that may carry it, and
//       are held to what the relay's rule says each is: `work` stands on
//       every row of the eight sources that print another's work and says
//       whose; `senses` on every row of MACULA, TAHOT and TBESH, most places
//       first; `also` names a source that reads the words and has no row of
//       them under the key; `repeats` a row of the key that has the words;
//       `ubs` and `read_at` stand on every row of UBS's dictionary; and
//       `respelled`, which is ours, never stands without the source's own
//       words as shown beside it. A key no list names is still refused, and
//       so is one on a source it is not for
//   E3  the store's index names the rule, the pin, the ledger and totals
//       that are a recount's; its record of how the store has moved on since
//       the ledger was read is the row-strikes record's own, counted again
//       here through tools/row-strikes-follow-v1.mjs (the lines whose row a
//       round struck or withheld, the rows followed to another key, the rows
//       retexted since and followed to the words they took, row-strike-rule-v7
//       and row-strikes-follow-rule-v2, the rows landed since, which have no
//       line); and no entry went with a struck
//       row: where a row was struck as the twin of a row of its own source,
//       that row carries every entry the struck row carried, and each twin
//       the index says was given entries was given the struck row's own
//   E4  the corpus lane's own counts, source by source: the rows of each
//       source the ledger reads, and how many carry one number, several and
//       none, exactly, once the rows a round took since are taken off them,
//       the rows landed since are added (they carry none) and the twins
//       given a struck row's numbers are counted as they now stand
//   E5  with the ledger on this machine (--ledger <file>, or
//       ROW_ENTRIES_LEDGER): every line finds its row where the follower
//       says it now stands (a row retexted since under the sha16 of the
//       words it took), and every row its line, but the lines whose row
//       a round struck or withheld since and the rows a round landed since;
//       and each row carries exactly the facts its line gives, a struck
//       row's twin with the entries that row's line gave it. Without the
//       ledger this is said and not judged
//   E6  the page's own functions, read out of zone.html and run, give the
//       module's verdict for every row of every key at every entry a served
//       zone asks it under, and the same leaders
//   E7  a word's tags: a tag, or a list of several, each as the lattice
//       writes a tag; on a word with a key, or on one half of a place
//       written one way and read another, never both; the zone's receipt
//       counts them as a recount does. Beside them, at a place whose read
//       form holds several words, each read word may carry one tag of its
//       own, never a list and never beside a tag on the word itself (the
//       corpus lane's read words, written by
//       tools/apply-read-words-v1.mjs; check-read-words-v1 holds each to
//       its list): the zone's record of the read words counts those. With
//       the lattice on this machine (--lattice <dir>, or LATTICE_DIR) each
//       tag the lattice gives is the core tags of the lattice's own
//       position, and its pieces spell the tagged form (a piece the
//       read words' pin lists as having lost its tag is read with the tag
//       the list sets, as the projection reads it: relay v192.1). Without
//       the lattice that half is said and not judged
//   E8  the leaders at a kind of place (grades[surface].e): each speaks for
//       a kind of place a word of that surface stands at in the book,
//       differs from the surface's own leaders, and is credited to a row
//       that carries its reading and that the place keeps (not of another
//       entry, and not a name's where the place is not one); and where
//       every row carrying the surface's own leader is withheld at a kind
//       of place, that place has leaders of its own
//   E9  on the page, a word whose key carries rows of another entry: under
//       the default its card withholds exactly those, says so on its
//       withheld line naming the place's entry (its tags where each
//       carries STEP's letter and a row is asked by letter, else its
//       numbers), and prints no reading that only such rows carry; under
//       "keep" it withholds none and the reading is back
//   E10 a row of the place's own entry that its source points otherwise
//       stands: a reading only such rows carry is on the card under the
//       default, credited to its source
//   E11 the two partings, each on a word found in the data: a row that is
//       this entry by its number and another by STEP's letter, and a row
//       with no number that names another of BDB's own entries, are
//       withheld and counted
//   E12 a word its place gives no tag, and MACULA's lemma no entry, is not
//       gated
//   E13 where the place moves the leader, the line under the word and the
//       card's first pill are the place's leader
//   E14 where the pin names the list of rows its ledger moves (a reissue's
//       facts list): the list is the bytes its pin names, each line changes
//       a row's facts and none but those the tool writes, and each names one
//       row of the store by key, rank, m id and route text that carries the
//       facts the line gives (a line whose row a round has struck or
//       withheld since finds none and is counted so, and one whose row a
//       round moved is asked where it stands now). With both ledgers
//       on this machine (--ledger, and --ledger-was <the ledger the pin
//       replaces>, or ROW_ENTRIES_LEDGER_WAS): the rows whose facts the
//       pinned ledger gives otherwise than the one it replaces are exactly
//       the list's, each from the line's facts before to its facts after.
//       Without them that half is said and not judged
//
//   E15 the entry where STEP gives no tag (entry-by-lemma-rule-v1): a plain
//       word TAHOT does not tag carries the entries of MACULA's lemma (te)
//       exactly where its lemma, one word and pointed, heads numbered rows
//       of the store as the projector read it (at rest on a book the record
//       of dictionary kinds rests shut), as the module reads them; one
//       number or a list of several, never beside a tag; the page reads the
//       gate's tags as the module does, and runs the gate under them side by
//       side (E6). On the page, such a word whose key carries rows of
//       another entry: its card withholds exactly those and names the
//       lemma's entries, as E9 holds under a tag
//   E16 the facts lists of further sources (pin.lists; the entry ledgers of
//       relays v203 and v204): each list's rule and receipt are the bytes
//       its pin entry names, its receipt names the store the pin says it was
//       read at, and its sources are the store's; a list beside it, from
//       which the pin entry reads a fact (facts_from: English Wiktionary's t
//       from relay v211's list beside relay v218's, since ship 19, 23 November
//       2026), is held the same way and was read at the same store, and with
//       both here each of its lines names the row the list's line at the same
//       place names, the row carrying that fact as the list beside gives it;
//       a row of a list's source
//       carries none but the facts its entry lands (E2); the index's record
//       of each list is the pin's and a recount's. With a list here (kept
//       in this tree, or named: --list <file>, or ROW_ENTRIES_LISTS, paths
//       parted by ":"): each line that gives a landed fact names one row of
//       the store, which carries exactly that, and no other row of the
//       list's sources carries an entry. Without a list that half is said
//       and not judged
//
// THE ROWS STRUCK BEFORE THE LEDGER WAS READ (row entries v1.2, relay v197).
// A ledger read from the store as served holds no line for a row a round
// struck before it was read, and the follower finds no round since. The pin
// keeps those rows' lines (struck_lines: the replaced ledger's line of each,
// with the round that took it), and the laws of a struck row's twin (under
// E3, and in E4 and E5) read them as they read a row a round struck since.
// A ROW LANDED SINCE CARRIES WHAT ITS LANDING GAVE IT (ship 11c). A landing
// names the entries its own source gives the row, and the row-strikes
// record keeps them with the row. Such a row has no line in a ledger or a
// list read before it landed: E3 and E4 count it by the numbers its landing
// named, E5 holds it to exactly those facts, and E2 and E16 let a row of a
// list's source that was landed since carry them.
// The words are found in the data, never named.
//
// Run: node tools/check-entry-gate-v1.mjs [--ledger <the pinned ledger>] [--ledger-was <the ledger it replaces>] [--list <a list the pin names>]... [--lattice <dir>]
import { readFileSync, readdirSync, existsSync, createReadStream } from "node:fs";
import { gunzipSync, createGunzip } from "node:zlib";
import { unpackLeaders } from "./lattice-lib-v1.mjs";
import { positionsFile } from "./lattice-v13-v1.mjs";
import { createInterface } from "node:readline";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { openRouteStore, factsOf, FACTS_SLOT, FACTS_WRITTEN_BY, readingKey, FACTS_OF_THE_REISSUE, reissueFactOn } from "./gloss-store-v1.mjs";
import { ENTRY_GATE_RULE_ID, numberOf, tagOf, letteredOf, placeEntry, placeTags, lemmaEntries, entrySaid, bdbEntriesAt, entryVerdict } from "./entry-gate-v1.mjs";
import { readKinds, restsOffIn } from "./dictionary-kinds-v1.mjs";
import { nameWithheld } from "./names-gate-v1.mjs";
import { leadersKey, onlyLeaders, PLACE_IS_A_NAME } from "./place-leaders-v1.mjs";
import { readPinned, readPinnedLines, PinFault } from "./pinned-v1.mjs";
import { openFollower, followedRecord, sha16Of, twinKeyOf, FollowFault } from "./row-strikes-follow-v1.mjs";
import { gradeRow, heldByPointing } from "./pointing-grade-v1.mjs";
import { isOtherStem } from "./stem-family-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";
import { plainWord, openGatedCard } from "./gated-card-v1.mjs";
import { READ_WORDS_HOME, readReadWords, lostTagsOf } from "./read-words-v1.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const K3 = join(HERE, "..");
const STORE = join(K3, "data", "route-store");
const PINS = join(K3, "data", "row-entries");
const ZONES = join(K3, "data", "zones");
const HOME = "reader/data/row-entries";   // the same folder as the index names it
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const LEDGER = arg("ledger", process.env.ROW_ENTRIES_LEDGER || null);
const LEDGER_WAS = arg("ledger-was", process.env.ROW_ENTRIES_LEDGER_WAS || null);
const LISTS = [...process.argv.flatMap((a, i) => (a === "--list" && process.argv[i + 1] ? [process.argv[i + 1]] : [])), ...String(process.env.ROW_ENTRIES_LISTS || "").split(":").filter(Boolean)];
const LATTICE = arg("lattice", process.env.LATTICE_DIR || null);
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const sha256 = (b) => createHash("sha256").update(b).digest("hex");
const nf = (x) => Number(x).toLocaleString("en-US");
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const first = (list, n = 3) => list.slice(0, n).join(" · ");
const gz = (path) => JSON.parse(gunzipSync(readFileSync(path)).toString("utf8"));

console.log(`— ${ENTRY_GATE_RULE_ID} —\n`);
if (!existsSync(join(PINS, "PIN.json"))) { console.log("SKIPPED — no row entries on this disk (data/row-entries/PIN.json)"); process.exit(3); }
const pin = JSON.parse(readFileSync(join(PINS, "PIN.json"), "utf8"));
const store = openRouteStore(STORE);
// the store as the projector reads it on a book the record of dictionary kinds rests shut (E15)
const restStore = openRouteStore(STORE, { atRest: true });
const kindsRec = readKinds(join(STORE, "..")).rec;
const index = store.index;
const rec = index.row_entries || null;

// ---- E1: the pinned bytes ---------------------------------------------------------------------
let theirs = null;
const FACT_OF = new Map();   // m id -> the fact a parting reads on its rows
let STRUCK_BEFORE = [];      // the lines of the rows a round struck before the ledger was read (pin.struck_lines)
const LIST_M = new Map();    // m id -> the pin entry of the list that reads it
const listFaults = [];       // E16: what the lists' pinned bytes and sources do not hold
const listFollowers = new Map();   // a list's pin entry -> the follower from the store it was read at (null where it cannot be opened)
const listFollowOf = (l) => {
  if (!listFollowers.has(l)) { let f = null; try { f = openFollower({ data: dirname(STORE), index, readAt: l.read_at_store_version }); } catch (e) { if (!(e instanceof FollowFault)) throw e; } listFollowers.set(l, f); }
  return listFollowers.get(l);
};
// whether a round landed a row of a list's source since its list was read
const landedSinceItsList = (l, k, row) => { const f = listFollowOf(l); return !!f && f.thenOf([k, row[0], String(row[3]), sha16Of(row[1])]).state === "landed after"; };
{
  const faults = [];
  if (pin.schema_version !== "ROW_ENTRIES_PIN_V1" || !pin.ledger || !pin.rule || !pin.receipt) faults.push("the pin names no ledger, rule or receipt");
  else {
    try {
      readPinned(join(PINS, pin.folder, pin.rule.file), pin.rule, `${pin.folder}/${pin.rule.file}`);
      theirs = JSON.parse(readPinned(join(PINS, pin.folder, pin.receipt.file), pin.receipt, `${pin.folder}/${pin.receipt.file}`).toString("utf8"));
    } catch (e) { if (e instanceof PinFault) faults.push(e.message); else throw e; }
    const out = (theirs && theirs.output) || {};
    if (theirs && (out.sha256 !== pin.ledger.sha256 || out.bytes !== pin.ledger.bytes || out.lines !== pin.ledger.lines || out.file !== pin.ledger.file)) faults.push("the lane's receipt names another ledger than the pin");
    if (theirs && (theirs.rule || {}).sha256 !== pin.rule.sha256) faults.push("the lane's receipt names another rule than the pin");
    for (const p of pin.partings || []) {
      if (!["t", "b"].includes(p.fact)) faults.push(`the parting "${p.name}" asks for the fact "${p.fact}"`);
      for (const [m, key] of Object.entries(p.sources || {})) {
        if (((index.m_sources || {})[m] || {}).key !== key) faults.push(`the parting "${p.name}" reads ${m} as ${key}, and the store holds ${((index.m_sources || {})[m] || {}).key || "no source"} there`);
        if (FACT_OF.has(m)) faults.push(`${m} stands under two partings`);
        FACT_OF.set(m, p.fact);
      }
    }
    if (!(pin.partings || []).length) faults.push("the pin names no parting");
    if (pin.struck_lines) try { STRUCK_BEFORE = readPinnedLines(join(PINS, pin.folder, pin.struck_lines.file), pin.struck_lines, `${pin.folder}/${pin.struck_lines.file}`); } catch (e) { if (e instanceof PinFault) faults.push(e.message); else throw e; }
    for (const l of pin.lists || []) {
      const said = `the list "${l.name}" (relay ${l.relay})`;
      if (!l.folder || !l.rule || !l.receipt || !l.list || !l.sources || !l.read_at_store_version || !Array.isArray(l.facts) || !l.facts.length || l.facts.some((f) => !["n", "t", "b"].includes(f))) { listFaults.push(`${said} does not name its folder, rule, receipt, list, the facts it lands, its sources and the store it was read at`); continue; }
      try {
        readPinned(join(PINS, l.folder, l.rule.file), l.rule, `${l.folder}/${l.rule.file}`);
        const receipt = readPinned(join(PINS, l.folder, l.receipt.file), l.receipt, `${l.folder}/${l.receipt.file}`).toString("utf8");
        if (!receipt.includes(`"${l.read_at_store_version}"`)) listFaults.push(`the receipt of ${said} does not name ${l.read_at_store_version}, the store the pin says it was read at`);
        if (!receipt.includes(l.list.sha256)) listFaults.push(`the receipt of ${said} does not name the list the pin names`);
      } catch (e) { if (e instanceof PinFault) listFaults.push(e.message); else throw e; }
      // a fact read from a list beside this one (facts_from; ship 19, 23 November 2026)
      for (const [f, o] of Object.entries(l.facts_from || {})) {
        const besideSaid = `the list beside ${said} for ${f} (relay ${(o || {}).relay})`;
        if (!l.facts.includes(f) || !o || !o.relay || !o.folder || !o.rule || !o.receipt || !o.list || o.read_at_store_version !== l.read_at_store_version || o.list.lines !== l.list.lines) { listFaults.push(`${besideSaid} does not name its relay, folder, rule, receipt and list, or was read at another store, or holds another count of lines, or ${f} is not a fact the entry lands`); continue; }
        try {
          readPinned(join(PINS, o.folder, o.rule.file), o.rule, `${o.folder}/${o.rule.file}`);
          const theirReceipt = readPinned(join(PINS, o.folder, o.receipt.file), o.receipt, `${o.folder}/${o.receipt.file}`).toString("utf8");
          if (!theirReceipt.includes(`"${o.read_at_store_version}"`)) listFaults.push(`the receipt of ${besideSaid} does not name ${o.read_at_store_version}, the store the pin says it was read at`);
          if (!theirReceipt.includes(o.list.sha256)) listFaults.push(`the receipt of ${besideSaid} does not name the list the pin names`);
        } catch (e) { if (e instanceof PinFault) listFaults.push(e.message); else throw e; }
      }
      for (const [m, key] of Object.entries(l.sources)) {
        if (((index.m_sources || {})[m] || {}).key !== key) listFaults.push(`${said} reads ${m} as ${key}, and the store holds ${((index.m_sources || {})[m] || {}).key || "no source"} there`);
        if (LIST_M.has(m)) listFaults.push(`${m} stands under two lists`);
        LIST_M.set(m, l);
      }
    }
  }
  check("E1  the ledger's rule and receipt are the bytes their pin names, the receipt names the ledger as the pin does, and each parting's sources are the store's", faults.length === 0,
    faults.length ? first(faults) : `relay ${pin.relay} · ledger ${String(pin.ledger.sha256).slice(0, 12)}… ${nf(pin.ledger.lines)} lines, ${nf(pin.ledger.bytes)} bytes (kept off this tree) · ${(pin.partings || []).map((p) => `${p.name}: ${Object.keys(p.sources).join(", ")}`).join(" · ")}`);
}
// the sources the ledger reads, from the lane's own receipt
const READ = new Map(Object.entries((theirs && theirs.by_source) || {}));
// how the store has moved on since the ledger was read, by the row-strikes record kept beside it (E3, E4, E5, E14):
// the rows of the ledger's sources a round since took, moved or landed
let follow = null, followWhy = "the lane's receipt was not read, so the version the ledger was read at is not known";
if (theirs) try {
  follow = openFollower({ data: dirname(STORE), index, readAt: (((theirs.inputs || {}).route_store || {}).store_version) || null });
  follow.gone;   // the lists are refused where a round since did what no answer names
} catch (e) { if (e instanceof FollowFault) { follow = null; followWhy = e.message; } else throw e; }
const ofRead = (list) => list.filter((x) => READ.has(x.name[2]));
const GONE = follow ? ofRead(follow.gone) : [], REKEYED = follow ? ofRead(follow.rekeyed) : [], LANDED = follow ? ofRead(follow.landed) : [];
// the rows a round since retexted (relay v187's words back, row-strike-rule-v7): at the same key and rank under the
// words they took, followed so (row-strikes-follow-rule-v2), keeping their facts
const RETEXTED = follow ? ofRead(follow.retexted) : [];
// a struck row whose words still stand under another key: its twins there, rows of its own source and words, are
// found in the walk below
const twinOfStruck = new Map();   // the struck row's name -> { g, rows }
const twinsWanted = new Map();    // the twin's key, source and words -> those struck rows
for (const g of GONE) {
  const key = twinKeyOf(g.name, g);
  if (!key) continue;
  const pair = { g, rows: [] };
  twinOfStruck.set(g.name.join("\u0001"), pair);
  const id = `${key}\u0001${g.name[2]}\u0001${g.name[3]}`;
  (twinsWanted.get(id) || twinsWanted.set(id, []).get(id)).push(pair);
}
// what a ledger row gives its store row, as tools/apply-row-entries-v1.mjs writes it (E5, E14)
const wantOf = (m, entries, numbers) => {
  const f = {};
  if (numbers.length) f.n = numbers;
  if (FACT_OF.get(m) === "t") { const t = [...new Set(entries.map((e) => (Array.isArray(e) ? e[0] : e)).map(tagOf).filter((x) => /^H\d+[A-Za-z]$/u.test(x)))]; if (t.length) f.t = t; }
  if (FACT_OF.get(m) === "b" && entries.length) f.b = entries.map(String);
  return Object.keys(f).length ? f : null;
};
// the rows a round struck before the ledger was read: the pin keeps the replaced ledger's line of each, which stands
// for the struck row (its facts are what that line gave it)
const struckBeforeOf = (x) => { const r = (x && x.row) || [], by = (x && x.taken) || {}; return { name: [x.k, r[0], String(r[1]), r[2]], state: by.action === "strike" ? "struck" : by.action, by: { list: by.list, kind: by.kind ?? null }, row: null, facts: wantOf(String(r[1]), r[4] || [], r[5] || []) }; };
for (const x of STRUCK_BEFORE) {
  const g = struckBeforeOf(x);
  const key = twinKeyOf(g.name, g);
  if (!key) continue;
  const pair = { g, rows: [] };
  twinOfStruck.set(g.name.join("\u0001"), pair);
  const id = `${key}\u0001${g.name[2]}\u0001${g.name[3]}`;
  (twinsWanted.get(id) || twinsWanted.set(id, []).get(id)).push(pair);
}
const twinKeys = new Set([...twinsWanted.keys()].map((id) => id.split("\u0001")[0]));
// the entries a struck row carried: the row's own where the record holds it, its kept line's otherwise
const struckFacts = (g) => (g.row ? mineOf(factsOf(g.row)) : g.facts) || {};
// the pinned ledger, where it is on this machine (E5, E14)
let ledgerLines = null, ledgerWhy = "";
if (LEDGER) try { ledgerLines = readPinnedLines(LEDGER, pin.ledger, pin.ledger.file); } catch (e) { if (e instanceof PinFault) ledgerWhy = e.message; else throw e; }

// ---- E14's list: the rows the pinned ledger moves, each found in the walk below -------------------
// A header, then key, rank, m id, route text, the row's facts before and after, and what changes.
const moves = [], movesByKey = new Map(), movesFaults = [];
if (pin.moves) {
  try {
    const text = readPinned(join(PINS, pin.folder, pin.moves.file), pin.moves, `${pin.folder}/${pin.moves.file}`).toString("utf8");
    if (!text.endsWith("\n")) throw new PinFault(`${pin.moves.file} does not end in a line end`);
    const [head, ...body] = text.slice(0, -1).split("\n");
    const cols = head.split("\t");
    if ((cols.length !== 7 && !(cols.length === 8 && cols[7] === "the_row")) || !same(cols.slice(0, 5), ["key", "rank", "m_id", "route_text", "facts_now"]) || !/^facts_under_/u.test(cols[5]) || cols[6] !== "what_changes") throw new PinFault(`${pin.moves.file} opens with another header: ${cols.join(" | ")}`);
    if (body.length !== pin.moves.lines) throw new PinFault(`${pin.moves.file} holds ${body.length} lines and its pin says ${pin.moves.lines}`);
    for (const [i, line] of body.entries()) {
      const c = line.split("\t");
      if (c.length !== cols.length) throw new PinFault(`${pin.moves.file} line ${i + 2} holds ${c.length} fields`);
      const x = { at: i + 2, k: c[0], rank: Number(c[1]), m: c[2], text: c[3], was: JSON.parse(c[4]), now: JSON.parse(c[5]), found: 0, got: null, gone: null };
      moves.push(x);
      // where the row the line names stands now: as named, under the key a round moved it to, or nowhere
      const went = follow ? follow.nowOf([x.k, x.rank, x.m, sha16Of(x.text)]) : { state: "served", name: [x.k, x.rank] };
      if (went.state === "struck" || went.state === "withheld" || went.state === "folded") { x.gone = went; continue; }
      [x.k_now, x.rank_now] = went.name;
      // a row retexted since stands under the words it took
      x.text_now = went.state === "retexted" ? went.text : x.text;
      (movesByKey.get(x.k_now) || movesByKey.set(x.k_now, []).get(x.k_now)).push(x);
    }
  } catch (e) { if (e instanceof PinFault || e instanceof SyntaxError || e instanceof FollowFault) movesFaults.push(e.message); else throw e; }
}

// ---- E2, E3, E4: every row of the store -------------------------------------------------------
// the facts some tool writes: the keys of the facts slot, as tools/gloss-store-v1.mjs names them in one place
// (FACTS_WRITTEN_BY; ship 5 added UBS's collocations and picked_at)
const KNOWN = new Set(Object.keys(FACTS_WRITTEN_BY));
// the reissue's facts, each held to what relay v246's rule says it is (E2): a fault in words, or null
const isText = (x) => typeof x === "string" && x.length > 0;
const isTexts = (x) => Array.isArray(x) && x.length > 0 && x.every(isText) && new Set(x).size === x.length;
const SENSE = /^H\d+[A-Za-z0-9.+/|-]*$/u;   // a source's own number for a sense: STEP's (H0001G, H5377/H4194, H1662+), MACULA's (H1696.1, H1886j|2050b)
const isCounted = (x) => Array.isArray(x) && x.length > 0 && x.every((s) => Array.isArray(s) && s.length === 2 && SENSE.test(s[0]) && Number.isInteger(s[1]) && s[1] > 0) && x.every((s, i) => !i || x[i - 1][1] >= s[1]);
const isNumbers = (x) => isTexts(x) && x.every((s) => SENSE.test(s));
const sensesFit = (m, x) => (m === "M19" ? isNumbers(x) : isCounted(x));
const wordsShown = (row) => { const f = factsOf(row) || {}; return f.shown ?? String(row[1] ?? ""); };
const ON_EVERY_ROW = { work: Object.keys(FACTS_OF_THE_REISSUE.work), senses: FACTS_OF_THE_REISSUE.senses, ubs: ["M18"], read_at: ["M17", "M18"] };
const REISSUE_SHAPE = {
  work: (x, m) => (x === FACTS_OF_THE_REISSUE.work[m] ? null : `says the row is ${x}'s work, and ${m}'s rows are ${FACTS_OF_THE_REISSUE.work[m]}'s`),
  senses: (x, m) => (sensesFit(m, x) ? null : "is no list of a source's own sense numbers, most places first"),
  also: (x, m, row, rows) => (!Array.isArray(x) || !x.length || x.some((a) => !Array.isArray(a) || a.length !== 2 || !["M3", "M4", "M19"].includes(a[0]) || !sensesFit(a[0], a[1])) ? "is no list of a source and its senses"
    : x.some((a) => a[0] === m || rows.some((o) => String(o[3]) === a[0] && o[1] === row[1])) ? "names a source that has a row of the same words under the key" : null),
  shown: (x, m, row) => (isText(x) && x !== row[1] ? null : "is no text other than the row's own"),
  repeats: (x, m, row, rows) => (!Array.isArray(x) || x.length !== 2 ? "is no rank and source"
    : rows.some((o) => o !== row && o[0] === x[0] && String(o[3]) === x[1] && [o[1], wordsShown(o)].includes(wordsShown(row))) ? null : "names no row of the key that has the words shown"),
  respelled: (x, m, row) => (isText(x) && isText((factsOf(row) || {}).shown) && x !== factsOf(row).shown ? null : "stands without the source's own words as shown, or is those words"),
  nothing_shown: (x, m, row) => (x === 1 && !("shown" in factsOf(row)) ? null : "is not 1 alone"),
  witness: (x) => (isText(x) ? null : "is no text"), moved: (x) => (x === 1 ? null : "is not 1"),
  // UBS prints one meaning's gloss list with an empty place at its end (2 rows): the list is the source's own, so an empty gloss is let stand here, and no pill is made of one
  ubs: (x) => (Array.isArray(x) && x.length && x.every((u) => Array.isArray(u) && u.length === 2 && /^\d{15}$/u.test(u[0]) && Array.isArray(u[1]) && u[1].every((g) => typeof g === "string") && u[1].some(isText)) && new Set(x.map((u) => u[0])).size === x.length ? null : "is no list of UBS's meanings, each its id and its glosses"),
  read_at: (x) => (isTexts(x) && x.every((s) => ["M17", "M18"].includes(s)) ? null : "names no source UBS's meaning is read at"),
  plus: (x) => (x && Array.isArray(x.plus_at) && x.plus_at.length && x.plus_at.every((n, i) => Number.isInteger(n) && n >= 0 && (!i || n >= x.plus_at[i - 1])) && isText(x.quoted_from) && isText(x.strongs_list) && x.strongs_list.includes("+") ? null : "is not Strong's list with its +, quoted from a named edition"),
  strongs_definition: (x) => (x && isText(x.text) && isText(x.quoted_from) ? null : "is not Strong's words, quoted from a named edition"),
  bdb_word: (x) => (isText(x) ? null : "is no word"), whose: (x) => (isTexts(x) ? null : "is no list of names"),
  sense: (x, m) => ((m === "M7" ? isTexts(x) : isText(x)) ? null : "is no number of a sense"),
  head: (x) => (isText(x) ? null : "is no text"), stem: (x) => (isText(x) ? null : "is no text"), after: (x) => (isText(x) ? null : "is no text"), phrase: (x) => (isText(x) ? null : "is no text"),
};
const tally = {};   // m id -> the recount
const of = (m) => (tally[m] ||= { rows: 0, one: 0, several: 0, none: 0, t: 0, b: 0, slot: 0 });
const byKeyId = new Map();   // for E5: key, then "rank m sha16" -> the facts the store's rows carry, as JSON
const listTally = new Map([...new Set(LIST_M.values())].map((l) => [l, { rows: 0, entry: 0, several: 0 }]));   // E16's recount, list by list
const listRows = new Map();  // for E16: key, then "rank m sha16" -> the facts each row of a list's source carries, as JSON
const mineOf = (f) => { if (!f) return null; const o = {}; for (const k of ["n", "t", "b"]) if (k in f) o[k] = f[k]; return Object.keys(o).length ? o : null; };
{
  const faults = [], reissued = new Set();
  let rows = 0;
  for (const name of readdirSync(join(STORE, "shards")).filter((f) => f.endsWith(".bin")).sort()) {
    const body = gz(join(STORE, "shards", name));
    for (const [k, list] of Object.entries(body)) for (const row of list) {
      rows += 1;
      for (const [key, on] of Object.entries(ON_EVERY_ROW)) if (on.includes(String(row[3])) && !((factsOf(row) || {})[key])) faults.push(`${k} (${row[3]}, rank ${row[0]}): no ${key}, which every row of ${row[3]} carries`);
      const m = String(row[3]);
      for (const x of movesByKey.get(k) || []) if (x.rank_now === row[0] && x.m === m && x.text_now === String(row[1] ?? "")) { x.found += 1; x.got = factsOf(row); }
      if (twinKeys.has(k)) for (const pair of twinsWanted.get(`${k}\u0001${m}\u0001${sha16Of(row[1])}`) || []) pair.rows.push(row);
      const where = `${k} (${m}, rank ${row[0]})`;
      if (row.length > 7 && (row[row.length - 1] === null || row[row.length - 1] === undefined)) faults.push(`${where}: ends in an empty slot`);
      const raw = row.length > FACTS_SLOT ? row[FACTS_SLOT] : null;
      if (raw !== null && raw !== undefined && (typeof raw !== "object" || Array.isArray(raw))) { faults.push(`${where}: its facts slot is not an object`); continue; }
      const f = factsOf(row);
      if (f) {
        const keys = Object.keys(f);
        if (!keys.length) faults.push(`${where}: an empty facts object`);
        for (const key of keys) {
          if (KNOWN.has(key)) continue;
          if (!Object.hasOwn(REISSUE_SHAPE, key)) { faults.push(`${where}: a fact "${key}" no tool writes`); continue; }
          if (!reissueFactOn(key, m)) { faults.push(`${where}: the reissue's fact "${key}" on a source it is not for`); continue; }
          reissued.add(key);
          const why = REISSUE_SHAPE[key](f[key], m, row, list);
          if (why) faults.push(`${where}: ${key} ${why} (${JSON.stringify(f[key]).slice(0, 80)})`);
        }
        for (const key of ["n", "t", "b"]) if (key in f && (!Array.isArray(f[key]) || !f[key].length || new Set(f[key]).size !== f[key].length || f[key].some((x) => typeof x !== "string" || !x))) faults.push(`${where}: ${key} is not a list of distinct entries`);
        if (Array.isArray(f.n) && f.n.some((x) => !/^H[1-9]\d*$/u.test(x))) faults.push(`${where}: a number that is not H and digits`);
        if (Array.isArray(f.t)) {
          if (FACT_OF.get(m) !== "t" && !(((LIST_M.get(m) || {}).facts) || []).includes("t")) faults.push(`${where}: STEP's letters on a row of a source neither the parting reads nor a list of the pin lands them on`);
          if (f.t.some((x) => letteredOf(x) !== x || !(f.n || []).includes(numberOf(x)))) faults.push(`${where}: a lettered tag that is not one, or whose number the row does not carry`);
        }
        if (Array.isArray(f.b) && FACT_OF.get(m) !== "b" && !(((LIST_M.get(m) || {}).facts) || []).includes("b")) faults.push(`${where}: BDB's entries on a row of a source neither the parting reads nor a list of the pin lands them on`);
        if ("opens" in f && (typeof f.opens !== "string" || !/^\S+( \S+)?$/u.test(f.opens))) faults.push(`${where}: opens is not an entry and its point`);
        const lm = LIST_M.get(m);
        if (mineOf(f) && !READ.has(m) && !lm) faults.push(`${where}: an entry on a row of a source neither the ledger nor a list of the pin reads`);
        if (lm) { const beyond = Object.keys(mineOf(f) || {}).filter((key) => !lm.facts.includes(key)); if (beyond.length && !landedSinceItsList(lm, k, row)) faults.push(`${where}: ${beyond.join(", ")} on a row of a source whose list (${lm.name}) does not land it, and no round landed the row since`); }
      }
      // a row of a list's source: what it carries is its list's, counted list by list (E16); where the ledger reads the
      // source too (it names no entry of its own, and the ledger's lines give it none) the ledger's part of the row is nothing
      const lm = LIST_M.get(m);
      if (lm) {
        const lt = listTally.get(lm), mine = mineOf(f);
        lt.rows += 1;
        if (mine) { lt.entry += 1; if ((mine.n || []).length > 1) lt.several += 1; }
        const id = `${row[0]} ${m} ${sha16Of(row[1])}`;
        const held = listRows.get(k) || listRows.set(k, new Map()).get(k);
        (held.get(id) || held.set(id, []).get(id)).push(JSON.stringify(mine));
      }
      if (!READ.has(m)) continue;
      const t = of(m); t.rows += 1;
      const mine = lm ? null : mineOf(f);
      if (mine) t.slot += 1;
      if (mine && mine.n) { if (mine.n.length > 1) t.several += 1; else t.one += 1; } else t.none += 1;
      if (mine && mine.t) t.t += 1;
      if (mine && mine.b) t.b += 1;
      if (LEDGER) {
        const id = `${row[0]} ${m} ${sha256(Buffer.from(String(row[1] ?? ""), "utf8")).slice(0, 16)}`;
        const held = byKeyId.get(k) || byKeyId.set(k, new Map()).get(k);
        (held.get(id) || held.set(id, []).get(id)).push(JSON.stringify(mine));
      }
    }
  }
  check("E2  every row's facts are well formed, each on a row of a source that may carry it, and no row ends in an empty slot", faults.length === 0,
    faults.length ? `${nf(faults.length)} · ${first(faults)}` : `${nf(rows)} rows read · ${nf(Object.values(tally).reduce((a, t) => a + t.slot, 0))} carry an entry · ${reissued.size} of the reissue's ${Object.keys(FACTS_OF_THE_REISSUE).length} facts met, each as its rule gives it`);
}
const sum = (f) => Object.values(tally).reduce((a, t) => a + t[f], 0);
{
  const faults = [];
  if (!rec) faults.push("the index holds no row_entries record");
  else {
    if (rec.rule_id !== ENTRY_GATE_RULE_ID) faults.push("the record names another rule");
    if (rec.pin !== `${HOME}/PIN.json` || rec.relay !== pin.relay) faults.push("the record names another pin or relay");
    if (!same(rec.ledger, { file: pin.ledger.file, bytes: pin.ledger.bytes, sha256: pin.ledger.sha256, lines: pin.ledger.lines, kept: pin.ledger.kept })) faults.push("the record names another ledger than the pin");
    if (!same(rec.partings, (pin.partings || []).map((p) => ({ name: p.name, fact: p.fact, sources: p.sources })))) faults.push("the record's partings are not the pin's");
    if (rec.read_at_store_version !== ((((theirs || {}).inputs || {}).route_store || {}).store_version || null)) faults.push("the record says the ledger was read at another version of the store than the lane's receipt says");
    const t = rec.totals || {};
    const mine = { sources: READ.size, store_rows_of_those_sources: sum("rows"), rows_carrying_the_slot: sum("slot"), rows_with_a_number: sum("one") + sum("several"), rows_with_several_numbers: sum("several"),
      rows_carrying_steps_letters: sum("t"), rows_carrying_bdbs_entries: sum("b") };
    for (const [k, v] of Object.entries(mine)) if (t[k] !== v) faults.push(`totals.${k} says ${t[k]} and a recount gives ${v}`);
    if (t.keys_in_the_ledger !== pin.ledger.lines) faults.push("totals.keys_in_the_ledger is not the ledger's lines");
    const landedWithNone = (t.store_rows_with_no_line || 0) - (t.rows_landed_since_with_a_number || 0);   // a row landed since carries what its landing named
    if (t.rows_with_no_number !== sum("none") - landedWithNone) faults.push(`totals.rows_with_no_number says ${t.rows_with_no_number} and a recount gives ${sum("none") - landedWithNone}`);
  }
  check("E3  the store's index names the rule, the pin, the ledger and totals that are a recount's", faults.length === 0,
    faults.length ? first(faults) : `${nf(sum("rows"))} rows of ${READ.size} sources · ${nf(sum("slot"))} carry the slot · ${nf(sum("one") + sum("several"))} a number (${nf(sum("several"))} several) · STEP's letters on ${nf(sum("t"))} · BDB's entries on ${nf(sum("b"))}`);
}
// the twins the index says were given a struck row's entries, each held to the record and the store (E3, E4)
const givenSaid = (rec && rec.followed && Array.isArray(rec.followed.entries_given_to_a_twin)) ? rec.followed.entries_given_to_a_twin : [];
const FACTS = ["n", "t", "b"];
{
  const faults = [];
  const said = (rec && rec.followed) || {}, t = (rec && rec.totals) || {};
  if (!follow) faults.push(followWhy);
  else {
    const mine = followedRecord(follow, { left: GONE, rekeyed: REKEYED, retexted: RETEXTED, landed: LANDED });
    for (const key of Object.keys(mine)) if (!same(said[key], mine[key])) faults.push(`the index says followed.${key} is ${JSON.stringify(said[key] ?? null)} and the row-strikes record gives ${JSON.stringify(mine[key])}`);
    if (t.ledger_rows_with_no_store_row !== GONE.length) faults.push(`totals.ledger_rows_with_no_store_row says ${t.ledger_rows_with_no_store_row} and the record's rounds since took ${GONE.length} rows of the ledger's sources`);
    if (t.store_rows_with_no_line !== LANDED.length) faults.push(`totals.store_rows_with_no_line says ${t.store_rows_with_no_line} and the record's rounds since landed ${LANDED.length} rows of the ledger's sources`);
  }
  check("    and its record of how the store has moved on since the ledger was read is the row-strikes record's own: the lines whose row a round struck or withheld, the rows followed to another key, the rows landed since with no line", !!follow && faults.length === 0,
    faults.length ? first(faults) : `since store ${follow.readAt}, ${follow.rounds.length} round(s): ${nf(GONE.filter((g) => g.state === "struck").length)} rows struck, ${nf(GONE.filter((g) => g.state === "withheld").length)} withheld, ${nf(REKEYED.length)} followed to another key, ${nf(LANDED.length)} landed with no line`);
}
{
  // no entry went with a struck row: its twin of its own source carries every entry it carried
  const faults = [];
  let withATwin = 0;
  for (const { g, rows } of twinOfStruck.values()) {
    if (!rows.length) continue;   // no row of its own source carries its words there: the strike took the source's credit with it
    withATwin += 1;
    const s = struckFacts(g);
    for (const row of rows) {
      const now = mineOf(factsOf(row)) || {};
      for (const key of FACTS) { const lost = (s[key] || []).filter((y) => !(now[key] || []).includes(y)); if (lost.length) faults.push(`the row of ${g.name[2]} at rank ${g.name[1]} (${g.name[3]}), struck by ${g.by.list}, carried ${key} ${lost.join(" ")}, and its twin at rank ${row[0]} does not`); }
    }
  }
  const told = [];
  for (const p of givenSaid) {
    const pair = Array.isArray(p.from) ? twinOfStruck.get(p.from.join("\u0001")) : null;
    const where = `the pair the index names (${(p.from || [])[2]} rank ${(p.from || [])[1]} to rank ${(p.to || [])[1]})`;
    const twin = pair ? pair.rows.find((row) => row[0] === (p.to || [])[1]) : null;
    if (!pair || pair.rows.length !== 1 || !twin || twinKeyOf(pair.g.name, pair.g) !== p.to[0]) { faults.push(`${where} is no struck row with one twin of its own source under the key its words stand under`); continue; }
    const s = struckFacts(pair.g), now = mineOf(factsOf(twin)) || {};
    for (const [key, list] of Object.entries(p.gave || {})) if (!FACTS.includes(key) || !Array.isArray(list) || !list.length || list.some((y) => !(s[key] || []).includes(y) || !(now[key] || []).includes(y))) faults.push(`${where}: what it says was given (${key}) is not the struck row's and the twin's`);
    told.push(`${p.from[2]} rank ${p.from[1]} gave ${Object.entries(p.gave || {}).map(([key, list]) => `${key} ${list.join(" ")}`).join(", ")} to rank ${p.to[1]}`);
  }
  const saidCount = rec && rec.followed ? rec.followed.struck_rows_with_a_twin_of_their_own_source : undefined;
  if (follow && saidCount !== withATwin) faults.push(`the index says ${saidCount} struck rows have a twin of their own source, and a recount gives ${withATwin}`);
  check("    and no entry went with a struck row: where a row was struck as the twin of a row of its own source, that row carries every entry the struck row carried, and each twin the index says was given entries was given the struck row's own", !!follow && faults.length === 0,
    !follow ? followWhy : faults.length ? `${nf(faults.length)} · ${first(faults)}` : `${nf(withATwin)} struck rows have a twin of their own source · ${givenSaid.length} twin(s) given entries${told.length ? `: ${first(told, 4)}` : ""}`);
}
{
  // exactly: the lane's counts, less the rows a round took since (each by the numbers it carried), plus the rows
  // landed since (each by the numbers its landing named), each twin given a struck row's numbers counted as it now stands
  const classOf = (numbers) => (numbers.length > 1 ? "several" : numbers.length === 1 ? "one" : "none");
  const numbersOf = (row) => (mineOf(factsOf(row)) || {}).n || [];
  const moves = {};
  const of2 = (m) => (moves[m] ||= { rows: 0, one: 0, several: 0, none: 0 });
  for (const g of GONE) { const a = of2(g.name[2]); a.rows -= 1; a[classOf(numbersOf(g.row))] -= 1; }
  for (const l of LANDED) { const a = of2(l.name[2]); a.rows += 1; a[classOf(Array.isArray(l.row) ? numbersOf(l.row) : [])] += 1; }
  let recounted = 0;
  for (const p of givenSaid) {
    const pair = Array.isArray(p.from) ? twinOfStruck.get(p.from.join("\u0001")) : null;
    const twin = pair ? pair.rows.find((row) => row[0] === (p.to || [])[1]) : null;
    const gave = (p.gave || {}).n || [];
    if (!twin || !gave.length) continue;
    const now = numbersOf(twin), a = of2(p.to[2]);
    a[classOf(now.filter((y) => !gave.includes(y)))] -= 1; a[classOf(now)] += 1; recounted += 1;
  }
  const faults = [];
  if (!follow) faults.push(followWhy);
  for (const [m, s] of READ) {
    const t = tally[m] || { rows: 0, one: 0, several: 0, none: 0 };
    const c = s.class || {}, a = moves[m] || { rows: 0, one: 0, several: 0, none: 0 };
    const want = { rows: s.rows + a.rows, one: (c["one number"] || 0) + a.one, several: (c["several numbers"] || 0) + a.several, none: (c["no number"] || 0) + a.none };
    for (const k of Object.keys(want)) if (t[k] !== want[k]) faults.push(`${m}: ${k} ${t[k]}, and the lane's ${want[k] - a[k]} with the rounds since make ${want[k]}`);
  }
  check("E4  the corpus lane's own counts, source by source: the rows of each source the ledger reads, and how many carry one number, several and none, exactly, with the rows the rounds since took, landed and gave entries to", !!theirs && READ.size > 0 && faults.length === 0,
    !theirs ? "the lane's receipt was not read" : faults.length ? `${faults.length} · ${first(faults)}` : `${READ.size} sources · ${nf(sum("rows"))} rows: ${nf(sum("one"))} one number, ${nf(sum("several"))} several, ${nf(sum("none"))} none · the lane's counts less ${nf(GONE.length)} rows taken since, plus ${nf(LANDED.length)} landed, ${recounted} twin(s) recounted with the numbers given them`);
}

// ---- E5: the ledger itself, where it is here ---------------------------------------------------
if (!LEDGER) console.log(`  --  E5 was not judged here: the corpus lane's row entries ledger is not on this machine (--ledger <${pin.ledger.file}> or ROW_ENTRIES_LEDGER), so no row's facts were read against its own line`);
else {
  const faults = [];
  const lines = ledgerLines;
  let ledgerRows = 0, met = 0;
  if (!lines) faults.push(ledgerWhy);
  if (!follow) faults.push(followWhy);
  let noRow = 0, wrong = 0, goneLines = 0, twinsGiven = 0;
  // the ledger's rows, each under the name its row has now; the lines whose row a round took, set apart
  const wantAt = new Map();   // key now -> "rank m sha16" -> the facts each line gives, as JSON
  const struckTwins = [];     // a struck line whose words still stand under another key, with what the line says
  if (follow) try {
    for (const x of lines || []) for (const r of x.rows) {
      ledgerRows += 1;
      const name = [x.k, r[0], String(r[1]), r[2]], facts = wantOf(String(r[1]), r[4], r[5]);
      const went = follow.nowOf(name);
      if (went.state === "struck" || went.state === "withheld" || went.state === "folded") { goneLines += 1; const key = twinKeyOf(name, went); if (key) struckTwins.push({ key, m: name[2], sha: name[3], facts }); continue; }
      const want = wantAt.get(went.name[0]) || wantAt.set(went.name[0], new Map()).get(went.name[0]);
      // under the name the row has now: a row retexted since by the sha16 of the words it took
      const id = `${went.name[1]} ${r[1]} ${went.name[3]}`;
      (want.get(id) || want.set(id, []).get(id)).push(facts);
    }
    for (const x of STRUCK_BEFORE) { const g = struckBeforeOf(x), key = twinKeyOf(g.name, g); if (key) struckTwins.push({ key, m: g.name[2], sha: g.name[3], facts: g.facts }); }
    // a struck row's twin carries its own entries, then those of the struck row's line that it lacks
    for (const s of struckTwins) for (const [id, list] of wantAt.get(s.key) || []) {
      if (!id.endsWith(` ${s.m} ${s.sha}`)) continue;
      list.forEach((own, at) => {
        const out = {};
        let gains = false;
        for (const key of FACTS) { const add = ((s.facts || {})[key] || []).filter((y) => !((own || {})[key] || []).includes(y)); if (add.length) gains = true; const all = [...((own || {})[key] || []), ...add]; if (all.length) out[key] = all; }
        if (gains) { list[at] = out; twinsGiven += 1; }
      });
    }
  } catch (e) { if (e instanceof FollowFault) faults.push(e.message); else throw e; }
  for (const [k, want] of wantAt) {
    const held = byKeyId.get(k) || new Map();
    for (const [id, facts] of want) {
      const list = facts.map((f) => JSON.stringify(f));
      const got = held.get(id) || [];
      if (got.length < list.length) noRow += list.length - got.length;
      met += Math.min(got.length, list.length);
      if (got.length === list.length && !same([...got].sort(), [...list].sort())) { wrong += 1; if (faults.length < 6) faults.push(`${k} ${id}: the row carries ${got[0]} and its line gives ${list[0]}`); }
      held.delete(id);
    }
    if (!held.size) byKeyId.delete(k);
  }
  // the rows left have no line: each is one a round landed since the ledger was read, or the record does not explain it
  let landedSince = 0, noLine = 0;
  if (follow) try {
    for (const [k, held] of byKeyId) for (const [id, got] of held) {
      const [rank, m, sha] = id.split(" ");
      const then = follow.thenOf([k, Number(rank), m, sha]);
      if (then.state === "landed after") {
        landedSince += got.length;
        // what its landing named, then what the index says a struck row's line gave it as that row's twin
        let named = Array.isArray(then.row) ? mineOf(factsOf(then.row)) : null;
        for (const p of givenSaid) {
          if (!Array.isArray(p.to) || p.to[0] !== k || p.to[1] !== Number(rank) || String(p.to[2]) !== m || p.to[3] !== sha) continue;
          const out = {};
          for (const key of FACTS) { const all = [...((named || {})[key] || []), ...((p.gave || {})[key] || [])]; if (all.length) out[key] = all; }
          named = out; twinsGiven += 1;
        }
        named = JSON.stringify(named);
        if (got.some((g) => g !== named)) { wrong += 1; if (faults.length < 6) faults.push(`${k} ${id}: a row landed since carries ${got[0]}, and its landing and its struck row's line name ${named}`); }
      }
      else { noLine += got.length; if (faults.length < 6) faults.push(`${k} ${id}: a row with no line, which no round of the row-strikes record landed`); }
    }
  } catch (e) { if (e instanceof FollowFault) faults.push(e.message); else throw e; }
  const t = (rec && rec.totals) || {};
  if (lines && noRow) faults.push(`${nf(noRow)} line(s) find no row, and no round of the row-strikes record took their row`);
  if (lines && noLine) faults.push(`${nf(noLine)} row(s) of the ledger's sources have no line, and no round landed them`);
  if (lines && follow && goneLines !== (t.ledger_rows_with_no_store_row || 0)) faults.push(`${goneLines} line(s) name a row a round struck or withheld since, and the index says ${t.ledger_rows_with_no_store_row || 0}`);
  if (lines && follow && landedSince !== (t.store_rows_with_no_line || 0)) faults.push(`${landedSince} row(s) landed since have no line, and the index says ${t.store_rows_with_no_line || 0}`);
  if (lines && follow && twinsGiven !== givenSaid.length) faults.push(`${twinsGiven} twin(s) are given a struck row's entries by the ledger's own lines, and the index names ${givenSaid.length}`);
  if (lines && ledgerRows !== t.rows_in_the_ledger) faults.push(`the ledger holds ${ledgerRows} rows and the index says ${t.rows_in_the_ledger}`);
  check("E5  every line of the ledger finds its row where the follower says it stands, and every row its line, but the lines whose row a round struck or withheld since and the rows landed since; each row carries exactly the facts its line gives, a struck row's twin with what that row's line gave it", !!lines && !!follow && faults.length === 0,
    faults.length ? `${wrong ? `${nf(wrong)} rows carry other facts · ` : ""}${first(faults)}` : `${nf(lines.length)} lines · ${nf(ledgerRows)} rows of the ledger: ${nf(met)} met by a row of the store carrying their facts, ${nf(goneLines)} whose row a round struck or withheld since · ${nf(landedSince)} rows landed since with no line · ${twinsGiven} twin(s) carry a struck row's entries after their own`);
}
byKeyId.clear();

// ---- E14: the rows the pinned ledger moves ------------------------------------------------------
if (!pin.moves) console.log("  --  E14 was not judged: the pin names no list of the rows its ledger moves");
else {
  const faults = [...movesFaults];
  const othersOf = (f) => { const o = { ...(f || {}) }; for (const k of ["n", "t", "b"]) delete o[k]; return o; };
  let carried = 0, taken = 0;
  for (const x of moves) {
    const where = `${pin.moves.file} line ${x.at} (${x.k} rank ${x.rank}, ${x.m})`;
    if (same(mineOf(x.was), mineOf(x.now))) faults.push(`${where}: moves no fact the tool writes`);
    if (!same(othersOf(x.was), othersOf(x.now))) faults.push(`${where}: changes a fact the tool does not write`);
    if (x.gone) { taken += 1; continue; }   // its row was struck or withheld since: it finds none, and that is counted
    if (!x.found) { faults.push(`${where}: names no row of the store, and no round of the row-strikes record took its row`); continue; }
    if (x.found > 1) faults.push(`${where}: names ${x.found} rows of the store`);
    else if (!same(mineOf(x.got), mineOf(x.now))) faults.push(`${where}: the row carries ${JSON.stringify(mineOf(x.got))} and the line gives ${JSON.stringify(mineOf(x.now))}`);
    else carried += 1;
  }
  check("E14 the rows the pinned ledger moves: the list is the bytes its pin names, each line moves only facts the tool writes, and each names one row of the store, which carries the facts the line gives", faults.length === 0 && moves.length > 0,
    faults.length ? `${nf(faults.length)} · ${first(faults)}` : `${nf(moves.length)} lines of ${pin.moves.file} · ${nf(carried)} rows carry their facts${taken ? ` · ${taken} name a row a round of the row-strikes record struck or withheld since` : ""}`);
  const wasPin = (pin.replaces || {}).ledger || null;
  if (!wasPin) console.log(pin.supersedes ? "  --  E14's second half is not asked of this pin: its ledger is the superseded one's rule read again on the store as served, so the two name different rows, and its list of moves is held against the store (above)" : "  --  E14's second half was not judged: the pin names no ledger it replaces");
  else if (!LEDGER || !LEDGER_WAS) console.log(`  --  E14's second half was not judged here: it reads both ledgers (--ledger <${pin.ledger.file}> and --ledger-was <${wasPin.file}>, or ROW_ENTRIES_LEDGER_WAS), and ${!LEDGER ? "the pinned one" : "the one it replaces"} is not named`);
  else {
    const faults2 = [];
    let wasLines = null;
    try { wasLines = readPinnedLines(LEDGER_WAS, wasPin, wasPin.file); } catch (e) { if (e instanceof PinFault) faults2.push(e.message); else throw e; }
    if (!ledgerLines) faults2.push(ledgerWhy);
    // key and "rank m sha16" -> the facts each line gives the row, once for each time the ledger lists it, as JSON
    const factsBy = (lines) => {
      const by = new Map();
      for (const x of lines) for (const r of x.rows) { const id = `${x.k}\u0001${r[0]} ${r[1]} ${r[2]}`; (by.get(id) || by.set(id, []).get(id)).push(JSON.stringify(wantOf(String(r[1]), r[4], r[5]))); }
      return by;
    };
    let movedRows = 0, named = 0;
    const unnamed = [];
    if (wasLines && ledgerLines) {
      const a = factsBy(wasLines), b = factsBy(ledgerLines);
      const moved = new Map();   // id -> [facts before, facts after] for each listing whose facts move
      for (const id of new Set([...a.keys(), ...b.keys()])) {
        const was = a.get(id) || [], now = b.get(id) || [];
        if (was.length !== now.length) { faults2.push(`${id.replace("\u0001", " ")}: the replaced ledger lists the row ${was.length} time(s) and the pinned one ${now.length}`); continue; }
        for (const [i, w] of was.entries()) if (w !== now[i]) { movedRows += 1; (moved.get(id) || moved.set(id, []).get(id)).push([w, now[i]]); }
      }
      for (const x of moves) {
        const id = `${x.k}\u0001${x.rank} ${x.m} ${sha256(Buffer.from(x.text, "utf8")).slice(0, 16)}`;
        const got = moved.get(id) || [];
        const at = got.findIndex((p) => same(p, [JSON.stringify(mineOf(x.was)), JSON.stringify(mineOf(x.now))]));
        if (at < 0) { faults2.push(`${pin.moves.file} line ${x.at} (${x.k} rank ${x.rank}, ${x.m}): ${got.length ? "the two ledgers move the row otherwise" : "the two ledgers give the row the same facts"}`); continue; }
        named += 1;
        got.splice(at, 1);
      }
      for (const [id, list] of moved) for (const [w, now] of list) unnamed.push(`${id.replace("\u0001", " ")} ${w} -> ${now}`);
      if (unnamed.length) faults2.push(`${nf(unnamed.length)} row(s) the ledgers move are not on the list; first: ${unnamed[0]}`);
    }
    check("    and the rows whose facts the pinned ledger gives otherwise than the one it replaces are exactly the list's, each moved as its line says", !!wasLines && !!ledgerLines && faults2.length === 0,
      faults2.length ? `${nf(faults2.length)} · ${first(faults2)}` : `${wasPin.file} -> ${pin.ledger.file}: ${nf(movedRows)} rows move, ${nf(named)} of them named by the list's ${nf(moves.length)} lines`);
  }
}

// ---- the zones: what is asked, and the words for the page --------------------------------------
const rowsOf = (k) => (store.routesFor(k) || []).filter((r) => index.m_sources[r[3]]);
const TAG = /^H\d+[A-Za-z]?$/u;   // STEP's letter is a capital, or a small one where it ran past its capitals
const judge = (rows, tags) => {
  const place = placeEntry(tags);
  if (!place) return null;
  const facts = rows.map(factsOf);
  const bdbHere = bdbEntriesAt(place, facts);
  const verdicts = facts.map((f) => entryVerdict(f, place, bdbHere));
  return { place, facts, bdbHere, verdicts, other: verdicts.filter((v) => v === "other").length };
};
// the page's functions, read out of the page
let page = null, pageWhy = "";
try {
  const html = readFileSync(join(K3, "zone.html"), "utf8");
  const grab = (head, end) => { const a = html.indexOf(head); if (a < 0 || html.indexOf(head, a + 1) >= 0) throw new Error(`zone.html does not hold exactly one "${head.trim()}"`); const b = html.indexOf(end, a); if (b < 0) throw new Error(`zone.html does not close "${head.trim()}"`); return html.slice(a, b); };
  page = new Function(`${grab("\n  const factsOf = (row) => ", ";\n")}${grab("\n  const numberOf = (tag) => ", "\n  window.__entryGate = ")}${grab("\n  const PLACE_IS_A_NAME = ", "\n  const versesOwn = ")}\n return { numberOf, tagOf, placeEntry, placeTags, entrySaid, factsOf, bdbEntriesAt, entryVerdict, leadersKey, onlyLeaders };`)();
} catch (e) { pageWhy = e.message; }

// ---- E16: the facts lists of further sources ---------------------------------------------------
if (!(pin.lists || []).length) console.log("  --  E16 was not judged: the pin names no list");
else {
  const faults = [...listFaults];
  const said = (rec && rec.lists) || [];
  if (said.length !== pin.lists.length) faults.push(`the index names ${said.length} list(s) and the pin ${pin.lists.length}`);
  const told = [];
  // the index's record of the lists beside a list, as the entries tool writes it from the pin
  const besideOf = (l) => (l.facts_from ? Object.fromEntries(Object.entries(l.facts_from).map(([f, o]) => [f, { relay: o.relay, list: { file: o.list.file, bytes: o.list.bytes, sha256: o.list.sha256, lines: o.list.lines, kept: o.list.kept }, read_at_store_version: o.read_at_store_version }])) : null);
  const besideWords = (l) => (l.facts_from ? ` (${Object.entries(l.facts_from).map(([f, o]) => `${f} from relay ${o.relay}'s list beside it`).join(", ")})` : "");
  for (const [i, l] of pin.lists.entries()) {
    const s = said[i] || {}, lt = listTally.get(l) || { rows: 0, entry: 0, several: 0 }, st = s.totals || {};
    if (s.relay !== l.relay || !same(s.list, { file: l.list.file, bytes: l.list.bytes, sha256: l.list.sha256, lines: l.list.lines, kept: l.list.kept }) || !same(s.facts_landed, l.facts) || !same(s.facts_from || null, besideOf(l)) || !same(s.sources, l.sources) || s.read_at_store_version !== l.read_at_store_version) faults.push(`the index's record of the list "${l.name}" is not the pin's`);
    const landedWith = st.rows_landed_since_carrying_their_landings_facts || 0;   // rows of its sources landed since, carrying their landing's facts
    if (st.store_rows_of_its_sources !== lt.rows || st.rows_carrying_an_entry + landedWith !== lt.entry || (!landedWith && st.rows_with_several_numbers !== lt.several)) faults.push(`the index says ${st.rows_carrying_an_entry} of ${st.store_rows_of_its_sources} rows of the sources of "${l.name}" carry an entry (${st.rows_with_several_numbers} several numbers), and a recount gives ${lt.entry} of ${lt.rows} (${lt.several})`);
    told.push(`${l.name} (relay ${l.relay}): ${nf(lt.entry)} of ${nf(lt.rows)} rows of ${Object.keys(l.sources).length} source(s) carry ${l.facts.join(", ")}${besideWords(l)}`);
  }
  check("E16 the facts lists of further sources: each list's rule and receipt are the bytes its pin entry names, its sources are the store's, and the index's record of each is the pin's and a recount's", faults.length === 0,
    faults.length ? `${nf(faults.length)} · ${first(faults)}` : told.join(" · "));
  // each list that is here, line by line
  const named = new Map();   // sha256 -> bytes, of the files named with --list or ROW_ENTRIES_LISTS
  for (const path of LISTS) if (existsSync(path)) { const b = readFileSync(path); named.set(sha256(b), b); }
  // a list's bytes: named, or kept in this tree in the folder its pin entry gives
  const bytesOf = (folder, x) => { const inTree = join(PINS, folder, x.file); return named.get(x.sha256) || (existsSync(inTree) && sha256(readFileSync(inTree)) === x.sha256 ? readFileSync(inTree) : null); };
  for (const l of pin.lists) {
    const bytes = bytesOf(l.folder, l.list);
    if (!bytes) { console.log(`  --  E16's second half was not judged here for "${l.name}": its list (${l.list.file}) is not on this machine (--list <file>, or ROW_ENTRIES_LISTS)`); continue; }
    // the lists beside it (facts_from), each the bytes its pin names
    const beside = Object.entries(l.facts_from || {}).map(([f, o]) => ({ f, o, bytes: bytesOf(o.folder, o.list) }));
    if (beside.some((x) => !x.bytes)) { console.log(`  --  E16's second half was not judged here for "${l.name}": the list beside it for ${beside.filter((x) => !x.bytes).map((x) => `${x.f} (${x.o.list.file})`).join(", ")} is not on this machine (--list <file>, or ROW_ENTRIES_LISTS)`); continue; }
    const faults2 = [];
    let lines = 0, give = 0, met = 0, gone = 0, wrong = 0, extra = 0;
    try {
      if (bytes.length !== l.list.bytes) throw new PinFault(`${l.list.file} is ${bytes.length} bytes and its pin says ${l.list.bytes}`);
      const text = bytes.toString("utf8");
      if (!text.endsWith("\n")) throw new PinFault(`${l.list.file} does not end in a line end`);
      const [head, ...body] = text.slice(0, -1).split("\n");
      const cols = head.split("\t");
      const iS = cols.indexOf("sha16"), iT = cols.indexOf("route_text"), iN = cols.indexOf("facts_now"), iF = cols.findIndex((c) => /^facts_under_/u.test(c));
      if (cols[0] !== "key" || cols[1] !== "rank" || cols[2] !== "m_id" || iT < 0 || iN < 0 || iF < 0) throw new PinFault(`${l.list.file} opens with another header: ${cols.join(" | ")}`);
      if (body.length !== l.list.lines) throw new PinFault(`${l.list.file} holds ${body.length} lines and its pin says ${l.list.lines}`);
      const followL = openFollower({ data: dirname(STORE), index, readAt: l.read_at_store_version });
      const othersOf = (f) => { const o = { ...(f || {}) }; for (const k of ["n", "t", "b"]) delete o[k]; return o; };
      const besideLines = beside.map((x) => {
        if (x.bytes.length !== x.o.list.bytes) throw new PinFault(`${x.o.list.file} is ${x.bytes.length} bytes and its pin says ${x.o.list.bytes}`);
        const besideText = x.bytes.toString("utf8");
        if (!besideText.endsWith("\n")) throw new PinFault(`${x.o.list.file} does not end in a line end`);
        const [h2, ...b2] = besideText.slice(0, -1).split("\n");
        const c2 = h2.split("\t");
        const y = { ...x, body: b2, cols: c2, iS: c2.indexOf("sha16"), iT: c2.indexOf("route_text"), iN: c2.indexOf("facts_now"), iF: c2.findIndex((c) => /^facts_under_/u.test(c)) };
        if (c2[0] !== "key" || c2[1] !== "rank" || c2[2] !== "m_id" || y.iT < 0 || y.iN < 0 || y.iF < 0) throw new PinFault(`${x.o.list.file} opens with another header: ${c2.join(" | ")}`);
        if (b2.length !== body.length) throw new PinFault(`${x.o.list.file} holds ${b2.length} lines and ${l.list.file}, beside which it stands, ${body.length}`);
        return y;
      });
      const want = new Map();   // key now, then "rank m sha16" -> the landed facts each line gives, as JSON
      for (const [i, line] of body.entries()) {
        const c = line.split("\t"), where = `${l.list.file} line ${i + 2}`;
        lines += 1;
        if (c.length !== cols.length) { faults2.push(`${where} holds ${c.length} fields`); continue; }
        if (LIST_M.get(c[2]) !== l) { faults2.push(`${where} names a row of ${c[2]}, which its pin entry does not read`); continue; }
        if (iS >= 0 && c[iS] !== sha16Of(c[iT])) faults2.push(`${where}: its sha16 is not its route text's`);
        const was = JSON.parse(c[iN]), under = JSON.parse(c[iF]);
        if (!same(othersOf(was), othersOf(under))) faults2.push(`${where}: changes a fact the tool does not write`);
        // a fact read from the list beside: its line at the same place names the same row, or nothing is read
        const fromBeside = {};
        let elsewhere = false;
        for (const y of besideLines) {
          const d = y.body[i].split("\t");
          if (d.length !== y.cols.length || d[0] !== c[0] || d[1] !== c[1] || d[2] !== c[2] || d[y.iT] !== c[iT] || (y.iS >= 0 && iS >= 0 && d[y.iS] !== c[iS])) { elsewhere = true; if (faults2.length < 6) faults2.push(`${y.o.list.file} line ${i + 2} names another row than ${where}`); continue; }
          const u2 = JSON.parse(d[y.iF]);
          if (!same(othersOf(JSON.parse(d[y.iN])), othersOf(u2))) faults2.push(`${y.o.list.file} line ${i + 2}: changes a fact the tool does not write`);
          fromBeside[y.f] = u2;
        }
        if (elsewhere) continue;
        const facts = {};
        for (const key of ["n", "t", "b"]) { const from = key in fromBeside ? fromBeside[key] : under; if (l.facts.includes(key) && Array.isArray(from[key]) && from[key].length) facts[key] = from[key]; }
        const went = followL.nowOf([c[0], Number(c[1]), c[2], sha16Of(c[iT])]);
        if (went.state === "struck" || went.state === "withheld" || went.state === "folded") { gone += 1; continue; }
        if (!Object.keys(facts).length) continue;   // a line that gives nothing its entry lands
        give += 1;
        const at = want.get(went.name[0]) || want.set(went.name[0], new Map()).get(went.name[0]);
        const id = `${went.name[1]} ${c[2]} ${went.name[3]}`;
        (at.get(id) || at.set(id, []).get(id)).push(JSON.stringify(facts));
      }
      // every line's row carries what the line gives, and no other row of the list's sources carries an entry
      for (const [k, at] of want) for (const [id, list] of at) {
        const got = ((listRows.get(k) || new Map()).get(id) || []).filter((x) => x !== "null");
        if (same([...got].sort(), [...list].sort())) met += list.length;
        else { wrong += 1; if (faults2.length < 6) faults2.push(`${k} ${id}: the row carries ${got[0] || "nothing"} and its line gives ${list[0]}`); }
      }
      for (const [k, held] of listRows) for (const [id, got] of held) {
        if (LIST_M.get(id.split(" ")[1]) !== l) continue;
        const carried = got.filter((x) => x !== "null").length, wanted = ((want.get(k) || new Map()).get(id) || []).length;
        if (carried > wanted) {
          const [rank, mm, sha] = id.split(" ");
          if (followL.thenOf([k, Number(rank), mm, sha]).state === "landed after") continue;   // a row landed since carries what its landing named
          extra += carried - wanted; if (faults2.length < 6) faults2.push(`${k} ${id}: a row of the list's sources carries an entry no line gives it`);
        }
      }
    } catch (e) { if (e instanceof PinFault || e instanceof SyntaxError || e instanceof FollowFault) faults2.push(e.message); else throw e; }
    check(`    and the list "${l.name}", line by line: each line that gives a landed fact names a row of the store that carries exactly it, and no other row of its sources carries an entry`, faults2.length === 0 && lines > 0,
      faults2.length ? `${nf(faults2.length)}${wrong ? ` · ${nf(wrong)} rows carry other facts` : ""}${extra ? ` · ${nf(extra)} rows carry an entry no line gives` : ""} · ${first(faults2)}` : `${nf(lines)} lines of ${l.list.file}${beside.map((x) => ` and of ${x.o.list.file} beside it, line for line the same rows`).join("")} · ${nf(give)} give ${l.facts.join(", ")}${besideWords(l)}, each met by a row carrying it (${nf(met)}) · ${nf(lines - give - gone)} give nothing that lands${gone ? ` · ${nf(gone)} name a row a round took since` : ""}`);
  }
}
listRows.clear();

const served = zonesServed().filter((z) => existsSync(join(ZONES, `${z}.lattice.bin`)));
const WANT = ["gated", "kept", "lettered", "bdb", "untagged", "lemma"];
// The words for the page, a few of each kind: a word the page joins to its neighbors in one cell (a run one license
// names) opens the cell's card and not its own, which only the page can say, so the first of a kind whose card is
// its own is the one judged.
const MOST = 4;
const picks = {};       // kind -> the words found for it, MOST at most
const more = (kind) => (picks[kind] || []).length < MOST;
const found = (kind, pick) => { (picks[kind] ||= []).push(pick); };
const leaders = new Map();   // E13's words: zone -> three at most, of four zones at most
const e15 = { words: 0, carried: 0, faults: [] };
// the tags the read words' pin lists as lost from a lattice piece (relay v192.1): E7's lattice half reads them as the projection does
let lostTags = [];
if (existsSync(join(K3, READ_WORDS_HOME, "PIN.json"))) {
  try { const l = lostTagsOf(readReadWords(join(K3, READ_WORDS_HOME, "PIN.json"))); if (!l.faults.length) lostTags = l.tags; } catch (e) { if (!(e instanceof PinFault)) throw e; }
}
const e6 = { pairs: 0, rows: 0, faults: [] }, e7 = { tagged: 0, lists: 0, halves: 0, readWords: 0, faults: [], lattice: 0, lostTags: 0, latticeFaults: [], books: 0 }, e8 = { entries: 0, faults: [], spoken: 0 };
const asked = new Set();   // key, then the tags: judged once for E6
// a reading only rows of the given kind carry, among the key's rows: [text, a row carrying it] or null
const readingOnlyOf = (rows, isOfKind, wanted) => {
  for (const [i, row] of rows.entries()) {
    if (!wanted(row, i)) continue;
    for (const grp of store.readingPool([row], "oldest")) {
      const carriers = store.carriersOf(rows, grp.text);
      if (carriers.length && carriers.every((c) => isOfKind(c, rows.indexOf(c)))) return [grp.text, row];
    }
  }
  return null;
};
for (const z of served) {
  const zone = gz(join(ZONES, `${z}.bin`));
  const side = unpackLeaders(gz(join(ZONES, `${z}.lattice.bin`)));
  const grades = side.grades || {};
  const recount = { places_tagged: 0, read_words_tagged: 0 };
  // a place is a name where its word is marked; a book whose places were not read for names reads every place as one
  const namesRead = !!((((zone.emitted_from || {}).toggles || {}).lattice || {}).names);
  const isName = (w) => !namesRead || !!w.np;
  const stoodUnder = new Map();   // surface -> the kinds of place its forms stand at in this book, by the leaders' key
  // the tags the read words' pin lists as lost from a lattice piece of this book, by position
  const lostAt = new Map(lostTags.filter((l) => l.book === z).map((l) => [l.lattice.j, l]));
  // the lattice's own positions, by verse, where it is here
  let byRef = null;
  if (LATTICE && existsSync(join(LATTICE, positionsFile(z)))) {
    byRef = new Map(); e7.books += 1;
    const rl = createInterface({ input: createReadStream(join(LATTICE, positionsFile(z))).pipe(createGunzip()), crlfDelay: Infinity });
    for await (const line of rl) { if (!line) continue; const p = JSON.parse(line); if (p.c0 !== "ON") continue; (byRef.get(p.ref) || byRef.set(p.ref, []).get(p.ref)).push(p); }
  }
  for (const [si, sec] of (zone.sections || []).entries()) {
    const words = sec.words || [];
    const on = words.filter((w) => !w.mark && (w.w ? w.w.some((r) => r.k) : !!w.k));
    const theirsHere = byRef ? byRef.get(sec.label) || null : null;
    for (const [e, w] of words.entries()) {
      if (w.mark) continue;
      // a read form of several words: each read word may carry one tag of its own, beside the half the lattice tags
      const reads = w.kq ? (w.w || []).filter((r) => r && r.role === "QERE") : [];
      const own = reads.length > 1 ? reads.filter((r) => r.tg) : [];
      for (const r of own) { recount.read_words_tagged += 1; e7.readWords += 1; if (!r.k || typeof r.tg !== "string" || !TAG.test(r.tg)) e7.faults.push(`${z} ${sec.label}: a read word's tag ${JSON.stringify(r.tg)} is not one tag on a word with a key`); }
      const halves = (w.w || []).filter((r) => r && r.tg && !own.includes(r));
      // a tag on the word itself stands alone: beside a tagged half or a tagged read word it is refused, as before the read words
      if (w.tg && (halves.length || own.length)) e7.faults.push(`${z} ${sec.label}: a pair and its half both carry tags`);
      if (halves.length > 1) e7.faults.push(`${z} ${sec.label}: both halves of a pair carry tags`);
      const h = w.tg ? w : halves[0] || null;
      if (h) {
        const tags = [].concat(h.tg);
        recount.places_tagged += 1; e7.tagged += 1; if (Array.isArray(h.tg)) e7.lists += 1; if (h !== w) e7.halves += 1;
        if (!h.k || !tags.length || (Array.isArray(h.tg) && tags.length < 2) || tags.some((t) => typeof t !== "string" || !TAG.test(t))) e7.faults.push(`${z} ${sec.label}: ${JSON.stringify(h.tg)} is not a tag or a list of several`);
        if (theirsHere) {
          const at = on.indexOf(w), p = theirsHere.length === on.length ? theirsHere[at] : null;
          const lost = p ? lostAt.get(p.j) || null : null;
          const pieces = p ? (p.pieces || []).map((x, ix) => (lost && ix === lost.index && x && !x.tag ? { ...x, tag: lost.tag } : x)) : null;
          const cores = p ? pieces.filter((x) => x && x.role === "core" && x.tag).map((x) => String(x.tag)) : null;
          const spelled = p ? pieces.map((x) => (x && x.consonants) || "").join("") : null;
          e7.lattice += 1; if (lost) e7.lostTags += 1;
          if (!p) e7.latticeFaults.push(`${z} ${sec.label}: a tagged word in a verse the lattice counts otherwise`);
          else if (!same(cores, tags) || spelled !== h.k) e7.latticeFaults.push(`${z} ${sec.label} word ${at + 1}: carries ${tags.join(" ")} on ${h.k}; the lattice's core tags are ${cores.join(" ") || "none"} and its pieces spell ${spelled}`);
        }
        // every key the page asks under these tags: the tagged form's, and the core piece's own cell
        // (a tag on a form with no key is the fault said above, and no key is asked for it)
        const keys = h.k ? [h.k] : [];
        const cores = Array.isArray(w.pg) ? w.pg.filter((x) => x && x.r === "core") : [];
        if (cores.length === 1 && cores[0].k && cores[0].k !== h.k) keys.push(cores[0].k);
        for (const k of keys) {
          const id = `${k}\u0001${tags.join(" ")}`;
          if (asked.has(id)) continue;
          asked.add(id);
          const rows = rowsOf(k);
          const mine = judge(rows, tags);
          if (!mine || !page) continue;
          e6.pairs += 1; e6.rows += rows.length;
          const pp = page.placeEntry(tags);
          const pb = pp ? page.bdbEntriesAt(pp, rows.map(page.factsOf)) : null;
          if (!pp || !same(pp, mine.place) || !same([...pb].sort(), [...mine.bdbHere].sort())) { e6.faults.push(`${k} under ${tags.join(" ")}: the place or BDB's entries there`); continue; }
          if (!same(page.entrySaid(pp), entrySaid(mine.place))) { e6.faults.push(`${k} under ${tags.join(" ")}: how the card names the place's entry`); continue; }
          const theirs2 = rows.map((row) => page.entryVerdict(page.factsOf(row), pp, pb));
          if (!same(theirs2, mine.verdicts)) e6.faults.push(`${k} under ${tags.join(" ")}: row ${theirs2.findIndex((v, i) => v !== mine.verdicts[i]) + 1} of ${rows.length}`);
        }
      }
      // E15: the entries of MACULA's lemma on a plain word TAHOT does not tag, as the module reads them off the store the
      // projector read; and the page's gate under them, side by side with the module's, as E6 runs it under a tag
      const lemmaHere = !h && !w.w && !w.kq && !w.kqw && w.k && typeof w.hp === "string" && w.hp.trim() && !/\s/u.test(w.hp.trim())
        ? lemmaEntries(w.hp, (k) => (restsOffIn(kindsRec, zone) ? restStore : store).routesFor(k), factsOf) : [];
      if (w.te !== undefined || lemmaHere.length) {
        e15.words += 1;
        const te = w.te === undefined ? [] : [].concat(w.te);
        if (h || w.w || w.kq || w.kqw || !w.k) e15.faults.push(`${z} ${sec.label}: te on a word that is tagged, paired or has no key`);
        else if (!same(te, lemmaHere)) e15.faults.push(`${z} ${sec.label}: ${w.k} carries ${te.join(" ") || "no te"}; MACULA's lemma gives ${lemmaHere.join(" ") || "none"} off the store`);
        else if ((Array.isArray(w.te) && te.length < 2) || te.some((t) => typeof t !== "string" || !/^H[1-9]\d*$/u.test(t))) e15.faults.push(`${z} ${sec.label}: te ${JSON.stringify(w.te)} is not one number or a list of several`);
        else if (page && (!page.placeTags || !same(page.placeTags(w), placeTags(w)))) e15.faults.push(`${z} ${sec.label}: the page reads the gate's tags otherwise`);
        else {
          e15.carried += 1;
          const id = `${w.k}\u0001${te.join(" ")}`;
          if (!asked.has(id)) {
            asked.add(id);
            const rows = rowsOf(w.k), mine = judge(rows, te);
            if (mine && page) {
              e6.pairs += 1; e6.rows += rows.length;
              const pp = page.placeEntry(te), pb = pp ? page.bdbEntriesAt(pp, rows.map(page.factsOf)) : null;
              if (!pp || !same(pp, mine.place) || !same([...pb].sort(), [...mine.bdbHere].sort())) e6.faults.push(`${w.k} under ${te.join(" ")} (MACULA's lemma): the place or BDB's entries there`);
              else if (!same(rows.map((row) => page.entryVerdict(page.factsOf(row), pp, pb)), mine.verdicts)) e6.faults.push(`${w.k} under ${te.join(" ")} (MACULA's lemma): a row's verdict`);
            }
          }
        }
      }
      // the kinds of place each form stands at: by its pointed surface (a read half's without the source's
      // brackets), its own tags and whether its place is a name
      for (const form of [w, ...(w.w || [])]) {
        if (!form || typeof form.s !== "string" || !form.k) continue;
        const s = form === w ? form.s : form.s.replace(/^\[+|\]+$/gu, "");
        const tags = placeTags(form);
        (stoodUnder.get(s) || stoodUnder.set(s, new Map()).get(s)).set(leadersKey(tags, isName(w)), { tags, k: form.k, isName: isName(w) });
      }
      // the words for the page: one region, which its place does not divide, so the card opens on its whole form
      if (!plainWord(words, e)) continue;
      const here = { zone: z, section: si, entry: e, label: sec.label, s: w.s, k: w.k };
      if (!placeTags(w)) {
        if (more("untagged") && rowsOf(w.k).some((r) => (factsOf(r) || {}).n)) found("untagged", here);
        continue;
      }
      const gr = grades[w.s];
      const tags = placeTags(w);
      const named = isName(w);
      const wantsLeader = (leaders.has(z) ? leaders.get(z).length < 3 : leaders.size < 4) && gr && gr.e && gr.e[leadersKey(tags, named)];
      if (WANT.every((kind) => !more(kind) || kind === "untagged" || (kind === "lemma" && !w.te)) && !wantsLeader) continue;
      const rows = rowsOf(w.k);
      const j = rows.length ? judge(rows, tags) : null;
      if (!j) continue;
      const rs = (side.stems || {})[w.k] || null;
      const otherStem = (row) => !!(rs && gr && Array.isArray(gr.st) && gr.st.length && isOtherStem(rs[`${row[3]}\u0001${row[0]}\u0001${row[1]}`], gr.st));
      const rowGrades = rows.map((row) => gradeRow(row, w.s));
      const attested = rowGrades.includes("m");
      // a row the default keeps: not of another entry, not a name's where the place is not one, of this entry or
      // pointed as the place (unpointed-row-rule-v1: neither pointed otherwise nor not pointed), and not of another stem
      const keptAt = (i) => j.verdicts[i] !== "other" && !nameWithheld(j.facts[i], named) && (j.verdicts[i] === "this" || !attested || !heldByPointing(rowGrades[i])) && !otherStem(rows[i]);
      const someKept = rows.some((row, i) => keptAt(i));
      Object.assign(here, { tags, said: entrySaid(j.place), other: j.other, rows: rows.length });
      const isOther = (row, i) => j.verdicts[i] === "other";
      if (more("gated") && j.other > 0 && someKept) {
        const only = readingOnlyOf(rows, isOther, (row, i) => isOther(row, i) && !(factsOf(row).n || []).some((x) => j.place.numbers.includes(x)) && (factsOf(row).n || []).length > 0);
        if (only) found("gated", { ...here, reading: only[0], m: String(only[1][3]) });
      }
      if (w.te && !w.tg && more("lemma") && j.other > 0 && someKept) {
        const only = readingOnlyOf(rows, isOther, (row, i) => isOther(row, i) && !(factsOf(row).n || []).some((x) => j.place.numbers.includes(x)) && (factsOf(row).n || []).length > 0);
        if (only) found("lemma", { ...here, reading: only[0], m: String(only[1][3]) });
      }
      if (more("lettered") && j.place.lettered && someKept) {
        const byLetter = (row, i) => isOther(row, i) && (j.facts[i].n || []).some((x) => j.place.numbers.includes(x));
        const only = rows.some(byLetter) ? readingOnlyOf(rows, isOther, byLetter) : null;
        if (only) found("lettered", { ...here, reading: only[0], m: String(only[1][3]), of: rows.filter(byLetter).length });
      }
      if (more("bdb") && someKept) {
        const byBdb = (row, i) => isOther(row, i) && !(j.facts[i].n || []).length;
        const only = rows.some(byBdb) ? readingOnlyOf(rows, isOther, byBdb) : null;
        if (only) found("bdb", { ...here, reading: only[0], m: String(only[1][3]), of: rows.filter(byBdb).length });
      }
      if (more("kept") && attested) {
        // a row of this entry, pointed otherwise, of the word's own stem: before the gate the pointing withheld it
        const thisButX = (row, i) => j.verdicts[i] === "this" && rowGrades[i] === "x";
        const only = rows.some(thisButX) ? readingOnlyOf(rows, thisButX, (row, i) => thisButX(row, i) && !otherStem(row) && !nameWithheld(j.facts[i], named)) : null;
        if (only) found("kept", { ...here, reading: only[0], m: String(only[1][3]), of: rows.filter(thisButX).length });
      }
      if (wantsLeader) {
        const own = onlyLeaders(gr, tags, named), rest = onlyLeaders(gr, null, true);
        if (own.l && !own.nl && !rest.nl && (!rest.l || readingKey(own.l[0]) !== readingKey(rest.l[0]))) (leaders.get(z) || leaders.set(z, []).get(z)).push({ ...here, own, rest: rest.l ? rest.l[0] : null });
      }
    }
  }
  // E7: the receipt's count
  const said = (((zone.emitted_from || {}).toggles || {}).lattice || {}).counts || {};
  if (said.places_tagged !== recount.places_tagged) e7.faults.push(`${z}: the receipt counts ${said.places_tagged} tagged places and the zone carries ${recount.places_tagged}`);
  const readSaid = (((zone.emitted_from || {}).read_words || {}).counts || {}).read_words_tagged || 0;
  if (readSaid !== recount.read_words_tagged) e7.faults.push(`${z}: its record of the read words counts ${readSaid} tagged and the zone carries ${recount.read_words_tagged}`);
  if (recount.places_tagged && (!side.entry || side.entry.rule !== ENTRY_GATE_RULE_ID || !side.entry.row_entries || side.entry.row_entries.ledger_sha256 !== pin.ledger.sha256 || !same(side.entry.row_entries.lists || [], (pin.lists || []).map((l) => ({ relay: l.relay, list_sha256: l.list.sha256 }))))) e7.faults.push(`${z}: its sidecar does not name the gate's rule, this ledger and the pin's lists`);
  // E8: the leaders at each kind of place (tools/place-leaders-v1.mjs: the place's tags, and "|n" where it is a name)
  const labelOfRow = (row) => (index.m_sources[row[3]] || {}).label;
  const yearOfRow = (row) => { const y = store.wordingYear(row); return Number.isFinite(y) ? y : null; };
  for (const [surface, gr] of Object.entries(grades)) {
    const under = stoodUnder.get(surface) || new Map();
    const rest = onlyLeaders(gr, null, true);   // the surface's own: a place with no tag that is a name
    // the rows a kind of place withholds before the pointing is asked: another entry's, and a name's where the place is not one
    const gatedAt = (stands) => {
      const rows = rowsOf(gr.k);
      const j = stands.tags ? judge(rows, stands.tags) : null;
      return { rows, known: !stands.tags || !!j, out: (row) => !!(j && j.verdicts[rows.indexOf(row)] === "other") || nameWithheld(factsOf(row), stands.isName) };
    };
    for (const [key, own] of Object.entries(gr.e || {})) {
      e8.entries += 1;
      const where = `${z} ${surface} at a place of the kind "${key}"`;
      const stands = under.get(key);
      if (!stands || stands.k !== gr.k) { e8.faults.push(`${where}: no word of the book stands at such a place`); continue; }
      if (same(own.l ?? null, rest.l) && same(own.la ?? null, rest.la) && !!own.nl === rest.nl) e8.faults.push(`${where}: the same leaders as the surface's own`);
      const g = gatedAt(stands);
      if (!g.known) { e8.faults.push(`${where}: the tags give no entry`); continue; }
      const keptRows = g.rows.filter((row) => !g.out(row));
      for (const [ch, l] of [["l", own.l], ["la", own.la]]) {
        if (l === null || l === undefined) continue;
        if (!Array.isArray(l) || l.length !== 5 || !Array.isArray(l[4]) || !l[4].length) { e8.faults.push(`${where}: ${ch} is not a leader with its carriers`); continue; }
        const carriers = store.carriersOf(keptRows, l[0]);
        if (!carriers.some((row) => labelOfRow(row) === l[1] && yearOfRow(row) === (l[3] ?? null))) e8.faults.push(`${where}: ${ch} «${String(l[0]).slice(0, 40)}» is credited to no row the place keeps that carries it`);
        if (l[4].some((id) => !carriers.some((row) => String(row[3]) === id))) e8.faults.push(`${where}: ${ch} names a carrier that is not a row the place keeps carrying it`);
      }
      if (own.la && own.l && own.l[4].some((id) => own.la[4].includes(id))) e8.faults.push(`${where}: la shares a carrier with l`);
    }
    // where every row carrying the surface's own leader is withheld at a kind of place, that place has leaders of its own
    if (rest.l) for (const [key, stands] of under) {
      if (stands.k !== gr.k || key === PLACE_IS_A_NAME) continue;
      const g = gatedAt(stands);
      if (!g.known) continue;
      const carriers = store.carriersOf(g.rows, rest.l[0]);
      if (carriers.length && carriers.every(g.out)) { e8.spoken += 1; if (!(gr.e && gr.e[key])) e8.faults.push(`${z} ${surface} at a place of the kind "${key}": the surface's own leader «${String(rest.l[0]).slice(0, 40)}» is carried only by rows the place withholds, and the place has no leader of its own`); }
    }
  }
}
if (!served.length) { console.log("SKIPPED — no served zone carries the lattice layer"); process.exit(bad ? 1 : 3); }
check("E6  the page's own functions, read out of zone.html and run, give the module's verdict for every row of every key at every entry a served zone asks it under", !!page && e6.pairs > 0 && e6.faults.length === 0,
  !page ? pageWhy : e6.faults.length ? `${nf(e6.faults.length)} · ${first(e6.faults)}` : `${nf(e6.pairs)} keys under an entry · ${nf(e6.rows)} verdicts agree`);
{
  // the leaders, by the page's function and the module's, on what the sidecars hold
  let asked2 = 0;
  const faults = [];
  if (page) for (const z of served.slice(0, 3)) {
    const side = unpackLeaders(gz(join(ZONES, `${z}.lattice.bin`)));
    for (const [surface, gr] of Object.entries(side.grades || {})) for (const key of ["", PLACE_IS_A_NAME, "H0", `H0${PLACE_IS_A_NAME}`, ...Object.keys(gr.e || {})]) {
      // the kind of place a key names: its tags, and whether it is a name
      const named = key.endsWith(PLACE_IS_A_NAME), t = named ? key.slice(0, -PLACE_IS_A_NAME.length) : key, tags = t ? t.split(" ") : null;
      asked2 += 1;
      if (page.leadersKey(tags, named) !== key || leadersKey(tags, named) !== key || !same(page.onlyLeaders(gr, tags, named), onlyLeaders(gr, tags, named))) faults.push(`${z} ${surface} at "${key}"`);
    }
  }
  check("    and the same leaders for every surface of the first served zones, at each kind of place it holds leaders for, at a place with no tag (a name or not) and at one it holds none for", !!page && asked2 > 0 && faults.length === 0, !page ? pageWhy : faults.length ? first(faults) : `${nf(asked2)} asked`);
}
check("E7  a word's tags are a tag or a list of several, on a word with a key or on one half of a pair; a read word of a read form of several words may carry one tag of its own; and each zone's receipt, and its record of the read words, count them as a recount does", e7.tagged > 0 && e7.faults.length === 0,
  e7.faults.length ? `${nf(e7.faults.length)} · ${first(e7.faults)}` : `${nf(e7.tagged)} tagged places in ${served.length} zones · ${nf(e7.lists)} carry several · ${nf(e7.halves)} on a half of a pair · ${nf(e7.readWords)} read words of a read form of several words carry their own`);
if (!e7.books) console.log("  --  E7's second half was not judged here: the corpus lane's lattice is not on this machine (--lattice <dir> or LATTICE_DIR), so no word's tags were read against the lattice's own position");
else {
  check("    and each is the core tags of the lattice's own position, whose pieces spell the tagged form", e7.latticeFaults.length === 0,
    e7.latticeFaults.length ? `${nf(e7.latticeFaults.length)} · ${first(e7.latticeFaults)}` : `${nf(e7.lattice)} tagged places read against the lattice in ${e7.books} of ${served.length} books${e7.lostTags ? ` (${e7.lostTags} of them by a tag the read words' pin lists as lost from its piece)` : ""}`);
  if (e7.books < served.length) console.log(`  --  E7's second half was not judged for ${served.length - e7.books} of ${served.length} books: their positions file is not in ${LATTICE}`);
}
check("E15 a plain word STEP gives no tag carries the entries of MACULA's lemma (te) exactly where the lemma, one word and pointed, heads numbered rows of the store the projector read; one number or a list of several, never beside a tag; the page reads the gate's tags as the module does", e15.carried > 0 && e15.faults.length === 0,
  e15.faults.length ? `${nf(e15.faults.length)} · ${first(e15.faults)}` : `${nf(e15.carried)} words carry the entries of MACULA's lemma in ${served.length} zones`);
check("E8  the leaders at a kind of place speak for a place a word of their surface stands at, differ from the surface's own, and are credited to a row the place keeps that carries the reading; where the place withholds every row carrying the surface's own leader, it has leaders of its own", e8.entries > 0 && e8.faults.length === 0,
  e8.faults.length ? `${nf(e8.faults.length)} · ${first(e8.faults)}` : `${nf(e8.entries)} surfaces and kinds of place with leaders of their own · ${nf(e8.spoken)} whose surface's own leader only withheld rows carry, each with its own`);

// ---- on the page -------------------------------------------------------------------------------
// the words found above, pressed and read (tools/gated-card-v1.mjs)
const lacking = WANT.filter((kind) => kind !== "untagged" && kind !== "lemma" && !picks[kind]);
if (lacking.length) check("E9–E11 on the page", false, `no served word was found for: ${lacking.join(", ")}`);
else {
  const tree = await serveTree(K3);
  const pw = await loadPlaywright();
  const browser = await pw.chromium.launch(launchOptions());
  // the dictionaries that rest shut (dictionary-kinds-rule-v1) are asked open for E9 to E12, which hold the entry
  // gate over words found over the store whole, as a card with them open reads it; E13 holds the line, which is
  // baked at rest, so it reads the card as the record rests it, the kinds shut with the sources
  const open = (pick, masorah = null, sources = "all") => openGatedCard(browser, tree.base, pick, { masorah, sources, kinds: sources === "rest" ? "rest" : "open" });
  const where = (pick) => `${pick.zone} ${pick.label}, entry ${pick.entry} (${pick.k} under ${(pick.tags || []).join(" ") || "no tag"})`;
  const pillOf = (got, pick) => got.said.find(([text, by, own]) => [text, own].some((t) => t && readingKey(t) === readingKey(pick.reading)) && by.split(/[\s,]+/u).includes(pick.m)) || null;
  // the card names the place's entry as the place is asked: with STEP's letter where a row is asked by letter
  const lineSays = (got, pick) => got.line.includes(`${pick.other} of another entry than ${pick.said.join(" or ")}, withheld`);
  const counted = (got, pick) => !!got.data && Number(got.data.entryWithheld) === pick.other && got.data.entry === pick.said.join("|") && lineSays(got, pick);
  // the first of the words found whose card is its own, opened; [null, null] where the page joins every one of them
  // to its neighbors
  const own = async (list, masorah = null, sources = "all") => {
    for (const pick of list || []) { const got = await open(pick, masorah, sources); if (got.fault || !got.joined) return [pick, got]; }
    return [null, null];
  };
  const JOINED = (list) => `each of the ${(list || []).length} word(s) found stands in a cell the page joins to its neighbors, so no card of its own was read`;
  try {
    {
      const [pick, got] = await own(picks.gated);
      check("E9  a word whose key carries rows of another entry: its card withholds exactly those, says so naming the place's entry (with STEP's letter where a row is asked by letter), and prints no reading only such rows carry", !!pick && !got.fault && counted(got, pick) && !pillOf(got, pick) && got.entry === pick.tags.join(" "),
        !pick ? JOINED(picks.gated) : got.fault || `${where(pick)} · ${pick.other} of ${pick.rows} rows are another entry's; the card says ${got.data ? got.data.entryWithheld : "nothing"} · "${got.line}" · «${String(pick.reading).slice(0, 40)}» (${pick.m}) ${pillOf(got, pick) ? "stands on a pill" : "is on no pill"} · ${got.said.length} pills`);
      if (pick) {
        const keep = await open(pick, "keep");
        check("    and under \"keep\" it withholds none for the entry, and the reading is back on a pill of its source", !keep.fault && !!keep.data && Number(keep.data.entryWithheld) === 0 && !/of another entry/u.test(keep.line) && !!pillOf(keep, pick),
          keep.fault || `entry ${keep.data ? keep.data.entryWithheld : "?"} · "${keep.line}" · «${String(pick.reading).slice(0, 40)}» ${pillOf(keep, pick) ? "stands on a pill" : "is on no pill"} · ${keep.said.length} pills`);
      }
    }
    {
      const [pick, got] = await own(picks.kept);
      check("E10 a row of the place's own entry that its source points otherwise stands: a reading only such rows carry is on the card, credited to its source", !!pick && !got.fault && !!pillOf(got, pick),
        !pick ? JOINED(picks.kept) : got.fault || `${where(pick)} · ${pick.of} row(s) of this entry are pointed otherwise · «${String(pick.reading).slice(0, 40)}» (${pick.m}) ${pillOf(got, pick) ? "stands on a pill" : "is on no pill"} · pointing withheld ${got.data ? got.data.withheld : "?"} · ${got.said.length} pills`);
    }
    for (const [kind, name] of [["lettered", "this entry by its number and another by STEP's letter"], ["bdb", "of no number, naming another of BDB's own entries"]]) {
      const [pick, got] = await own(picks[kind]);
      check(`E11 a row that is ${name}, is withheld and counted, and a reading only such rows carry is on no pill`, !!pick && !got.fault && counted(got, pick) && !pillOf(got, pick),
        !pick ? JOINED(picks[kind]) : got.fault || `${where(pick)} · ${pick.of} such row(s) among ${pick.other} of another entry; the card says ${got.data ? got.data.entryWithheld : "nothing"} · "${got.line}" · «${String(pick.reading).slice(0, 40)}» (${pick.m}) ${pillOf(got, pick) ? "stands on a pill" : "is on no pill"}`);
    }
    if (!picks.untagged) console.log("  --  E12 was not judged: no served word of one region stands with no tag on a key whose rows carry a number");
    else {
      const [pick, got] = await own(picks.untagged);
      check("E12 a word its place gives no tag, and MACULA's lemma no entry, is not gated", !!pick && !got.fault && !!got.data && Number(got.data.entryWithheld) === 0 && got.data.entry === "" && got.entry === "" && !/of another entry/u.test(got.line),
        !pick ? JOINED(picks.untagged) : got.fault || `${where(pick)} · entry ${got.data ? got.data.entryWithheld : "?"} · "${got.line}" · ${got.said.length} pills`);
    }
    {
      const [pick, got] = await own(picks.lemma);
      check("E15 on the page: a word STEP gives no tag, whose key carries rows of another entry than its lemma's: its card withholds exactly those, says so naming the lemma's entries, and prints no reading only such rows carry", !!pick && !got.fault && counted(got, pick) && !pillOf(got, pick) && got.entry === pick.tags.join(" "),
        !pick ? (picks.lemma ? JOINED(picks.lemma) : "no served word carrying the entries of MACULA's lemma stands where its card withholds rows of another entry") : got.fault || `${where(pick)} · ${pick.other} of ${pick.rows} rows are another entry's; the card says ${got.data ? got.data.entryWithheld : "nothing"} · "${got.line}" · «${String(pick.reading).slice(0, 40)}» (${pick.m}) ${pillOf(got, pick) ? "stands on a pill" : "is on no pill"}`);
    }
    if (!leaders.size) check("E13 where the place moves the leader, the line under the word and the card's first pill are the place's leader", false, "no served word of one region stands at a place that moves its leader");
    else {
      // read with the sources as the record rests them: the line is baked from the store's rows, and a dictionary
      // beside the store that rests off can hold an older reading than any of them. The leader is the entry's own,
      // or its alternate where every source carrying it rests off. One word a zone, the first whose card is its own
      const faults = [], seen = [];
      for (const [zoneOfThem, list] of leaders) {
        const [pick, got] = await own(list, null, "rest");
        if (!pick) { console.log(`  --  E13 was not judged in ${zoneOfThem}: ${JOINED(list)}`); continue; }
        if (got.fault) { faults.push(`${where(pick)}: ${got.fault}`); continue; }
        const off = new Set(got.state.sources_off);
        const stands = (l) => !!l && !l[4].every((id) => off.has(id));
        const leader = stands(pick.own.l) ? pick.own.l[0] : stands(pick.own.la) ? pick.own.la[0] : null;
        if (leader === null) { faults.push(`${where(pick)}: every source carrying the place's leader and its alternate rests off`); continue; }
        const lead = got.said[0] ? got.said[0][0] : "";
        seen.push(`${pick.zone} ${pick.label} ${pick.k}: «${String(leader).slice(0, 30)}»${pick.rest ? ` (at rest «${String(pick.rest).slice(0, 30)}»)` : ""}`);
        if (readingKey(lead) !== readingKey(leader)) faults.push(`${where(pick)}: the first pill is «${lead.slice(0, 40)}» and the place's leader is «${String(leader).slice(0, 40)}»`);
        if (readingKey(got.under || "") !== readingKey(leader)) faults.push(`${where(pick)}: the line reads «${String(got.under).slice(0, 40)}» and the place's leader is «${String(leader).slice(0, 40)}»`);
      }
      check("E13 where the place moves the leader, the line under the word and the card's first pill are the place's leader", faults.length === 0 && seen.length > 0,
        faults.length ? `${faults.length} · ${first(faults)}` : seen.length ? `${seen.length} words · ${first(seen, 4)}` : "no word found has a card of its own");
    }
  } finally { await browser.close().catch(() => {}); await tree.close(); }
}

console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
