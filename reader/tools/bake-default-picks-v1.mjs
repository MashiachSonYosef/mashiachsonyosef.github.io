#!/usr/bin/env node
// bake-default-picks-v1 · each source's own pick at every word place, laid on the zone's words for the default-source pills
//
// RULE: default-picks-rule-v1-each-source-prints-its-own-pick-and-the-source-that-fills-most-of-what-it-leaves-is-its-second
// LEDGER: -
// no frame letter. It reads the corpus lane's pinned ledger of default picks
// (named on the command line), the served zones, the served route store and
// the records of the resting lines (data/resting-lines/, what the page draws
// as each work opens, read off the page by tools/bake-resting-lines-v1.mjs),
// and writes into data/: one file per book under data/default-picks/, their
// index data/default-picks/index.json, the lane's rule, its amendment and its
// receipt kept beside them byte for byte, and
// data/default-picks-receipt-v1.json. No row is judged here and no text is
// changed.
//
// «SO ITS NOT JUST STEP, THATS JUST ONE OPTION.» The line under each word
// rests on STEP's reading (TAHOT's translation at the place). The owner, 14
// November 2026: «can we serve up each of the default toggles now so its not
// just STEP, thats just one option», and «even if its 99.9% TAHOT you could
// still auto select a second source if it fills in the 0.1%». The corpus lane
// wrote, for every word place of the 39 books, each source's own picks: STEP's,
// MACULA's, the UBS dictionary's and the unabridged BDB's, numbered 1, 2, 3 in
// the source's own order (relay v180), mended them twice (relays v180.1 and
// v195), and on 22 December 2026 issued them again as one ledger over the
// reissued store (relay v248, default-picks-v2/RULE.md and RULE-v1.1.md):
// every pick as v1.2 left it, its number, kind, entry, meaning, words and
// point, and a new list of the store's rows it names. Nothing is laid over
// it. This tool lays the picks on the zone's words and counts, for each
// source, where it has a line of its own and where each other source fills
// what it leaves.
//
// A PLACE IS A ZONE WORD. Place n is WORD_N (zone.html): one-based over every
// entry of the zone's sections, marks included, in section order. The ledger
// names a place by its section label and the word's number among the
// section's words that are not marks ("3:14:2"); the i-th ledger line must be
// the i-th such word, or the book is refused.
//
// THE ONE COUNTING RULE (the bake, the page and the checks hold the same one).
// A pick's words are a line pick where they hold a letter or a digit and are
// not the UBS dictionary's «NO DATA YET»: a sign or a stop alone (UBS's «-»,
// MACULA's «?» and «`») is no pick for any source, and the card prints it as
// given.
//   - STEP has a line where its pick 1 is a line pick, or
//     where the zone's place pieces (pg) are all there and every one carries
//     words (the place reading, which the line prints today), and where the
//     line as it rests draws one: the place reading, STEP's own words, or
//     today's line (below, THE LINE AS IT RESTS);
//   - MACULA has a line where the word is not a ketiv/qere word (kq) and its
//     pick is a line pick;
//   - UBS has a line where the word is not kq and some piece's pick 1 is a
//     line pick;
//   - BDB has a line where the word is not kq and its pick 1's record's
//     highlighted words (the ledger's slot 5) are a line pick;
//   - fills[x][y] counts the places where x has no line and y has one; at a
//     place where STEP has a pick and its line rests bare, no fill of STEP's
//     counts it (its second does not fill it) and STEP fills nothing there,
//     while the other sources' has and fills count it as anywhere else (the
//     page prints their lines there);
//   - rest_step[x][y] counts, for a first x and a second y that are not STEP,
//     the places where neither x nor y has a line and STEP's line as it rests
//     draws one: STEP is the last to fill out every source (the owner, 16
//     November 2026: «shouldnt the other 3.3% just default to STEP?»), so the
//     note names STEP's share by its count, and today's line only where
//     STEP's line has nothing either;
//   - STEP's leaves are the places where STEP has no pick (no line pick at
//     pick 1, no pieces that answer) and the word is not kq. Its second
//     source fills them, and only them (the ledger leaves one, and no source
//     picks there).
// The second source is not stored: the page works it out from fills among the
// sources a reader has on (the one that fills most; a tie goes to the earlier
// pill: STEP, MACULA, UBS, BDB; none where every fill is 0). This tool works it
// out the same way, with every source on, only to count and to say.
//
// STEP'S OWN WORDS WHERE TODAY'S LINE IS BARE (the owner's question 2 of 14
// November, recommendation B). The line under STEP is today's line wherever
// that prints words. Where it is bare and STEP has a pick, it is STEP's own
// pick 1 words, credited to STEP; a pick that names no row, or names a row
// that stands under another source, prints so too (relay v248, sections 3 and 4).
// Today's line is the page's own, worked out on the page, so the index carries
// every place where it may be bare under STEP's words (step_words): the words
// that are not kq, whose zone place pieces do not answer, where STEP's pick 1
// is a line pick. Each is STEP's reading (kind r), which STEP credits to TAHOT
// (M4). The page prints them where its own line is bare, and nowhere else.
// HELD: where STEP reads one written word as two TAHOT words («not | peoples»,
// «like | a hearth»), the ledger's pick 1 is the first of them only, and its
// words alone would stand under the whole word as half of STEP's reading. The
// corpus lane's call 4 (relay v189, accepted by the owner) lists those places,
// writing STEP's words for them with « | » between the two, and holds them
// until the lane says how STEP's line reads there (its open question 1, put
// back to the lane); so the index carries no STEP words at a place call 4
// writes with « | », and those places keep today's line. The list is the
// lane's file, kept in this tree byte for byte (data/audit-calls/calls-v1/)
// and held to its pin (held_split_v189).
//
// STEP'S OWN READING STANDS WHERE STEP SPELLS OR PARTS THE WORD OTHERWISE
// (steps-reading-stands-rule-v1, 15 November 2026: the corpus lane's call 4
// of relay v189, accepted by the owner, «where STEP spells or parts the word
// otherwise (853 places), STEP's reading stands»; question 4, «the line under
// STEP is always credited to STEP»). The same list names the places by STEP's
// own tie there (open-q11, open-q1, open-q14), never by their name. A place of
// it stands where the list's action is steps_words_are_the_line, STEP's words
// hold no « | » (held, above), and the zone word is not a pair whose read form
// is several words (the zone's own kq.words_read: the read words of relay
// v192 carry those places). At a place that stands, the line under STEP is
// STEP's own pick 1, credited to STEP, whatever today's line is: the index
// carries it as [n, words, 1] (a pair among them), it never rests bare, and
// it is counted as printing; the rows it replaces stay on the card. Held by
// class and counted: the list's « | » places, its places whose action is
// none, and its pairs whose read form is several words. Refused: a place of
// the list whose zone word does not carry the list's letters (s), a place
// that stands where STEP's pick 1 is not the list's words
// byte for byte, and an action the list does not define. Question 3's words
// (STEP's words wherever STEP has a pick) stay held: only the list's
// category stands.
//
// THE LINE AS IT RESTS. STEP's layer is the line as it rests: TAHOT's reading
// at the place, STEP's own words where today's line is bare, and elsewhere
// today's line, whose chip names its own source. So STEP's line is counted
// only where that line draws one. Its own words are never drawn at a pair
// (kq: a pair keeps today's line) or at a place held above; there, where the
// place pieces do not answer, the line as it rests is today's line, and where
// today's line is bare it draws nothing, though STEP has a pick: STEP has no
// line there (has.step), it is no place STEP leaves (its second fills only
// those), and no fill of STEP's or by STEP counts it; the other sources' has
// and fills count it as anywhere else. Whether today's line is bare there is read
// off the page's own record of the line at rest (data/resting-lines/<book>
// .json.gz): no line of the record stands over the word. At rest the default
// sources move nothing at those places (no STEP words, and STEP's second fills
// nothing there), so the record's line
// there is today's whether or not it was read with the defaults laid. The
// round reads the lines after this bake, and bakes again after them with
// --receipt-only, which writes the receipt of the records just read and
// refuses where they would move the index; check-default-picks-v1 D3, which
// holds the index to the records as they stand, is red there too.
// The same records give the lines at rest over more than one word (a joined
// run's one line), and which of them each source reads whole.
//
// WHAT IS WRITTEN. data/default-picks/<book>.bin, gzip -9 of minified JSON:
//   { schema_version: DEFAULT_PICKS_BOOK_V1, rule_id, book,
//     zone: { entries, places, places_sha256 (the place labels in WORD_N
//             order, joined by a line feed) },
//     ledger: { file, sha256, store_read, store_resolved },
//     bdb_words: [ each BDB record's highlighted words, once per record ],
//     places: [ for WORD_N n at places[n - 1]: null at a mark or where no
//               source picks, else [step, macula, ubs, bdb] ],
//     spans: { rule_id, macula: [...], ubs: [...], bdb: [...] }: where the
//               tree pins the corpus lane's spans list (relay v209,
//               data/default-picks/spans-v1/PIN.json), each source's units
//               of two or more words its first pick's line reads, as
//               [[n, ...the unit's words], [n, ...where the line is filed]]
//               in the order of their first word (tools/default-spans-v1.mjs
//               says which lines land); absent where the tree pins none }
// where each slot is 0 where the source has no pick, or
//   step    [[kind (0 r, 1 v, 2 a), words | 0, the variant's letter], ...]:
//           the ledger's words byte for byte; a variant's
//           Hebrew, word number and line are not carried;
//   macula  its words, byte for byte; its line where they are a line pick;
//   ubs     [line | 0, [[piece, words], ...]]: line is the pick 1 glosses of
//           the pieces whose pick 1 is a line pick, joined by " + "; piece is
//           the piece's place in the ledger's list of the word's pieces, from
//           0; the picks of a piece stand in its own order and the page
//           numbers them from 1 within the piece; glosses byte for byte,
//           " / " and «-» kept;
//   bdb     [[sense, w], ...]: sense is the marker of the ledger's
//           point<p>:<marker>. with its period dropped, "" for the entry;
//           w is a one-based index into bdb_words, 0 where the record has
//           no highlighted words.
// data/default-picks/index.json, which the page fetches at boot, carries the
// sources (id, pill, M ids) and per book: file, bytes, sha256, entries,
// places, kq, has, fills; step_leaves, a row per STEP leaf: [n, MACULA's
// line | 0, UBS's line | 0, [BDB's sense, BDB's words] | 0]; and step_words,
// a row per place STEP's words may fill: [n, STEP's pick 1 words]. So the line
// at rest needs no book file. It carries no second source.
//
// REFUSED, each in words and with nothing written:
//   1. a pinned file, or a book file held to receipt-v2's outputs, is not the
//      bytes named; the receipt names other bytes than the pin, or a rows
//      table that is not numbered from 0;
//   2. a zone word has no ledger place, a ledger place has no zone word, or
//      the order differs;
//   3. a pick names no list of rows, or a row the table does not hold; a pick
//      that names none is not on the lane's list of the picks with no row, by
//      its place, source, number and unit, or a line of that list has a pick
//      that names one;
//   4. picks not numbered 1 to n (for UBS, within each piece); a pick of kind
//      v without its [letter, Hebrew, word number, line]; a pick of another
//      kind than r, v or a; a BDB meaning that is neither point<p>:<marker>.
//      nor "the entry"; STEP's pick 1 of another kind than r at a place its
//      words may fill;
//   5. a named row the served store does not hold, once, under its key with
//      its rank, its source id and its text's sha256 (THE ROWS STAND AS
//      NAMED, below); a row whose source id the store names in no m_sources,
//      or a pill crediting a source the store does not name; a pick whose rows
//      are all another source's, where none of them says in `also` that the
//      pick's own source reads its words there;
//   6. one BDB record with two different highlights at two of its picks;
//   7. a carried text holding U+FFFD or a control character other than a line
//      feed (U+000A, which is counted);
//   8. a count that misses what receipt-v2 says: the places, the picks, and for
//      each source (STEP's by kind) its picks, those whose first row is its
//      own source's, those whose first row is another source's, those naming
//      several rows, and those naming none, by why; the rows of the table by
//      source.
//   9. a book with no record of its resting lines, or one whose record is not
//      of the zone's sections (their number and labels): where the line as it
//      rests is bare is read off the record, never guessed.
//
// THE ROWS STAND AS NAMED (relay v248). The ledger names the rows of the
// reissued store, each by its key, rank, source id and the first 16 hex of its
// text's sha256, and each is asked of the store served here so and only so.
// Until ship 45 the ledger named the rows of an older store, and a row not
// found as named was asked of the row-strikes record; there is nothing left
// to follow. A round that moves, strikes or retexts a row a pick names
// refuses this bake, in words, until the lane issues the ledger again.
//
// THE CREDIT GOES BY THE PICK'S SOURCE, NEVER BY THE ROW'S (relay v248,
// section 3). The reissued store has one row where two sources say the same
// words, and that row says in `also` who else reads them, so a STEP pick may
// name MACULA's row: it is still what STEP reads there. The index names each
// source's M ids, the page credits the source the reader chose by them, and
// nothing here or on the page reads a credit off a row a pick names.
//
// COUNTED, in data/default-picks-receipt-v1.json: per book and per source, has
// and fills; the rest fills (STEP's leaves its second fills), each with its
// place; the places STEP's words may fill, by book, with those naming no row;
// the places where STEP has a pick and its line rests bare, by cause, each with its
// place, and the records read; the leaves the zone's place pieces answer;
// each source's picks that are a sign alone, and UBS's «NO DATA YET»; BDB pick
// 1s with no highlight; line picks naming no row, or whose first named row is
// another source's; under each first source, the picks the card prints as
// pills for it and for its second (STEP's where its own words print), by the
// rows the pick names (a row of its own source, another source's only, or
// none), whether a named row under a key the card asks prints it whole, and
// whether the card makes it: no row of the pill's own source under the keys
// the card asks at the place (the word's own, its pieces') prints it, so the
// card makes a pill of the source's own words (picks_printed); the
// lines at rest over more than one word, and how many of them each source
// reads at every word, at some, or at none (runs_read_whole); lines holding a
// slash; lines over 40 characters; line feeds; ketiv/qere words; the picks
// that name no row, by source and why.
//
// Idempotent: only changed bytes are written, so a second run writes nothing.
// --dry prints and writes nothing. Nothing it prints holds Hebrew.
// --receipt-only writes the receipt alone, and refuses where any other file
// would change: the round runs the bake so a second time, after its lines
// step, so that the receipt it ships is of the records of the resting lines
// that step read (their zones the zones on disk), while the index and the
// book files stay those the records and the lines were read with.
//
// Run: node tools/bake-default-picks-v1.mjs --ledger <dir holding default-picks-v2/, and spans-v1/ where the tree pins the spans> [--out data/default-picks] [--zones data/zones] [--store data/route-store] [--records data/resting-lines] [--pin data/default-picks/PIN.json] [--receipt data/default-picks-receipt-v1.json] [--receipt-only] [--dry]
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { gunzipSync, gzipSync } from "node:zlib";
import { readPinned, readPinnedLines, sha256Of, PinFault } from "./pinned-v1.mjs";
import { startedAs } from "./main-guard-v1.mjs";
import { readRecord, RESTING_DIR } from "./resting-lines-v1.mjs";
import { printedForm, routePrinted, restDrawn, factsOf } from "./gloss-store-v1.mjs";
import { readDefaultSpans, unitsOfBook, SPAN_SOURCES, DEFAULT_SPANS_RULE_ID, DEFAULT_SPANS_HOME } from "./default-spans-v1.mjs";

export const DEFAULT_PICKS_RULE_ID = "default-picks-rule-v1-each-source-prints-its-own-pick-and-the-source-that-fills-most-of-what-it-leaves-is-its-second";

// The pills, in their order, which is also the order that breaks a tie for the second source. The M ids are
// the served sources each pill credits: STEP's reading is TAHOT's (M4), its variants and alternatives print
// through its dictionary TBESH (M19).
const SOURCES = [
  { id: "step", pill: "STEP", m: { r: "M4", v: "M19", a: "M19" } },
  { id: "macula", pill: "MACULA", m: "M3" },
  { id: "ubs", pill: "UBS", m: "M18" },
  { id: "bdb", pill: "BDB", m: "M46" },
];
const IDS = SOURCES.map((s) => s.id);
const PILL = Object.fromEntries(SOURCES.map((s) => [s.id, s.pill]));
const KIND = { r: 0, v: 1, a: 2 };
const OWN_M = { r: "M4", v: "M19", a: "M19", macula: "M3", ubs: "M18", bdb: "M46" };
// the UBS dictionary's word for a meaning it has not written yet: no line (question 8 to the lane)
const NO_DATA_YET = "NO DATA YET";
const THE_ENTRY = "the entry";
const POINT = /^point\d+:([^.:\s]+)\.$/;
const SENSE_SAYS = " \u00b7 sense ";
const LONG = 40;
// the pins the tool holds; those kept beside the book files are the rule, its amendment and the receipt
const PINNED = ["rule", "rule_amendment", "receipt", "rows", "picks_with_no_row"];
const KEPT = ["rule", "rule_amendment", "receipt"];
// the ledger's sources as receipt-v2 counts them, STEP's by kind
const LEDGER_SOURCES = { step_r: "M4", step_v: "M19", step_a: "M19", macula: "M3", ubs: "M18", bdb: "M46" };
// how call 4 (relay v189) writes STEP's words where STEP reads one written word as two TAHOT words
const SPLIT = " | ";
// call 4's action where STEP's words are the line, and the rule the places of that category stand under
const STANDS_ACTION = "steps_words_are_the_line";
const STANDS_ACTIONS = new Set([STANDS_ACTION, "none"]);
export const STEPS_READING_STANDS_RULE_ID = "steps-reading-stands-rule-v1-where-step-spells-or-parts-the-word-otherwise-its-own-pick-1-is-the-line-credited-to-step";

const HERE = dirname(fileURLToPath(import.meta.url));
const K3 = join(HERE, "..");

class Refused extends Error {
  constructor(why) { super(Array.isArray(why) ? why.join("\n") : why); this.whys = Array.isArray(why) ? why : [why]; }
}

const sha256 = (b) => createHash("sha256").update(b).digest("hex");
const shardOf = (key) => sha256(Buffer.from(key, "utf8")).slice(0, 2);
const hasText = (s) => typeof s === "string" && s.length > 0;
const wordy = (s) => typeof s === "string" && /[\p{L}\p{N}]/u.test(s);
// a pick's words that are a line pick, for every source: a letter or a digit, and not «NO DATA YET»
const linePick = (s) => wordy(s) && s !== NO_DATA_YET;
// words that are only one angle-bracketed mark of STEP's («<obj.>»), counted where STEP's words may fill
const ANGLE_MARK = /^\s*<[^>]*>\s*$/u;
// a pill's reading as the card groups readings (readingKey): a closing stop dropped, case folded, and its "/"
// either a joint (a row's packing) or kept whole (a source's own words); two texts are one pill where either way
// reads them alike
const pillKeys = (t) => { const s = String(t).trim().replace(/\.$/u, "").toLowerCase(); return [s, s.split("/").map((x) => x.trim()).filter(Boolean).join(" + ")]; };
const samePill = (a, b) => { const [x1, x2] = pillKeys(a), [y1, y2] = pillKeys(b); return x1 === y1 || x2 === y2; };
// the rows a pill's pick names, as the corpus lane names them (its own source's rows that print its words where there
// are any, else every row under its key that prints them): a row of the pick's own source, another source's row
// only, or none; and apart, whether a row it names under a key the card asks at the place (the word's own, or one of
// its pieces') prints the pill's whole reading, and whether the card makes the pill (made: no row of the pill's own
// source that the store holds under a key the card asks prints it whole, so the card makes a row of the source's own
// words, credited to it)
const PRINTED = ["names_a_row_of_its_own_source", "names_another_sources_row_only", "names_no_row", "printed_whole_by_a_row_it_names", "made"];
// STEP's words as the line draws them at rest: the reading's printed form, its "/" a joint, under the signs switch at
// rest (restDrawn: the signs printed as the source printed them, since 7 December 2026; until then signsOff, a piece
// that is a sign alone, beside pieces that carry words, drawn as the hidden sign's gap)
const drawnStep = (t) => restDrawn(printedForm(t));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const chars = (s) => [...s].length;
// numbers grouped by threes, the same on every machine (no locale)
export const n0 = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
// a share as the page prints it: each from its own count, never a remainder
export const pct = (c, all) => {
  if (!all || c <= 0) return "0%";
  if (c >= all) return "100%";
  if (c * 1000 < all) return "<0.1%";
  if (c * 1000 >= 999 * all) return ">99.9%";
  return `${(Math.floor((1000 * c) / all) / 10).toFixed(1)}%`;
};
// the second source as the page works it out, every source on: the one that fills most of what x leaves,
// a tie to the earlier pill, none where every fill is 0
export const autoSecond = (fills, x) => {
  let best = null;
  for (const y of IDS) if (y !== x && fills[x][y] > 0 && (best === null || fills[x][y] > fills[x][best])) best = y;
  return best;
};
const tiedSecond = (fills, x, best) => !!best && IDS.some((y) => y !== x && y !== best && fills[x][y] === fills[x][best]);
const emptyFills = () => Object.fromEntries(IDS.map((x) => [x, Object.fromEntries(IDS.filter((y) => y !== x).map((y) => [y, 0]))]));
// rest_step: for each first and each second that is not STEP, the places both leave where STEP's line as it rests draws one
const emptyRestStep = () => Object.fromEntries(IDS.filter((x) => x !== "step").map((x) => [x, Object.fromEntries(IDS.filter((y) => y !== x && y !== "step").map((y) => [y, 0]))]));
const bucket = (k) => (k >= 3 ? "3+" : String(k));
const tally = (o, k) => { o[k] = (o[k] || 0) + 1; };
// a carried text: no replacement character, no control character but a line feed
const BAD_CHAR = /[\uFFFD\u0000-\u0009\u000B-\u001F\u007F-\u009F]/u;
const HEBREW = /[\u0590-\u05FF\uFB1D-\uFB4F]/u;
// a variant as the ledger writes it: [letter, Hebrew, word number, line]
const variantShaped = (v) => Array.isArray(v) && v.length === 4 && hasText(v[0]) && typeof v[1] === "string" && Number.isInteger(v[2]) && hasText(v[3]);

export const bakeDefaultPicks = ({ ledger, zones, store, pinPath, records = join(K3, RESTING_DIR) }) => {
  const whys = [];
  const refuse = (why) => { if (whys.length < 200) whys.push(why); };

  // 1 · the pins, and the receipt naming the same bytes
  if (!existsSync(pinPath)) throw new Refused(`the pin ${pinPath} is not here`);
  const pin = JSON.parse(readFileSync(pinPath, "utf8"));
  for (const k of PINNED) {
    const e = pin[k];
    if (!e || typeof e.file !== "string" || !Number.isInteger(e.bytes) || !/^[0-9a-f]{64}$/.test(e.sha256 || "")) throw new Refused(`the pin names no file, bytes and sha256 for ${k}`);
  }
  const at = (e) => join(ledger, e.file);
  const kept = KEPT.map((k) => ({ k, entry: pin[k], bytes: readPinned(at(pin[k]), pin[k]) }));
  const keptJson = (k) => JSON.parse(kept.find((x) => x.k === k).bytes.toString("utf8"));
  const r2 = keptJson("receipt");
  const names = (what, a, b) => {
    if (!a || !b || a.sha256 !== b.sha256 || a.bytes !== b.bytes || (Number.isInteger(a.lines) && Number.isInteger(b.lines) && a.lines !== b.lines))
      throw new Refused(`${what} names other bytes than the pin (${a ? `${a.bytes} bytes, ${a.sha256}` : "nothing"} against ${b.bytes} bytes, ${b.sha256})`);
  };
  names("receipt-v2's rule", r2.rule, pin.rule);
  names("receipt-v2's rule amendment", r2.rule_amendment, pin.rule_amendment);
  names("receipt-v2's rows table", r2.rows_table, pin.rows);
  names("receipt-v2's list of the picks with no row", r2.picks_with_no_row, pin.picks_with_no_row);
  if (r2.rows_table.first_row_number !== 0) throw new Refused(`receipt-v2's rows table is numbered from ${r2.rows_table.first_row_number}, not from 0`);
  // the places call 4 writes STEP's words with « | »: the list kept in this tree, held to its pin
  const hs = pin.held_split_v189;
  if (!hs || typeof hs.file !== "string" || !Number.isInteger(hs.bytes) || !/^[0-9a-f]{64}$/.test(hs.sha256 || "")) throw new Refused("the pin names no file, bytes and sha256 for held_split_v189, the corpus lane's call 4 (relay v189)");
  const call4 = readPinnedLines(join(dirname(pinPath), hs.file), hs);
  if (call4.some((d) => !d || typeof d.book !== "string" || typeof d.p !== "string" || !(d.steps_words === null || typeof d.steps_words === "string"))) throw new Refused(`${hs.file} has a line that is not {book, p, steps_words}`);
  const heldSplit = new Set(call4.filter((d) => typeof d.steps_words === "string" && d.steps_words.includes(SPLIT)).map((d) => `${d.book} ${d.p}`));
  // every place of call 4, by book and place, for its letters, its class and, where it stands, its words (the stands)
  const call4At = new Map();
  for (const [i, d] of call4.entries()) {
    if (!STANDS_ACTIONS.has(d.action)) throw new Refused(`${hs.file} line ${i + 1} names the action ${JSON.stringify(d.action)}, which this bake does not know (${[...STANDS_ACTIONS].join(", ")})`);
    if (typeof d.s !== "string" || !d.s) throw new Refused(`${hs.file} line ${i + 1} names no letters (s)`);
    if (d.action === STANDS_ACTION && typeof d.steps_words !== "string") throw new Refused(`${hs.file} line ${i + 1} makes STEP's words the line and names none`);
    const id = `${d.book} ${d.p}`;
    if (call4At.has(id)) throw new Refused(`${hs.file} names ${id} twice`);
    call4At.set(id, d);
  }
  const outputs = Array.isArray(r2.outputs) ? r2.outputs : [];
  if (!outputs.length || outputs.some((o) => !o || !/^[a-z0-9-]+\.jsonl$/.test(o.file || "") || !Number.isInteger(o.lines))) throw new Refused("receipt-v2 names no book files in outputs[]");
  const ledgerDir = dirname(pin.receipt.file);
  // the ledger's files are kept gzipped on the lane's store, and weighed as what they hold (pinned-v1.mjs)
  const F2 = r2.figures || {}, B2 = F2.by_source || {};

  // 2 · the rows: every row a pick names, found again in the served store by key, rank, source id and the
  // first 16 hex of its text's sha256
  const rows = readPinnedLines(at(pin.rows), pin.rows);
  rows.forEach((r, i) => {
    if (!Array.isArray(r) || typeof r[0] !== "string" || !Number.isInteger(r[1]) || typeof r[2] !== "string" || !/^[0-9a-f]{16}$/.test(r[3] || "")) throw new Refused(`row ${n0(i)} of the rows table is not [key, rank, source id, sha16]`);
  });
  const storeIx = JSON.parse(readFileSync(join(store, "index.json"), "utf8"));
  const mSources = storeIx.m_sources || {};
  for (const s of SOURCES) for (const m of new Set(typeof s.m === "string" ? [s.m] : Object.values(s.m))) {
    if (!mSources[m]) throw new Refused(`the served store names no source ${m}, which the ${s.pill} pill credits`);
  }
  const rowM = new Array(rows.length).fill(null);
  // each row's text as the card prints it (made spaces closed), for what prints a pill's words (picks_printed)
  const rowText = new Array(rows.length).fill(null);
  // the other sources each row says read its words there (`also`, slot 10)
  const rowAlso = new Array(rows.length).fill(null);
  // every row the store holds under a key, as [its source id, its text as the card prints it], kept for every key of
  // a shard once the shard is read: what a key the card asks at a place prints (picks_printed)
  const printedUnder = new Map(), shardsRead = new Set();
  const shardBody = (sh) => { const p = join(store, "shards", `${sh}.bin`); return existsSync(p) ? JSON.parse(gunzipSync(readFileSync(p)).toString("utf8")) : {}; };
  const readShard = (sh) => {
    const served = shardBody(sh);
    if (!shardsRead.has(sh)) {
      shardsRead.add(sh);
      for (const [k, list] of Object.entries(served)) printedUnder.set(k, (Array.isArray(list) ? list : []).filter((x) => Array.isArray(x) && typeof x[1] === "string").map((x) => [x[3], routePrinted(x)]));
    }
    return served;
  };
  const servedUnder = (key) => { const sh = shardOf(key); if (!shardsRead.has(sh)) readShard(sh); return printedUnder.get(key) || []; };
  const byShard = new Map();
  rows.forEach((r, i) => { const sh = shardOf(r[0]); if (!byShard.has(sh)) byShard.set(sh, []); byShard.get(sh).push(i); });
  const missing = new Map();   // row number -> places naming it (up to 5)
  let foundOnce = 0;
  const rowsUnder = (served, [key, rank, m, h]) => (served[key] || []).filter((x) => Array.isArray(x) && x[0] === rank && x[3] === m && typeof x[1] === "string" && sha256(Buffer.from(x[1], "utf8")).slice(0, 16) === h);
  for (const sh of [...byShard.keys()].sort()) {
    const served = readShard(sh);
    for (const i of byShard.get(sh)) {
      const m = rows[i][2];
      const found = rowsUnder(served, rows[i]);
      // THE ROWS STAND AS NAMED: once, under the key, rank, source id and sha16 the table gives, or the bake is refused
      if (found.length !== 1) { missing.set(i, []); continue; }
      if (!mSources[m]) { refuse(`row ${n0(i)} is served under ${m}, which the store's m_sources does not name`); continue; }
      foundOnce += 1;
      rowM[i] = m;
      rowText[i] = routePrinted(found[0]);
      const also = (factsOf(found[0]) || {}).also;
      rowAlso[i] = Array.isArray(also) ? also.map((a) => (Array.isArray(a) ? a[0] : null)) : [];
    }
  }
  const refCount = new Int32Array(rows.length);   // how many picks name each row, counted in the pass below

  // 3 · the picks with no row, as the lane lists them: [book, place, source (STEP's by kind), number, unit, words, why],
  // each held in the pass below to a pick there that names none, and every such pick to a line
  const noRow = new Map();
  readPinnedLines(at(pin.picks_with_no_row), pin.picks_with_no_row).forEach((d, i) => {
    if (!Array.isArray(d) || d.length !== 7 || !(d[2] in LEDGER_SOURCES) || !Number.isInteger(d[3]) || typeof d[6] !== "string") { refuse(`the list of picks with no row, line ${i + 1}, is not [book, place, source, number, unit, words, why]`); return; }
    // (a MACULA unit is its piece's id and number: the pick names the id)
    const id = JSON.stringify([...d.slice(0, 4), d[2] === "macula" ? String(d[4]).split(" ")[0] : d[4]]);
    if (noRow.has(id)) refuse(`the list of picks with no row names one pick twice (${d[0]} ${d[1]}, ${d[2]} ${d[3]})`);
    noRow.set(id, { book: d[0], why: d[6], used: false });
  });
  // the ledger's figures as receipt-v2 counts them, counted here
  const figures = Object.fromEntries(Object.keys(LEDGER_SOURCES).map((s) => [s, { picks: 0, first_row_of_its_own_source: 0, first_row_of_another_source: 0, with_several_rows: 0, no_row: 0, no_row_why: {}, another_sources_row_that_names_this_source: 0 }]));

  // 4 · per book, in the order receipt-v2 lists them
  const recordWords = new Map();   // BDB record -> its highlighted words as first read (refusal 6)
  const perPlace = Object.fromEntries(IDS.map((s) => [s, {}]));
  const tallyPlace = (s, k) => tally(perPlace[s], bucket(k));
  const kinds = { r: 0, v: 0, a: 0 };
  let noStepPick = 0;
  const C = {
    kq: 0, step_pick1_not_r: 0, step_words_empty_string: 0, step_picks_without_words: 0, readings_naming_no_row: 0,
    sign_only_pick1: { step: {}, macula: {}, ubs: {}, bdb: {} }, ubs_no_data_yet_pick1: 0, ubs_no_data_yet_picks: 0,
    bdb_pick1_without_highlight: 0, bdb_picks_without_highlight: 0,
    line_feeds: [], hebrew_in_texts: { step: 0, macula: 0, ubs: 0, bdb: 0 },
  };
  const stepWordsC = { count: 0, naming_no_row: 0, angle_mark_only: 0,
    held_split: { listed: heldSplit.size, held: 0, places: [] } };
  // call 4's places, by the class the bake reads at each (STEPS_READING_STANDS_RULE_ID)
  const standsC = { listed: call4At.size, met: 0, letters_equal: 0, by_class: { stands: 0, read_form_of_several_words: 0, held_split: 0, none: 0 },
    stands: { places: 0, plain_words: 0, pairs: 0, whose_place_pieces_answer: 0, words_equal: 0, were_bare_before: 0 } };
  const linePicks = Object.fromEntries(IDS.map((s) => [s, { picks: 0, naming_no_row: 0, first_row_another_sources: 0, first_row_by_m: {} }]));
  const slashes = { macula: 0, ubs: 0, bdb: 0 };
  // BDB's line is its record's highlighted words and « · sense N»; bdb_words counts the highlighted words alone
  const long = Object.fromEntries(["macula", "ubs", "bdb", "bdb_words"].map((s) => [s, { over: 0, longest: 0, longest_at: null }]));
  // where STEP has a pick and its line as it rests is bare (a pair, or a place call 4 writes with « | »), and the
  // records of the resting lines that say so
  const restsBare = { pair: 0, held_split: 0, places: [] };
  const recordsRead = { read: 0, of_the_zone_on_disk: 0, of_another_zone: [] };
  // the lines at rest over more than one word, and which of them each source reads at every word
  const runs = { lines: 0, words: 0, by_source: Object.fromEntries(IDS.map((s) => [s, { every_word: 0, some_words: 0, no_word: 0 }])) };
  // a pill by the rows its pick names (PRINTED): [0 its own source's, 1 another source's only, 2 none; whether one of
  // them under a key the card asks (`keys`: the word's own, its pieces') prints the pill's whole reading; and whether
  // the card makes it: no row of the pill's own source under those keys prints it whole]
  const pillOf = (txt, list, own, keys) => {
    const rs = (Array.isArray(list) ? list : []).filter((r) => Number.isInteger(r) && r >= 0 && r < rows.length && rowM[r] !== null);
    return [!rs.length ? 2 : rs.some((r) => rowM[r] === own) ? 0 : 1,
      rs.some((r) => keys.includes(rows[r][0]) && typeof rowText[r] === "string" && samePill(rowText[r], txt)) ? 1 : 0,
      keys.some((k) => servedUnder(k).some(([m, t]) => m === own && samePill(t, txt))) ? 0 : 1];
  };
  // per first source, its pills and its second's where the line is theirs, by what prints their words
  const picksPrinted = Object.fromEntries(IDS.map((x) => [x, {}]));
  const books = [];
  // THE WORDS A SOURCE'S LINE READS (default-spans-rule-v1): the corpus lane's spans list, where this tree pins it,
  // read beside the default picks only as the bytes its pin names
  const spansPin = join(dirname(pinPath), "spans-v1", "PIN.json");
  let spansRead = null;
  try { spansRead = readDefaultSpans(spansPin, ledger); } catch (e) { if (e instanceof PinFault) throw new Refused(`the spans list: ${e.message}`); throw e; }
  const spanCount = Object.fromEntries(SPAN_SOURCES.map((x) => [x, { lines: 0, units: 0, words: 0, nested: 0, filed_beside: 0, filed_with_a_line: 0 }]));

  for (const o of outputs) {
    const book = o.file.replace(/\.jsonl$/, "");
    const lines = readPinnedLines(join(ledger, ledgerDir, `${o.file}.gz`), { ...o, stored: "gzip" });
    const zp = join(zones, `${book}.bin`);
    if (!existsSync(zp)) { refuse(`${book}: the ledger has ${n0(lines.length)} places and the zones hold no ${book}.bin`); continue; }
    const zoneBytes = readFileSync(zp);
    const zone = JSON.parse(gunzipSync(zoneBytes).toString("utf8"));
    const entries = [];
    (zone.sections || []).forEach((sec, si) => {
      let k = 0;
      (sec.words || []).forEach((w, ei) => entries.push(w && w.mark ? null : { w, label: `${sec.label}:${++k}`, si, ei }));
    });
    const placeAt = [];
    entries.forEach((e, i) => { if (e) placeAt.push(i); });
    if (placeAt.length !== lines.length) { refuse(`${book}: the zone has ${n0(placeAt.length)} words and the ledger ${n0(lines.length)} places`); continue; }
    const off = lines.findIndex((d, i) => !d || d.p !== entries[placeAt[i]].label);
    if (off >= 0) { refuse(`${book}: ledger line ${off + 1} is place ${lines[off] && lines[off].p} and the zone's word there is ${entries[placeAt[off]].label}`); continue; }
    // the page's own record of the line at rest: whether a line of it stands over an entry of a section
    const recPath = join(records, `${book}.json.gz`);
    const restRec = readRecord(recPath);
    if (!restRec) { refuse(`${book}: no record of its resting lines (${relative(K3, recPath).split("\\").join("/")}): where STEP's line as it rests is bare is read off it, never guessed (tools/bake-resting-lines-v1.mjs reads the lines)`); continue; }
    const zs = zone.sections || [];
    if (!Array.isArray(restRec.sections) || restRec.sections.length !== zs.length || restRec.sections.some((s, i) => !Array.isArray(s) || !Array.isArray(s[1]) || String(s[0]) !== String(zs[i].label))) {
      refuse(`${book}: its record of the resting lines is not of the zone's sections (${Array.isArray(restRec.sections) ? restRec.sections.length : 0} in the record, ${zs.length} in the zone)`);
      continue;
    }
    recordsRead.read += 1;
    if (((restRec.read_off || {}).files || {})[`data/zones/${book}.bin`] === sha256(zoneBytes)) recordsRead.of_the_zone_on_disk += 1;
    else recordsRead.of_another_zone.push(book);
    const underALine = (si, ei) => restRec.sections[si][1].some((u) => Array.isArray(u) && ei >= u[0] && ei < u[0] + u[1]);
    // the record's line over a word, or null
    const lineOver = (si, ei) => restRec.sections[si][1].find((u) => Array.isArray(u) && ei >= u[0] && ei < u[0] + u[1]) || null;
    // per place, what the tallies after the pass need: which sources have a line, whether STEP's words may fill it,
    // and what prints each source's pills there (pick 1, then picks 2..n with words)
    const lineBits = new Uint8Array(entries.length);
    // each source's first pick at a place, by the id its ledger gives it (a span line is proved to be that pick)
    const firstPick = new Array(entries.length).fill(null);
    const stepWordsAt = new Uint8Array(entries.length);
    const pillsAt = new Array(entries.length).fill(null);

    const places = new Array(entries.length).fill(null);
    const bdbWords = [];
    const bdbAt = new Map();   // record -> its one-based index in bdb_words
    const has = Object.fromEntries(IDS.map((s) => [s, 0]));
    const fills = emptyFills();
    const restStep = emptyRestStep();
    const leaves = [];
    const leafLabels = [];
    const stepWords = [];
    const answered = [];
    let kq = 0;
    const text = (s, src, where) => {
      if (typeof s !== "string") return;
      if (BAD_CHAR.test(s)) refuse(`${book} ${where}: a ${PILL[src]} text holds U+FFFD or a control character other than a line feed`);
      if (s.includes("\n")) C.line_feeds.push([book, where, PILL[src]]);
      if (HEBREW.test(s)) C.hebrew_in_texts[src] += 1;
    };
    // a pick's rows, held to the table and to the lane's figures: `src` the ledger's source (STEP's by kind), `number`
    // and `unit` as the list of the picks with no row names them
    const rowsNamed = (list, where, src, number, unit) => {
      const F = figures[src];
      F.picks += 1;
      if (!Array.isArray(list)) { refuse(`${book} ${where}: a pick's rows are not a list`); return []; }
      const id = JSON.stringify([book, where, src, number, unit]), said = noRow.get(id);
      if (!list.length) {
        F.no_row += 1;
        if (!said) refuse(`${book} ${where}: ${src} pick ${number} names no row and is not on the lane's list of the picks with no row`);
        else { said.used = true; tally(F.no_row_why, said.why); }
        return list;
      }
      if (said) refuse(`${book} ${where}: ${src} pick ${number} names a row and is on the lane's list of the picks with no row`);
      if (list.length > 1) F.with_several_rows += 1;
      const own = LEDGER_SOURCES[src];
      for (const r of list) {
        if (!Number.isInteger(r) || r < 0 || r >= rows.length) { refuse(`${book} ${where}: a pick names row ${r}, which the rows table does not hold`); return list; }
        if (missing.has(r) && missing.get(r).length < 5) missing.get(r).push(`${book} ${where}`);
        refCount[r] += 1;
      }
      F[rows[list[0]][2] === own ? "first_row_of_its_own_source" : "first_row_of_another_source"] += 1;
      // another source's row: the row itself says this source reads the words there, or the pick is not borne out
      if (!list.some((r) => rows[r][2] === own)) {
        if (list.some((r) => (rowAlso[r] || []).includes(own))) F.another_sources_row_that_names_this_source += 1;
        else if (!list.some((r) => missing.has(r))) refuse(`${book} ${where}: ${src} pick ${number} names another source's row (${rows[list[0]][2]}), which does not say in \`also\` that ${own} reads its words`);
      }
      return list;
    };
    const countLinePick = (src, own, list) => {
      const c = linePicks[src];
      c.picks += 1;
      if (!list.length) { c.naming_no_row += 1; return; }
      const m = rowM[list[0]];
      if (m && m !== own) { c.first_row_another_sources += 1; tally(c.first_row_by_m, m); }
    };
    const printed = (src, s, where) => {
      if (src in slashes && s.includes("/")) slashes[src] += 1;
      const L = chars(s), x = long[src];
      if (L > LONG) x.over += 1;
      if (L > x.longest) { x.longest = L; x.longest_at = `${book} ${where}`; }
    };
    const signOnly = (src, t) => { if (hasText(t) && !wordy(t)) tally(C.sign_only_pick1[src], t); };

    for (let i = 0; i < lines.length; i += 1) {
      const d = lines[i];
      const { w, label, si, ei } = entries[placeAt[i]];
      const n = placeAt[i] + 1;
      const id = `${book} ${label}`;
      const isKq = !!w.kq;
      if (isKq) { kq += 1; C.kq += 1; }

      // STEP: its picks, as the ledger gives them
      if (d.step != null && !Array.isArray(d.step)) refuse(`${book} ${label}: STEP's picks are not a list`);
      const st = Array.isArray(d.step) ? d.step : [];
      tallyPlace("step", st.length);
      if (!st.length) noStepPick += 1;
      const stepSlot = [];
      st.forEach((x, k) => {
        if (!Array.isArray(x) || x[0] !== k + 1) { refuse(`${book} ${label}: STEP's picks are not numbered 1 to ${st.length}`); return; }
        if (!(x[1] in KIND)) { refuse(`${book} ${label}: STEP pick ${k + 1} is of kind ${x[1]}, not r, v or a`); return; }
        kinds[x[1]] += 1;
        const words = x[4];
        if (words === "") C.step_words_empty_string += 1;
        if (!hasText(words)) C.step_picks_without_words += 1;
        text(words, "step", label);
        const item = [KIND[x[1]], hasText(words) ? words : 0];
        if (x[1] === "v") {
          if (!variantShaped(x[6])) { refuse(`${book} ${label}: STEP pick ${k + 1} is a meaning variant without its [letter, Hebrew, word number, line]`); return; }
          item.push(x[6][0]);
        }
        const named = rowsNamed(x[5], label, `step_${x[1]}`, x[0], x[2]);
        if (x[1] === "r" && hasText(words) && !named.length) C.readings_naming_no_row += 1;
        stepSlot.push(item);
      });
      if (st.length && st[0][1] !== "r") C.step_pick1_not_r += 1;
      if (st.length) signOnly("step", st[0][4]);
      const stepPick1 = st.length > 0 && linePick(st[0][4]);
      const pg = Array.isArray(w.pg) ? w.pg : [];
      const pgAnswers = pg.length > 0 && pg.every((x) => String((x && x.g) || "").trim() !== "");

      // MACULA: one pick, its pieces' words joined by a space, carried as given
      const mac = d.macula;
      if (mac != null && !(Array.isArray(mac) && Array.isArray(mac[1]))) refuse(`${book} ${label}: MACULA's pick is not [words, pieces]`);
      tallyPlace("macula", mac ? 1 : 0);
      const macWords = mac && hasText(mac[0]) ? mac[0] : null;
      if (macWords) { text(macWords, "macula", label); signOnly("macula", macWords); }
      const macRows = mac && Array.isArray(mac[1]) ? mac[1].flatMap((pc, j) => rowsNamed(Array.isArray(pc) ? pc[3] : null, label, "macula", j + 1, Array.isArray(pc) ? pc[0] : null)) : [];

      // UBS: picks piece by piece, each piece's numbered from 1
      if (d.ubs != null && !Array.isArray(d.ubs)) refuse(`${book} ${label}: UBS's pieces are not a list`);
      const pieces = Array.isArray(d.ubs) ? d.ubs : [];
      const ubsPicks = [], ubsParts = [], ubsRows = [];
      // a place's UBS picks are counted as its fullest piece's, since UBS numbers them within each piece
      let ubsMost = 0;
      pieces.forEach((pc, pi) => {
        const picks = Array.isArray(pc) && Array.isArray(pc[2]) ? pc[2] : null;
        if (!picks) { refuse(`${book} ${label}: UBS piece ${pi + 1} holds no list of picks`); return; }
        picks.forEach((x, k) => {
          if (!Array.isArray(x) || x[0] !== k + 1) { refuse(`${book} ${label}: UBS's picks of piece ${pi + 1} are not numbered 1 to ${picks.length}`); return; }
          if (x[2] === NO_DATA_YET) C.ubs_no_data_yet_picks += 1;
          text(x[2], "ubs", label);
          rowsNamed(x[3], label, "ubs", x[0], x[1]);
          ubsPicks.push([pi, hasText(x[2]) ? x[2] : 0]);
        });
        ubsMost = Math.max(ubsMost, picks.length);
        if (!picks.length || !Array.isArray(picks[0])) return;
        const t = picks[0][2];
        if (t === NO_DATA_YET) C.ubs_no_data_yet_pick1 += 1;
        signOnly("ubs", t);
        if (linePick(t)) { ubsParts.push(t); ubsRows.push(...(Array.isArray(picks[0][3]) ? picks[0][3] : [])); }
      });
      tallyPlace("ubs", ubsMost);
      const ubsLine = ubsParts.length ? ubsParts.join(" + ") : null;

      // BDB: its records' meanings, each with the record's highlighted words
      if (d.bdb != null && !Array.isArray(d.bdb)) refuse(`${book} ${label}: BDB's picks are not a list`);
      const b = Array.isArray(d.bdb) ? d.bdb : [];
      tallyPlace("bdb", b.length);
      const bdbSlot = [];
      const senseOf = (x) => (x[2] === THE_ENTRY ? "" : (POINT.exec(String(x[2])) || [])[1]);
      b.forEach((x, k) => {
        if (!Array.isArray(x) || x[0] !== k + 1) { refuse(`${book} ${label}: BDB's picks are not numbered 1 to ${b.length}`); return; }
        const sense = senseOf(x);
        if (sense === undefined) { refuse(`${book} ${label}: BDB pick ${k + 1}'s meaning is neither point<p>:<marker>. nor "${THE_ENTRY}"`); return; }
        const rec = String(x[1]);
        if (!recordWords.has(rec)) recordWords.set(rec, x[5]);
        else if (!same(recordWords.get(rec), x[5])) refuse(`${book} ${label}: BDB record ${rec} has other highlighted words here than at another of its picks`);
        rowsNamed(x[4], label, "bdb", x[0], x[1]);
        let wi = 0;
        if (hasText(x[5])) {
          text(x[5], "bdb", label);
          if (!bdbAt.has(rec)) { bdbWords.push(x[5]); bdbAt.set(rec, bdbWords.length); }
          wi = bdbAt.get(rec);
        } else C.bdb_picks_without_highlight += 1;
        bdbSlot.push([sense, wi]);
      });
      if (b.length && !hasText(b[0][5])) C.bdb_pick1_without_highlight += 1;
      if (b.length) signOnly("bdb", b[0][5]);

      // the one counting rule. STEP has a pick where its pick 1 is a line pick or the place pieces answer; it has a
      // line where the line as it rests draws one too: at a pair, or a place call 4 writes with « | », its own words
      // are never drawn, and where the pieces do not answer and no line of the record stands over the word, today's
      // line there is bare and so is STEP's (THE LINE AS IT RESTS)
      const stepPicks = stepPick1 || pgAnswers;
      const isHeld = heldSplit.has(`${book} ${label}`);
      // call 4 at this place: its letters are the zone word's, and its class (STEP'S OWN READING STANDS)
      const c4 = call4At.get(id) || null;
      let isStands = false;
      if (c4) {
        standsC.met += 1;
        if (w.s !== c4.s) refuse(`${book} ${label}: call 4 names this place by letters the zone word does not carry`);
        else standsC.letters_equal += 1;
        const readsSeveral = !!(w.kq && Number(w.kq.words_read) > 1);
        const cls = c4.action !== STANDS_ACTION ? "none" : readsSeveral ? "read_form_of_several_words" : c4.steps_words.includes(SPLIT) ? "held_split" : "stands";
        standsC.by_class[cls] += 1;
        if (cls === "stands") {
          isStands = true;
          if (!(st.length && st[0][4] === c4.steps_words)) refuse(`${book} ${label}: STEP's reading stands here (call 4), and STEP's pick 1 is not call 4's words byte for byte`);
          else standsC.stands.words_equal += 1;
          standsC.stands.places += 1;
          standsC.stands[isKq ? "pairs" : "plain_words"] += 1;
          if (pgAnswers) standsC.stands.whose_place_pieces_answer += 1;
          if (stepPick1 && !pgAnswers && (isKq || isHeld) && !underALine(si, ei)) standsC.stands.were_bare_before += 1;
        }
      }
      // a place where STEP's reading stands never rests bare: its own words are drawn there, a pair among them
      const stepRestsBare = stepPick1 && !pgAnswers && (isKq || isHeld) && !isStands && !underALine(si, ei);
      if (stepRestsBare) {
        restsBare[isKq ? "pair" : "held_split"] += 1;
        restsBare.places.push({ book, place: label, n, why: isKq ? "a pair: its line keeps today's, which is bare" : "call 4 writes STEP's words here with « | »: held, and today's line is bare" });
      }
      const line = {
        step: stepPicks && !stepRestsBare,
        macula: !isKq && linePick(macWords),
        ubs: !isKq && !!ubsLine,
        bdb: !isKq && b.length > 0 && Array.isArray(b[0]) && linePick(b[0][5]) && senseOf(b[0]) !== undefined,
      };
      for (const x of IDS) {
        if (line[x]) { has[x] += 1; continue; }
        // where STEP's line rests bare its second fills nothing (it fills the places STEP leaves, and only them)
        if (x === "step" && stepRestsBare) continue;
        for (const y of IDS) if (y !== x && line[y]) fills[x][y] += 1;
        // what x and its second y both leave, STEP's line still reads (STEP the last to fill out)
        if (x !== "step" && line.step) for (const y of IDS) if (y !== x && y !== "step" && !line[y]) restStep[x][y] += 1;
      }
      lineBits[n - 1] = IDS.reduce((a, x, j) => a | (line[x] ? 1 << j : 0), 0);
      const bdbLine = line.bdb ? [senseOf(b[0]), b[0][5]] : 0;
      if (!stepPicks && !isKq) {
        leaves.push([n, line.macula ? macWords : 0, line.ubs ? ubsLine : 0, bdbLine]);
        leafLabels.push(label);
      }
      // what prints each source's pills here, where its line is printed: pick 1 (UBS's line of its pieces' pick 1s,
      // BDB's words with the sense's number), then picks 2..n with words (UBS's numbered in each piece)
      // the keys the card asks at this place: the word's own and its pieces'
      const keys = [...new Set([w.k, ...pg.map((x) => x && x.k)].filter(hasText))];
      const tally4 = (list) => { const t = [0, 0, 0, 0, 0]; for (const [txt, rws, own] of list) { const [c, whole, made] = pillOf(txt, rws, own, keys); t[c] += 1; t[3] += whole; t[4] += made; } return t; };
      const stepMore = st.slice(1).filter((x) => Array.isArray(x) && hasText(x[4])).map((x) => [x[4], x[5], OWN_M[x[1]]]);
      const ubsMore = [];
      pieces.forEach((pc) => (Array.isArray(pc) && Array.isArray(pc[2]) ? pc[2] : []).forEach((x, k) => { if (k >= 1 && Array.isArray(x) && hasText(x[2])) ubsMore.push([x[2], x[3], OWN_M.ubs]); }));
      const bdbText = (x) => `${x[5]}${senseOf(x) ? `${SENSE_SAYS}${senseOf(x)}` : ""}`;
      const bdbMore = b.slice(1).filter((x) => Array.isArray(x) && hasText(x[5]) && senseOf(x) !== undefined).map((x) => [bdbText(x), x[4], OWN_M.bdb]);
      pillsAt[n - 1] = {
        step: [stepPick1 ? pillOf(st[0][4], st[0][5], OWN_M[st[0][1]] || OWN_M.r, keys) : null, tally4(stepMore)],
        macula: [line.macula ? pillOf(macWords, macRows, OWN_M.macula, keys) : null, [0, 0, 0, 0, 0]],
        ubs: [line.ubs ? pillOf(ubsLine, ubsRows, OWN_M.ubs, keys) : null, tally4(ubsMore)],
        bdb: [line.bdb ? pillOf(bdbText(b[0]), b[0][4], OWN_M.bdb, keys) : null, tally4(bdbMore)],
      };
      if (!stepPick1 && pgAnswers && !isKq) answered.push([book, label, n, [...new Set(pg.map((x) => String((x && x.g) || "").trim() ? String((x && x.s) || "") : ""))].sort().join("+"), line.macula ? 1 : 0]);
      // what the receipt says of the pick whose words the index carries at this place
      const sayStepWords = () => {
        stepWordsC.count += 1;
        if (ANGLE_MARK.test(st[0][4])) stepWordsC.angle_mark_only += 1;
        if (!(Array.isArray(st[0][5]) && st[0][5].length)) stepWordsC.naming_no_row += 1;
      };
      // STEP's own reading stands (call 4): its pick 1 is the line under STEP, credited to STEP, whatever today's line
      // is, a pair among them; the index marks the row so ([n, words, 1]), and it prints
      if (isStands) {
        if (st[0][1] !== "r") refuse(`${book} ${label}: STEP's reading stands here (call 4), and its pick 1 is of kind ${st[0][1]}, which the line's credit (M4, STEP's reading) does not name`);
        else {
          stepWords.push([n, st[0][4], 1]);
          stepWordsAt[n - 1] = 2;
          sayStepWords();
        }
      // STEP's own words, where the page's own line may be bare: its reading, credited to TAHOT
      } else if (stepPick1 && !pgAnswers && !isKq && heldSplit.has(`${book} ${label}`)) {
        stepWordsC.held_split.held += 1;
        stepWordsC.held_split.places.push(`${book} ${label}`);
      } else if (stepPick1 && !pgAnswers && !isKq) {
        if (st[0][1] !== "r") refuse(`${book} ${label}: STEP's pick 1, whose words its line may print, is of kind ${st[0][1]}, which the line's credit (M4, STEP's reading) does not name`);
        else {
          stepWords.push([n, st[0][4]]);
          stepWordsAt[n - 1] = 1;
          // WHERE THEY PRINT (picks_printed): where today's line there is bare, which the record of the resting lines
          // says: it draws no line over the word (a record of the page before the default sources were laid), or it
          // draws STEP's words as the line draws them, under STEP's credit, where no TAHOT row the card asks there is
          // drawn so (one that is makes the line today's, that row's: II Kings 17:6:2 «<the>/ ninth» is drawn as
          // STEP's «<of the>/ ninth» is)
          const u = lineOver(si, ei);
          const drawn = u && u[1] === 1 ? String(u[2]) : null;
          if (!u || (drawn === drawnStep(st[0][4]) && u[3] === OWN_M.r && !keys.some((k) => servedUnder(k).some(([m, t]) => m === OWN_M.r && drawnStep(t) === drawn)))) stepWordsAt[n - 1] = 2;
          sayStepWords();
        }
      }

      // the line picks and their rows, for the receipt
      if (stepPick1) countLinePick("step", OWN_M[st[0][1]] || OWN_M.r, Array.isArray(st[0][5]) ? st[0][5] : []);
      if (line.macula) { countLinePick("macula", OWN_M.macula, macRows); printed("macula", macWords, label); }
      if (line.ubs) { countLinePick("ubs", OWN_M.ubs, ubsRows); printed("ubs", ubsLine, label); }
      if (line.bdb) {
        countLinePick("bdb", OWN_M.bdb, Array.isArray(b[0][4]) ? b[0][4] : []);
        printed("bdb", `${b[0][5]}${bdbLine[0] ? `${SENSE_SAYS}${bdbLine[0]}` : ""}`.replace(/\.$/, ""), label);
        printed("bdb_words", b[0][5], label);
      }

      const slots = [stepSlot.length ? stepSlot : 0, macWords || 0, ubsPicks.length ? [ubsLine || 0, ubsPicks] : 0, bdbSlot.length ? bdbSlot : 0];
      places[n - 1] = slots.every((s) => s === 0) ? null : slots;
      firstPick[n - 1] = {
        macula: !!mac,
        ubs: new Map(pieces.filter((pc) => Array.isArray(pc) && Array.isArray(pc[2]) && Array.isArray(pc[2][0])).map((pc) => [pc[0], pc[2][0][1]])),
        bdb: Array.isArray(b[0]) ? [b[0][1], b[0][2]] : null,
      };
    }

    // THE PILLS THE CARD PRINTS FOR A SOURCE, under each first source with its second for this book (every source
    // on): the first's own pick 1 and picks 2..n where it has a line, and its second's where the second fills. Under
    // STEP its line is today's except where its own words fill a bare line (step_words, counted where they print:
    // stepWordsAt 2), its picks 2..n are said as text, not pills, and its second fills only the places it leaves;
    // under the others, STEP as the second prints only its own words, where they print
    const has1 = (n, x) => (lineBits[n - 1] >> IDS.indexOf(x)) & 1;
    const leafAt = new Set(leaves.map((l) => l[0]));
    const pp = (x, y) => { if (!picksPrinted[x][y]) picksPrinted[x][y] = [0, 0, 0, 0, 0]; return picksPrinted[x][y]; };
    const addPills = (x, y, at, more) => {
      if (at[0]) { pp(x, y)[at[0][0]] += 1; pp(x, y)[3] += at[0][1]; pp(x, y)[4] += at[0][2]; }
      if (more) at[1].forEach((k, c) => { pp(x, y)[c] += k; });
    };
    const secondOf = Object.fromEntries(IDS.map((x) => [x, autoSecond(fills, x)]));
    for (const i of placeAt) {
      const n = i + 1, at = pillsAt[i];
      if (!at) continue;
      if (stepWordsAt[i] === 2) addPills("step", "step", at.step, false);
      const y0 = secondOf.step;
      if (y0 && leafAt.has(n) && has1(n, y0)) addPills("step", y0, at[y0], false);
      for (const x of IDS.filter((s) => s !== "step")) {
        if (has1(n, x)) { addPills(x, x, at[x], true); continue; }
        const y = secondOf[x];
        if (y === "step" ? stepWordsAt[i] === 2 : y && has1(n, y)) addPills(x, y, at[y], true);
      }
    }
    // THE LINES AT REST OVER MORE THAN ONE WORD (a joined run's one line, as the record keeps it), and which of them
    // each source reads at every word (a source other than STEP takes such a run only there), some, or none
    let start = 0;
    const firstN = zs.map((sec) => { const f = start; start += (sec.words || []).length; return f; });
    restRec.sections.forEach(([, units], si) => {
      for (const u of units) {
        if (!Array.isArray(u) || !(u[1] > 1)) continue;
        const ns = [];
        for (let e = u[0]; e < u[0] + u[1]; e += 1) if (entries[firstN[si] + e]) ns.push(firstN[si] + e + 1);
        if (ns.length < 2) continue;
        runs.lines += 1;
        runs.words += ns.length;
        for (const x of IDS) {
          const k = ns.filter((n) => has1(n, x)).length;
          runs.by_source[x][k === ns.length ? "every_word" : k ? "some_words" : "no_word"] += 1;
        }
      }
    });

    const labels = placeAt.map((i) => entries[i].label);
    // THE UNITS OF THE SPANS LIST (default-spans-rule-v1), by WORD_N. Every line that lands is proved to be the pick
    // this bake has just read at its place: MACULA's pick, UBS's first pick of the piece the line names by that
    // meaning's id, BDB's first pick by its record and meaning. A line that is not refuses the book
    let spansOut = null;
    if (spansRead) {
      const nOf = new Map(placeAt.map((i) => [entries[i].label, i + 1]));
      const spanLines = spansRead.byBook.get(book) || [];
      for (const r of spanLines) {
        const n = nOf.get(r.p), fp = n ? firstPick[n - 1] : null;
        if (!fp) { refuse(`${book} ${r.p}: the spans list files a line of ${r.source} at a place the zone does not hold`); continue; }
        const ok = r.source === "macula" ? fp.macula
          : r.source === "ubs" ? typeof r.piece === "string" && fp.ubs.get(r.piece) === r.id
            : Array.isArray(r.id) && Array.isArray(fp.bdb) && fp.bdb[0] === r.id[0] && fp.bdb[1] === r.id[1];
        if (!ok) refuse(`${book} ${r.p}: the spans list's line of ${r.source} (${JSON.stringify(r.id)}) is not that source's first pick at the place as the default picks give it`);
      }
      let units = null;
      try { units = unitsOfBook(book, spanLines, nOf); } catch (e) { if (!(e instanceof PinFault)) throw e; refuse(e.message); }
      if (units) {
        spansOut = { rule_id: DEFAULT_SPANS_RULE_ID };
        for (const x of SPAN_SOURCES) {
          spansOut[x] = units[x].units.map((u) => [u.places.map((p) => nOf.get(p)), u.filed.map((p) => nOf.get(p))]);
          const c = spanCount[x];
          c.lines += units[x].lines; c.units += units[x].units.length; c.nested += units[x].nested; c.filed_beside += units[x].filed_beside;
          c.words += units[x].units.reduce((a, u) => a + u.places.length, 0);
          c.filed_with_a_line += units[x].units.filter((u) => u.filed.some((p) => has1(nOf.get(p), x))).length;
        }
      }
    }
    const bookFile = {
      schema_version: "DEFAULT_PICKS_BOOK_V1",
      rule_id: DEFAULT_PICKS_RULE_ID,
      book,
      zone: { entries: entries.length, places: placeAt.length, places_sha256: sha256(Buffer.from(labels.join("\n"), "utf8")) },
      ledger: { file: o.file, sha256: o.sha256, store_read: r2.store_read || null, store_resolved: storeIx.store_version || null },
      bdb_words: bdbWords,
      places,
      ...(spansOut ? { spans: spansOut } : {}),
    };
    const raw = Buffer.from(JSON.stringify(bookFile), "utf8");
    const gz = gzipSync(raw, { level: 9 });
    books.push({ book, work: zone.work || book, gz, raw: raw.length, entries: entries.length, places: placeAt.length, kq, has, fills, restStep, leaves, leafLabels, stepWords, answered });
  }

  // 5 · what must hold across the books
  // a book refused above is not read through, so the list's lines there say nothing more
  const listedBooks = new Set(outputs.map((o) => o.file.replace(/\.jsonl$/, "")));
  const read = new Set(books.map((x) => x.book));
  for (const [id, x] of noRow) if (!listedBooks.has(x.book)) refuse(`the list of picks with no row names ${id}, in a book receipt-v2 does not list`);
    else if (read.has(x.book) && !x.used) refuse(`the list of picks with no row names ${id}, and no pick there names none so`);
  // every place of call 4 is a zone word (STEP'S OWN READING STANDS)
  if (books.length === outputs.length && standsC.met !== standsC.listed) refuse(`call 4 names ${n0(standsC.listed)} places and ${n0(standsC.met)} of them are words of the zones`);
  for (const [i, where] of missing) refuse(`row ${n0(i)} (${rows[i][2]}, rank ${rows[i][1]}) does not stand, once, in the served store under its key with its text${where.length ? `; named at ${where.join(", ")}` : "; no pick read names it"}`);
  const totalPlaces = books.reduce((a, x) => a + x.places, 0);
  if (books.length === outputs.length) {
    const hold = (what, got, want) => { if (got !== want) refuse(`${what}: ${n0(got)} here and receipt-v2 says ${want === undefined ? "nothing" : n0(want)}`); };
    hold("the places", totalPlaces, F2.places);
    hold("the picks", Object.values(figures).reduce((a, x) => a + x.picks, 0), F2.picks);
    hold("the rows of the table", rows.length, F2.rows);
    for (const [s, x] of Object.entries(figures)) {
      const w = B2[s] || {};
      hold(`${s}: its picks`, x.picks, w.picks);
      for (const k of ["first_row_of_its_own_source", "first_row_of_another_source", "with_several_rows", "no_row"]) hold(`${s}: ${k.replace(/_/g, " ")}`, x[k], w[k] || 0);
      for (const k of new Set([...Object.keys(x.no_row_why), ...Object.keys(w).filter((y) => y.startsWith("no_row, ")).map((y) => y.slice(8))])) hold(`${s}: no row, ${k}`, x.no_row_why[k] || 0, w[`no_row, ${k}`] || 0);
    }
    const byM = {};
    for (const r of rows) tally(byM, r[2]);
    for (const m of new Set([...Object.keys(byM), ...Object.keys(F2.rows_by_source || {})])) hold(`the rows of ${m}`, byM[m] || 0, (F2.rows_by_source || {})[m] || 0);
    // every row of the table is named by a pick (the lane numbers a row when a pick first names it)
    const idle = refCount.reduce((a, c) => a + (c ? 0 : 1), 0);
    if (idle) refuse(`${n0(idle)} rows of the table are named by no pick`);
  }
  if (whys.length) throw new Refused(whys);

  // 6 · the index, which the page reads at boot
  const index = {
    schema_version: "DEFAULT_PICKS_INDEX_V1",
    rule_id: DEFAULT_PICKS_RULE_ID,
    generated_by: "tools/bake-default-picks-v1.mjs",
    pin: relative(K3, pinPath).split("\\").join("/"),
    store_version: storeIx.store_version || null,
    sources: SOURCES.map((s) => ({ id: s.id, pill: s.pill, m: s.m })),
    books: Object.fromEntries(books.map((x) => [x.book, {
      file: `${x.book}.bin`, bytes: x.gz.length, sha256: sha256(x.gz), entries: x.entries, places: x.places, kq: x.kq,
      has: x.has, fills: x.fills, rest_step: x.restStep, step_leaves: x.leaves, step_words: x.stepWords,
    }])),
  };
  const indexBytes = Buffer.from(`${JSON.stringify(index)}\n`, "utf8");

  // 7 · the receipt
  const total = { places: totalPlaces, entries: 0, kq: 0, has: Object.fromEntries(IDS.map((s) => [s, 0])), fills: emptyFills(), second_fills: Object.fromEntries(IDS.map((s) => [s, 0])) };
  const seconds = Object.fromEntries(IDS.map((s) => [s, { by_source: {}, none: 0, ties: 0, tied_books: [] }]));
  const restFills = [];
  const perBook = {};
  for (const x of books) {
    total.entries += x.entries;
    total.kq += x.kq;
    const auto = {};
    for (const s of IDS) {
      total.has[s] += x.has[s];
      for (const y of IDS) if (y !== s) total.fills[s][y] += x.fills[s][y];
      const best = autoSecond(x.fills, s);
      auto[s] = best;
      if (!best) seconds[s].none += 1;
      else {
        tally(seconds[s].by_source, best);
        total.second_fills[s] += x.fills[s][best];
        if (tiedSecond(x.fills, s, best)) { seconds[s].ties += 1; seconds[s].tied_books.push(x.book); }
      }
    }
    const slot = { macula: 1, ubs: 2, bdb: 3 }[auto.step];
    x.restFills = 0;
    x.leaves.forEach((leaf, i) => {
      if (!slot || !leaf[slot]) return;
      x.restFills += 1;
      const t = Array.isArray(leaf[slot]) ? `${leaf[slot][1]}${leaf[slot][0] ? `${SENSE_SAYS}${leaf[slot][0]}` : ""}` : leaf[slot];
      restFills.push([x.book, x.leafLabels[i], leaf[0], PILL[auto.step], t]);
    });
    perBook[x.book] = {
      work: x.work, entries: x.entries, places: x.places, kq: x.kq,
      has: x.has, fills: x.fills, second: auto, second_tied: Object.fromEntries(IDS.map((s) => [s, tiedSecond(x.fills, s, auto[s])])),
      step_leaves: x.leaves.length, rest_fills: x.restFills, step_words: x.stepWords.length,
      file: { name: `${x.book}.bin`, bytes: x.gz.length, raw_bytes: x.raw, sha256: sha256(x.gz) },
    };
  }
  const restBooks = books.filter((x) => x.restFills > 0);
  const answeredAll = books.flatMap((x) => x.answered);
  const leavesAll = books.flatMap((x) => x.leaves);
  const receipt = {
    schema_version: "DEFAULT_PICKS_RECEIPT_V1",
    rule_id: DEFAULT_PICKS_RULE_ID,
    generated_by: "tools/bake-default-picks-v1.mjs",
    what: "each source's own picks at every word place of the books receipt-v2 lists (the corpus lane's default picks v2, relay v248), laid on the zones' words by WORD_N and counted by one rule: a pick's words are a line pick where they hold a letter or digit and are not NO DATA YET (a sign alone is no pick for any source); STEP has a line where its pick 1 is a line pick or the zone's place pieces all carry words, and where the line as it rests draws one (not at a pair, or a place call 4 writes with « | », where its own words are never drawn, the pieces do not answer and the record of the resting lines holds no line over the word: step_line_rests_bare); MACULA, UBS and BDB have a line where the word is not ketiv/qere and, for MACULA, its pick is a line pick, for UBS some piece's pick 1 is one, for BDB pick 1's record's highlighted words are one; fills[x][y] counts the places where x has no line and y has one, never a place where STEP's line rests bare; STEP's second fills only the places STEP leaves (no pick); where the page's own line is bare and STEP's pick 1 is a line pick of its reading, the line under STEP prints those words, credited to STEP (step_words). The second source is the page's to work out; the one named here is worked out with every source on",
    pin: index.pin,
    ledger: {
      relays: pin.relays || null,
      from: pin.from || null,
      book_files: outputs.length,
      store_read: r2.store_read || null,
      store_resolved: storeIx.store_version || null,
    },
    shape: {
      book_file: "data/default-picks/<book>.bin: gzip -9 of minified JSON; places[n - 1] for WORD_N n is null at a mark or where no source picks, else [step, macula, ubs, bdb], each 0 where the source has no pick; step [[kind 0 r | 1 v | 2 a, words | 0, a variant's letter], ...]; macula its words, as given; ubs [line | 0, [[piece (from 0, in the ledger's list of the word's pieces), words], ...]], the picks of a piece in its order, numbered from 1 within the piece by the page; bdb [[sense marker, or \"\" for the entry, one-based index into bdb_words | 0], ...]",
      index: "data/default-picks/index.json: sources (id, pill, M ids) and per book file, bytes, sha256, entries, places, kq, has, fills, rest_step (for a first and a second that are not STEP, the places both leave where STEP's line as it rests draws one: STEP fills out last), step_leaves ([n, MACULA's line | 0, UBS's line | 0, [BDB's sense, BDB's words] | 0], one per place STEP leaves that is not ketiv/qere) and step_words ([n, STEP's pick 1 words], one per place that is not ketiv/qere, whose zone place pieces do not answer, where STEP's pick 1 is a line pick of its reading, and not where the corpus lane's call 4 writes STEP's words with « | »: the line under STEP prints them where the page's own line there is bare; and [n, STEP's pick 1 words, 1], one per place where STEP's own reading stands, call 4's category, a pair among them: the line under STEP prints them whatever today's line is, steps_reading_stands); has.step counts the places where the line under STEP as it rests draws a line (step_line_rests_bare); no second source",
    },
    rows: {
      what: "the rows the ledger's one table names, each found once in the served store under its key, with its rank, its source id and its text's sha256; none is followed and none is missing",
      named: rows.length, found_once: foundOnce, missing: 0,
    },
    picks: {
      what: "the ledger's picks by source (STEP's by kind: its reading, its variants, its lexicon's alternatives), each held to receipt-v2: whether the first row a pick names stands under the pick's own source, stands under another's, or is none, with the lane's own why. A pick whose rows are all another source's names a row that says in `also` that the pick's source reads the words there (another_sources_row_that_names_this_source, every one of them); its credit is the pick's source's, never the row's (relay v248, section 3). A pick that names no row keeps its words (section 4)",
      by_source: figures, places_with_no_step_pick: noStepPick, step_by_kind: kinds,
    },
    picks_per_place: perPlace,
    totals: {
      what: "summed over the books: has, the places where each source has a line (for STEP, where its line as it rests draws one: step_line_rests_bare); fills and second_fills, as shape.index counts them; shares, has (own) and second_fills (second) over the places",
      books: books.length, entries: total.entries, places: total.places, kq_words: total.kq,
      has: total.has, fills: total.fills, second_fills: total.second_fills,
      shares: Object.fromEntries(IDS.map((s) => [s, { own: pct(total.has[s], total.places), second: pct(total.second_fills[s], total.places) }])),
    },
    second_source: Object.fromEntries(IDS.map((s) => [s, { ...seconds[s], tied_books: seconds[s].tied_books }])),
    step_leaves: {
      what: "places where STEP has no pick (its pick 1 no line pick, and no place pieces that answer) and the word is not ketiv/qere; the index carries each with the other sources' lines. A place where STEP has a pick and its line as it rests is bare is none of them (step_line_rests_bare): its second does not fill it",
      count: leavesAll.length,
      with_a_line: { macula: leavesAll.filter((l) => l[1]).length, ubs: leavesAll.filter((l) => l[2]).length, bdb: leavesAll.filter((l) => l[3]).length },
      with_no_line: leavesAll.filter((l) => !l[1] && !l[2] && !l[3]).length,
      with_no_line_places: books.flatMap((x) => x.leaves.map((l, i) => [l, x.leafLabels[i]]).filter(([l]) => !l[1] && !l[2] && !l[3]).map(([l, label]) => ({ book: x.book, place: label, n: l[0] }))),
    },
    rest_fills: {
      what: "STEP's leaves its second source (worked out with every source on) fills: the lines the second moves on a first visit",
      count: restFills.length, books: restBooks.length,
      by_book: Object.fromEntries(restBooks.map((x) => [x.book, x.restFills])),
      places: restFills.map(([book, label, n, src, t]) => ({ book, place: label, n, source: src, line: t })),
    },
    step_words: {
      what: "places that are not ketiv/qere, whose zone place pieces do not answer, where STEP's pick 1 is a line pick of its reading (kind r), and that the corpus lane's call 4 (relay v189) does not write with « | »: the index carries each with its words, and the line under STEP prints them, credited to STEP (M4), where the page's own line there is bare (the owner's question 2 of 14 November, recommendation B); a pick naming no row, or naming another source's row, prints so too (relay v248, sections 3 and 4). Which of them are bare is the page's: today's line is worked out on the page. HELD (held_split): where call 4 writes STEP's words with « | », STEP reads one written word as two TAHOT words and its pick 1 is the first of them only, so the index carries no STEP words there and the line keeps today's until the lane says how STEP's line reads (its open question 1); held counts those places that would else be here, listed the places call 4 writes so; where today's line at one of them is bare, the line under STEP draws nothing there (step_line_rests_bare). The places where STEP's own reading stands (call 4's category, steps_reading_stands) are among them too, each whatever its pieces and at a pair as well, with its words marked as standing",
      ...stepWordsC,
      books: books.filter((x) => x.stepWords.length).length,
      by_book: Object.fromEntries(books.filter((x) => x.stepWords.length).map((x) => [x.book, x.stepWords.length])),
    },
    steps_reading_stands: {
      rule_id: STEPS_READING_STANDS_RULE_ID,
      what: "the places of the corpus lane's call 4 (relay v189: data/audit-calls/calls-v1/, held to data/default-picks/PIN.json's held_split_v189), each by the class the bake reads at the zone word: stands where the list's action is steps_words_are_the_line, STEP's words hold no « | » and the zone word is not a pair whose read form is several words (kq.words_read); there the line under STEP is STEP's own pick 1, credited to STEP, whatever today's line is, and the index carries it as [n, words, 1]. Held by class: held_split (« | »: the owner's question 2, put back to the lane), none (the list's action), read_form_of_several_words (v192's read words carry those places). letters_equal: the zone word carries the list's letters; words_equal: at a place that stands, STEP's pick 1 is the list's words byte for byte; were_bare_before: the places that stand where the line under STEP rested bare before (pairs whose record draws no line)",
      ...standsC,
    },
    step_line_rests_bare: {
      what: "places where STEP has a pick (its pick 1 a line pick) and its line as it rests draws nothing: its own words are never drawn at a pair (ketiv/qere: the pair keeps today's line) or at a place call 4 writes with « | » (held), and where the place pieces do not answer, today's line stands there; where the record of the resting lines holds no line over the word, that line is bare. Such a place is not counted in has.step, is no place STEP leaves (its second does not fill it), and counts in no fill of STEP's or by STEP; the other sources' has and fills count it as anywhere else, as the page prints their lines there. Read off the records as they stand (records); the default sources move nothing at these places, so the record's line there is today's whether or not it was read with them laid",
      count: restsBare.places.length, pair: restsBare.pair, held_split: restsBare.held_split,
      places: restsBare.places,
      records: { dir: relative(K3, records).split("\\").join("/") || records, ...recordsRead },
    },
    picks_printed: {
      what: "under each first source, with its second for each book (worked out with every source on), the pills the card prints for the source whose words the line prints: the first's pick 1, and its picks 2..n with words, where it has a line; its second's where the second fills. Under STEP: its pick 1 where its own words print (step_words, where the page's own line is bare: the record of the resting lines draws no line over the word, a record of the page before the default sources were laid, or draws STEP's words as the line draws them under STEP's credit, M4, where no TAHOT row under a key the card asks there is drawn so, which would make the line today's), its picks 2..n said as text and not as pills, and its second's pick 1 at the places STEP leaves; under the others, STEP as the second prints its pick 1, and its picks 2..n as pills, where its own words print. Each pill by the rows its pick names, as the corpus lane names them (its own source's rows that print its words where there are any, else every row under its key that prints them): a row of its own source, another source's row only, or none; how many of them a row they name, standing under a key the card asks at the place (the word's own, or one of its pieces'), prints whole, read as the card reads a pill (a closing stop dropped, case folded, a \"/\" a joint or kept whole, the made spaces closed); and made, the pills no row of the pill's own source that the served store holds under a key the card asks prints whole: the card makes a row of the source's own words for each, credited to it. Made is the least the card makes: where the card's gates (the pointing, the entry, the names) withhold the row that prints a pill, or a ledger's division prints it in parts, the card makes that pill too; those are not judged here. The corpus lane's receipt-v1 counts every pick of v1 by the rows it names (its picks_printed)",
      by_first: Object.fromEntries(IDS.map((x) => [x, Object.fromEntries(Object.entries(picksPrinted[x]).map(([y, t]) => [y, { pills: t[0] + t[1] + t[2], ...Object.fromEntries(PRINTED.map((k, c) => [k, t[c]])) }]))])),
    },
    runs_read_whole: {
      what: "the lines at rest over more than one word (a joined run's one line, as the records of the resting lines keep it), with the words under them, and for each source at how many of those lines it has a line at every word, at some, or at none. A run keeps its joined line at rest only where some word of it has no reading of its own at the place (its place pieces, or STEP's words where STEP's own reading stands; a bridged mark set aside): every other run reads its words one by one, the joined reading a press away (run-reads-its-words-rule-v1, question 8, taken). So these are the runs held so; on the page a source other than STEP takes such a run only where it has a line at every word, and under STEP the run's own line stands",
      run_lines: runs.lines, words: runs.words, by_source: runs.by_source,
    },
    place_reading_answers: {
      what: "places where STEP's pick 1 is no line pick, the word is not ketiv/qere, and the zone's place pieces all carry words: STEP has a line there (the place reading), so nothing is filled",
      count: answeredAll.length,
      places: answeredAll.map(([book, label, n, pieces, mac]) => ({ book, place: label, n, pieces, macula_has_words: !!mac })),
    },
    signs: {
      what: "pick 1s (for UBS, each piece's pick 1) whose words are a sign or a stop alone, by source and text: no pick for the line, printed on the card as given",
      sign_only_pick1: C.sign_only_pick1,
      ubs_no_data_yet_pick1: C.ubs_no_data_yet_pick1,
      ubs_no_data_yet_picks: C.ubs_no_data_yet_picks,
    },
    bdb: { records: recordWords.size, pick1_without_highlight: C.bdb_pick1_without_highlight, picks_without_highlight: C.bdb_picks_without_highlight },
    step: { pick1_not_kind_r: C.step_pick1_not_r, picks_without_words: C.step_picks_without_words, words_empty_string: C.step_words_empty_string, readings_naming_no_row: C.readings_naming_no_row },
    line_picks: {
      what: "each source's line pick and its named rows. For MACULA, UBS and BDB it is the pick that prints the source's line, at every place the source has one (has). For STEP it is its pick 1 wherever that is a line pick, a pair and a place where its line as it rests is bare among them (step_line_rests_bare); the line under STEP prints its words only where today's line is bare (step_words), and today's line, under its own chip, stands elsewhere. Its named rows: none, or a first named row whose source is not the pick's own (M4 for STEP's reading, M19 for its variants and alternatives, M3, M18, M46)",
      ...linePicks,
    },
    lines_holding_a_slash: slashes,
    lines_over_40_characters: long,
    line_feeds: { count: C.line_feeds.length, places: C.line_feeds.map(([book, where, src]) => ({ book, place: where, source: src })) },
    hebrew_in_carried_texts: C.hebrew_in_texts,
    ...(spansRead ? { spans: {
      rule_id: DEFAULT_SPANS_RULE_ID,
      what: "the words each source's line reads, from the corpus lane's spans list (relay v209), laid in each book's file as spans: per source, the units of two or more words its first pick's line reads, each with the words it is filed at, by WORD_N. Every line that lands was proved to be the pick the bake read at its place. filed_with_a_line counts the units some filed place of which has a line of the source, which are the units the page can print; the others are laid and inert",
      pin: { file: `${DEFAULT_SPANS_HOME}/PIN.json`, sha256: sha256(readFileSync(spansPin)), relay: spansRead.pin.relay, list: { file: spansRead.pin.spans.file, bytes: spansRead.pin.spans.bytes, sha256: spansRead.pin.spans.sha256, lines: spansRead.pin.spans.lines } },
      lines_by_class: spansRead.classes,
      by_source: spanCount,
    } } : {}),
    books: perBook,
    index: { file: "index.json", bytes: indexBytes.length, sha256: sha256(indexBytes) },
    sizes: { book_files_bytes: books.reduce((a, x) => a + x.gz.length, 0), book_files_raw_bytes: books.reduce((a, x) => a + x.raw, 0) },
  };
  const receiptBytes = Buffer.from(`${JSON.stringify(receipt, null, 1)}\n`, "utf8");
  return { books, index, indexBytes, receipt, receiptBytes, kept, total, seconds, restFills, figures, kinds, rows, foundOnce, leavesAll };
};

if (startedAs(import.meta.url)) {
  const arg = (n, d = null) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
  const LEDGER = arg("ledger");
  if (!LEDGER) {
    console.log("usage: node tools/bake-default-picks-v1.mjs --ledger <dir holding default-picks-v2/, and spans-v1/ where the tree pins the spans> [--out data/default-picks] [--zones data/zones] [--store data/route-store] [--records data/resting-lines] [--pin data/default-picks/PIN.json] [--receipt data/default-picks-receipt-v1.json] [--receipt-only] [--dry]");
    process.exit(2);
  }
  const OUT = arg("out", join(K3, "data", "default-picks"));
  const ZONES = arg("zones", join(K3, "data", "zones"));
  const STORE = arg("store", join(K3, "data", "route-store"));
  const RECORDS = arg("records", join(K3, RESTING_DIR));
  const PIN = arg("pin", join(K3, "data", "default-picks", "PIN.json"));
  const RECEIPT = arg("receipt", join(K3, "data", "default-picks-receipt-v1.json"));
  const DRY = process.argv.includes("--dry");
  // THE RECEIPT ALONE, from the records of the resting lines as the round's lines step has just read them (round-v1.sh
  // runs the bake so after its lines step): the index and the book files were baked before the records and the lines,
  // which read them, so they are not written here, and where the records read anew would move one of them the bake
  // refuses and writes nothing
  const RECEIPT_ONLY = process.argv.includes("--receipt-only");
  console.log(`\u2014 ${DEFAULT_PICKS_RULE_ID} \u2014`);
  console.log(`LEDGER: ${LEDGER}`);
  try {
    const r = bakeDefaultPicks({ ledger: LEDGER, zones: ZONES, store: STORE, pinPath: PIN, records: RECORDS });
    const { total, seconds, figures: FG, receipt } = r;
    console.log(`  pins: ${PINNED.length} files and ${r.books.length} book files are the bytes the pin and receipt-v2 name; the receipt names the pinned bytes`);
    console.log(`  rows: ${n0(r.rows.length)} named in one table, each found once in store ${r.index.store_version} as named (the ledger was read at ${receipt.ledger.store_read})`);
    console.log(`  picks: ${Object.entries(FG).map(([s, x]) => `${s} ${n0(x.picks)} (own row ${n0(x.first_row_of_its_own_source)}, another source's ${n0(x.first_row_of_another_source)}, none ${n0(x.no_row)})`).join(" · ")} · no STEP pick at ${n0(receipt.picks.places_with_no_step_pick)} places`);
    console.log(`figures ${JSON.stringify({ store_version: r.index.store_version, store_read: receipt.ledger.store_read, rows_named: r.rows.length, found_once: r.foundOnce, picks: Object.values(FG).reduce((a, x) => a + x.picks, 0),
      another_sources_row: Object.values(FG).reduce((a, x) => a + x.first_row_of_another_source, 0), no_row: Object.values(FG).reduce((a, x) => a + x.no_row, 0),
      has: receipt.totals.has, step_leaves: receipt.step_leaves.count, rest_fills: receipt.rest_fills.count, step_words: receipt.step_words.count,
      stands: receipt.steps_reading_stands.by_class.stands, stands_by_class: receipt.steps_reading_stands.by_class, stands_pairs: receipt.steps_reading_stands.stands.pairs, stands_were_bare_before: receipt.steps_reading_stands.stands.were_bare_before,
      step_line_rests_bare: receipt.step_line_rests_bare.count, run_lines: receipt.runs_read_whole.run_lines, run_words: receipt.runs_read_whole.words, index_sha256: receipt.index.sha256 })}`);
    for (const x of r.books) {
      const second = receipt.books[x.book].second.step;
      console.log(`  ok  ${x.book} · ${n0(x.places)} places · STEP ${n0(x.has.step)} · MACULA ${n0(x.has.macula)} · UBS ${n0(x.has.ubs)} · BDB ${n0(x.has.bdb)} · STEP leaves ${n0(x.leaves.length)} (${second ? `${PILL[second]} ${n0(x.restFills)}` : "no second"}) · STEP's words ${n0(x.stepWords.length)} · ${n0(x.gz.length)} bytes`);
    }
    const share = (s) => {
      const by = Object.entries(seconds[s].by_source).sort((a, b) => b[1] - a[1]).map(([y, k]) => `${PILL[y]} in ${k}`).join(", ");
      return `${PILL[s]} ${pct(total.has[s], total.places)} (${n0(total.has[s])}), then +${pct(total.second_fills[s], total.places)} (${n0(total.second_fills[s])}; second ${by || "none"}${seconds[s].none ? `, none in ${seconds[s].none}` : ""}${seconds[s].ties ? `; ${seconds[s].ties} ties` : ""})`;
    };
    console.log(`  all ${r.books.length} · ${n0(total.places)} places · ${n0(total.entries)} entries · ${n0(total.kq)} ketiv/qere words`);
    for (const s of ["step", "macula", "ubs", "bdb"]) console.log(`    ${share(s)}`);
    console.log(`  STEP's leaves ${n0(receipt.step_leaves.count)} (MACULA ${receipt.step_leaves.with_a_line.macula}, UBS ${receipt.step_leaves.with_a_line.ubs}, BDB ${receipt.step_leaves.with_a_line.bdb}, none ${receipt.step_leaves.with_no_line}${receipt.step_leaves.with_no_line_places.length ? `: ${receipt.step_leaves.with_no_line_places.map((x) => `${x.book} ${x.place}`).join(", ")}` : ""}) · rest fills ${n0(receipt.rest_fills.count)} in ${receipt.rest_fills.books} books · the place reading answers at ${receipt.place_reading_answers.count}`);
    if (receipt.rest_fills.count) console.log(`  rest fills by book: ${Object.entries(receipt.rest_fills.by_book).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).map(([b, k]) => `${b} ${k}`).join(", ")}`);
    const SW = receipt.step_words;
    console.log(`  STEP's words where the page's line may be bare: ${n0(SW.count)} places in ${SW.books} books · naming no row ${SW.naming_no_row} · only a mark ${SW.angle_mark_only} · held where call 4 writes STEP's words with « | » ${SW.held_split.held} (of ${SW.held_split.listed} it lists so)`);
    const SR = receipt.steps_reading_stands;
    console.log(`  STEP's own reading stands (call 4): ${n0(SR.by_class.stands)} of ${n0(SR.listed)} places (${n0(SR.stands.plain_words)} words, ${n0(SR.stands.pairs)} pairs; ${n0(SR.stands.were_bare_before)} rested bare before) · held: « | » ${SR.by_class.held_split}, none ${SR.by_class.none}, a read form of several words ${SR.by_class.read_form_of_several_words} · letters equal ${n0(SR.letters_equal)}, words equal ${n0(SR.stands.words_equal)}`);
    const RB = receipt.step_line_rests_bare;
    console.log(`  STEP has a pick and its line as it rests is bare at ${RB.count} places (pairs ${RB.pair}, held where call 4 writes with « | » ${RB.held_split}): not in has.step, no leaf, in no fill of STEP's or by STEP${RB.count ? `; ${RB.places.map((x) => `${x.book} ${x.place}`).join(", ")}` : ""} · records of the resting lines read ${RB.records.read} (${RB.records.of_the_zone_on_disk} of the zone on disk${RB.records.of_another_zone.length ? `, of another zone: ${RB.records.of_another_zone.join(", ")}` : ""})`);
    const PP = receipt.picks_printed.by_first;
    console.log(`  pills the card prints, under each first (made: no row of the pill's own source under a key the card asks prints it whole, so the card makes it): ${IDS.map((x) => `${PILL[x]}: ${Object.entries(PP[x]).map(([y, t]) => `${PILL[y]} ${n0(t.pills)} (made ${n0(t.made)})`).join(", ") || "none"}`).join(" · ")}`);
    const RW = receipt.runs_read_whole;
    console.log(`  lines at rest over more than one word: ${n0(RW.run_lines)} over ${n0(RW.words)} words; read at every word by ${IDS.map((x) => `${PILL[x]} ${n0(RW.by_source[x].every_word)}`).join(", ")}`);
    console.log(`  signs alone (no pick): ${JSON.stringify(receipt.signs.sign_only_pick1)} · NO DATA YET pick 1s ${receipt.signs.ubs_no_data_yet_pick1} (picks ${receipt.signs.ubs_no_data_yet_picks}) · BDB pick 1s with no highlight ${n0(receipt.bdb.pick1_without_highlight)} · line feeds ${receipt.line_feeds.count}`);
    console.log(`  line picks naming no row: ${IDS.map((s) => `${PILL[s]} ${n0(receipt.line_picks[s].naming_no_row)}`).join(", ")} · first row another source's: ${IDS.map((s) => `${PILL[s]} ${n0(receipt.line_picks[s].first_row_another_sources)}`).join(", ")}`);
    console.log(`  book files ${n0(receipt.sizes.book_files_bytes)} bytes gz (${n0(receipt.sizes.book_files_raw_bytes)} raw) · index ${n0(r.indexBytes.length)} bytes · receipt ${n0(r.receiptBytes.length)} bytes`);
    // write: the kept rule, amendment and receipt, the book files, the index, then the receipt; only changed bytes
    const plan = [
      ...r.kept.map((k) => [join(OUT, k.entry.file), k.bytes]),
      ...r.books.map((x) => [join(OUT, `${x.book}.bin`), x.gz]),
      [join(OUT, "index.json"), r.indexBytes],
      [RECEIPT, r.receiptBytes],
    ];
    let moved = 0;
    if (RECEIPT_ONLY) {
      const would = plan.filter(([path, bytes]) => path !== RECEIPT && !(existsSync(path) && readFileSync(path).equals(bytes))).map(([path]) => relative(process.cwd(), path));
      if (would.length) throw new Refused(`--receipt-only: the records of the resting lines as they now stand would move ${would.length} file(s) the records and the lines read (${would.slice(0, 3).join(", ")}${would.length > 3 ? ", ..." : ""}): bake the defaults and read the lines again (round-v1.sh --steps defaults,records,lines)`);
    }
    for (const [path, bytes] of plan) {
      if (RECEIPT_ONLY && path !== RECEIPT) continue;
      const was = existsSync(path) ? readFileSync(path) : null;
      if (was && was.equals(bytes)) continue;
      moved += 1;
      if (DRY) continue;
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, bytes);
    }
    const of = RECEIPT_ONLY ? 1 : plan.length;
    console.log(DRY ? `  --dry: ${moved} of ${of} files would change; nothing written` : moved ? `  wrote ${moved} of ${of} files (${RECEIPT_ONLY ? "the receipt alone: " : `${relative(process.cwd(), OUT) || "."}, `}${relative(process.cwd(), RECEIPT)}) · index sha256 ${sha256Of(r.indexBytes)}` : `  the same as before: nothing written (${of} files)`);
  } catch (e) {
    if (e instanceof Refused || e instanceof PinFault) {
      for (const why of e.whys || [e.message]) console.error(`REFUSED · ${why}`);
      console.error("REFUSED · nothing written");
      process.exit(1);
    }
    throw e;
  }
}
