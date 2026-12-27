#!/usr/bin/env node
// RUN: tree
// GUARDS: default-picks-rule-v1-each-source-prints-its-own-pick-and-the-source-that-fills-most-of-what-it-leaves-is-its-second
// LEDGER: -
// no frame letter. A check reads the bake, the corpus lane's ledger where this
// machine holds it, and the page, and judges them; it is not the ledger for
// one.
//
// THE DEFAULT SOURCES, HELD TO THE LEDGER AND TO THE PAGE (the owner, 14
// November 2026: «can we serve up each of the default toggles now so its not
// just STEP, thats just one option»; «when they select it maybe it notes to
// them its partial and they need to select a secondary other source to fill
// it out and %s then»; «even if its 99.9% TAHOT you could still auto select a
// second source if it fills in the 0.1%»). Four pills on the row, «STEP»
// «MACULA» «UBS» «BDB», one lit at a time; STEP is today's line and rests
// lit; every source carries a second, the one that fills the most of what it
// leaves in the book, or the reader's own; where both leave a word, today's
// line stands. tools/bake-default-picks-v1.mjs lays the corpus lane's picks
// (default picks v2, relay v248: one ledger over the reissued store) on the
// zones; this check never imports its reader, its counter or
// its share function, only its rule id, and hashes with node's own sha256: a
// check that reads the ledger the way the bake reads it proves only that one
// function agrees with itself.
//
// One counting rule, held here as the bake and the page hold it. A pick's
// words are a line pick where they hold a letter or a digit and are not
// «NO DATA YET»: a sign or a stop alone (UBS's «-», MACULA's «?» and «`») is
// no pick for any source. At place n (WORD_N: one-based over every entry,
// marks included, in section order): STEP has a line where its pick 1
// is a line pick, or where the zone's place pieces are all there and each
// carries words, and where its line as it rests draws one; MACULA, UBS and
// BDB have none at a ketiv/qere word; MACULA has one where its pick is a
// line pick; UBS where some piece's pick 1 is one; BDB where its pick 1's
// record's highlighted words are one. fills[x][y] counts the places where x
// has no line and y has one; at a place where STEP's line rests bare no fill
// of STEP's or by STEP counts it, and the other sources' count it as anywhere
// else. A share is printed from its own count, never as a remainder.
//
// THE LINE AS IT RESTS. STEP's own words are never drawn at a pair (but at
// the six where STEP's own reading stands, below) or at a place call 4 holds
// (below); where the place pieces do not answer there,
// today's line stands, and where the page's own record of the resting lines
// (data/resting-lines/<book>.json.gz) holds no line over the word, STEP's
// line as it rests is bare: STEP has no line there, the place is not one
// STEP leaves (its second fills only those), and it counts in no fill of
// STEP's or by STEP; the other sources' has and fills count it as anywhere
// else. The
// record's line there is today's whether or not it was read with the
// defaults laid, since they move nothing there.
//
// THE LINE UNDER STEP (the owner's question 2 of 14 November, recommendation
// B) is today's line wherever that prints words; where today's line is bare
// and STEP has a pick, it is STEP's own pick 1 words, credited to STEP (M4),
// drawn as the page draws a reading's packing (a "/" a joint); STEP's second
// fills only the places STEP leaves, where STEP has no pick at all. The index
// carries STEP's words at every place they may fill (step_words: no pair, the
// zone's pieces do not answer, STEP's pick 1 a line pick of its reading, and
// not a place the corpus lane's call 4, relay v189, writes with « | », where
// the ledger's pick 1 is only the first of two TAHOT words); which of them are
// bare is read off the page. WHERE STEP'S OWN READING STANDS (call 4 of relay
// v189 as the lead landed it on 15 November 2026,
// steps-reading-stands-rule-v1: the index's [n, words, 1]) the line under
// STEP, first or second, is STEP's own pick 1 words under STEP's credit
// whatever today's line is; at the six pairs among those places only under
// STEP's layer, as the page's dfltPairStands draws them, a pair keeping
// today's line under every other source. And a run whose every word has a
// reading of its own at the place, such a place counting as one, reads its
// words under every source (run-reads-its-words-rule-v1, call 3; II Samuel
// 6:10:15-16, «Obed-» from the place's pieces and «Edom» where STEP's
// reading stands, which reads whole with the index refused).
//
// NODE LAWS, over all 39 books:
//   D0  the rule this check guards is the rule the bake declares, and the one
//       the index, every book file and the receipt carry; the index's sources
//       are the plan's fixed table (STEP M4 and M19, MACULA M3, UBS M18, BDB
//       M46)
//   D1  the bake is the ledger: (a) every pinned file and every ledger book
//       file is the bytes named (a file the lane keeps gzipped weighed as what
//       it holds); (b) every place's picks are this check's own parse of the
//       ledger, and a book file holds a place for every entry of its zone;
//       (c) the counts are receipt-v2's: the places, the picks, and for each
//       source (STEP's by kind) its picks, those whose first row is its own
//       source's, another source's or none, by the lane's why, and those
//       naming several rows; the picks that name no row are, one for one, the
//       lane's list of them; and the bake's receipt says the same; (d) every
//       book file is the bytes the index names, and its zone (entries, places
//       and the sha256 of its place labels) is the zone on disk (judged
//       without the ledger too). --ledger naming a folder that does not hold
//       the ledger is a fault
//   D2  every row a pick names stands in the served store, once, under its
//       key, with its rank, its source id and its text's sha256: nothing is
//       followed. A pick whose rows are all another source's names one that
//       says in `also` that the pick's own source reads the words there (the
//       reissued store has one row where two sources say the same words), and
//       STEP's reading's row holds the pick's words. THE CREDIT GOES BY THE
//       PICK'S SOURCE, NEVER BY THE ROW'S (relay v248, section 3): D0 holds
//       the index's M ids, which are what the page credits by
//   D3  the index's counts (has, fills, the places STEP leaves, the places
//       STEP's words may fill, and the places where STEP's own reading
//       stands) are those this check counts from the book files, the zones
//       and the records of the resting lines (where STEP's line rests bare,
//       which the receipt lists too); the second source of every first in
//       every book follows the row's order on a tie, and is the one the
//       receipt names. The places where STEP's reading stands
//       (steps-reading-stands-rule-v1, call 4 of relay v189: [n, words, 1] in
//       step_words, a pair among them) are counted from the pinned list
//       (held_split_v189), the zones and the book files, never from the
//       records: a place of the list whose action makes STEP's words the
//       line, whose words hold no « | », and whose zone word is not a pair
//       whose read form is several words; there STEP's line never rests bare
//   D5  (node) no place STEP leaves is one the zone's place pieces answer, or
//       a pair; the fills at rest are counted, and the record's lines at the
//       places STEP's words may fill (those it draws bare are the words that
//       gain STEP's words at rest) and at the places call 4 holds (those it
//       draws bare stay bare), each counted here; and over every record read
//       with the default sources laid (its read_off.state says so), at every
//       place STEP's words may fill: a line is drawn, and one under STEP's
//       credit that is not today's (no TAHOT row under a key the card asks
//       there is drawn so) is STEP's words as the line draws them (a "/" a
//       joint, a piece that is a sign alone the hidden sign's gap); and beside
//       them, over the same records: at every place a record draws STEP's own
//       words under STEP's credit, each word a maqaf joins to it whose own
//       reading is a sign alone is drawn as the hidden sign's gap under the
//       place's own credit (a run's part that is a sign alone gives way to the
//       gap where another part carries words: II Chronicles 11:11:2 and II
//       Kings 11:18:8 since the default sources were laid, held until 15
//       November only by the gate's S1 on the pages it samples). A record is
//       judged only where its read_off.files names the index being checked by
//       its sha256 (a record of the round's defaults step was read with the
//       index before: it is counted, and not judged); a place where STEP's
//       reading stands is no place STEP's words "may fill", and is D21's
//   D21 (node) at each place where STEP's own reading stands (the index's
//       [n, words, 1]), every record read with this index draws STEP's words
//       as the line draws them, a line of its own under STEP's credit (M4),
//       whatever today's line was; a record read with another index is
//       counted and not judged, and with none judged the law holds with
//       nothing to judge and says so
//   D22 (node) THE LINE AT REST IS STEP'S EASY READING, EVERYWHERE (the
//       owner's ruling: STEP supplies the easy read on the line). Every record
//       read with this index draws, over every word place of the 39 books, a
//       line credited to STEP: the place's own TAHOT pieces, or STEP's own
//       words (M4). The places where it does not are named here, one by one,
//       with why (NOT_STEPS); the store's rows are whole entries since ship
//       45, and a row that leads a line would print a dictionary's whole
//       article under a word
//   D20 (node) the receipt's pills the card prints (picks_printed) are this
//       check's: under each first and its second, each source's pills where
//       its words print (STEP's own words only where they print, read off the
//       records as D5 reads them), and those the card makes, where no row of
//       the pill's own source under a key the card asks (the word's own, its
//       pieces') prints it whole; and, with the ledger, each cell's pills by
//       the rows their picks name (a row of the pill's own source, another
//       source's row only, or none) and those a row they name, under a key
//       the card asks, prints whole (names_*, printed_whole_by_a_row_it_names)
//   D19 (node) the source words the page prints whole: at rest none holds a
//       "/"; under each source none is a text a TAHOT (M4) row prints in that
//       book; and the rows of the whole store that print one of them are the
//       ones measured, listed (two on 14 November 2026; one over the store of
//       ship 45, where UBS's glosses stand in a field of their meaning's row);
//       and no line of a zone's table is one of them with STEP's aligned
//       translation behind it (a line of another source prints its own "/"
//       whole under every switch since ship 45)
//
// PAGE LAWS, on works found from the data, never named here: w1 the smallest
// work (fewest places) holding a place both STEP and its second leave; w2 the
// smallest where STEP has no second; w3 the smallest with a fill at rest at a
// word today's line draws bare; w4 a work on disk the index does not list;
// w5 the smallest where each source other than STEP reads a reading the place
// gives across words in part at a word under a line of its own, outside any
// run drawn whole (the record of the resting lines says which), so that D7
// meets the hold there under every source.
// "Today's line" is read off the page itself, served an index that names no
// source (its sources dropped), so no source is in force and the page draws
// no default layer, while the index's places where STEP's own reading stands
// still give their words a reading of their own, as a run reads them under
// every source (call 3 counts call 4's stands; with the index refused
// II Samuel 6:10:15-16 reads whole, and with it, its words).
//   D4  a first visit: «STEP» alone is pressed, the pills are the index's in
//       its order, the note is hidden, nothing is kept, the second is the one
//       counted here, and the Menu holds none of the four (their row is
//       tabled since ship 24, data/tabled-v1.json) and no chooser
//   (The page model: a word of a unit held apart rests on STEP's own words where today's line is bare, and a sign
//   alone beside STEP's own words is the hidden sign's gap, as the page draws both; first met at Daniel, 21 November
//   2026, when the landings of ship 11c made Daniel the smallest work with a fill on a bare word.)
//   D5  at rest every line is today's, byte for byte, except exactly at the
//       places STEP leaves that its second fills, at the places today's line
//       draws bare where STEP's words may fill, and at the places where STEP's
//       own reading stands, a pair among them: there the second's line under
//       the second's chip, or STEP's words under STEP's, and its card pressed
//       on it
//   D6  each pill, pressed on the row, leaves one lit; the choice is kept on
//       the device and a reload rests on STEP all the same (no kept choice is
//       read at rest, ship 32), ?default= is not kept; the note
//       shows by its rule, its shares are this check's of the index's counts,
//       and it says only what is true of the line as drawn (STEP's: what its
//       layer is, the line as it rests, STEP's own words where its reading
//       stands counted where the book has any, then the share where STEP has
//       its own reading and that line stands; a source STEP fills out is
//       filled out by STEP, named, and under another second STEP fills out
//       last, its share of what both leave said by the index's rest_step:
//       the owner, 16 November 2026); a lit pill pressed again does what the
//       plan says
//   D7  under each source, every line of w1-w3 and w5 is the model: a pair keeps
//       today's line, a joined run keeps its line unless the source reads
//       every word of it (a joined run: one today's lines still draw whole,
//       some word of it having no reading of its own at the place; a run
//       whose every word has one, its place pieces or a place where STEP's
//       own reading stands, reads its words, each word's line today's,
//       run-reads-its-words-rule-v1, call 3 of relay v189 as the lead landed
//       it, and today's lines drawing such a run whole is a fault), a word of
//       a reading the place gives across words
//       («Beth-» «-lehem», «Tubal-» «Cain»: a reading ending with a hyphen
//       goes on in the next word) keeps its line unless one source has a line
//       at every word of it (STEP's words beside a word its own place pieces
//       read count as read at every word, the page's dfltAcross), else the
//       source's line, else the second's (STEP
//       as a second is the line under STEP: today's line, or STEP's words
//       where today's is bare or where STEP's own reading stands), else
//       today's line; and a unit the source reads
//       at every word of it (the words of a reading the place gives across
//       words, or of one entry across words, the lattice's headword the same
//       at each and its letters running across their boundary, its line at
//       each from one and the same pick) prints once where its words stand in
//       one run of the page: one part over all its words, the run's only part
//       where it is the whole run (the completeness critic of 15 November
//       2026: BDB's «Bethel · sense 1» under both words of Amos 3:14:10-11);
//       where they stand apart each keeps today's line. A unit the book's
//       file gives from the source's own data (spans, default-spans-rule-v1:
//       the words its first pick's line reads) is that unit before these
//       marks are asked: its words take its one line, read where it is
//       filed, and a line filed beside the words it reads is not printed
//       where it is filed (tools/check-default-spans-v1.mjs holds the spans
//       themselves and reads every book)
//   D8  the second can be changed: the lines that move are the model's, the
//       note follows, the choice is kept for that source, reset brings auto
//   D9  a ruling outranks a source, across switching, across joined words
//       out and back, and back on STEP
//   D10 reset from a source with a chosen second and a ruling: STEP with its
//       auto second, every line the record's
//   D11 back on STEP after each source is the first paint: every line, and
//       the first five cards
//   D12 the card answers as the line under each source, on the first twenty
//       words (a pill that took the pointers resolving to it read as the line
//       prints it, the pointer beside the reading on the pill alone:
//       lineOfPill, pointer-one-pill-rule-v1, question 12 of relay v189); at
//       rest the card's line of the place's pieces names whose
//       pieces they are («here STEP reads » where they are TAHOT's, «here
//       MACULA reads » where they are MACULA's: every place of w1-w3 whose
//       pieces are MACULA's alone, found in the zone, is opened for it), and
//       the BSB's line stays
//   D13 a source's picks 2..n stand on the card in the ledger's order, UBS's
//       numbered in each piece, a variant's letter as given; STEP's after its
//       pieces' line where the pieces are TAHOT's, else on its own line (the
//       sample holds every place whose pieces are MACULA's alone and the
//       first with no pieces that answer, where STEP has picks 2..n)
//   D14 w4: no pills, no note, no book file asked, its lines the record's
//   D15 the index is asked once, at boot; the book file not at rest, once at
//       the first card, at load under ?default=, never for a source only kept
//       on the device (no kept choice is read at rest, ship 32); refused, every line is
//       the line as it rests (the layer under STEP), the note says it could
//       not be fetched, nothing throws
//   D16 no page error anywhere, and every reading came to rest
//   D17 under «oldest first» no pill is lit and the line is today's; a pill
//       pressed puts the line back on «the source here»
//   D18 a source switched off: its pill cannot be pressed, the second is found
//       again among the sources on, no chip names it
//   D19 (page) at rest no line prints a "/" that today's line does not
//
// THE FAULT HARNESS (--self-test): each law is run again on a fault and must
// go red, said "  ok  Hn the law went red as it should". Node side, on copies
// held in memory: H1 one STEP pick's words changed (D1), H2 one line left off the
// lane's list of the picks with no row (D1 c), H16 one row's `also` emptied
// (D2), H17 a record whose line at one place is a whole entry of BDB's (D22), H3 one row's sha16 flipped (D2), H4 one tie broken
// the other way (D3), H5 a sign alone and BDB's picks with no words counted
// as lines, and that fault only (D3), H13 an index whose has.step counts the
// places where STEP's line rests bare (D3), H14 a record whose hidden sign's
// gap beside STEP's words is written back as the sign, as the page drew it
// before STEP's words stood there (D5's node law beside them), H15 a receipt
// one of whose named-row cells is off by one (D20, with the ledger). Page
// side: H6 the left share printed
// as a remainder (D6, on the page's own notes; under --node not judged
// here). Through p.route,
// never touching the disk: H7 one MACULA pick changed in a served book file
// (D7 red at exactly that place), H8 the book file refused (D15 stays green),
// H9 an index with other fills (D4), H10 a source kept before a "first visit"
// (D4, and the state the resting lines record, read by linesInPage, is one
// bake-resting-lines-v1's own refusal, defaultsNotAtRest, refuses). On the
// cards of w1 at rest, read as they are and again with a fault: H11 the line
// of the pieces naming STEP at the places whose pieces are MACULA's alone
// (D12), H12 STEP's picks 2..n dropped from its own line at the places D13
// samples so (D13).
//
// Without --ledger, D1 (but d) and D2 say "not judged here"; with --ledger
// naming a folder that does not hold every pinned file, they fail. --node
// judges the node laws only (the round runs it so, after the bake). Nothing
// printed holds Hebrew: a text from a source is printed with any Hebrew as
// U+ codes.
//
// Run: node tools/check-default-picks-v1.mjs [--ledger <dir holding default-picks-v2/>] [--node] [--self-test]
import { allSources } from "./all-sources-v1.mjs";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";
import { zonesOnDisk } from "./zones-on-disk-v1.mjs";
import { linesOnPage, readRecord, recordPath } from "./resting-lines-v1.mjs";
import { DEFAULT_PICKS_RULE_ID } from "./bake-default-picks-v1.mjs";
import { defaultsNotAtRest } from "./bake-resting-lines-v1.mjs";
import { factsOf, routePrinted, signsOff, restDrawn, signOnly, SIGN_GAP } from "./gloss-store-v1.mjs";
import { lineOfPill } from "./card-readings-v1.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const K3 = join(HERE, "..");
const DP = join(K3, "data", "default-picks");
const arg = (n, d = null) => { const i = process.argv.indexOf(`--${n}`); return i > 0 && process.argv[i + 1] && !process.argv[i + 1].startsWith("--") ? process.argv[i + 1] : d; };
const LEDGER = arg("ledger");
// --ledger given at all: a folder that does not hold the ledger is then a fault, not a machine without it
const LEDGER_ASKED = process.argv.includes("--ledger");
const NODE_ONLY = process.argv.includes("--node");
const SELF_TEST = process.argv.includes("--self-test");

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const side = (n, d) => console.log(`  --  ${n}${d ? "  ·  " + d : ""}`);
const first = (list, k = 3) => list.slice(0, k).join(" | ");
// a text from a source, printed with any Hebrew as its U+ codes
const plain = (t) => String(t).replace(/[\u0590-\u05FF\uFB1D-\uFB4F]/gu, (c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`);
const said = (t, k = 48) => `«${plain(String(t).length > k ? `${String(t).slice(0, k)}…` : t)}»`;
const n0 = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/gu, ",");
const sha256 = (b) => createHash("sha256").update(b).digest("hex");
const readGz = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8"));
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- the rule's own words, held here ----------------------------------------------------------------------------
const NO_DATA_YET = "NO DATA YET";
const THE_ENTRY = "the entry";
const POINT = /^point\d+:([^.:\s]+)\.$/u;
const SENSE_SAYS = " · sense ";
const SLOT = { step: 0, macula: 1, ubs: 2, bdb: 3 };   // the book file's slots, DEFAULT_PICKS_BOOK_V1
const KIND_OF = { r: 0, v: 1, a: 2 };
const hasText = (s) => typeof s === "string" && s.length > 0;
const wordy = (s) => typeof s === "string" && /[\p{L}\p{N}]/u.test(s);
// a pick's words that are a line pick, for every source: a letter or a digit, and not «NO DATA YET»
const linePick = (t) => wordy(t) && t !== NO_DATA_YET;
// the pills and the M ids each credits, as the plan's table fixes them (§1, §2.4): never read from the index judged
const FIXED_SOURCES = [
  { id: "step", pill: "STEP", m: { r: "M4", v: "M19", a: "M19" } },
  { id: "macula", pill: "MACULA", m: "M3" },
  { id: "ubs", pill: "UBS", m: "M18" },
  { id: "bdb", pill: "BDB", m: "M46" },
];
// the ledger's sources as receipt-v2 counts them, STEP's by kind, and the M whose row is each one's own
const LEDGER_SOURCES = { step_r: "M4", step_v: "M19", step_a: "M19", macula: "M3", ubs: "M18", bdb: "M46" };
// a share as the note prints it: 0, all, under a tenth, over 99.9, else floored to one decimal
const pct = (c, all) => {
  if (!all || !c || c <= 0) return "0%";
  if (c >= all) return "100%";
  if (c * 1000 < all) return "<0.1%";
  if (c * 1000 >= 999 * all) return ">99.9%";
  return `${(Math.floor((1000 * c) / all) / 10).toFixed(1)}%`;
};
// the text the page draws for a source's own words: whole (the source words of spanJoin), a closing stop dropped,
// and read off the page with no space left at its end (BDB's «there is, are. . .»)
const drawn = (t) => String(t).trim().replace(/\.$/u, "").trim();
// the text the page draws for STEP's own words: a reading's packing, each "/" a joint (spanJoin), as the place
// reading's pieces are drawn, a closing stop dropped
const packed = (t) => String(t).split("/").map((x) => x.trim()).filter(Boolean).join(" + ").replace(/\.$/u, "");
// STEP's words as the line draws them at rest: their packing under the signs switch at rest (restDrawn, which S1 of
// check-same-product-v1 holds too): since 7 December 2026 the signs as STEP printed them, «<on> + thousands + his»;
// until then a piece that is a sign alone, beside pieces that carry words, was the hidden sign's gap
const drawnStep = (t) => restDrawn(packed(t));
// a line read off the page that draws no words: none, or only the hidden sign's gap
const blank = (t) => !String(t || "").replace(/\u200b/gu, "").trim();
// a line and a pill read alike: a "/" and a "+" both a joint, a closing stop dropped
const fold = (t) => String(t || "").replace(/\s*[/+]\s*/gu, " + ").replace(/\s+/gu, " ").trim().replace(/\.$/u, "");

// ---- what is on the disk ----------------------------------------------------------------------------------------
const INDEX_PATH = join(DP, "index.json");
if (!existsSync(INDEX_PATH)) { console.log("SKIPPED — no data/default-picks/index.json: the default picks are not baked on this tree (tools/bake-default-picks-v1.mjs)"); process.exit(3); }
const INDEX_BYTES = readFileSync(INDEX_PATH);
const IX = JSON.parse(INDEX_BYTES.toString("utf8"));
const PIN = readJson(join(DP, "PIN.json"));
const RECEIPT_PATH = join(K3, "data", "default-picks-receipt-v1.json");
const RECEIPT = existsSync(RECEIPT_PATH) ? readJson(RECEIPT_PATH) : null;
const IDS = (IX.sources || []).map((s) => s.id);
const PILL = Object.fromEntries((IX.sources || []).map((s) => [s.id, s.pill]));
const MOF = (id, kind = "r") => { const s = (IX.sources || []).find((x) => x.id === id); return !s ? null : typeof s.m === "string" ? s.m : s.m[kind]; };
const BOOKS = Object.keys(IX.books || {});
const zoneRead = (b) => readGz(join(K3, "data", "zones", `${b}.bin`));
const bookFileOf = new Map();
const bookRead = (b) => { if (!bookFileOf.has(b)) bookFileOf.set(b, readGz(join(DP, IX.books[b].file))); return bookFileOf.get(b); };
console.log(`— ${DEFAULT_PICKS_RULE_ID} —`);
console.log(`${BOOKS.length} books in the index · sources ${IDS.map((s) => PILL[s]).join(", ")} · ledger ${LEDGER || "not on this machine"}${NODE_ONLY ? " · node laws only" : ""}${SELF_TEST ? " · the fault harness" : ""}`);

// ---- the counting rule, over a zone and a book file -------------------------------------------------------------
const pgAnswers = (w) => Array.isArray(w.pg) && w.pg.length > 0 && w.pg.every((x) => String((x && x.g) || "").trim() !== "");
/** A zone's words with their place: n (WORD_N), the section i, the entry e within it, the label the ledger names
 *  (section label and the word's number among the section's words that are not marks), whether it is a pair word,
 *  whether its place pieces answer, and its keys. Kept per book, the zone itself let go. */
const placesOf = (zone) => {
  const out = [];
  let n = 0;
  (zone.sections || []).forEach((sec, i) => {
    let k = 0;
    (sec.words || []).forEach((w, e) => {
      n += 1;
      const mark = !!(w && w.mark);
      out.push({ n, i, e, mark, label: mark ? null : `${sec.label}:${++k}`, k: mark ? 0 : k, kq: !!(w && w.kq), kqSeveral: !!(w && w.kq && Number(w.kq.words_read) > 1), pgA: !mark && pgAnswers(w),
        // a word that carries the pieces of STEP's reader (pgv beside pg): its line is theirs, whatever STEP's aligned translation reads there (step-reader-rule-v1)
        served: !mark && Array.isArray(w.pgv),
        // whose the place's pieces are, by the lattice's witness on each (tahot, macula)
        pgS: mark || !Array.isArray(w.pg) ? [] : [...new Set(w.pg.map((x) => x && x.s).filter(Boolean))],
        // whether the place's reading, as its pieces print it, ends with a hyphen: it goes on in the next word, a
        // reading the place gives across words (TAHOT's «from/ Beth-» «-lehem», «Tubal-» «Cain»), held together on
        // the line (acrossOf)
        endsHalf: !mark && pgAnswers(w) && /-$/u.test(String(w.pg[w.pg.length - 1].g).trim()),
        // whether a maqaf joins the word to the next (the scribes' joiner: the two stand in one run, read word by word
        // where no line is drawn over all of it), and the place's own reading where every piece of it is a sign alone
        // (D5's node law beside STEP's words), else null
        jn: !!(w && w.presentation_join && w.presentation_join.join_next_without_separator),
        signAlone: !mark && pgAnswers(w) && w.pg.every((x) => signOnly(String(x.g))) ? w.pg.map((x) => String(x.g).trim()).join(" + ") : null,
        keys: mark ? [] : [w.k, ...(Array.isArray(w.pg) ? w.pg.map((x) => x && x.k) : [])].filter(Boolean) });
    });
  });
  return out;
};
const slimOf = new Map();
/** A book's places, its work's name and the texts of its baked table, read once. */
const slim = (b) => {
  if (!slimOf.has(b)) { const z = zoneRead(b); slimOf.set(b, { places: placesOf(z), work: z.work || b, gloss: Object.entries(z.gloss || {}).filter(([, v]) => typeof v === "string" && v.includes("/")).map(([k, v]) => ({ v, by: ((z.gloss_m || {})[k] || {}).by || [] })), sections: (z.sections || []).map((s) => ({ label: String(s.label), words: (s.words || []).length })) }); }
  return slimOf.get(b);
};
/** A source's line at a place, as the rule reads it from the book file: true for STEP (whose words the line prints
 *  only where today's line is bare, step_words), the text for the others, null where it has none. `any` is the fault
 *  H5, and only it: a sign alone and BDB's picks with no words counted as lines; a pair word is still no line. */
const lineAt = (bf, p, src, any = false, pairs = true) => {
  const at = bf.places[p.n - 1];
  const ok = (t) => (any ? hasText(t) : linePick(t));
  if (src === "step") { const s = at && at[0]; return (Array.isArray(s) && s.length && ok(s[0][1])) || p.pgA ? true : null; }
  if ((p.kq && pairs) || !at) return null;
  const slot = at[SLOT[src]];
  if (!slot) return null;
  if (src === "macula") return ok(slot) ? slot : null;
  if (src === "ubs") {
    const seen = new Set(), parts = [];
    for (const [piece, words] of slot[1] || []) {
      if (seen.has(piece)) continue;
      seen.add(piece);
      if (ok(words)) parts.push(words);
    }
    return parts.length ? parts.join(" + ") : null;
  }
  if (src === "bdb") {
    const [sense, w] = slot[0] || [];
    const words = w ? bf.bdb_words[w - 1] : null;
    if (!hasText(words)) return any ? "" : null;
    if (!ok(words)) return null;
    return sense !== "" ? `${words}${SENSE_SAYS}${sense}` : words;
  }
  return null;
};
/** The places the corpus lane's call 4 (relay v189) writes STEP's words with « | »: STEP reads the written word as two
 *  TAHOT words and the ledger's pick 1 is the first only. Read here from the copy kept in the tree, held to its pin. */
const SPLIT_HELD = (() => {
  const e = PIN.held_split_v189;
  const p = e && typeof e.file === "string" ? join(DP, e.file) : null;
  if (!p || !existsSync(p)) return { set: new Set(), fault: "the pin names no kept copy of call 4 (held_split_v189), or it is not here" };
  const bytes = readFileSync(p);
  const lines = bytes.toString("utf8").split("\n").filter(Boolean);
  if (bytes.length !== e.bytes || sha256(bytes) !== e.sha256 || lines.length !== e.lines) return { set: new Set(), fault: `${e.file}: ${bytes.length} bytes, ${lines.length} lines, sha ${sha256(bytes).slice(0, 12)}, not its pin's` };
  return { set: new Set(lines.map((l) => JSON.parse(l)).filter((d) => typeof d.steps_words === "string" && d.steps_words.includes(" | ")).map((d) => `${d.book} ${d.p}`)), fault: null };
})();
/** The places where STEP's own reading stands (steps-reading-stands-rule-v1): the places of the same pinned copy of
 *  call 4 whose action makes STEP's words the line and whose words hold no « | », by "<book> <place>"; a pair whose
 *  read form is several words among them is v192's and is left out where the place is read (standsAt). */
const STANDS_ACTION = "steps_words_are_the_line";
const STANDS = (() => {
  const e = PIN.held_split_v189;
  const p = e && typeof e.file === "string" ? join(DP, e.file) : null;
  if (!p || !existsSync(p)) return new Map();
  return new Map(readFileSync(p, "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l))
    .filter((d) => d.action === STANDS_ACTION && typeof d.steps_words === "string" && !d.steps_words.includes(" | ")).map((d) => [`${d.book} ${d.p}`, d.steps_words]));
})();
/** STEP's own words where its reading stands, as the book file holds its pick 1 (kind r, credited M4); else null. */
const standsAt = (bf, p, b) => {
  if (p.mark || p.kqSeveral || !STANDS.has(`${b} ${p.label}`)) return null;
  const s = (bf.places[p.n - 1] || [])[SLOT.step];
  return Array.isArray(s) && s.length && s[0][0] === KIND_OF.r && hasText(s[0][1]) ? s[0][1] : null;
};
/** STEP's own words at a place where they may fill the line: no pair, the zone's pieces do not answer, STEP's pick 1
 *  is a line pick of its reading (kind r, credited M4), call 4 does not write the place with « | », and STEP's reading
 *  does not stand there (standsAt); else null. */
const stepWordsAt = (bf, p, b) => {
  if (p.mark || p.kq || p.pgA || SPLIT_HELD.set.has(`${b} ${p.label}`) || standsAt(bf, p, b) !== null) return null;
  const s = (bf.places[p.n - 1] || [])[SLOT.step];
  return Array.isArray(s) && s.length && s[0][0] === KIND_OF.r && linePick(s[0][1]) ? s[0][1] : null;
};
/** The page's own record of the line at rest for a work (data/resting-lines/<work>.json.gz), read once. */
const RECORDS = new Map();
const recordOf = (b) => { if (!RECORDS.has(b)) RECORDS.set(b, readRecord(recordPath(K3, b))); return RECORDS.get(b); };
/** Whether STEP has a pick at a place and its line as it rests is bare there: a pair, or a place call 4 holds, whose
 *  pieces do not answer, STEP's pick 1 a line pick, and no line of the record over the word. null where the work has
 *  no record, so it cannot be told. */
const restsBareAt = (bf, p, b) => {
  if (p.mark || p.pgA || !(p.kq || SPLIT_HELD.set.has(`${b} ${p.label}`)) || standsAt(bf, p, b) !== null) return false;
  const s = (bf.places[p.n - 1] || [])[SLOT.step];
  if (!(Array.isArray(s) && s.length && linePick(s[0][1]))) return false;
  const rec = recordOf(b);
  if (!rec || !Array.isArray(rec.sections) || !rec.sections[p.i]) return null;
  return !(rec.sections[p.i][1] || []).some((u) => Array.isArray(u) && p.e >= u[0] && p.e < u[0] + u[1]);
};
/** The counts the index carries for a book, made here from the zone, the book file and the record of its resting
 *  lines; with the places STEP's line rests bare at, and those it cannot tell for want of a record. */
const countBook = (within, bf, any = false, b = bf.book) => {
  const has = Object.fromEntries(IDS.map((s) => [s, 0]));
  const fills = Object.fromEntries(IDS.map((x) => [x, Object.fromEntries(IDS.filter((y) => y !== x).map((y) => [y, 0]))]));
  const leaves = [], words = [], bare = [], unknown = [];
  let places = 0, kq = 0, entries = 0;
  for (const p of within) {
    entries += 1;
    if (p.mark) continue;
    places += 1;
    if (p.kq) kq += 1;
    const line = Object.fromEntries(IDS.map((s) => [s, lineAt(bf, p, s, any) !== null]));
    const rests = restsBareAt(bf, p, b);
    if (rests === null) unknown.push(p.label);
    if (rests) { bare.push(p.label); line.step = false; }
    for (const x of IDS) {
      if (line[x]) { has[x] += 1; continue; }
      // where STEP's line rests bare its second fills nothing: it fills the places STEP leaves, and only them
      if (x === "step" && rests) continue;
      for (const y of IDS) if (y !== x && line[y]) fills[x][y] += 1;
    }
    if (!line.step && !rests && !p.kq) {
      const at = bf.places[p.n - 1];
      const b0 = at && at[SLOT.bdb] ? at[SLOT.bdb][0] : null;
      const bw = b0 && b0[1] ? bf.bdb_words[b0[1] - 1] : null;
      leaves.push([p.n, lineAt(bf, p, "macula") || 0, lineAt(bf, p, "ubs") || 0, line.bdb && hasText(bw) ? [b0[0], bw] : 0]);
    }
    const sd = standsAt(bf, p, b), sw = sd === null ? stepWordsAt(bf, p, b) : null;
    if (sd !== null) words.push([p.n, sd, 1]);
    else if (sw !== null) words.push([p.n, sw]);
  }
  return { entries, places, kq, has, fills, step_leaves: leaves, step_words: words, bare, unknown };
};
/** The second source: of the other sources on, the one that fills most of what x leaves, a tie to the earlier in
 *  `order`; none where every fill is 0. */
const autoSecond = (fills, x, on = IDS, order = IDS) => {
  let best = null;
  for (const y of order) if (y !== x && on.includes(y) && fills[x][y] > 0 && (best === null || fills[x][y] > fills[x][best])) best = y;
  return best;
};
const tied = (fills, x, best) => !!best && IDS.some((y) => y !== x && y !== best && fills[x][y] === fills[x][best]);
// a leaf's line for a source, as the index carries it
const leafLine = (leaf, src) => {
  if (!leaf) return null;
  if (src === "macula") return hasText(leaf[1]) ? leaf[1] : null;
  if (src === "ubs") return hasText(leaf[2]) ? leaf[2] : null;
  if (src === "bdb") { const b = leaf[3]; return Array.isArray(b) && hasText(b[1]) ? (b[0] !== "" ? `${b[1]}${SENSE_SAYS}${b[0]}` : b[1]) : null; }
  return null;
};
/** The note's sentences, each share from its own count, said only of the line as drawn (the lead's rule of 14
 *  November 2026): STEP's layer is the line as it rests, so STEP's note says what that layer is and then the share
 *  where STEP has its own reading and that line stands (has.step, which leaves out a held place or a pair whose line
 *  rests bare); a source filled out by STEP is filled out by STEP, named, and under a second other than STEP, STEP
 *  fills out last, its share of what both leave the index's rest_step (the owner, 16 November 2026: the note said «the
 *  line as it rests» and «today's line» for what is STEP's line, and the reader saw no STEP in it);
 *  `left` prints the share today's line keeps (the fault H6 prints it as a remainder). `macula` is the number of the
 *  book's words whose place pieces are MACULA's alone, which STEP's layer names. `stands` is the number of the book's
 *  places where STEP's own reading stands (the index's [n, words, 1], which D3 holds to this check's own count): STEP's
 *  layer names them, its own words there whatever today's line is, and says «only where today's line was bare» only
 *  in a book with none (steps-reading-stands-rule-v1, ship 5: the STEP pill's words drop «only» where they stand). */
const AS_IT_RESTS = "the line as it rests";
const upFirst = (t) => `${t[0].toUpperCase()}${t.slice(1)}`;
const stepLayerSay = (macula, stands = 0) => `${AS_IT_RESTS}: ${macula ? `the place’s own reading (TAHOT’s, and MACULA’s at ${n0(macula)} word${macula === 1 ? "" : "s"})` : "TAHOT’s reading at the place"}, ${stands ? `STEP’s own words where STEP spells or parts the word otherwise (${n0(stands)} word${stands === 1 ? "" : "s"}) and where today’s line was bare` : "STEP’s own words only where today’s line was bare"}, and elsewhere today’s line, whose chip names its own source`;
const maculaPiecesIn = (b) => slim(b).places.filter((p) => same(p.pgS, ["macula"])).length;
// (read once the index's stands are, STANDS_IX below)
const standsIn = (b) => (STANDS_IX.get(b) || new Map()).size;
const leftOwn = (c, b, hx, N) => (c > 0 ? pct(c, N) : null);
const noteSay = ({ first, second, auto, counts, work, left = leftOwn, macula = 0, stands = 0 }) => {
  const N = counts.places, hx = counts.has[first];
  const X = PILL[first];
  const b = second ? counts.fills[first][second] : 0;
  const c = N - hx - b, l = left(c, b, hx, N);
  const chosen = second === auto ? ", chosen for this book." : ".";
  if (first === "step") {
    const s = `${upFirst(stepLayerSay(macula, stands))}.`;
    if (hx >= N) return `${s} STEP has its own reading, and this line stands, at every word of ${work}.`;
    let t = `${s} STEP has its own reading, and this line stands, at ${pct(hx, N)} of ${work}.`;
    // a second fills only where STEP has none; the rest said of the line as drawn: where STEP's line rests bare it
    // may still have a pick, held, or at a pair
    if (second) t += ` Where STEP has none, ${PILL[second]} fills out ${pct(b, N)}${chosen}`;
    if (l) t += ` Today’s line stands at the other ${l}.`;
    return t;
  }
  if (hx >= N) return `${X} reads every word of ${work}.`;
  // STEP named, and STEP fills out last (the owner, 16 November 2026): a second other than STEP is followed by STEP's
  // share of what both leave (the index's rest_step), and today's line is said only of what is left after it
  const rs = second && second !== "step" ? Number(((counts.rest_step || {})[first] || {})[second]) || 0 : 0;
  const lr = rs ? left(c - rs, b + rs, hx, N) : l;
  let s = `${X} is partial: its own reading at ${pct(hx, N)} of ${work}.`;
  if (second) s += ` ${PILL[second]} fills out ${pct(b, N)}${second === auto ? ", chosen for this book" : ""}${rs ? `, then STEP ${pct(rs, N)}` : ""}.`;
  else s += " No other source reads the rest.";
  if (lr) s += ` Today’s line stands at the other ${lr}.`;
  return s;
};
// the fault H6: the share today's line keeps, printed as what the two shares before it leave of a hundred
const leftRemainder = (c, b, hx, N) => {
  const fl = (x) => (x >= N ? 100 : Math.floor((1000 * x) / N) / 10);
  const r = Math.round((100 - fl(hx) - fl(b)) * 10) / 10;
  return r > 0 ? `${r.toFixed(1)}%` : null;
};
// the chooser's buttons: every other source, with what it would fill; none where no other source fills anything
const chooserSays = (first, second, counts, on = IDS) => (IDS.some((y) => y !== first && counts.fills[first][y] > 0) ? IDS.filter((y) => y !== first).map((y) => ({
  y, text: `${PILL[y]} ${pct(counts.fills[first][y], counts.places)}`, pressed: y === second, disabled: !counts.fills[first][y] || !on.includes(y),
})) : []);

// ---- the ledger, parsed here ------------------------------------------------------------------------------------
const PINNED = ["rule", "rule_amendment", "receipt", "rows", "picks_with_no_row"];
const ledgerFile = (rel) => join(LEDGER, rel);
// the ledger is here only where the folder --ledger names holds every pinned file; --ledger naming a folder that
// does not, or naming none, is a fault said under D1 and D2, never a machine without the ledger
const ledgerLacks = LEDGER ? PINNED.filter((k) => !PIN[k] || !existsSync(ledgerFile(PIN[k].file))).map((k) => (PIN[k] ? PIN[k].file : k)) : [];
const ledgerHere = !!LEDGER && !ledgerLacks.length;
const ledgerFault = LEDGER_ASKED && !ledgerHere
  ? (LEDGER ? `--ledger names ${LEDGER}, which holds no ${ledgerLacks.slice(0, 3).join(", ")}${ledgerLacks.length > 3 ? ` and ${ledgerLacks.length - 3} more` : ""}` : "--ledger names no folder")
  : null;
// a file the lane keeps gzipped is read, and weighed, as what it holds
const heldBytes = (p) => (p.endsWith(".gz") ? gunzipSync(readFileSync(p)) : readFileSync(p));
const linesOfFile = (p) => heldBytes(p).toString("utf8").split("\n").filter((l) => l.length).map((l) => JSON.parse(l));
let R2 = null, NO_ROW = [];
if (ledgerHere) {
  R2 = JSON.parse(readFileSync(ledgerFile(PIN.receipt.file), "utf8"));
  NO_ROW = linesOfFile(ledgerFile(PIN.picks_with_no_row.file));
}
const senseOf = (x) => (x[2] === THE_ENTRY ? "" : (POINT.exec(String(x[2])) || [])[1]);
/** A book's places as this check reads the ledger: the slots each book-file place must hold, the rows each pill's pick
 *  names (D20), and every pick by the ledger's source (STEP's by kind) with the rows it names, for D1 (c) and D2. */
const expectedPlaces = (book, lines, zp) => {
  const words = zp.filter((p) => !p.mark);
  const out = new Array(zp.length).fill(null), named = new Array(zp.length).fill(null), picks = [];
  const faults = [];
  if (words.length !== lines.length) faults.push(`${book}: the zone has ${n0(words.length)} words and the ledger ${n0(lines.length)} places`);
  // a pick as the lane's list of the picks with no row names it: its source, its number and its unit (a MACULA piece's
  // unit is its id and its number; the pick names the id)
  const pick = (p, src, n, unit, text, rows) => picks.push({ at: p.label, src, n, unit, text, rows: Array.isArray(rows) ? rows : [] });
  words.forEach((p, i) => {
    const d = lines[i];
    if (!d || d.p !== p.label) { if (faults.length < 5) faults.push(`${book}: ledger line ${i + 1} is ${d ? d.p : "missing"} and the zone's word there is ${p.label}`); return; }
    const st = Array.isArray(d.step) ? d.step : [];
    const step = st.map((x) => { const it = [KIND_OF[x[1]], hasText(x[4]) ? x[4] : 0]; if (x[1] === "v") it.push(x[6][0]); return it; });
    for (const x of st) pick(p, `step_${x[1]}`, x[0], x[2], x[4], x[5]);
    if (d.macula && Array.isArray(d.macula[1])) d.macula[1].forEach((pc, j) => pick(p, "macula", j + 1, pc[0], pc[2], pc[3]));
    const mac = d.macula && hasText(d.macula[0]) ? d.macula[0] : 0;
    const ubsPicks = [], parts = [];
    (d.ubs || []).forEach((pc, pi) => {
      const list = pc[2] || [];
      list.forEach((x) => { ubsPicks.push([pi, hasText(x[2]) ? x[2] : 0]); pick(p, "ubs", x[0], x[1], null, x[3]); });
      if (list.length && linePick(list[0][2])) parts.push(list[0][2]);
    });
    const ubs = ubsPicks.length ? [parts.length ? parts.join(" + ") : 0, ubsPicks] : 0;
    const bdbList = d.bdb || [];
    for (const x of bdbList) pick(p, "bdb", x[0], x[1], null, x[4]);
    const bdb = bdbList.length ? bdbList.map((x) => [senseOf(x), hasText(x[5]) ? x[5] : 0]) : 0;
    const slots = [step.length ? step : 0, mac, ubs, bdb];
    out[p.n - 1] = slots.every((s) => s === 0) ? null : slots;
    // the rows each pill's pick names (D20), in the order the card prints the pills (pillsOf): STEP's picks, the first
    // and those after it with words; MACULA's one pick, the rows of its pieces; UBS's line, the rows of each piece's
    // pick 1 that is a line pick, then each piece's picks after its first with words; BDB's picks, the first and those
    // after it with words
    const rowsOf = (r) => (Array.isArray(r) ? r : []);
    named[p.n - 1] = {
      step: st.filter((x, j) => j === 0 || hasText(x[4])).map((x) => rowsOf(x[5])),
      macula: [d.macula && Array.isArray(d.macula[1]) ? d.macula[1].flatMap((pc) => (Array.isArray(pc) ? rowsOf(pc[3]) : [])) : []],
      ubs: [(d.ubs || []).flatMap((pc) => { const l = (pc && pc[2]) || []; return l.length && Array.isArray(l[0]) && linePick(l[0][2]) ? rowsOf(l[0][3]) : []; }),
        ...(d.ubs || []).flatMap((pc) => ((pc && pc[2]) || []).slice(1).filter((x) => Array.isArray(x) && hasText(x[2])).map((x) => rowsOf(x[3])))],
      bdb: bdbList.filter((x, j) => j === 0 || hasText(x[5])).map((x) => rowsOf(x[4])),
    };
  });
  return { places: out, named, faults, picks };
};
/** Where a book file's places differ from the ledger's, each place's BDB words read through bdb_words. */
const placesDiffer = (book, bf, want) => {
  const got = (bf.places || []).map((at) => (at && at[SLOT.bdb] ? [...at.slice(0, 3), at[SLOT.bdb].map(([s, w]) => [s, w ? bf.bdb_words[w - 1] : 0])] : at));
  const out = [];
  if (got.length !== want.length) out.push(`${book}: the book file holds ${n0(got.length)} places and the zone ${n0(want.length)} entries`);
  for (let i = 0; i < Math.min(got.length, want.length); i += 1) if (!same(got[i], want[i])) out.push(`${book} n ${i + 1}: the file holds ${plain(JSON.stringify(got[i])).slice(0, 90)}, the ledger ${plain(JSON.stringify(want[i])).slice(0, 90)}`);
  return out;
};

// ---- D0 · the rule, and the sources ----------------------------------------------------------------------------
{
  const guarded = (/^\/\/ GUARDS:\s*(\S+)/mu.exec(readFileSync(fileURLToPath(import.meta.url), "utf8")) || [])[1];
  const others = [];
  if (IX.rule_id !== DEFAULT_PICKS_RULE_ID) others.push(`the index carries ${IX.rule_id}`);
  if (RECEIPT && RECEIPT.rule_id !== DEFAULT_PICKS_RULE_ID) others.push(`the receipt carries ${RECEIPT.rule_id}`);
  for (const b of BOOKS) { const f = bookRead(b); if (f.rule_id !== DEFAULT_PICKS_RULE_ID) others.push(`${b}.bin carries ${f.rule_id}`); }
  check("D0  the rule this check guards is the rule the bake declares, and the one its index, book files and receipt carry", guarded === DEFAULT_PICKS_RULE_ID && !others.length,
    guarded !== DEFAULT_PICKS_RULE_ID ? `guarded ${guarded}, the bake ${DEFAULT_PICKS_RULE_ID}` : others.length ? first(others) : `${BOOKS.length} book files, the index and ${RECEIPT ? "the receipt" : "no receipt"}`);
  // the pills, their order and the M ids they credit are the plan's table, not whatever the index judged says
  const say = (list) => (list || []).map((s) => `${s.pill} ${typeof s.m === "string" ? s.m : JSON.stringify(s.m)}`).join(", ");
  check("D0  the index's sources are the plan's table: STEP M4 (its variants and alternatives M19), MACULA M3, UBS M18, BDB M46, in that order", same(IX.sources, FIXED_SOURCES),
    same(IX.sources, FIXED_SOURCES) ? say(IX.sources) : `the index: ${say(IX.sources)}; the table: ${say(FIXED_SOURCES)}`);
}

// ---- D1 · the bake is the ledger ----------------------------------------------------------------------------------
const D1 = { a: [], b: [], c: null, d: [] };
// (d) without the ledger: each book file is the bytes the index names, and of the zone on disk
for (const b of BOOKS) {
  const e = IX.books[b], bytes = readFileSync(join(DP, e.file));
  if (sha256(bytes) !== e.sha256 || bytes.length !== e.bytes) D1.d.push(`${e.file}: ${bytes.length} bytes, sha ${sha256(bytes).slice(0, 12)}, the index names ${e.bytes} and ${String(e.sha256).slice(0, 12)}`);
  const zp = slim(b).places, labels = zp.filter((p) => !p.mark).map((p) => p.label);
  const z = bookRead(b).zone || {};
  const want = { entries: zp.length, places: labels.length, places_sha256: sha256(Buffer.from(labels.join("\n"), "utf8")) };
  if (!same([z.entries, z.places, z.places_sha256], [want.entries, want.places, want.places_sha256])) D1.d.push(`${e.file}: its zone is ${z.entries} entries, ${z.places} places, labels ${String(z.places_sha256).slice(0, 12)}; the zone on disk ${want.entries}, ${want.places}, ${want.places_sha256.slice(0, 12)}`);
  if (e.entries !== want.entries || e.places !== want.places) D1.d.push(`${b}: the index says ${e.entries} entries and ${e.places} places, the zone on disk ${want.entries} and ${want.places}`);
}
// the copies kept beside the book files are the pinned bytes
const keptFaults = [];
for (const k of PINNED) {
  const e = PIN[k];
  if (!e || !e.kept) continue;
  const p = join(DP, e.file);
  if (!existsSync(p)) { keptFaults.push(`${e.file} is not kept`); continue; }
  const bytes = readFileSync(p);
  if (bytes.length !== e.bytes || sha256(bytes) !== e.sha256) keptFaults.push(`${e.file}: ${bytes.length} bytes, sha ${sha256(bytes).slice(0, 12)}`);
}
if (IX.pin !== "data/default-picks/PIN.json") keptFaults.push(`the index names its pin as ${IX.pin}`);
// every relay the pin lists has its letter named, by its path on the corpus lane's store and its sha256, as every other
// pin in the tree names its relay's letter (a letter named inside an entry, as call 4's, counts for its relay)
const LETTERED = new Map([...(Array.isArray(PIN.letters) ? PIN.letters : []), ...Object.values(PIN).filter((e) => e && typeof e === "object" && !Array.isArray(e) && e.relay && e.letter)].map((e) => [String(e.relay), e]));
for (const r of PIN.relays || []) {
  const e = LETTERED.get(String(r));
  if (!e || !/^r2:mishkan\/v2\/letters\/[^/]+\/FOR-ELIJAH-v[0-9.]+\.md$/u.test(e.letter || "") || !/^[0-9a-f]{64}$/u.test(e.letter_sha256 || "")) keptFaults.push(`the pin names no letter for relay ${r} (its path on the corpus lane's store and its sha256)`);
}
if (SPLIT_HELD.fault) keptFaults.push(SPLIT_HELD.fault);
const LEDGER_BOOKS = new Map();   // book -> its parsed ledger lines, kept only for the harness's book
const NAMED = new Map();   // book -> per place (n - 1), the rows each pill's pick names, per source (expectedPlaces): D20
const PICKS = [];   // every pick of the ledger: { b, at, src, n, unit, text, rows }: D1 (c) and D2
/** D1 (c): the ledger's figures by source, and the picks that name no row against the lane's list of them. */
let judgeC = null, tableM = null;
let harnessBook = null;
if (ledgerHere) {
  for (const k of PINNED) {
    const e = PIN[k], p = ledgerFile(e.file);
    const bytes = heldBytes(p);
    if (bytes.length !== e.bytes || sha256(bytes) !== e.sha256) D1.a.push(`${e.file}: ${bytes.length} bytes, sha ${sha256(bytes).slice(0, 12)}, pinned ${e.bytes} and ${e.sha256.slice(0, 12)}`);
    else if (Number.isInteger(e.lines) && bytes.toString("utf8").split("\n").filter((l) => l.length).length !== e.lines) D1.a.push(`${e.file}: not the ${n0(e.lines)} lines pinned`);
  }
  const ledgerDir = dirname(PIN.receipt.file);
  const outputs = R2.outputs || [];
  const outBooks = outputs.map((o) => o.file.replace(/\.jsonl$/u, ""));
  if (same([...outBooks].sort(), [...BOOKS].sort()) === false) D1.a.push(`receipt-v2 lists ${outBooks.length} books and the index ${BOOKS.length}`);
  // the harness's book: the one with the fewest places
  harnessBook = [...BOOKS].sort((a, b) => IX.books[a].places - IX.books[b].places || (a < b ? -1 : 1))[0] || null;
  for (const o of outputs) {
    const book = o.file.replace(/\.jsonl$/u, "");
    const p = ledgerFile(join(ledgerDir, `${o.file}.gz`));
    if (!existsSync(p)) { D1.a.push(`${o.file} is not in the ledger`); continue; }
    const bytes = heldBytes(p);
    if (bytes.length !== o.bytes || sha256(bytes) !== o.sha256) { D1.a.push(`${o.file}: ${bytes.length} bytes, sha ${sha256(bytes).slice(0, 12)}, receipt-v2 names ${o.bytes} and ${o.sha256.slice(0, 12)}`); continue; }
    if (!IX.books[book]) continue;
    const lines = bytes.toString("utf8").split("\n").filter((l) => l.length).map((l) => JSON.parse(l));
    if (book === harnessBook) LEDGER_BOOKS.set(book, lines);
    const want = expectedPlaces(book, lines, slim(book).places);
    NAMED.set(book, want.named);
    D1.b.push(...want.faults, ...placesDiffer(book, bookRead(book), want.places));
    for (const x of want.picks) PICKS.push({ b: book, ...x });
  }
  tableM = linesOfFile(ledgerFile(PIN.rows.file)).map((r) => r[2]);
  judgeC = (list) => {
    const faults = [], got = {};
    const inc = (o, k) => { o[k] = (o[k] || 0) + 1; };
    const listed = new Map(list.map((d) => [JSON.stringify([d[0], d[1], d[2], d[3], d[2] === "macula" ? String(d[4]).split(" ")[0] : d[4]]), d[6]]));
    if (listed.size !== list.length) faults.push(`the lane's list of the picks with no row names ${n0(list.length - listed.size)} pick(s) twice`);
    let met = 0;
    for (const x of PICKS) {
      const g = (got[x.src] = got[x.src] || {}), why = listed.get(JSON.stringify([x.b, x.at, x.src, x.n, x.unit]));
      inc(g, "picks");
      if (!x.rows.length) {
        inc(g, "no_row");
        if (why === undefined) { if (faults.length < 20) faults.push(`${x.b} ${x.at}: ${x.src} pick ${x.n} names no row and is not on the lane's list`); } else { met += 1; inc(g, `no_row, ${why}`); }
        continue;
      }
      if (why !== undefined && faults.length < 20) faults.push(`${x.b} ${x.at}: ${x.src} pick ${x.n} names a row and is on the lane's list of those that name none`);
      inc(g, tableM[x.rows[0]] === LEDGER_SOURCES[x.src] ? "first_row_of_its_own_source" : "first_row_of_another_source");
      if (x.rows.length > 1) inc(g, "with_several_rows");
    }
    if (met !== listed.size) faults.push(`${n0(listed.size - met)} line(s) of the lane's list of the picks with no row name no pick that names none`);
    return { faults, got };
  };
  const C = judgeC(NO_ROW), F2 = R2.figures || {};
  if (PICKS.length !== F2.picks) C.faults.push(`${n0(PICKS.length)} picks here; receipt-v2 says ${n0(F2.picks)}`);
  const placesHere = BOOKS.reduce((a, b) => a + IX.books[b].places, 0);
  if (placesHere !== F2.places) C.faults.push(`${n0(placesHere)} places here; receipt-v2 says ${n0(F2.places)}`);
  for (const s of new Set([...Object.keys(C.got), ...Object.keys(F2.by_source || {})])) {
    const g = C.got[s] || {}, w = (F2.by_source || {})[s] || {}, r = (((RECEIPT || {}).picks || {}).by_source || {})[s] || {};
    for (const k of new Set([...Object.keys(g), ...Object.keys(w)])) if ((g[k] || 0) !== (w[k] || 0)) C.faults.push(`${s}, ${k.replace(/_/gu, " ")}: ${n0(g[k] || 0)} here; receipt-v2 says ${n0(w[k] || 0)}`);
    for (const k of ["picks", "first_row_of_its_own_source", "first_row_of_another_source", "with_several_rows", "no_row"]) if (RECEIPT && (r[k] || 0) !== (g[k] || 0)) C.faults.push(`${s}, ${k.replace(/_/gu, " ")}: ${n0(g[k] || 0)} here; the bake's receipt says ${n0(r[k] || 0)}`);
  }
  D1.c = C;
}
check("D1  the bake is the ledger: (d) every book file is the bytes the index names and of the zone on disk, the kept rule, amendment and receipt are the pinned bytes, and the pin names every relay's letter", !D1.d.length && !keptFaults.length,
  D1.d.length || keptFaults.length ? first([...D1.d, ...keptFaults]) : `${BOOKS.length} book files, their entries, places and place labels the zones', ${PINNED.filter((k) => PIN[k] && PIN[k].kept).length} kept files, call 4's list (${SPLIT_HELD.set.size} places it writes with « | »), and the letters of relays ${(PIN.relays || []).join(", ")}`);
if (ledgerFault) check("D1  (a, b, c) the ledger --ledger names is here", false, ledgerFault);
else if (!ledgerHere) side("D1  (a, b, c) not judged here: the ledger is not on this machine", "give --ledger <dir holding default-picks-v2/>");
else {
  check("D1  (a) every pinned file and every ledger book file is the bytes named", !D1.a.length, D1.a.length ? first(D1.a) : `${PINNED.length} pinned files and ${(R2.outputs || []).length} book files, those the lane keeps gzipped weighed as what they hold`);
  check("D1  (b) every place's picks are this check's own parse of the ledger, and a place for every entry", !D1.b.length,
    D1.b.length ? `${D1.b.length} places differ · ${first(D1.b, 2)}` : `${n0(BOOKS.reduce((a, b) => a + IX.books[b].entries, 0))} entries in ${BOOKS.length} books`);
  const C = D1.c;
  check("D1  (c) the counts are receipt-v2's and the bake's receipt's: the places, the picks, and by source those whose first row is its own source's, another source's or none, by why; the picks that name no row are, one for one, the lane's list of them", !C.faults.length,
    C.faults.length ? `${C.faults.length} · ${first(C.faults)}` : `${n0(PICKS.length)} picks · ${Object.entries(C.got).map(([s, g]) => `${s} ${n0(g.picks)} (own row ${n0(g.first_row_of_its_own_source || 0)}, another's ${n0(g.first_row_of_another_source || 0)}, none ${n0(g.no_row || 0)})`).join(", ")} · ${n0(NO_ROW.length)} lines of picks with no row`);
}

// ---- D2 · every named row re-resolves ----------------------------------------------------------------------------
const STORE = join(K3, "data", "route-store");
const shardOf = (key) => sha256(Buffer.from(key, "utf8")).slice(0, 2);
const shard = (sh) => { const p = join(STORE, "shards", `${sh}.bin`); return existsSync(p) ? readGz(p) : {}; };
const rowsUnder = (served, [key, rank, m, h]) => (served[key] || []).filter((x) => Array.isArray(x) && x[0] === rank && x[3] === m && typeof x[1] === "string" && sha256(Buffer.from(x[1], "utf8")).slice(0, 16) === h);
/** Every row of the table as the served store holds it: found once under its key with its rank, its source id and its
 *  text's sha256, or missing. `keep`, where given, takes the served row found for each. */
const resolveRows = (rows, { keep = null } = {}) => {
  const missing = [], byShard = new Map();
  rows.forEach((r, i) => { const sh = shardOf(r[0]); if (!byShard.has(sh)) byShard.set(sh, []); byShard.get(sh).push(i); });
  for (const sh of [...byShard.keys()].sort()) {
    const served = shard(sh);
    for (const i of byShard.get(sh)) {
      const found = rowsUnder(served, rows[i]);
      if (found.length !== 1) missing.push(i);
      else if (keep) keep[i] = found[0];
    }
  }
  return { missing };
};
let ROWS = null;
// each row of the table as the served store holds it: its source id and its text as the card prints it, null where it
// is not found (D2 says so); for D20's count by the rows a pick names, as the bake counts it
let ROW_M = null, ROW_TEXT = null;
// the sources a row's `also` names, and D2's judgment of the picks under another source's row (the harness hands it
// another reading of the rows)
let KEPT_ROWS = null, judgeAlso = null;
const alsoOf = (row) => { const a = (factsOf(row) || {}).also; return Array.isArray(a) ? a.map((x) => (Array.isArray(x) ? x[0] : null)) : []; };
if (ledgerFault) check("D2  every row a pick names stands in the served store", false, ledgerFault);
else if (ledgerHere) {
  ROWS = linesOfFile(ledgerFile(PIN.rows.file));
  const storeIndex = readJson(join(STORE, "index.json"));
  const mSources = storeIndex.m_sources || {};
  KEPT_ROWS = new Array(ROWS.length).fill(null);
  const unnamed = [...new Set(ROWS.map((r) => r[2]))].filter((m) => !mSources[m]);
  const D2 = resolveRows(ROWS, { keep: KEPT_ROWS });
  ROW_M = KEPT_ROWS.map((r) => (r ? r[3] : null));
  ROW_TEXT = KEPT_ROWS.map((r) => (r ? routePrinted(r) : null));
  const saidRows = (RECEIPT || {}).rows || null, off = !RECEIPT ? [] : ["named", "found_once"].filter((k) => !saidRows || saidRows[k] !== ROWS.length).map((k) => `the receipt's ${k} is ${saidRows ? saidRows[k] : "unsaid"}`);
  check("D2  every row a pick names stands in the served store, once, under its key, rank, source id and text's sha256; none is followed", !D2.missing.length && !unnamed.length && !off.length,
    `${n0(ROWS.length)} rows · ${D2.missing.length} missing${D2.missing.length ? ` (${D2.missing.slice(0, 3).map((i) => `row ${n0(i)} ${ROWS[i][2]} rank ${ROWS[i][1]}`).join(", ")})` : ""}${unnamed.length ? ` · source ids the store does not name: ${unnamed.join(", ")}` : ""}${off.length ? ` · ${first(off)}` : ""} · the ledger was read at store ${R2.store_read}, the store served here is ${storeIndex.store_version}`);
  const fold = (x) => String(x).replace(/\s+/gu, " ").trim();
  judgeAlso = (kept) => {
    const faults = [];
    let another = 0, words = 0;
    for (const x of PICKS) {
      if (!x.rows.length) continue;
      const own = LEDGER_SOURCES[x.src], rs = x.rows.map((r) => kept[r]).filter(Boolean);
      if (rs.length && !rs.some((r) => r[3] === own)) {
        another += 1;
        if (!rs.some((r) => alsoOf(r).includes(own)) && faults.length < 20) faults.push(`${x.b} ${x.at}: ${x.src} pick ${x.n} names a row of ${rs[0][3]} that does not say in \`also\` that ${own} reads its words`);
      }
      if (x.src === "step_r" && hasText(x.text)) { if (rs.some((r) => fold(r[1]) === fold(x.text))) words += 1; else if (faults.length < 20) faults.push(`${x.b} ${x.at}: no row STEP's reading names holds its words ${said(x.text, 30)}`); }
    }
    return { faults, another, words };
  };
  const A = judgeAlso(KEPT_ROWS);
  check("D2  a pick under another source's row: the row says in `also` that the pick's own source reads the words there, and STEP's reading's row holds the pick's words; the credit is the pick's source's", !A.faults.length,
    A.faults.length ? `${A.faults.length} · ${first(A.faults)}` : `${n0(A.another)} picks under another source's row, each named by it in \`also\` · ${n0(A.words)} readings of STEP's on a row of their own words`);
} else side("D2  not judged here: the ledger is not on this machine", "the rows table stays on the corpus lane's store");

// ---- D3 · the index's counts ------------------------------------------------------------------------------------
/** The index's counts held to this check's, and the second of every first to the receipt's. `tie` (the fault H4,
 *  where no second ties in the data) makes one in memory, in this check's counts and the index's alike: in book b,
 *  z fills as much of what x leaves as x's second s. */
const judgeD3 = ({ any = false, order = IDS, tie = null, index = IX } = {}) => {
  const faults = [], seconds = Object.fromEntries(IDS.map((s) => [s, { by: {}, none: 0, ties: 0 }])), bare = [];
  // the receipt's places where STEP's line rests bare, by book
  const listed = new Map();
  for (const x of (RECEIPT && RECEIPT.step_line_rests_bare && RECEIPT.step_line_rests_bare.places) || []) { if (!listed.has(x.book)) listed.set(x.book, []); listed.get(x.book).push(x.place); }
  for (const b of BOOKS) {
    let e = index.books[b];
    const c = countBook(slim(b).places, bookRead(b), any, b);
    if (c.unknown.length) faults.push(`${b}: no record of its resting lines, so whether STEP's line rests bare at ${c.unknown.length} place(s) cannot be told (${first(c.unknown)})`);
    bare.push(...c.bare.map((l) => `${b} ${l}`));
    if (!same(c.bare, listed.get(b) || [])) faults.push(`${b}: STEP's line rests bare here at ${c.bare.join(", ") || "no place"}; the receipt lists ${(listed.get(b) || []).join(", ") || "none"}`);
    if (tie && tie.made && b === tie.b) {
      const tied2 = (f) => { const g = structuredClone(f); g[tie.x][tie.z] = g[tie.x][tie.s]; return g; };
      c.fills = tied2(c.fills);
      e = { ...e, fills: tied2(e.fills) };
    }
    for (const k of ["entries", "places", "kq", "has", "fills", "step_leaves", "step_words"]) if (!same(c[k], e[k])) faults.push(`${b}: ${k} is ${plain(JSON.stringify(c[k])).slice(0, 80)} here, ${plain(JSON.stringify(e[k])).slice(0, 80)} in the index`);
    // the UBS line the bake laid on each place is the pick 1 glosses joined
    const bf = bookRead(b);
    for (const p of slim(b).places) {
      const at = bf.places[p.n - 1];
      if (p.mark || !at || !at[SLOT.ubs]) continue;
      const want = lineAt(bf, p, "ubs", false, false);
      if ((at[SLOT.ubs][0] || null) !== want) { faults.push(`${b} n ${p.n}: the book file's UBS line is ${said(at[SLOT.ubs][0])}, its pick 1 glosses ${said(want)}`); break; }
    }
    const rb = RECEIPT && RECEIPT.books ? RECEIPT.books[b] : null;
    for (const x of IDS) {
      const s = autoSecond(c.fills, x, IDS, order);
      if (!s) seconds[x].none += 1;
      else { seconds[x].by[s] = (seconds[x].by[s] || 0) + 1; if (tied(c.fills, x, s)) seconds[x].ties += 1; }
      if (!rb || !rb.second || (rb.second[x] || null) !== s) faults.push(`${b}: ${PILL[x]}'s second is ${s ? PILL[s] : "none"} here and ${rb && rb.second ? (rb.second[x] ? PILL[rb.second[x]] : "none") : "unread"} in the receipt`);
    }
  }
  return { faults, seconds, bare };
};
const D3 = judgeD3();
const secSay = (x) => `${PILL[x]}: ${Object.entries(D3.seconds[x].by).map(([y, k]) => `${PILL[y]} in ${k}`).join(", ") || "none"}${D3.seconds[x].none ? `, none in ${D3.seconds[x].none}` : ""}${D3.seconds[x].ties ? ` (${D3.seconds[x].ties} ties)` : ""}`;
check("D3  the index's counts are this check's, from the book files, the zones and the records of the resting lines, and every second follows the row's order and is the receipt's", !D3.faults.length,
  D3.faults.length ? `${D3.faults.length} · ${first(D3.faults, 2)}` : `${BOOKS.length} books · seconds ${IDS.map(secSay).join(" · ")} · STEP has a pick and its line rests bare at ${D3.bare.length} place(s), counted in no has.step and in no fill of STEP's or by STEP, as the receipt lists${D3.bare.length ? `: ${D3.bare.join(", ")}` : ""}`);
side("D3  the measure of relay v195's landing for the seconds", "STEP: none in 39 books; MACULA, UBS and BDB: STEP in 39");

// ---- what the card asks, and where STEP's own words print ---------------------------------------------------------
/** The rows the served store holds under a key, as [source id, the text as the card prints it (made spaces closed)],
 *  kept for every key of a shard once the shard is read. */
const PRINTED_UNDER = new Map(), SHARDS_READ = new Set();
const servedUnder = (key) => {
  const sh = shardOf(key);
  if (!SHARDS_READ.has(sh)) {
    SHARDS_READ.add(sh);
    for (const [k, list] of Object.entries(shard(sh))) PRINTED_UNDER.set(k, (Array.isArray(list) ? list : []).filter((x) => Array.isArray(x) && typeof x[1] === "string").map((x) => [x[3], routePrinted(x)]));
  }
  return PRINTED_UNDER.get(key) || [];
};
// a pill's reading as the card groups readings: a closing stop dropped, case folded, its "/" a joint or kept whole
const pillKeys = (t) => { const s = String(t).trim().replace(/\.$/u, "").toLowerCase(); return [s, s.split("/").map((x) => x.trim()).filter(Boolean).join(" + ")]; };
const samePill = (a, b) => { const [x1, x2] = pillKeys(a), [y1, y2] = pillKeys(b); return x1 === y1 || x2 === y2; };
/** Whether a line the record draws over a place is today's line, a TAHOT row's: one under a key the card asks there
 *  (the word's own, its pieces') that is drawn so. */
const todayAt = (p, line) => p.keys.some((k) => servedUnder(k).some(([m, t]) => m === MOF("step") && drawnStep(t) === line));
/** Whether STEP's own words print at a place they may fill, read off the record of the resting lines: it draws no line
 *  over the word (a record of the page before the default sources were laid: today's line is bare there), or draws
 *  them, as the line draws them, under STEP's credit, where the line is not today's. */
const stepPrints = (rec, p, words) => {
  const u = ((rec.sections[p.i] || [])[1] || []).find((x) => p.e >= x[0] && p.e < x[0] + x[1]) || null;
  return !u || (u[1] === 1 && u[3] === MOF("step") && u[2] === drawnStep(words) && !todayAt(p, u[2]));
};

// ---- D5 (node) · the places STEP leaves, and those its own words may fill -----------------------------------------
const FILLS = new Map();   // book -> Map(n -> { src, text, m }): the second's fills at rest, every source on
const STEP_WORDS = new Map();   // book -> Map(n -> STEP's words): the places STEP's own words fill where today's line is bare
const STANDS_IX = new Map();    // book -> Map(n -> STEP's words): the places where STEP's own reading stands (the index's [n, words, 1])
/** The same on the page as it is served: a word that carries the pieces of STEP's reader (served) reads them, whatever the index stands there (step-reader-rule-v1). */
const STANDS_NOW = new Map();
const standsNow = (b) => { if (!STANDS_NOW.has(b)) { const on = new Set(slim(b).places.filter((p) => p.served).map((p) => p.n)); STANDS_NOW.set(b, new Map([...(STANDS_IX.get(b) || new Map())].filter(([n]) => !on.has(n)))); } return STANDS_NOW.get(b); };
// a record of the resting lines is judged here only where it was read with the index being checked (its read_off.files
// names it by its sha256); one the round's defaults step meets was read with the index before, and is counted
const IX_SHA = sha256(INDEX_BYTES);
const readWithThisIndex = (rec) => !!rec && ((rec.read_off || {}).files || {})["data/default-picks/index.json"] === IX_SHA;
{
  const answered = [];
  let total = 0, bare = 0;
  for (const b of BOOKS) {
    const e = IX.books[b], s = autoSecond(e.fills, "step");
    const at = new Map(slim(b).places.map((p) => [p.n, p]));
    const m = new Map();
    for (const leaf of e.step_leaves) {
      const p = at.get(leaf[0]);
      if (!p || p.pgA || p.kq) answered.push(`${b} ${p ? p.label : `n ${leaf[0]}`}`);
      const t = s ? leafLine(leaf, s) : null;
      if (t) { m.set(leaf[0], { src: s, text: t, m: MOF(s) }); total += 1; } else bare += 1;
    }
    FILLS.set(b, m);
    STEP_WORDS.set(b, new Map((e.step_words || []).filter((r) => r[2] !== 1).map(([n, t]) => [n, t])));
    STANDS_IX.set(b, new Map((e.step_words || []).filter((r) => r[2] === 1).map(([n, t]) => [n, t])));
  }
  const want = RECEIPT && RECEIPT.rest_fills ? RECEIPT.rest_fills.count : null;
  const words = [...STEP_WORDS.values()].reduce((a, m) => a + m.size, 0);
  check("D5  (node) no place STEP leaves is one the zone's place pieces answer, or a pair; the fills at rest are counted", !answered.length && (want === null || want === total),
    answered.length ? first(answered) : `${n0(total)} fills by the second at rest in ${[...FILLS.values()].filter((m) => m.size).length} books${want === null ? "" : ` (the receipt: ${n0(want)})`}; ${bare} place(s) STEP and its second both leave; ${n0(words)} places STEP's own words may fill, in ${[...STEP_WORDS.values()].filter((m) => m.size).length} books (no pair, no answering pieces, by D3)`);
  // what the record of the resting lines draws there. Read before the default sources were laid it is today's line,
  // and a place it draws bare is a word that gains STEP's words at rest. Read with them laid (its read_off.state
  // says so), it draws a line at every such place: today's line where that prints, else STEP's own words; so a place
  // it draws bare is an owed line missing, and a line of one word under STEP's credit that is not today's (no TAHOT
  // row the card asks there is drawn so) is STEP's words, as the line draws them (the hidden sign's gap for a sign
  // alone), or a fault: a law over all 39 books
  const drawsNone = {}, drawsStep = {}, drawsToday = {}, rows = [], laid = [], missingLines = [], wrongLines = [];
  let other = 0, noRecord = 0;
  const lineOver = (rec, p) => ((rec.sections[p.i] || [])[1] || []).find((x) => p.e >= x[0] && p.e < x[0] + x[1]) || null;
  // the places call 4 writes with « | » that STEP's words would else fill: held, no STEP words in the index, and
  // today's line stands; where the record draws it bare it stays bare at rest
  const held = [], heldBare = [], notThisIndex = [];
  for (const b of BOOKS) {
    const rec = readRecord(recordPath(K3, b));
    if (!rec) { noRecord += STEP_WORDS.get(b).size; continue; }
    // a record read with another index is counted, not judged
    if (!readWithThisIndex(rec)) notThisIndex.push(b);
    const withDefaults = !!(((rec.read_off || {}).state || {}).defaults) && readWithThisIndex(rec);
    if (withDefaults) laid.push(b);
    for (const [n, t] of STEP_WORDS.get(b)) {
      const p = slim(b).places[n - 1];
      const u = lineOver(rec, p);
      if (!u || (u[1] === 1 && blank(u[2]))) { drawsNone[b] = (drawsNone[b] || 0) + 1; rows.push(`${b} ${p.label} ${said(t, 30)}`); if (withDefaults) missingLines.push(`${b} ${p.label} ${said(t, 30)}`); continue; }
      if (u[1] !== 1 || u[3] !== MOF("step")) { other += 1; continue; }
      if (todayAt(p, u[2])) { if (u[2] === drawnStep(t)) drawsToday[b] = (drawsToday[b] || 0) + 1; else other += 1; continue; }
      if (u[2] === drawnStep(t)) drawsStep[b] = (drawsStep[b] || 0) + 1;
      else if (withDefaults) wrongLines.push(`${b} ${p.label}: ${said(u[2], 30)}, STEP's words drawn ${said(drawnStep(t), 30)}`);
      else other += 1;
    }
    const bf = bookRead(b);
    for (const p of slim(b).places) {
      if (p.mark || p.kq || p.pgA || !SPLIT_HELD.set.has(`${b} ${p.label}`)) continue;
      const s = (bf.places[p.n - 1] || [])[SLOT.step];
      if (!(Array.isArray(s) && s.length && linePick(s[0][1]))) continue;
      held.push(`${b} ${p.label}`);
      const u = lineOver(rec, p);
      if (!u || (u[1] === 1 && blank(u[2]))) heldBare.push(`${b} ${p.label}`);
    }
  }
  const sum = (o) => Object.values(o).reduce((a, k) => a + k, 0);
  const byBook = (o) => Object.entries(o).sort((x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1)).map(([b, k]) => `${b} ${k}`).join(", ");
  check("D5  (node) the records read with the default sources laid draw a line at every place STEP's own words may fill, and where it is not today's (no TAHOT row the card asks there is drawn so) it is STEP's words as the line draws them, the hidden sign's gap for a sign alone", !missingLines.length && !wrongLines.length,
    missingLines.length || wrongLines.length ? `${missingLines.length ? `${missingLines.length} drawn bare: ${first(missingLines)}` : ""}${missingLines.length && wrongLines.length ? " · " : ""}${wrongLines.length ? `${wrongLines.length} drawn otherwise: ${first(wrongLines)}` : ""}` : `${laid.length} of ${BOOKS.length} records read with them laid${laid.length < BOOKS.length ? ` (the others, read before, are today's line and judge nothing)` : ""}`);
  side("D5  (node) the record's lines at the places STEP's own words may fill", `${n0(sum(drawsNone))} draw no line, in ${Object.keys(drawsNone).length} books (while the record is today's line, each a word that gains STEP's words at rest)${sum(drawsNone) ? `: ${byBook(drawsNone)}; e.g. ${first(rows, 3)}` : ""} · ${n0(sum(drawsStep))} draw STEP's own words under its credit where today's line is bare · ${n0(sum(drawsToday))} draw them as today's line, a TAHOT row the card asks · ${n0(other)} draw another line${noRecord ? ` · ${noRecord} in works with no record` : ""}`);
  side("D5  (node) the places call 4 writes with « | », held", `${n0(held.length)} where STEP's pick 1 is a line pick, no pair, no pieces that answer: no STEP words in the index, today's line stands; the record draws ${heldBare.length} of them bare, and they stay bare at rest${heldBare.length ? ` (${heldBare.join(", ")})` : ""}`);
  if (notThisIndex.length) side("D5  (node) records read with another index", `${notThisIndex.length} book(s)' records were read with another index than this one (${first(notThisIndex, 4)}): their lines are counted above and not judged, until the lines step reads them again`);
  // ---- D21 (node) · where STEP's own reading stands (steps-reading-stands-rule-v1) ----------------------------------
  {
    const faults = [], judgedBooks = [], waiting = [];
    let places = 0, judgedPlaces = 0, servedHere = 0;
    for (const b of BOOKS) {
      const stands = STANDS_IX.get(b);
      places += stands.size;
      if (!stands.size) continue;
      const rec = readRecord(recordPath(K3, b));
      if (!readWithThisIndex(rec)) { waiting.push(b); continue; }
      judgedBooks.push(b);
      for (const [n, words] of stands) {
        const p = slim(b).places[n - 1];
        if (p && p.served) { servedHere += 1; continue; }   // check-step-reader-v1 judges it
        judgedPlaces += 1;
        const u = p ? lineOver(rec, p) : null;
        if (!p || !u || u[1] !== 1 || u[3] !== MOF("step") || (u[2] !== drawnStep(words))) faults.push(`${b} ${p ? p.label : `n ${n}`}: the record draws ${u ? `${said(u[2], 30)} [${u[3]}]${u[1] !== 1 ? ` over ${u[1]} entries` : ""}` : "no line"}, and STEP's reading stands here: ${said(drawnStep(words), 30)} [${MOF("step")}]`);
      }
    }
    check("D21 (node) at each place where STEP's own reading stands, every record read with this index draws STEP's words as the line draws them, a line of its own under STEP's credit, whatever today's line was",
      !faults.length,
      faults.length ? `${faults.length} · ${first(faults)}` : places === 0 ? "the index stands STEP's reading at no place: nothing to judge" : `${n0(places)} places in ${[...STANDS_IX.values()].filter((m) => m.size).length} books · ${n0(servedHere)} read the pieces of STEP's reader (check-step-reader-v1 judges them), ${n0(judgedPlaces)} judged on ${judgedBooks.length} records read with this index${waiting.length ? ` · ${waiting.length} record(s) read with another index counted and not judged (${first(waiting, 4)}): the lines step reads them again` : ""}`);
  }
}

// ---- D22 (node) · the line at rest is STEP's -------------------------------------------------------------------------
/** The places whose line at rest is not STEP's, each with why. II Samuel 7:22:5: our text reads a word here that STEP's
 *  text does not (STEP leaves it, and so do MACULA, UBS and BDB), so the line is a row of the word's own key. */
const NOT_STEPS = ["ii-samuel 7:22:5"];
const STEP_LINES = new Set(["PIECE:TAHOT", "PIECE:STEP_VERSE", "M4"]);
const judgeD22 = (recOf) => {
  const faults = [], met = [], waiting = [];
  let places = 0;
  for (const b of BOOKS) {
    const rec = recOf(b);
    if (!readWithThisIndex(rec)) { waiting.push(b); continue; }
    for (const p of slim(b).places) {
      if (p.mark) continue;
      places += 1;
      const u = ((rec.sections[p.i] || [])[1] || []).find((x) => p.e >= x[0] && p.e < x[0] + x[1]) || null;
      if (u && String(u[3]).split(" ").every((x) => STEP_LINES.has(x))) continue;
      if (NOT_STEPS.includes(`${b} ${p.label}`)) { met.push(`${b} ${p.label} ${u ? `${said(u[2], 40)} [${u[3]}]` : "bare"}`); continue; }
      if (faults.length < 50) faults.push(`${b} ${p.label}: ${u ? `${said(u[2], 40)} [${u[3]}]` : "no line"}`);
    }
  }
  return { faults, met, waiting, places };
};
{
  const D22 = judgeD22((b) => readRecord(recordPath(K3, b)));
  // a law over no record at all is no law held
  if (!D22.places) side("D22 (node) not judged here: no record of the resting lines was read with this index", `${D22.waiting.length} record(s) read with another index: the lines step reads them again, and the check after it judges them`);
  else check("D22 (node) the line at rest over every word place of the books is STEP's: the place's own pieces, or STEP's own words; the places where it is not are the ones named here", !D22.faults.length,
    D22.faults.length ? `${D22.faults.length}${D22.faults.length === 50 ? " or more" : ""} · ${first(D22.faults)}` : `${n0(D22.places)} places in ${BOOKS.length - D22.waiting.length} books · not STEP's at ${D22.met.length}: ${D22.met.join(", ") || "none"}${D22.waiting.length ? ` · ${D22.waiting.length} record(s) read with another index counted and not judged (${first(D22.waiting, 4)}): the lines step reads them again` : ""}`);
}

// ---- D5 (node) · beside STEP's words, the hidden sign's gap --------------------------------------------------------
/** The line a record draws over a place: the unit standing over its entry, or null. */
const recordLineOver = (rec, p) => ((rec.sections[p.i] || [])[1] || []).find((x) => p.e >= x[0] && p.e < x[0] + x[1]) || null;
/** Every record read with the default sources laid, at every place it draws STEP's own words under STEP's credit
 *  (today's line or not): each word a maqaf joins to that place (the run it stands in, read word by word) whose own
 *  reading is a sign alone is drawn as the hidden sign's gap, under the place's own credit. A run's part that is a
 *  sign alone keeps its place as a gap where another part carries words, and stands as the sign only where none
 *  does (zone.html, the run's parts under the signs switch at rest); so where STEP's words fill a word today's line
 *  drew bare, the sign beside it gives way to the gap (II Chronicles 11:11:2, II Kings 11:18:8, when the default
 *  sources were laid), and the gate's S1 held those two lines only on the pages it samples (the review of the
 *  toggles fixes, 15 November 2026). `recOf` reads a work's record; the fault H14 hands one with a gap written back
 *  as its sign. Each place beside STEP's words is said by whether STEP's words there are today's line, and those
 *  where they are not by whether any other word of the run draws words: where none does, the gap stands only because
 *  STEP's words do, a line the default sources moved when they were laid. */
const judgeGaps = (recOf = recordOf) => {
  const faults = [], beside = { bare: [], today: [], alone: [] };
  let laid = 0;
  for (const b of BOOKS) {
    const rec = recOf(b);
    if (!rec || !Array.isArray(rec.sections) || !(((rec.read_off || {}).state || {}).defaults)) continue;
    laid += 1;
    const ps = slim(b).places;
    for (const [n, t] of STEP_WORDS.get(b)) {
      const p = ps[n - 1], u = recordLineOver(rec, p);
      if (!u || u[1] !== 1 || u[3] !== MOF("step") || u[2] !== drawnStep(t)) continue;
      const today = todayAt(p, u[2]);
      // the words a maqaf joins to it, each way along the chain, within its section
      const chain = [];
      for (let j = p.n - 2; j >= 0 && ps[j].i === p.i && ps[j].jn; j -= 1) chain.push(ps[j]);
      for (let j = p.n - 1; j + 1 < ps.length && ps[j].jn && ps[j + 1].i === p.i; j += 1) chain.push(ps[j + 1]);
      for (const q of chain) {
        if (q.mark || q.kq || q.signAlone === null) continue;
        const v = recordLineOver(rec, q), credit = q.pgS.length === 1 ? `PIECE:${q.pgS[0].toUpperCase()}` : null;
        (today ? beside.today : beside.bare).push({ b, q, p });
        if (!today && !chain.some((r) => r !== q && r.signAlone === null && !blank((recordLineOver(rec, r) || [0, 0, ""])[2]))) beside.alone.push({ b, q, p });
        if (!v || v[1] !== 1 || v[2] !== SIGN_GAP || (credit && v[3] !== credit)) faults.push(`${b} ${q.label} beside STEP's words at ${p.label}: ${v ? `${said(v[2], 24)} [${v[3]}]` : "no line"}, owed the hidden sign's gap${credit ? ` [${credit}]` : ""}`);
      }
    }
  }
  return { faults, beside, laid };
};
const GAPS = judgeGaps();
check("D5  (node) beside STEP's words: every record read with the default sources laid draws each word a maqaf joins to a place of STEP's own words, whose own reading is a sign alone, as the hidden sign's gap under the place's own credit", !GAPS.faults.length,
  GAPS.faults.length ? `${GAPS.faults.length} · ${first(GAPS.faults)}` : `${GAPS.laid} of ${BOOKS.length} records · ${GAPS.beside.bare.length} beside STEP's words where today's line was bare${GAPS.beside.bare.length ? ` (${GAPS.beside.bare.map((x) => `${x.b} ${x.q.label}`).join(", ")})` : ""}, of which ${GAPS.beside.alone.length} the gap only because STEP's words stand in the run${GAPS.beside.alone.length ? ` (${GAPS.beside.alone.map((x) => `${x.b} ${x.q.label}`).join(", ")})` : ""}; ${GAPS.beside.today.length} beside them where they are today's line`);

// ---- D20 (node) · the pills the card prints, as the receipt counts them -------------------------------------------
// the cells of the receipt's picks_printed counted by the rows a pill's pick names (bake-default-picks-v1, PRINTED)
const NAMED_CELLS = ["names_a_row_of_its_own_source", "names_another_sources_row_only", "names_no_row", "printed_whole_by_a_row_it_names"];
// D20's judgment of a receipt against this check's count, set in D20's block (the harness hands it another receipt)
let judgeD20;
/** A source's pills at a place, as the card prints them where its line is printed: pick 1 (UBS's line of its pieces'
 *  pick 1s, BDB's words with the sense's number), then picks 2..n with words (UBS's numbered in each piece), each
 *  [its text, the source id that credits it]. STEP's pick 1 is its reading's (M4); its variants and alternatives M19. */
const pillsOf = (bf, p, src) => {
  const at = bf.places[p.n - 1], slot = at ? at[SLOT[src]] : 0;
  if (!slot) return [];
  if (src === "step") return slot.map((x) => [x[1], MOF("step", ["r", "v", "a"][x[0]])]).filter(([t], j) => j === 0 || hasText(t));
  if (src === "macula") return [[slot, MOF("macula")]];
  if (src === "ubs") { const seen = new Set(); return [[slot[0], MOF("ubs")], ...(slot[1] || []).filter(([pc, w]) => { const more = seen.has(pc); seen.add(pc); return more && hasText(w); }).map(([, w]) => [w, MOF("ubs")])]; }
  if (src === "bdb") return slot.map(([sense, w], j) => [w ? `${bf.bdb_words[w - 1]}${sense !== "" ? `${SENSE_SAYS}${sense}` : ""}` : null, MOF("bdb")]).filter(([t], j) => j === 0 || hasText(t));
  return [];
};
{
  // the receipt's picks_printed (bake-default-picks-v1), counted again here: under each first x with its second y in
  // each book, the pills the card prints for the source whose words the line prints (x's where x has a line; y's where
  // x has none and y fills; STEP's own words only where they print, never where they only may; STEP's picks 2..n are
  // text at rest, pills under another first), and those the card makes: no row of the pill's own source that the
  // store holds under a key the card asks there (the word's own, its pieces') prints it whole. With the ledger, each
  // pill is counted too by the rows its pick names (the ledger's: NAMED), as the bake counts them: a row
  // of the pill's own source among them, another source's row only, or none; and printed whole by a row it names that
  // stands under a key the card asks there (the row as the served store holds it, read as the card reads a pill)
  const got = Object.fromEntries(IDS.map((x) => [x, {}]));
  const misaligned = [];
  const add = (x, y, b, p, src, only1 = false) => {
    const all = pillsOf(bookRead(b), p, src), list = only1 ? all.slice(0, 1) : all;
    const at = NAMED.has(b) ? (NAMED.get(b)[p.n - 1] || {})[src] || [] : null;
    if (at && at.length !== all.length && misaligned.length < 5) misaligned.push(`${b} ${p.label} ${PILL[src]}: ${all.length} pill(s) in the book file, ${at.length} pick(s) in the ledger`);
    list.forEach(([t, own], j) => {
      const c = (got[x][y] = got[x][y] || { pills: 0, made: 0, ...Object.fromEntries(NAMED_CELLS.map((k) => [k, 0])) });
      c.pills += 1;
      if (!p.keys.some((k) => servedUnder(k).some(([m, r]) => m === own && samePill(r, t)))) c.made += 1;
      if (!at || !ROW_M) return;
      const rs = (at[j] || []).filter((r) => Number.isInteger(r) && r >= 0 && r < ROWS.length);
      c[!rs.length ? "names_no_row" : rs.some((r) => ROW_M[r] === own) ? "names_a_row_of_its_own_source" : "names_another_sources_row_only"] += 1;
      if (rs.some((r) => p.keys.includes(ROWS[r][0]) && typeof ROW_TEXT[r] === "string" && samePill(ROW_TEXT[r], t))) c.printed_whole_by_a_row_it_names += 1;
    });
  };
  let noRecord = 0;
  for (const b of BOOKS) {
    const bf = bookRead(b), rec = readRecord(recordPath(K3, b)), ix = IX.books[b];
    if (!rec) { noRecord += 1; continue; }
    const second = Object.fromEntries(IDS.map((x) => [x, autoSecond(ix.fills, x)]));
    const leaves = new Set(ix.step_leaves.map((l) => l[0]));
    for (const p of slim(b).places) {
      if (p.mark || !bf.places[p.n - 1]) continue;
      const rests = restsBareAt(bf, p, b);
      const has = Object.fromEntries(IDS.map((s) => [s, lineAt(bf, p, s) !== null && !(s === "step" && rests)]));
      // where STEP's own reading stands (call 4) its words are the line whatever today's line is, and print
      const sd = standsAt(bf, p, b), sw = sd === null ? stepWordsAt(bf, p, b) : null;
      const prints = sd !== null || (sw !== null && stepPrints(rec, p, sw));
      if (prints) add("step", "step", b, p, "step", true);
      if (second.step && leaves.has(p.n) && has[second.step]) add("step", second.step, b, p, second.step, true);
      for (const x of IDS.filter((s) => s !== "step")) {
        if (has[x]) { add(x, x, b, p, x); continue; }
        const y = second[x];
        if (y === "step" ? prints : y && has[y]) add(x, y, b, p, y);
      }
    }
  }
  // the receipt's cells held to these: pills and made always; the named-row cells where the ledger is here
  const named = !!ROW_M && NAMED.size > 0;
  judgeD20 = (receipt) => {
    const want = (receipt && receipt.picks_printed && receipt.picks_printed.by_first) || {};
    const out = [...misaligned];
    for (const x of IDS) for (const y of new Set([...Object.keys(got[x]), ...Object.keys(want[x] || {})])) {
      const g = got[x][y] || {}, w = (want[x] || {})[y] || {};
      const keys = ["pills", "made", ...(named ? NAMED_CELLS : [])].filter((k) => (g[k] || 0) !== w[k]);
      if (keys.length) out.push(`under ${PILL[x]}, ${PILL[y]}'s ${keys.map((k) => `${k} ${n0(g[k] || 0)} here, ${w[k] === undefined ? "none" : n0(w[k])} in the receipt`).join("; ")}`);
    }
    return out;
  };
  const faults = judgeD20(RECEIPT);
  const say = IDS.map((x) => `${PILL[x]}: ${Object.entries(got[x]).map(([y, c]) => `${PILL[y]} ${n0(c.pills)} (made ${n0(c.made)}${named ? `; names its own source's row ${n0(c.names_a_row_of_its_own_source)}, another's only ${n0(c.names_another_sources_row_only)}, none ${n0(c.names_no_row)}; printed whole by a row it names ${n0(c.printed_whole_by_a_row_it_names)}` : ""})`).join(", ") || "none"}`).join(" · ");
  check("D20 (node) the receipt's pills the card prints (picks_printed), each source's where its words print and STEP's only where its own words print, and those the card makes, no row of the pill's own source under a key the card asks printing it, are this check's; with the ledger, so are its cells by the rows each pill's pick names", !!RECEIPT && !faults.length && !noRecord,
    faults.length ? `${faults.length} · ${first(faults, 2)}` : `${say}${noRecord ? ` · ${noRecord} works with no record` : ""}`);
  if (!named) side("D20 (node) the cells by the rows each pill's pick names not judged here", ledgerFault || "the ledger is not on this machine (give --ledger)");
}

// ---- D19 (node) · the source words ----------------------------------------------------------------------------
/** The "/"-bearing texts the page keeps whole for a first source in a book (rebuildSourceWords): its lines and its
 *  picks, and the second's where it has none; under STEP only the second's lines where STEP leaves a word. */
const picksText = (bf, n, src) => {
  const at = bf.places[n - 1], slot = at ? at[SLOT[src]] : 0;
  if (!slot) return [];
  if (src === "macula") return hasText(slot) ? [slot] : [];
  if (src === "ubs") return (slot[1] || []).map(([, w]) => w).filter(hasText);
  if (src === "bdb") return slot.map(([s, w]) => (w ? (s !== "" ? `${bf.bdb_words[w - 1]}${SENSE_SAYS}${s}` : bf.bdb_words[w - 1]) : null)).filter(hasText);
  return [];
};
const sourceWords = (b, first, second) => {
  const out = new Set();
  const add = (t) => { if (typeof t === "string" && t.includes("/")) out.add(t); };
  const e = IX.books[b];
  if (first === "step") { if (second) for (const leaf of e.step_leaves) add(leafLine(leaf, second)); return out; }
  const bf = bookRead(b);
  for (const p of slim(b).places) {
    if (p.mark || !bf.places[p.n - 1]) continue;
    const t1 = lineAt(bf, p, first, false, false);
    add(t1); picksText(bf, p.n, first).forEach(add);
    if (second && second !== "step" && !t1) { add(lineAt(bf, p, second, false, false)); picksText(bf, p.n, second).forEach(add); }
  }
  return out;
};
const MEASURED_COLLISIONS = [["M3", "thumbs/big toes of"]];
{
  const atRest = [], all = new Set(), perBook = new Map();
  for (const b of BOOKS) {
    const s = autoSecond(IX.books[b].fills, "step");
    for (const t of sourceWords(b, "step", s)) atRest.push(`${b} ${said(t)}`);
    const mine = new Set();
    for (const x of IDS.filter((y) => y !== "step")) for (const z of [null, ...IDS.filter((y) => y !== x)]) for (const t of sourceWords(b, x, z)) { mine.add(t); all.add(t); }
    perBook.set(b, mine);
  }
  // every row of the served store that prints one of them, and every zone's baked table
  const hits = [];
  const m4 = [];
  for (let i = 0; i < 256; i += 1) {
    const served = shard(i.toString(16).padStart(2, "0"));
    for (const [key, rows] of Object.entries(served)) for (const r of rows) {
      if (!Array.isArray(r)) continue;
      if (typeof r[1] === "string" && all.has(r[1])) { hits.push([r[3], r[1]]); if (r[3] === "M4") m4.push([key, r[1]]); }
    }
  }
  const inBook = [];
  for (const [key, t] of m4) for (const b of BOOKS) if (perBook.get(b).has(t) && slim(b).places.some((p) => p.keys.includes(key))) inBook.push(`${b} ${said(t)}`);
  // a line of the table prints the same whatever source stands: with STEP's aligned translation credited its "/" parts
  // pieces and draws " + ", and a source's words that read alike would print the line whole; with it not credited the "/"
  // is that source's own stroke and the page prints it whole always (zone.html WHOLE_WORDS, ship 45)
  const glossHits = [], ownStroke = [];
  for (const b of BOOKS) for (const { v, by } of slim(b).gloss) if (perBook.get(b).has(v)) { if (!by.length || by.includes("M4")) glossHits.push(`${b} ${said(v)}`); else ownStroke.push(`${b} ${said(v)} [${by.join(" ")}]`); }
  const got = [...new Set(hits.map(([m, t]) => `${m} ${t}`))].sort();
  const want = MEASURED_COLLISIONS.map(([m, t]) => `${m} ${t}`).sort();
  check("D19 (node) the source words the page prints whole: none at rest; under each source none a TAHOT row prints in that book; the store's rows that print one are the ones measured, and no zone's table holds one that STEP's aligned translation is credited with",
    !atRest.length && !inBook.length && same(got, want) && !glossHits.length,
    `${n0(all.size)} texts with a "/" over ${BOOKS.length} books · at rest ${atRest.length ? first(atRest) : "none"} · TAHOT rows ${inBook.length ? first(inBook) : "none"} · store rows ${got.map((x) => said(x, 40)).join(", ") || "none"}${same(got, want) ? " (as measured)" : ` (measured: ${want.map((x) => said(x, 40)).join(", ")})`} · zone tables ${glossHits.length ? first(glossHits) : "none"}${ownStroke.length ? `; a line that is another source's own words, printed whole: ${first(ownStroke)}` : ""}`);
}

// ==== THE PAGE ====================================================================================================
const PAGE = !NODE_ONLY && !SELF_TEST;
const HARNESS_PAGE = SELF_TEST && !NODE_ONLY;
const byPlaces = [...BOOKS].sort((a, b) => IX.books[a].places - IX.books[b].places || (a < b ? -1 : 1));
// w1: the smallest work holding a place both STEP and its second leave; w2: the smallest where STEP has no second
const W1 = byPlaces.find((b) => slim(b).places.some((p) => !p.mark && lineAt(bookRead(b), p, "step") === null && !FILLS.get(b).has(p.n))) || byPlaces.find((b) => b === "nahum") || byPlaces[0] || null;   // (none left since every word reads its place: a small work whose sources each have a second to choose)
const W2 = byPlaces.find((b) => !autoSecond(IX.books[b].fills, "step")) || null;
const W4 = zonesOnDisk().find((z) => !IX.books[z]) || null;
const pageErrors = [], unsettled = [];
let tree = null, browser = null;
const sectionsOf = (b) => slim(b).sections;
const placeIn = new Map();   // book -> Map("i:e" -> place)
const placeAt = (b, i, e) => {
  if (!placeIn.has(b)) placeIn.set(b, new Map(slim(b).places.map((p) => [`${p.i}:${p.e}`, p])));
  return placeIn.get(b).get(`${i}:${e}`) || null;
};
/** The words of a reading the place gives across words, the one a place is a word of, or null: a word whose reading
 *  ends with a hyphen and the next word of its section that is not a mark, whether or not that one's begins with one
 *  (TAHOT's «Beth-» «-lehem» and «Tubal-» «Cain» alike: the review of the toggles fixes, 15 November 2026). */
const acrossIn = new Map();   // book -> Map(n -> places)
const acrossOf = (b, p) => {
  if (!acrossIn.has(b)) {
    const m = new Map();
    let prev = null;
    for (const q of slim(b).places) {
      if (q.mark) continue;
      if (prev && prev.i === q.i && prev.endsHalf) { const c = m.get(prev.n) || [prev]; c.push(q); m.set(prev.n, c); m.set(q.n, c); }
      prev = q;
    }
    acrossIn.set(b, m);
  }
  return p ? acrossIn.get(b).get(p.n) || null : null;
};

// the page has said every line stands as the sources in force draw it (window.__default.ready: at once where the line
// rests on STEP or no source is in force, under MACULA, UBS or BDB once that source's book file is here; failed where
// it could not be fetched). A page that does not say so in 30 s is a fault, thrown and said under the law whose page it
// was (the completeness critic of 15 November 2026: this wait ran out its 60 s at every open at rest and was
// swallowed, so a page that never said it passed)
const ready = async (p) => {
  const said = await p.waitForFunction(() => { const d = window.__default; return !d || d.ready || d.failed; }, null, { timeout: 30000 }).then(() => true, () => false);
  if (!said) throw new Error("the page did not say in 30 s that its lines stand as the sources in force draw them (window.__default.ready)");
};
/** A page of a work, opened as a first visit opens it: nothing kept on the device but `kept`, the files named in
 *  `refuse` refused, those in `serve` answered by the function given. What it asks for and every error it throws are
 *  kept with it. */
const open = async (work, { query = "", kept = {}, refuse = [], serve = [] } = {}) => {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } });
  await ctx.addInitScript((k) => { try { if (!sessionStorage.getItem("dp-check")) { localStorage.clear(); for (const [a, v] of Object.entries(k)) localStorage.setItem(a, v); sessionStorage.setItem("dp-check", "1"); } } catch { /* a page with no memory is a first visit */ } }, kept);
  const p = await ctx.newPage();
  const asked = [], errors = [];
  p.on("pageerror", (e) => { const m = String((e && e.message) || e).slice(0, 160); errors.push(m); pageErrors.push(`${work}${query}: ${m}`); });
  p.on("request", (r) => asked.push(r.url().replace(tree.base, "").split("?")[0]));
  for (const pat of refuse) await p.route(pat, (r) => r.abort());
  for (const [pat, fn] of serve) await p.route(pat, fn);
  // (a choice kept on the device is read under ?rail=all alone since ship 32: a visit that keeps one opens there)
  await p.goto(`${tree.base}/zone.html?b=${work}${query}${Object.keys(kept).length && !/[?&]rail=all/u.test(query) ? "&rail=all" : ""}`, { waitUntil: "networkidle", timeout: 120000 });
  await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 });
  await ready(p);
  return { ctx, p, asked, errors, work, close: () => ctx.close() };
};
const INDEX_AT = "**/data/default-picks/index.json";
const bookAt = (b) => `**/data/default-picks/${IX.books[b] ? IX.books[b].file : `${b}.bin`}`;
/** The lines of a work as linesOnPage reads them; a reading that does not come to rest is said (D16). */
const lines = async (s, opts = {}) => {
  try { return await linesOnPage(s.p, { settleMs: 300, ...opts }); } catch (e) { unsettled.push(`${s.work}: ${String(e.message).slice(0, 140)}`); return null; }
};
const press = async (s, id) => { await s.p.evaluate((x) => { const b = document.getElementById(x); if (b) b.click(); }, id); await s.p.waitForTimeout(250); await ready(s.p); };
/** IN THE PAGE. The row's source pills, the note under them, what the device keeps and what the page says. */
const rowNow = () => {
  const pills = [...document.querySelectorAll("#default-pick button")].map((b) => ({ id: b.id, text: b.textContent.trim(), pressed: b.getAttribute("aria-pressed"), disabled: b.disabled, title: b.title,
    dir: ((document.getElementById(b.getAttribute("aria-describedby") || "") || {}).textContent || "").trim() }));
  const g = document.getElementById("default-pick"), note = document.getElementById("default-note");
  const say = note ? note.querySelector(".say") : null;
  const chooser = note ? [...note.querySelectorAll(".def-order button")].map((b) => ({ y: b.dataset.second, text: b.textContent.trim(), pressed: b.getAttribute("aria-pressed") === "true", disabled: b.disabled, id: b.id || "" })) : [];
  let kept = null, keptSecond = null, order = null;
  try { kept = localStorage.getItem("fh.defaults"); keptSecond = localStorage.getItem("fh.defaults.second"); order = localStorage.getItem("fh.def.order"); } catch { /* nothing kept */ }
  return { pills, groupHidden: !g || g.hidden, noteHidden: !note || note.hidden, say: say ? say.textContent : null, chooser, kept, keptSecond, order, state: window.__default ? JSON.parse(JSON.stringify(window.__default)) : null };
};
const row = (s) => s.p.evaluate(rowNow);
/** The Menu, opened as a reader opens it from the bar, and its buttons. */
const menu = async (s) => {
  await s.p.evaluate(() => window.scrollTo(0, Math.min(document.body.scrollHeight - innerHeight, 2400)));
  await s.p.waitForTimeout(400);
  await s.p.waitForSelector("#nav:not([hidden])", { timeout: 5000 }).catch(() => {});
  if (await s.p.evaluate(() => { const m = document.getElementById("menuPick"); return !!m && m.hidden; })) await s.p.click("#navMenu").catch(() => {});
  await s.p.waitForTimeout(200);
  return s.p.evaluate(() => { const m = document.getElementById("menuPick"); return !m ? null : { open: !m.hidden, items: [...m.querySelectorAll("button")].map((x) => ({ id: x.dataset.for || "", text: (x.firstChild || {}).textContent || "", pressed: x.getAttribute("aria-pressed"), said: (x.lastChild || {}).textContent || "" })) }; });
};

// ---- the model of a line ------------------------------------------------------------------------------------------
/** The line a word reads from the default sources: X's own, else the second's, else STEP's as it rests (STEP fills
 *  out last, the owner, 16 November 2026), else none, which is today's line; a pair keeps today's line. The line under STEP, first or second, is today's line, or STEP's own words where today's
 *  line is `bare` and the index carries them (step_words), under STEP's credit and drawn as a reading's packing; STEP's
 *  second fills only the places STEP leaves. Where STEP's own reading stands (steps-reading-stands-rule-v1, call 4 as
 *  the lead landed it: the index's [n, words, 1]) the line under STEP, first or second, is STEP's own words whatever
 *  today's line is, and at a pair among those places it is so under STEP's layer alone (X is STEP, as at rest and while
 *  another source waits for its book file: the page's dfltPairStands); under another source the pair keeps today's
 *  line. `line` is the text as the page draws it. */
/** THE WORDS A SOURCE'S LINE READS (default-spans-rule-v1; zone.html dfltSpans, dfltSpanRead, dfltSpanWhole): per
 *  book and source, the units the book's file gives that are filed with a line of the source (lineAt: the first
 *  place it is filed where the source prints one, a pair not asked, as the page's lineOf), each place of a unit to
 *  its unit, and each place a unit's line is filed at that is none of its words. `whole`: no word of it a pair. */
const spansIn = new Map();
const spansOf = (b, X) => {
  if (!spansIn.has(b)) {
    const bf = bookRead(b), ps = slim(b).places, by = {};
    for (const src of ["macula", "ubs", "bdb"]) {
      const at = new Map(), beside = new Map(), units = [];
      for (const u of ((bf.spans || {})[src]) || []) {
        if (!Array.isArray(u) || !Array.isArray(u[0]) || !Array.isArray(u[1]) || u[0].length < 2) continue;
        const lineN = u[1].find((n) => ps[n - 1] && lineAt(bf, ps[n - 1], src, false, false) !== null) || null;
        if (!lineN) continue;
        const unit = { src, ns: u[0], filed: u[1], lineAt: lineN, whole: u[0].every((n) => ps[n - 1] && !ps[n - 1].mark && !ps[n - 1].kq) };
        units.push(unit);
        for (const n of unit.ns) at.set(n, unit);
        for (const n of unit.filed) if (!unit.ns.includes(n)) beside.set(n, unit);
      }
      by[src] = { at, beside, units };
    }
    spansIn.set(b, by);
  }
  return spansIn.get(b)[X] || { at: new Map(), beside: new Map(), units: [] };
};
const layerAt = (b, X, Y, p, bare = false) => {
  if (!p || p.mark) return null;
  const bf = bookRead(b);
  const of = (src, t, layer) => (t ? { src, text: t, line: src === "step" ? drawnStep(t) : drawn(t), m: MOF(src), layer } : null);
  const stands = standsNow(b).get(p.n) || null;
  if (p.kq) return X === "step" ? of("step", stands, "first") : null;
  const stepOwn = (layer) => of("step", stands || (bare ? STEP_WORDS.get(b).get(p.n) || null : null), layer);
  if (X === "step") {
    const leaf = IX.books[b].step_leaves.find((r) => r[0] === p.n);
    return of(Y, leaf && Y ? leafLine(leaf, Y) : null, "second") || stepOwn("first");
  }
  // a word of a unit of X's takes the unit's one line, read where it is filed; a unit with a pair in it is not
  // read, and a line filed beside the words it reads is not this word's (zone.html defaultAtWord)
  const sp = spansOf(b, X), u = sp.at.get(p.n) || null;
  if (u && u.whole) { const t = of(X, lineAt(bf, slim(b).places[u.lineAt - 1], X, false, false), "first"); if (t) return Object.assign(t, { unit: u }); }
  const t1 = u || sp.beside.has(p.n) ? null : of(X, lineAt(bf, p, X), "first");
  if (t1) return t1;
  if (Y === "step") return stepOwn("second");
  // STEP FILLS OUT LAST (the owner, 16 November 2026): where neither X nor its second has a line, STEP's line as it
  // rests, its own words where its reading stands (standsAt) or today's line is bare, as under STEP itself
  return (Y ? of(Y, lineAt(bf, p, Y), "second") : null) || of("step", standsAt(bf, p, b) ?? (bare ? STEP_WORDS.get(b).get(p.n) || null : null), "rest");
};
/** A word of a reading the place gives across words takes a source's line only where that source has a line at every
 *  word of it, and else keeps today's line, as its neighbor does (the review of 15 November 2026: under MACULA and UBS
 *  one half stood alone, «Bethlehem» «-lehem» at Ruth 1:1:10-11). A word its own place pieces read is read by STEP,
 *  whose layer is the line as it rests: where STEP's words are the line at a word of such a reading, a neighbor its
 *  pieces read holds no half alone (the page's dfltAcross, ship 5: II Samuel 6:10:15-16, «Obed-» from the pieces and
 *  «Edom» where STEP's own reading stands). d: the word's own layer (layerAt). */
const wholeAcross = (b, X, Y, p, d) => {
  // a unit of the source's own data is read by it at every word (zone.html dfltAcross)
  if (d && d.unit) return d;
  const across = d ? acrossOf(b, p) : null;
  return !across || across.every((q) => q === p || (layerAt(b, X, Y, q) || {}).src === d.src || (d.src === "step" && q.pgA)) ? d : null;
};
/** BESIDE STEP'S WORDS, THE HIDDEN SIGN'S GAP, in the model as on the page: where the model draws STEP's own words at
 *  a place under STEP's credit, each word a maqaf joins to that place whose own reading is a sign alone, drawn as its
 *  sign in the model, is drawn as the hidden sign's gap under the credit it had (the run's parts under the signs
 *  switch at rest; judgeGaps holds the records to the same). Daniel 1:16: the object marker beside «delicaci[es] +
 *  their». */
const besideSteps = (b, model) => {
  const ps = slim(b).places, own = STEP_WORDS.get(b);
  for (const [n, t] of own) {
    const p = ps[n - 1], u = p && model[p.i] ? model[p.i].get(p.e) : null;
    if (!u || u[1] !== 1 || u[3] !== MOF("step") || u[2] !== drawnStep(t)) continue;
    const chain = [];
    for (let j = p.n - 2; j >= 0 && ps[j].i === p.i && ps[j].jn; j -= 1) chain.push(ps[j]);
    for (let j = p.n - 1; j + 1 < ps.length && ps[j].jn && ps[j + 1].i === p.i; j += 1) chain.push(ps[j + 1]);
    for (const q of chain) {
      if (q.mark || q.kq || q.signAlone === null) continue;
      const v = model[q.i].get(q.e);
      if (v && v[1] === 1 && !blank(v[2]) && signOnly(v[2])) model[q.i].set(q.e, [v[0], 1, SIGN_GAP, v[3]]);
    }
  }
  return model;
};
/** Every line of a work under X with its second Y, from today's lines (`base`, the page read with no default layer):
 *  per section, its units by their first entry, as linesOnPage gives them. A joined run keeps its line unless X
 *  reads every word of it, and then each word reads X's line; a word of a reading the place gives across words keeps
 *  its line unless one source has a line at every word of it (wholeAcross). */
const modelOf = (b, X, Y, base) => besideSteps(b, sectionsOf(b).map((sec, i) => {
  const m = new Map(), covered = new Set();
  for (const u of (base.sections[i] || { units: [] }).units) {
    const [f, c] = u;
    for (let e = f; e < f + c; e += 1) covered.add(e);
    if (c > 1) {
      const run = Array.from({ length: c }, (_, j) => placeAt(b, i, f + j));
      // X's own line at a word of the run, a unit's line where the word is one of a unit's (and then only where the
      // whole unit stands in this run: a unit with a word outside it stands apart, and its words rest)
      const firstOf = (p) => {
        const d = p && !p.mark && !p.kq ? layerAt(b, X, Y, p) : null;
        return d && d.layer === "first" && d.src === X && !(d.unit && !d.unit.ns.every((n) => run.some((q) => q && q.n === n))) ? d : null;
      };
      const takes = X !== "step" && run.every((p) => firstOf(p) !== null);
      if (takes) for (const p of run) m.set(p.e, [p.e, 1, firstOf(p).line, MOF(X)]);
      else m.set(f, u);
      continue;
    }
    const d = wholeAcross(b, X, Y, placeAt(b, i, f), layerAt(b, X, Y, placeAt(b, i, f), blank(u[2])));
    m.set(f, d ? [f, 1, d.line, d.m] : u);
  }
  for (let e = 0; e < sec.words; e += 1) {
    if (covered.has(e)) continue;
    const d = wholeAcross(b, X, Y, placeAt(b, i, e), layerAt(b, X, Y, placeAt(b, i, e), true));
    if (d) m.set(e, [e, 1, d.line, d.m]);
  }
  return m;
}));
/** w5: the smallest work where each source other than STEP reads a reading the place gives across words in part, a
 *  word of it with that source's line as the model has it and the hold taking it back to today's line (wholeAcross),
 *  every word of the reading under a line of its own in the record of the resting lines, so outside any run drawn
 *  whole (where the run's own rule holds it). D7 then meets the hold under every source (the review of the toggles
 *  fixes, 15 November 2026: every such word of w1-w3 sat inside a run drawn whole, and D7 stayed green with the
 *  page's hold taken out). Found from the data, as check-rulings-under-sources-v1 finds U5's work. Per source, the
 *  first word of each such reading. */
const heldHalvesIn = (b) => {
  const rec = recordOf(b);
  if (!rec || !Array.isArray(rec.sections)) return null;
  acrossOf(b, null);
  const groups = [...new Set(acrossIn.get(b).values())];
  const own = (q) => { const u = recordLineOver(rec, q); return !u || u[1] === 1; };
  const bare = (q) => { const u = recordLineOver(rec, q); return !u || blank(u[2]); };
  return Object.fromEntries(IDS.filter((x) => x !== "step").map((X) => {
    const Y = autoSecond(IX.books[b].fills, X);
    return [X, groups.filter((g) => g.every(own) && g.some((q) => { const d = layerAt(b, X, Y, q, bare(q)); return !!d && !wholeAcross(b, X, Y, q, d); })).map((g) => g[0].label)];
  }));
};
const W5 = PAGE ? byPlaces.find((b) => { const h = heldHalvesIn(b); return !!h && Object.values(h).every((l) => l.length > 0); }) || null : null;
/** THE UNITS (zone.html dfltUnitOf): per work, the words of one reading the place gives across words (acrossOf) and of
 *  one entry across words (the lattice's headword the same at each word, its letters running across their boundary),
 *  each as its places. */
const unitGroupsIn = new Map();   // book -> [[place, ...], ...]
const unitGroupsOf = (b) => {
  if (!unitGroupsIn.has(b)) {
    const z = zoneRead(b), groups = [];
    const letters = (t) => [...String(t || "").normalize("NFD")].filter((c) => { const n = c.codePointAt(0); return n >= 0x5d0 && n <= 0x5ea; }).join("");
    acrossOf(b, null);
    for (const g of new Set(acrossIn.get(b).values())) groups.push(g);
    (z.sections || []).forEach((sec, i) => {
      const live = (sec.words || []).map((w, e) => ({ w, p: placeAt(b, i, e) })).filter((x) => x.w && !x.w.mark && !x.w.kq);
      for (let a = 0; a < live.length;) {
        let c = a;
        while (live[a].w.h && c + 1 < live.length && live[c + 1].w.h === live[a].w.h) c += 1;
        const ks = live.slice(a, c + 1).map((x) => letters(x.w.k)), h = letters(live[a].w.h), at = c > a && h ? ks.join("").indexOf(h) : -1;
        if (at >= 0) {
          let from = -1, to = -1, pos = 0;
          ks.forEach((k, x) => { if (from < 0 && at < pos + k.length) from = x; if (at + h.length > pos) to = x; pos += k.length; });
          if (to > from) groups.push(live.slice(a + from, a + to + 1).map((x) => x.p));
        }
        a = c + 1;
      }
    });
    unitGroupsIn.set(b, groups);
  }
  return unitGroupsIn.get(b);
};
/** IN THE PAGE. Per section, the entries of each run on the page (counted as linesOnPage counts them). */
const runsInPage = () => [...document.querySelectorAll("section.seg")].map((s) => {
  const he = s.querySelector(".he-text");
  if (!he) return [];
  const wbs = [...he.querySelectorAll(".wb")];
  return [...he.querySelectorAll(".wjoin")].map((r) => [...r.querySelectorAll(".wb")].map((w) => wbs.indexOf(w)));
});
/** The model with each unit as the page draws it (zone.html dfltUnitOf, dfltTogether, refreshJoinGloss). A unit is a
 *  group every word of which takes one source's line under X with its second Y (not STEP's; wholeAcross over
 *  layerAt) from one and the same pick in its book file. Where its words stand in one run of the page (`runs`,
 *  runsInPage), one line over all its words (one part over them where the run reads in parts); where they stand
 *  apart, each keeps today's line (`base`, the line as it rests), as the page holds it. A run the model keeps whole
 *  keeps its own line either way. */
const unitsOnce = (b, X, Y, model, runs, base) => {
  const bf = bookRead(b);
  // the units the book's file gives from the source's own data come first (zone.html dfltUnitOf asks them first),
  // each marked as its unit; a group told by the older marks is no unit where a word of it is one of those
  const told = spansOf(b, X).units.filter((u) => u.whole).map((u) => Object.assign(u.ns.map((n) => slim(b).places[n - 1]), { unit: u }));
  for (const g of [...told, ...unitGroupsOf(b)]) {
    if (!g.length || g.some((p) => !p || p.i !== g[0].i)) continue;
    const ds = g.map((p) => wholeAcross(b, X, Y, p, layerAt(b, X, Y, p)));
    if (!ds[0] || ds[0].src === "step" || ds.some((d) => !d || d.src !== ds[0].src || d.layer !== ds[0].layer)) continue;
    if (g.unit ? ds.some((d) => d.unit !== g.unit) : ds.some((d) => d.unit)) continue;
    const pick = (p) => JSON.stringify((bf.places[p.n - 1] || [])[SLOT[ds[0].src]]);
    if (!g.unit && g.some((p) => pick(p) !== pick(g[0]))) continue;
    const m = model[g[0].i], es = g.map((p) => p.e);
    if (!m) continue;
    const single = (e) => { const u = m.get(e); return !!u && u[1] === 1; };
    if ((runs[g[0].i] || []).some((r) => es.every((e) => r.includes(e)))) {
      if (!es.every(single)) continue;
      for (const e of es.slice(1)) m.delete(e);
      m.set(es[0], [es[0], es.length, ds[0].line, ds[0].m]);
      continue;
    }
    const rest = new Map((base.sections[g[0].i] || { units: [] }).units.filter((u) => u[1] === 1).map((u) => [u[0], u]));
    // the line a word rests on is today's, and STEP's own words where today's line is bare (zone.html dfltHeldLine,
    // ship 10: Daniel 1:8, the first word of the king's food, stood blank under MACULA, UBS and BDB)
    for (const p of g) {
      const e = p.e;
      if (!single(e)) continue;
      const r = rest.get(e) || null, t = !r || blank(r[2]) ? STEP_WORDS.get(b).get(p.n) || null : null;
      if (t) m.set(e, [e, 1, drawnStep(t), MOF("step")]);
      else if (r) m.set(e, r);
      else m.delete(e);
    }
  }
  return besideSteps(b, model);
};
/** Where a reading differs from the model, each said by its verse and entry. */
const differ = (b, model, got, skip = new Set()) => {
  const out = [];
  model.forEach((m, i) => {
    const g = new Map(((got.sections[i] || {}).units || []).map((u) => [u[0], u]));
    for (const e of [...new Set([...m.keys(), ...g.keys()])].sort((x, y) => x - y)) {
      if (skip.has(`${i}:${e}`) || same(m.get(e), g.get(e))) continue;
      out.push({ i, e, want: m.get(e) || null, got: g.get(e) || null, where: `${b} ${sectionsOf(b)[i].label} entry ${e + 1}` });
    }
  });
  return out;
};
const sayDiff = (d) => `${d.where}: ${d.got ? `${said(d.got[2], 30)} [${d.got[3]}]` : "no line"}, owed ${d.want ? `${said(d.want[2], 30)} [${d.want[3]}]` : "no line"}`;
const unitCount = (r) => (r ? r.sections.reduce((a, s) => a + s.units.length, 0) : 0);

// ---- the card -----------------------------------------------------------------------------------------------------
/** IN THE PAGE. The card standing open, as a reader reads it. */
const cardNow = () => {
  const h = document.getElementById("hud");
  const pills = [...document.querySelectorAll("#hud > .rows .b-read .r-pills button")];
  const pressed = pills.find((x) => x.getAttribute("aria-pressed") === "true");
  const more = (el) => (el ? [...el.querySelectorAll(".r-more > span")].map((x) => x.textContent) : []);
  const piece = document.querySelector("#hud .r-piece:not(.r-sug)");
  const act = document.querySelector(".wb.active");
  const g = act ? act.querySelector(":scope > .g") : null;
  const c = g ? g.cloneNode(true) : null;
  if (c) c.querySelectorAll(".g-lic").forEach((x) => x.remove());
  return {
    open: !!h && !h.hidden, n: pills.length,
    pills: pills.map((x) => `${x.getAttribute("aria-pressed") === "true" ? "*" : ""}${x.textContent.trim()}`),
    first: pills[0] ? { text: pills[0].textContent.trim(), title: pills[0].title || "", by: pills[0].dataset.by || "", pressed: pills[0] === pressed } : null,
    pressed: pressed ? pressed.textContent.trim() : null, pressedBy: pressed ? pressed.dataset.pointerBy || "" : "",
    now: ((document.querySelector("#hud .r-now .v") || {}).textContent || "").trim(), nowK: ((document.querySelector("#hud .r-now .k") || {}).textContent || "").trim(),
    line: c ? c.textContent.trim() : null, chosen: !!(act && act.classList.contains("chosen")),
    piece: piece ? { i: ((piece.querySelector(":scope > i") || {}).textContent || ""), b: ((piece.querySelector(":scope > b") || {}).textContent || ""), more: more(piece) } : null,
    dflt: [...document.querySelectorAll("#hud .r-dflt")].map((x) => ({ src: x.dataset.src, i: ((x.querySelector(":scope > i") || {}).textContent || ""), b: ((x.querySelector(":scope > b") || {}).textContent || ""), n: ((x.querySelector(":scope > .n") || {}).textContent || ""), on: !!x.querySelector(".r-on"), more: more(x) })),
    sug: !!document.querySelector("#hud .r-sug"),
    core: !!document.querySelector('#hud .b-cell .s-pills button[aria-pressed="true"]') && document.querySelectorAll("#hud .b-cell .s-pills button").length > 1,
  };
};
/** Whether a card's pressed pill puts `t` on the line: its text as it prints, or, where the pill took the pointers
 *  resolving to its reading (it names their rows apart, data-pointer-by), the reading without the pointer printed
 *  beside it on the pill alone, the case folded (pointer-one-pill-rule-v1, question 12 of relay v189, ship 5: the
 *  fold matched the pointer to the reading by its printed form, case aside; lineOfPill, as eleven other checks read
 *  such a pill). `draw` draws that reading as the line draws it (drawnStep for STEP's own words). */
const pressedOn = (c, t, draw = (x) => x) => c.pressed !== null && (c.pressedBy ? fold(draw(lineOfPill(c.pressed, c.pressedBy))).toLowerCase() === fold(t).toLowerCase() : fold(draw(c.pressed)) === fold(t));
const settledCard = async (s, test = (c) => c.open && (c.n > 0 || c.dflt.length > 0)) => {
  let last = "", now = null;
  for (let k = 0; k < 40; k += 1) {
    await s.p.waitForTimeout(150);
    now = await s.p.evaluate(cardNow);
    const key = JSON.stringify(now);
    if (test(now) && key === last) return now;
    last = key;
  }
  return now;
};
/** A word's card, opened by its address (verse and number among the verse's words), as a reader's link opens it. */
const openAt = async (s, label) => {
  await s.p.keyboard.press("Escape"); await s.p.waitForTimeout(120);
  await s.p.evaluate((h) => { location.hash = h; }, label);
  return settledCard(s);
};
const shut = async (s) => { await s.p.keyboard.press("Escape"); await s.p.waitForTimeout(120); };
/** The first `k` words of a work that stand under a line of their own, opened by a press as a reader presses them. */
const firstCards = async (s, k) => {
  const out = [];
  for (let j = 0; j < k; j += 1) {
    const ok = await s.p.evaluate((x) => {
      const wb = [...document.querySelectorAll("section.seg .he-text .wb:not(.mark)")].filter((w) => !w.closest(".wjoin") && w.querySelector(":scope > .g:not(.bare)"))[x];
      if (!wb) return null;
      wb.scrollIntoView({ block: "center" }); (wb.querySelector(".w span") || wb.querySelector(".w")).click();
      const sec = wb.closest("section.seg");
      return { sec: Number(String(sec.id).slice(1)), e: [...sec.querySelectorAll(".he-text .wb")].indexOf(wb) };
    }, j);
    if (!ok) break;
    const c = await settledCard(s);
    out.push({ ...ok, ...c });
    await shut(s);
  }
  return out;
};

if (PAGE || HARNESS_PAGE) {
  tree = await serveTree(K3);
  browser = allSources(await (await loadPlaywright()).chromium.launch(launchOptions()));
}

// what a source's other picks say on the card, after its line: « · 2 «pleasant» (another number)»
const moreWant = (b, n, src) => {
  const bf = bookRead(b), at = bf.places[n - 1], slot = at ? at[SLOT[src]] : 0;
  if (!slot) return [];
  // a pick with no words says so before its note, never a bare note (zone.html dfltMore; the review of 14 November 2026)
  const one = (k, w, note) => ` · ${k}${w ? ` «${w}»` : " (no words given)"}${note ? ` (${note})` : ""}`;
  // a reading after STEP's first (kind r again) is the word read in more than one, said so: «STEP reads this word as two»
  const rs = src === "step" ? slot.filter((x) => x[0] === 0).length : 0, rFirst = src === "step" ? slot.findIndex((x) => x[0] === 0) : -1;
  const asMany = rs > 1 ? `STEP reads this word as ${["", "one", "two", "three", "four"][rs] || rs}` : "";
  if (src === "step") return slot.map((x, j) => ({ k: j + 1, w: x[1] || null, note: x[0] === 1 ? `a meaning variant${x[2] ? `, ${x[2]}` : ""}` : x[0] === 2 ? "another number" : j !== rFirst ? asMany : "" })).filter((x) => x.k >= 2).map((x) => one(x.k, x.w, x.note));
  if (src === "ubs") {
    let piece = null, k = 0;
    const all = (slot[1] || []).map(([pc, w]) => { if (pc !== piece) { piece = pc; k = 0; } k += 1; return { k, w: w || null }; });
    return all.filter((x) => !(x.k === 1 && linePick(x.w) && hasText(slot[0]))).map((x) => one(x.k, x.w, ""));
  }
  if (src === "bdb") {
    const ps = slot.map(([sense, w], j) => ({ k: j + 1, w: w ? bf.bdb_words[w - 1] : null, note: sense !== "" ? `sense ${sense}` : THE_ENTRY }));
    return ps.filter((x) => !(x.k === 1 && !!ps[0].w)).map((x) => one(x.k, x.w, x.note));
  }
  return [];
};
const SUG = existsSync(join(K3, "data", "source-suggested", "index.json")) ? readJson(join(K3, "data", "source-suggested", "index.json")) : null;
const V = {};   // each page law's faults and what it saw
const law = (k) => { if (!V[k]) V[k] = { faults: [], saw: [] }; return V[k]; };

/** Today's lines of a work: the page served an index that names no source (NO_SOURCE), so no source is in force and
 *  it draws no default layer, while the index's places where STEP's own reading stands still give their words a
 *  reading of their own, as a run reads them under every source (run-reads-its-words-rule-v1 counts call 4's stands,
 *  ship 5: with the index refused, II Samuel 6:10:15-16 «Obed-Edom» read whole, and under every source the page reads
 *  its words, «Obed-» from the place's pieces and «Edom»). A run these lines draw whole where every word of it has a
 *  reading of its own at the place is a fault of D7 (runsReadWhole). */
const NO_SOURCE_INDEX = JSON.stringify({ ...IX, sources: [] });
const NO_SOURCE = [INDEX_AT, (r) => r.fulfill({ status: 200, contentType: "application/json", body: NO_SOURCE_INDEX })];
/** The lines over several entries in `base` that are runs every word of which has a reading of its own at the place:
 *  its place pieces, every one saying something (as placeLine reads them with nothing switched off), or a place where
 *  STEP's own reading stands (the index's [n, words, 1]); a bridged mark is no word of it. Each said in words. */
const runsReadWhole = (b, base) => {
  const stands = standsNow(b), out = [];
  base.sections.forEach((sec, i) => {
    for (const u of sec.units || []) {
      if (u[1] < 2) continue;
      const ws = Array.from({ length: u[1] }, (_, j) => placeAt(b, i, u[0] + j)).filter((p) => p && !p.mark);
      if (ws.length && ws.every((p) => p.pgA || stands.has(p.n))) out.push(`${b} ${sectionsOf(b)[i].label} entry ${u[0] + 1}: today's lines draw ${said(u[2], 30)} [${u[3]}] over ${u[1]} entries, and every word of the run has its own reading at the place${ws.some((p) => stands.has(p.n)) ? " (STEP's own reading stands at a word of it)" : ""}: it reads its words`);
    }
  });
  return out;
};
/** A one-word line of a word joined to its neighbor where STEP's own reading stands, as STEP's words, or null. */
const standsInRun = (b, i, u) => {
  if (u[1] !== 1) return null;
  const p = placeAt(b, i, u[0]), st = p && standsNow(b).get(p.n);
  if (!st) return null;
  const w = ((zoneRead(b).sections[i] || {}).words || [])[u[0]], j = (w && w.presentation_join) || {};
  if (!w || w.kq || !(j.join_next_without_separator || j.join_previous_without_separator)) return null;
  const v = [...u]; v[2] = drawnStep(st); v[3] = MOF("step"); return v;
};
const BASE = new Map();
let wholeRunFaults = 0;
const baseOf = async (b) => {
  if (!BASE.has(b)) {
    const s = await open(b, { serve: [NO_SOURCE] });
    try {
      const B = await lines(s);
      // A WORD OF A RUN WHERE STEP'S OWN READING STANDS READS IT UNDER EVERY SOURCE (run-reads-its-words-rule-v1: the
      // place counts as a reading of the word's own). The page with no source named lays the spelling's reading there
      // instead: at II Samuel 6:10 it was «Edom» by chance of the order until ship 45, and is «red stuff» since, while a
      // reader sees «Edom» under every source. So the words are STEP's here (23 December 2026)
      if (B) B.sections.forEach((sec, i) => { sec.units = (sec.units || []).map((u) => standsInRun(b, i, u) || u); });
      BASE.set(b, B);
      const whole = B ? runsReadWhole(b, B) : [];
      wholeRunFaults += whole.length;
      law("D7").faults.push(...whole);
    } finally { await s.close(); }
  }
  return BASE.get(b);
};
// what D7 saw of the runs today's lines draw whole, said once every base is read and none is a fault
const wholeRunsSaid = () => {
  const read = [...BASE.entries()].filter(([, B]) => !!B);
  const whole = read.reduce((a, [, B]) => a + B.sections.reduce((k, sec) => k + (sec.units || []).filter((u) => u[1] > 1).length, 0), 0);
  return `today's lines of ${read.map(([b]) => b).join(", ")}, read with the index naming no source: ${whole} run(s) drawn whole${whole ? ", each with a word that has no reading of its own at the place" : ""}`;
};
const REST = new Map();

/** A work's line of what D13 samples there: said with what it saw, never counted as a card judged. */
const D13_SAMPLED = ": STEP's picks 2..n judged after TAHOT's pieces at ";
/** D13 on cards found from the book file: places where a source has more than one pick. STEP's are sampled where its
 *  pieces' line says them (the first three places whose pieces are TAHOT's) and where they stand on a line of their own
 *  (every place whose pieces are MACULA's alone, and the first with no pieces that answer). */
/** D13's sample of a work, found from its book file: the places it opens for each source. */
const d13Sample = (b) => {
  const bf = bookRead(b), want = { step: [], stepOwn: [], ubs: [], bdb: [] };
  for (const p of slim(b).places) {
    if (p.mark || p.kq) continue;
    const at = bf.places[p.n - 1];
    if (!at) continue;
    const several = Array.isArray(at[0]) && at[0].length > 1;
    if (want.step.length < 3 && several && p.pgA && p.pgS.includes("tahot")) want.step.push(p);
    if (several && !p.pgS.includes("tahot") && (p.pgA ? same(p.pgS, ["macula"]) : !want.stepOwn.some((x) => !x.pgA))) want.stepOwn.push(p);
    if (want.ubs.length < 3 && at[2] && (at[2][1] || []).filter((x) => x[0] === (at[2][1][0] || [])[0]).length > 1) want.ubs.push(p);
    if (want.bdb.length < 3 && Array.isArray(at[3]) && at[3].length > 1) want.bdb.push(p);
  }
  return want;
};
/** D13 on one card read at a place: { fault } where the source's picks 2..n are not the ledger's on it, { saw } where
 *  they are, or { saw, skip } where STEP's line is not on the card. STEP's picks follow its pieces' line where the
 *  pieces are TAHOT's (STEP's reading at this place), and stand on a line of their own (`own`) where they are another
 *  source's or none answer. */
const moreJudged = (b, p, src, own, c) => {
  const wantMore = moreWant(b, p.n, src);
  const stepPiece = c.piece && c.piece.i === `here ${PILL.step} reads ` ? c.piece : null;
  const line = src !== "step" ? c.dflt.find((x) => x.src === src) : own ? c.dflt.find((x) => x.src === "step") : stepPiece || c.dflt.find((x) => x.src === "step");
  if (src === "step" && !own && !line) return { saw: `${b} ${p.label}: STEP's line not on this card`, skip: true };
  if (!line) return { fault: `${b} ${p.label}: no line «here ${PILL[src]} reads»${own ? " of its own (the pieces here are not TAHOT's)" : ""} on the card` };
  const gotMore = line.more;
  const where = own ? ` (its own line, the pieces ${p.pgA ? p.pgS.join("+") : "none that answer"})` : "";
  if (!same(gotMore, wantMore)) return { fault: `${b} ${p.label} ${PILL[src]}${where}: the card says ${plain(gotMore.join("")).slice(0, 120)}, the ledger ${plain(wantMore.join("")).slice(0, 120)}` };
  return { saw: `${b} ${p.label} ${PILL[src]}${where} ${plain(wantMore.join("")).slice(0, 60)}` };
};
const d13 = async (s, b) => {
  const want = d13Sample(b);
  // what is sampled where, said first: STEP's picks judged after its pieces' line, and on a line of their own
  law("D13").saw.unshift(`${b}${D13_SAMPLED}${want.step.length} place(s), on their own line at ${want.stepOwn.length}${want.stepOwn.length ? ` (${want.stepOwn.map((p) => `${p.label} ${p.pgA ? p.pgS.join("+") : "no pieces"}`).join(", ")})` : ""}`);
  // the first card asks for the book's file; the cards are read once it is here
  const any = [...want.step, ...want.stepOwn, ...want.ubs, ...want.bdb][0];
  if (any) { await openAt(s, any.label); await ready(s.p); await s.p.waitForTimeout(300); await shut(s); }
  for (const [src, own] of [["step", false], ["step", true], ["ubs", false], ["bdb", false]]) for (const p of own ? want.stepOwn : want[src]) {
    const c = await openAt(s, p.label);
    await shut(s);
    const j = moreJudged(b, p, src, own, c);
    if (j.fault) law("D13").faults.push(j.fault); else law("D13").saw.push(j.saw);
  }
};
/** D12 at rest at every place whose pieces are MACULA's alone, found in the zone: the card's line of the pieces says
 *  «here MACULA reads», never STEP's, and STEP's picks stand on a line of their own. */
let macPiecesSeen = 0;
const macPiecePlaces = (b) => slim(b).places.filter((x) => !x.mark && !x.kq && x.pgA && same(x.pgS, ["macula"]));
/** D12 on the card read at such a place: a fault in words, or null. */
const macPieceFault = (b, p, c) => {
  const stepOwn = c.dflt.some((x) => x.src === "step");
  return !c.piece || c.piece.i !== `here ${PILL.macula} reads ` || !stepOwn ? `at rest ${b} ${p.label}, whose pieces are MACULA's alone: the line of the pieces ${c.piece ? `begins ${said(c.piece.i)}` : "is not on the card"}${stepOwn ? "" : ", and STEP's picks have no line of their own"}` : null;
};
const macPieces = async (s, b) => {
  for (const p of macPiecePlaces(b)) {
    const c = await openAt(s, p.label);
    await shut(s);
    macPiecesSeen += 1;
    const f = macPieceFault(b, p, c);
    if (f) law("D12").faults.push(f);
    else law("D12").saw.push(`at rest ${b} ${p.label}, MACULA's pieces: ${said(`${c.piece.i}${c.piece.b}`, 60)}, STEP's picks on their own line`);
  }
};

/** D11 and D12 (at rest) on w1: the first cards at rest; each source and back to STEP is the first paint. */
const d11d12 = async (s, b, R) => {
  const C0 = await firstCards(s, 20);
  const listed = !!(SUG && SUG.books && SUG.books[b]);
  // the line of the place's pieces names whose they are: STEP's where they are TAHOT's, MACULA's where they are MACULA's
  const pieceSaid = C0.filter((c) => c.piece).map((c) => c.piece.i);
  const whose = (c) => { const ps = (placeAt(b, c.sec, c.e) || { pgS: [] }).pgS; return [ps.includes("tahot") ? PILL.step : null, ps.includes("macula") ? PILL.macula : null].filter(Boolean).map((x) => `here ${x} reads `); };
  const misnamed = C0.filter((c) => c.piece && !whose(c).includes(c.piece.i));
  if (misnamed.length) law("D12").faults.push(`at rest the card's line of the place's pieces begins ${said(misnamed[0].piece.i)} at s${misnamed[0].sec} entry ${misnamed[0].e + 1}, whose pieces are ${(placeAt(b, misnamed[0].sec, misnamed[0].e) || { pgS: [] }).pgS.join(", ") || "none"}`);
  if (listed && !C0.some((c) => c.sug)) law("D12").faults.push(`at rest none of the first ${C0.length} cards of ${b} carries the BSB's line`);
  for (const c of C0) if (!c.core && c.pressed !== null && !(pressedOn(c, c.line) && fold(c.now) === fold(c.line))) law("D12").faults.push(`at rest ${b} s${c.sec} entry ${c.e + 1}: the line ${said(c.line, 30)}, the row ${said(c.now, 30)}, pressed ${said(c.pressed, 30)}`);
  law("D12").saw.push(`at rest ${C0.length} cards of ${b}: ${pieceSaid.filter((t) => t === `here ${PILL.step} reads `).length} say «here STEP reads», ${pieceSaid.filter((t) => t === `here ${PILL.macula} reads `).length} «here MACULA reads», ${C0.filter((c) => c.sug).length} carry the BSB's line`);
  const key = (c) => JSON.stringify([c.pills, c.pressed, c.now]);
  const five = C0.slice(0, 5).map(key);
  for (const X of IDS.filter((x) => x !== "step")) {
    await press(s, `default-${X}`);
    await press(s, "default-step");
    const L = await lines(s);
    const d = L ? differ(b, R.sections.map((sec) => new Map(sec.units.map((u) => [u[0], u]))), L) : [{ where: "the lines were not read" }];
    if (d.length) law("D11").faults.push(`after ${PILL[X]}: ${d.length} line(s) moved · ${d.slice(0, 2).map((x) => (x.got ? sayDiff(x) : x.where)).join(" | ")}`);
    const C1 = (await firstCards(s, 5)).map(key);
    const moved = five.map((k, j) => (k === C1[j] ? null : j + 1)).filter(Boolean);
    if (moved.length) law("D11").faults.push(`after ${PILL[X]}: card(s) ${moved.join(", ")} of the first five differ`);
    law("D11").saw.push(`${PILL[X]} and back: ${L ? unitCount(L) : 0} lines, ${C1.length} cards`);
  }
};

/** Whether today's line (`base`) draws no words at a place: no line over it, or a line of its own that is blank. */
const bareIn = (base, p) => { const u = ((base.sections[p.i] || { units: [] }).units).find((x) => p.e >= x[0] && p.e < x[0] + x[1]); return !u || (u[1] === 1 && blank(u[2])); };
/** The fills at rest in a work, read against today's lines: the second's at the places STEP leaves, and STEP's own
 *  words, under STEP's credit, at the places today's line draws bare. */
const restFillsOf = (b, base) => {
  const out = new Map(FILLS.get(b));
  for (const [n, t] of STEP_WORDS.get(b)) if (bareIn(base, slim(b).places[n - 1])) out.set(n, { src: "step", text: t, m: MOF("step") });
  return out;
};

/** D5, D19, D13 (and for w1 D11 and D12 at rest) on a work at rest. */
const atRest = async (b, isW1) => {
  const B = await baseOf(b);
  const s = await open(b);
  try {
    const R = await lines(s);
    REST.set(b, R);
    if (!B || !R) { law("D5").faults.push(`${b}: the lines were not read`); return; }
    const second = autoSecond(IX.books[b].fills, "step");
    const fills = restFillsOf(b, B);
    // and the places where STEP's own reading stands (call 4, steps-reading-stands-rule-v1), a pair among them: STEP's
    // words under STEP's chip whatever today's line is, held as a fill is, on the line, in the record and on the card
    const stands = new Map([...standsNow(b)].map(([n, t]) => [n, { src: "step", text: t, m: MOF("step"), stands: true }]));
    const owed = new Map([...fills, ...stands]);
    // D5: the model at rest is today's line with STEP's leaves filled by its second, STEP's own words where it is
    // bare, and STEP's own words where its reading stands
    const d = differ(b, modelOf(b, "step", second, B), R);
    law("D5").faults.push(...d.map(sayDiff));
    const rec = readRecord(recordPath(K3, b));
    let asToday = 0, asFilled = 0, fillsDrawn = 0, standsDrawn = 0, underRun = 0;
    if (!rec) law("D5").faults.push(`${b}: no record of its resting lines`);
    else R.sections.forEach((sec, i) => {
      const recU = new Map((rec.sections[i] ? rec.sections[i][1] : []).map((u) => [u[0], u]));
      const baseU = new Map(((B.sections[i] || {}).units || []).map((u) => [u[0], u]));
      for (const e of new Set([...sec.units.map((u) => u[0]), ...recU.keys()])) {
        const p = placeAt(b, i, e), u = sec.units.find((x) => x[0] === e) || null, r = recU.get(e) || null;
        const f = p ? owed.get(p.n) : null;
        const filled = !!(f && u && u[1] === 1 && u[3] === f.m);
        if (filled) { if (f.stands) standsDrawn += 1; else fillsDrawn += 1; if (same(r, u)) asFilled += 1; else if (same(r, baseU.get(e) || null)) asToday += 1; else law("D5").faults.push(`${b} ${sectionsOf(b)[i].label} entry ${e + 1}: the record holds ${r ? said(r[2], 30) : "no line"}, neither ${f.stands ? "STEP's words where its reading stands" : "the fill"} nor today's line`); continue; }
        if (!same(r, u)) law("D5").faults.push(`${b} ${sectionsOf(b)[i].label} entry ${e + 1}: the page ${u ? said(u[2], 30) : "draws no line"} [${u ? u[3] : ""}], the record ${r ? said(r[2], 30) : "no line"} [${r ? r[3] : ""}]`);
      }
    });
    for (const n of fills.keys()) { const p = slim(b).places[n - 1]; if (((B.sections[p.i] || { units: [] }).units).some((u) => u[1] > 1 && p.e >= u[0] && p.e < u[0] + u[1])) underRun += 1; }
    const drawnAll = fillsDrawn + standsDrawn, them = stands.size ? "the fills and STEP's words where its reading stands" : "the fills";
    law("D5").saw.push(`${b}: ${unitCount(R)} lines, ${fillsDrawn} of ${fills.size} fill(s) drawn${underRun ? ` (${underRun} under a joined run's line, which stands)` : ""}${stands.size ? `, STEP's own reading standing at ${standsDrawn} of ${stands.size}` : ""}; the record ${!rec ? "absent" : drawnAll === 0 ? "as the page" : asFilled === drawnAll ? `carries ${them}` : asToday === drawnAll ? "is of the page before the defaults" : `carries ${asFilled} of ${them}, today's line at ${asToday}`}`);
    // D19 (page): no line at rest prints a "/" today's line does not
    let slashed = 0;
    R.sections.forEach((sec, i) => { for (const u of sec.units) if (u[2].includes("/")) { slashed += 1; const t = ((B.sections[i] || { units: [] }).units.find((x) => x[0] === u[0]) || [])[2]; if (t !== u[2]) law("D19").faults.push(`${b} ${sectionsOf(b)[i].label} entry ${u[0] + 1}: ${said(u[2], 30)} at rest, ${said(t || "", 30)} today`); } });
    law("D19").saw.push(`${b}: ${slashed} line(s) at rest print a "/", each as today's`);
    // D5's cards: at each fill drawn and each place where STEP's own reading stands, the card pressed on the line;
    // where the second fills, its reading row naming it
    let standsCards = 0;
    for (const n of owed.keys()) {
      const p = slim(b).places[n - 1], f = owed.get(n);
      const u = (R.sections[p.i] || { units: [] }).units.find((x) => x[0] === p.e && x[1] === 1);
      if (!u) continue;
      const c = await openAt(s, p.label);
      const kOk = f.src === "step" || c.nowK.startsWith(`reading · ${PILL[f.src]} at this place · ${PILL.step} has none here`);
      // the pill pressed is the reading the line draws: STEP's own words drawn as the line draws them at rest, a piece
      // that is a sign alone beside pieces that carry words the hidden sign's gap (the pill «<into> + rest», the line
      // «rest» at II Samuel 14:17:8, where STEP's own reading stands); another source's words whole
      if (!(pressedOn(c, u[2], f.src === "step" ? drawnStep : undefined) && kOk)) law("D5").faults.push(`${b} ${p.label}${f.stands ? " (STEP's own reading stands)" : ""}: the line ${said(u[2], 30)}, the card pressed ${c.pressed === null ? "nothing" : said(c.pressed, 30)}, its row ${said(c.nowK, 60)}`);
      else if (f.stands) standsCards += 1;
      else law("D5").saw.push(`${b} ${p.label} ${said(u[2], 30)} [${u[3]}], its card pressed on it`);
      await shut(s);
    }
    if (standsCards) law("D5").saw.push(`${b}: ${standsCards} card(s) where STEP's own reading stands pressed on its line`);
    // D13: a source's other picks on the card, in the ledger's order
    await d13(s, b);
    // D12: the cards at the places whose pieces are MACULA's alone
    await macPieces(s, b);
    if (isW1) await d11d12(s, b, R);
  } finally { await s.close(); }
};

/** D7 (and on w1 D8 and D12) under each source other than STEP, opened for one load (?default=). */
const underEach = async (b, isW1) => {
  const B = await baseOf(b);
  for (const X of IDS.filter((x) => x !== "step")) {
    const s = await open(b, { query: `&default=${X}` });
    try {
      const L = await lines(s);
      const Y = autoSecond(IX.books[b].fills, X);
      if (!L || !B) { law("D7").faults.push(`${b} under ${PILL[X]}: the lines were not read`); continue; }
      const d = differ(b, unitsOnce(b, X, Y, modelOf(b, X, Y, B), await s.p.evaluate(runsInPage), B), L);
      law("D7").faults.push(...d.map((x) => `under ${PILL[X]} ${sayDiff(x)}`));
      const credits = new Set(L.sections.flatMap((sec) => sec.units.map((u) => u[3])));
      law("D7").saw.push(`${b} under ${PILL[X]} (second ${Y ? PILL[Y] : "none"}): ${unitCount(L)} lines, ${L.sections.reduce((a, sec) => a + sec.units.filter((u) => u[3] === MOF(X)).length, 0)} ${PILL[X]}'s${credits.has(MOF("step")) ? "" : ""}`);
      if (!isW1) continue;
      // D12 under X: the first twenty cards answer as the line, X's own pick first and pressed where it reads the word
      const C = await firstCards(s, 20);
      let own = 0;
      for (const c of C) {
        if (c.core || c.pressed === null) continue;
        if (!(pressedOn(c, c.line) && fold(c.now) === fold(c.line))) law("D12").faults.push(`under ${PILL[X]} s${c.sec} entry ${c.e + 1}: the line ${said(c.line, 30)}, the row ${said(c.now, 30)}, pressed ${said(c.pressed, 30)}`);
        const p = placeAt(b, c.sec, c.e), dd = layerAt(b, X, Y, p);
        if (dd && dd.layer === "first") {
          own += 1;
          if (!(c.first && c.first.pressed && c.first.title.startsWith(`${PILL[X]} 1 at this place`) && c.first.by.split(" ").includes(MOF(X)) && c.nowK.startsWith(`reading · ${PILL[X]} at this place`)))
            law("D12").faults.push(`under ${PILL[X]} ${p.label}: the first pill ${c.first ? `${said(c.first.text, 30)} (${c.first.by}, ${said(c.first.title, 40)})` : "none"}${c.first && c.first.pressed ? "" : " not pressed"}, the row ${said(c.nowK, 50)}`);
        }
      }
      law("D12").saw.push(`under ${PILL[X]} ${C.length} cards, ${own} on ${PILL[X]}'s own pick`);
      // D8: each other source chosen as the second
      const counts = IX.books[b], work = slim(b).work;
      for (const Z of IDS.filter((y) => y !== X && y !== Y)) {
        const can = await s.p.evaluate((z) => { const x = document.querySelector(`#default-note .def-order button[data-second="${z}"]`); return x && !x.disabled ? (x.click(), true) : false; }, Z);
        if (!can) { law("D8").saw.push(`${PILL[X]}: ${PILL[Z]} fills nothing in ${b}, its button cannot be pressed`); continue; }
        await s.p.waitForTimeout(250); await ready(s.p);
        const L2 = await lines(s), r = await row(s);
        const d2 = L2 ? differ(b, unitsOnce(b, X, Z, modelOf(b, X, Z, B), await s.p.evaluate(runsInPage), B), L2) : [{ where: "the lines were not read" }];
        const moved = L2 ? differ(b, L.sections.map((sec) => new Map(sec.units.map((u) => [u[0], u]))), L2).length : 0;
        const kept = (() => { try { return JSON.parse(r.keptSecond || "{}")[X] || null; } catch { return null; } })();
        const say = noteSay({ first: X, second: Z, auto: Y, counts, work });
        if (d2.length || r.say !== say || kept !== Z || !r.state || r.state.second !== Z) law("D8").faults.push(`${PILL[X]} filled out by ${PILL[Z]}: ${d2.length ? `${d2.length} line(s) off the model · ${d2.slice(0, 2).map((x) => (x.got !== undefined ? sayDiff(x) : x.where)).join(" | ")}` : ""}${r.say !== say ? ` the note says ${said(r.say, 90)}, owed ${said(say, 90)}` : ""}${kept !== Z ? ` kept ${r.keptSecond}` : ""}`);
        else law("D8").saw.push(`${PILL[X]} then ${PILL[Z]}: ${moved} line(s) moved, as the model`);
      }
      // the second chosen is kept for that first alone; the auto source pressed clears it
      if (Y) {
        await s.p.evaluate((y) => { const x = document.querySelector(`#default-note .def-order button[data-second="${y}"]`); if (x) x.click(); }, Y);
        await s.p.waitForTimeout(250);
        const r = await row(s);
        if (!r.state || r.state.second !== Y || (r.state.chosen || {})[X]) law("D8").faults.push(`${PILL[X]}: pressing ${PILL[Y]}, the auto second, left ${r.state ? r.state.second : "nothing"} in force`);
      }
    } finally { await s.close(); }
  }
};

/** D4 on a page read at a first visit: STEP alone lit, the index's pills in its order, no note, nothing kept, the
 *  second counted here; the pills' wrapper tabled (data/tabled-v1.json, other-lines) and the Menu holding none of them. */
const judgeD4 = (r, b, m, ix = IX) => {
  const faults = [];
  const e = ix.books[b], want = autoSecond(IX.books[b].fills, "step");
  const lit = r.pills.filter((x) => x.pressed === "true");
  if (lit.length !== 1 || lit[0].id !== "default-step") faults.push(`pressed: ${lit.map((x) => x.text).join(", ") || "none"}`);
  if (!same(r.pills.map((x) => [x.id, x.text]), IDS.map((x) => [`default-${x}`, PILL[x]]))) faults.push(`the pills read ${r.pills.map((x) => x.text).join(" ")}`);
  if (r.groupHidden) faults.push("the pills are hidden");
  if (!r.noteHidden) faults.push(`the note shows ${said(r.say, 60)}`);
  if (r.kept !== null || r.keptSecond !== null) faults.push(`the device keeps ${r.kept} and ${r.keptSecond}`);
  if (!r.state || r.state.on !== "step" || (r.state.second || null) !== want) faults.push(`the page says ${r.state ? `${r.state.on}, its second ${r.state.second}` : "nothing"}; counted here: step, its second ${want}`);
  const dir = `${pct(e.has.step, e.places)}${want && e.has.step < e.places ? ` · then ${PILL[want]}` : ""}`;
  if (lit[0] && lit[0].dir !== dir) faults.push(`under the lit pill ${said(lit[0].dir)}, owed ${said(dir)}`);
  if (m) {
    const items = m.items.filter((x) => /^default-/u.test(x.id));
    if (items.length) faults.push(`the Menu holds ${items.map((x) => `${x.text}${x.pressed === "true" ? "*" : ""}`).join(" ")}, whose row is tabled`);
    if (m.items.some((x) => !x.id)) faults.push("the Menu holds a button standing for no pill of the row (the note's chooser)");
  }
  return faults;
};

/** D4 and D6 on w1, from a first visit. */
const pillsAndNote = async (b) => {
  const s = await open(b);
  try {
    const r0 = await row(s), m0 = await menu(s);
    law("D4").faults.push(...judgeD4(r0, b, m0));
    law("D4").saw.push(`${b}: ${r0.pills.map((x) => `${x.text}${x.pressed === "true" ? "*" : ""}`).join(" ")} · under the lit pill ${said(r0.pills[0] ? r0.pills[0].dir : "")} · the Menu ${m0 ? m0.items.filter((x) => /^default-/u.test(x.id)).length : 0} of them`);
    await s.p.keyboard.press("Escape");
    const counts = IX.books[b], work = slim(b).work;
    const f6 = law("D6").faults, notes = [];
    const one = (r, X, how) => {
      const lit = r.pills.filter((x) => x.pressed === "true").map((x) => x.id);
      if (!same(lit, [`default-${X}`])) f6.push(`${how}: lit ${lit.join(", ") || "none"}`);
      if (!r.state || r.state.on !== X) f6.push(`${how}: the page says ${r.state ? r.state.on : "nothing"}`);
    };
    // the row: each pill pressed, the note opened by it
    for (const X of [...IDS.filter((x) => x !== "step"), "step"]) {
      await press(s, `default-${X}`);
      const r = await row(s), Y = autoSecond(counts.fills, X);
      one(r, X, `${PILL[X]} pressed on the row`);
      if (r.kept !== X) f6.push(`${PILL[X]} pressed: the device keeps ${r.kept}`);
      const say = noteSay({ first: X, second: Y, auto: Y, counts, work, macula: maculaPiecesIn(b), stands: standsIn(b) }), ch = chooserSays(X, Y, counts);
      notes.push({ X, say: r.say });
      if (r.noteHidden || r.say !== say) f6.push(`${PILL[X]} pressed: the note ${r.noteHidden ? "is hidden" : `says ${said(r.say, 100)}`}, owed ${said(say, 100)}`);
      if (!same(r.chooser.map((c) => [c.y, c.text, c.pressed, c.disabled]), ch.map((c) => [c.y, c.text, c.pressed, c.disabled]))) f6.push(`${PILL[X]} pressed: the chooser reads ${r.chooser.map((c) => `${c.text}${c.pressed ? "*" : ""}${c.disabled ? "(dead)" : ""}`).join(" ")}, owed ${ch.map((c) => `${c.text}${c.pressed ? "*" : ""}${c.disabled ? "(dead)" : ""}`).join(" ")}`);
      if (r.chooser.some((c) => c.id)) f6.push(`${PILL[X]} pressed: a chooser button carries an id, so the Menu would mirror it`);
    }
    // the lit STEP opens and shuts the note; a lit source other than STEP gives the line back to STEP
    await press(s, "default-step"); const shutNote = await row(s);
    await press(s, "default-step"); const openNote = await row(s);
    if (!shutNote.noteHidden || openNote.noteHidden) f6.push(`the lit STEP pressed twice: the note ${shutNote.noteHidden ? "shut" : "stayed"}, then ${openNote.noteHidden ? "stayed shut" : "opened"}`);
    await press(s, "default-ubs"); await press(s, "default-ubs");
    const back = await row(s);
    one(back, "step", "the lit UBS pressed again");
    if (!back.noteHidden) f6.push("the lit UBS pressed again: the note still shows");
    // kept on the device and not read at rest (no kept choice is, ship 32): a reload rests on STEP; ?default= is for one
    // load and is not kept
    await press(s, "default-ubs");
    await s.p.reload({ waitUntil: "networkidle" }); await s.p.waitForSelector("section.seg .he-text .wb"); await ready(s.p);
    const re = await row(s);
    one(re, "step", "after a reload");
    if (re.kept !== "ubs") f6.push(`after a reload the device keeps ${re.kept}, not the UBS pressed`);
    await s.p.goto(`${tree.base}/zone.html?b=${b}&default=bdb`, { waitUntil: "networkidle" }); await s.p.waitForSelector("section.seg .he-text .wb"); await ready(s.p);
    const once = await row(s);
    one(once, "bdb", "?default=bdb");
    if (once.kept !== "ubs") f6.push(`?default=bdb: the device keeps ${once.kept}, not the UBS kept before`);
    law("D6").saw.push(`${b}: ${notes.map((x) => `${PILL[x.X]} ${said(x.say, 70)}`).join(" | ")}`);
    return notes;
  } finally { await s.close(); }
};

/** D9 and D10 on w1: a ruling across the sources, then reset from a source with a chosen second. A ruling reaches
 *  every place its form stands (its pill says so), and on a card that opened on a block it rules that block's piece;
 *  so its reach is read off the page, as the lines it moved, and held there. */
const rulingAndReset = async (b) => {
  const R = REST.get(b), B = await baseOf(b);
  const s = await open(b);
  const f9 = law("D9").faults, f10 = law("D10").faults;
  try {
    const leaves = new Set(IX.books[b].step_leaves.map((x) => x[0]));
    const asMap = (L) => L.sections.map((sec) => new Map(sec.units.map((u) => [u[0], u])));
    // a word to rule: one word under a line of its own, no pair and no leaf, where MACULA reads otherwise
    const pickWord = (L, not) => {
      for (const [i, sec] of L.sections.entries()) for (const u of sec.units) {
        const p = placeAt(b, i, u[0]);
        if (u[1] !== 1 || !p || p.kq || leaves.has(p.n) || not.has(`${i}:${u[0]}`)) continue;
        const t = lineAt(bookRead(b), p, "macula");
        if (t && drawn(t) !== u[2]) return { p, i, e: u[0] };
      }
      return null;
    };
    const rule = async (w) => {
      await openAt(s, w.p.label);
      const took = await s.p.evaluate(() => { const x = [...document.querySelectorAll("#hud > .rows .b-read .r-pills button")].find((y) => y.getAttribute("aria-pressed") !== "true" && !y.textContent.includes("+")); if (!x) return null; x.click(); return { t: x.textContent.trim(), by: x.dataset.pointerBy || "" }; });
      await s.p.waitForTimeout(800); await shut(s);
      // the words the press puts on the line: a reading that took the pointers resolving to it prints them beside it on
      // its pill alone (pointer-one-pill-rule-v1, ship 5: lineOfPill), and is held to the line with the case folded
      return took ? { t: took.t, reads: lineOfPill(took.t, took.by), folded: !!took.by } : null;
    };
    const chosen = (w) => s.p.evaluate(([i, e]) => { const wb = document.querySelectorAll(`#s${i} .he-text .wb`)[e]; return !!wb && wb.classList.contains("chosen"); }, [w.i, w.e]);
    // the ruled lines: every place a reading pressed moved, as the page drew it after the press
    const ruled = new Map();
    const reachOf = (before, after) => differ(b, asMap(before), after).filter((d) => d.got).map((d) => [`${d.i}:${d.e}`, d.got]);
    const held = (L, how) => {
      for (const [k, u] of ruled) {
        const [i, e] = k.split(":").map(Number);
        const g = L && L.sections[i] ? L.sections[i].units.find((x) => x[0] === e) || null : null;
        if (!same(g, u)) f9.push(`${how}: ${sectionsOf(b)[i].label} entry ${e + 1} reads ${g ? said(g[2], 30) : "nothing"} [${g ? g[3] : ""}], ruled ${said(u[2], 30)} [${u[3]}]`);
      }
    };
    const A = pickWord(R, new Set());
    if (!A) { f9.push(`no word of ${b} to rule`); return; }
    const tookA = await rule(A);
    const LA = await lines(s);
    if (!LA) { f9.push("the lines were not read after the ruling"); return; }
    for (const [k, u] of reachOf(R, LA)) ruled.set(k, u);
    const uA = ruled.get(`${A.i}:${A.e}`);
    const lineHas = (line, took) => (took.folded ? fold(line).toLowerCase().includes(fold(took.reads).toLowerCase()) : fold(line).includes(fold(took.reads)));
    if (!tookA || !uA || !lineHas(uA[2], tookA) || !(await chosen(A))) f9.push(`${A.p.label}: pressed ${said(tookA ? tookA.t : "nothing")}${tookA && tookA.folded ? ` (it reads ${said(tookA.reads)} on the line)` : ""}, the line ${uA ? said(uA[2]) : "did not move"}`);
    const skip = () => new Set(ruled.keys());
    for (const X of IDS.filter((x) => x !== "step")) {
      await press(s, `default-${X}`);
      const L = await lines(s);
      held(L, `under ${PILL[X]}`);
      if (!(await chosen(A))) f9.push(`under ${PILL[X]} ${A.p.label} is no longer marked chosen`);
      const Y9 = autoSecond(IX.books[b].fills, X);
      const d = L ? differ(b, unitsOnce(b, X, Y9, modelOf(b, X, Y9, B), await s.p.evaluate(runsInPage), B), L, skip()) : [];
      if (d.length) f9.push(`under ${PILL[X]} with a ruling, ${d.length} other line(s) off the model \u00b7 ${sayDiff(d[0])}`);
    }
    const relay = (label) => s.p.evaluate((t) => { const l = [...document.querySelectorAll(".row .lab")].find((x) => x.textContent.startsWith("joined words")); const x = l && [...l.nextElementSibling.querySelectorAll("button")].find((y) => y.textContent === t); if (x) x.click(); return !!x; }, label);
    const relayed = (await relay("as separate words")) && (await s.p.waitForTimeout(1200), await relay("as written"));
    await s.p.waitForTimeout(1500);
    const LR = await lines(s);
    if (!relayed) f9.push("the joined words switch was not found");
    else held(LR, "joined words out and back");
    // a ruling under a source stays when the line goes back to STEP
    // the first word whose card offers another reading to press
    let Bw = null, tookB = null;
    const tried = skip();
    if (LR) for (let k = 0; k < 12 && !tookB; k += 1) {
      const w = pickWord(LR, tried);
      if (!w) break;
      tried.add(`${w.i}:${w.e}`);
      const t = await rule(w);
      if (t) { Bw = w; tookB = t; }
    }
    const LB = await lines(s);
    if (LR && LB) for (const [k, u] of reachOf(LR, LB)) ruled.set(k, u);
    await press(s, "default-step");
    const LS = await lines(s);
    if (!Bw || !tookB) f9.push("no second word to rule under a source");
    else held(LS, "back on STEP");
    law("D9").saw.push(`${b} ${A.p.label} ruled ${said(tookA ? tookA.t : "")}${Bw ? `, ${Bw.p.label} ruled ${said(tookB ? tookB.t : "")} under ${PILL[IDS[IDS.length - 1]]}` : ""}: ${ruled.size} line(s) ruled in all, held under every source, joined words out and back, and back on STEP`);
    // D10: from a source with a chosen second and the rulings
    await press(s, "default-macula");
    const Z = await s.p.evaluate(() => { const x = [...document.querySelectorAll("#default-note .def-order button")].find((y) => !y.disabled && y.getAttribute("aria-pressed") !== "true"); if (!x) return null; x.click(); return x.dataset.second; });
    await s.p.waitForTimeout(300); await ready(s.p);
    const before = await row(s);
    const enabled = await s.p.evaluate(() => { const x = document.getElementById("resetPill"); return !!x && !x.disabled; });
    // pressed as the other pills are (press): reset draws every built line again, and on a work this size, every
    // section built, that runs past a click's 30 s wait (II Samuel: about a minute; live main ace7f07eba too)
    if (enabled) await s.p.evaluate(() => document.getElementById("resetPill").click());
    await s.p.waitForTimeout(1200); await ready(s.p);
    const after = await row(s), L0 = await lines(s);
    const d = L0 ? differ(b, R.sections.map((sec) => new Map(sec.units.map((u) => [u[0], u]))), L0) : [{ where: "the lines were not read" }];
    if (!Z || !before.state || (before.state.chosen || {}).macula !== Z) f10.push(`no second chosen under MACULA (${Z})`);
    if (!enabled) f10.push("the reset pill could not be pressed");
    if (!after.state || after.state.on !== "step" || Object.keys(after.state.chosen || {}).length || after.state.second !== autoSecond(IX.books[b].fills, "step") || after.keptSecond !== null)
      f10.push(`after reset the page says ${after.state ? `${after.state.on}, second ${after.state.second}, chosen ${JSON.stringify(after.state.chosen)}` : "nothing"}, kept ${after.keptSecond}`);
    if (d.length) f10.push(`after reset ${d.length} line(s) are not the first paint's · ${d.slice(0, 2).map((x) => (x.got !== undefined ? sayDiff(x) : x.where)).join(" | ")}`);
    law("D10").saw.push(`${b}: MACULA filled out by ${Z ? PILL[Z] : "?"}, two rulings; reset ${enabled ? "pressed" : "not pressable"}; after it ${L0 ? unitCount(L0) : 0} lines`);
  } finally { await s.close(); }
};

/** D14 on w4: no pills, no note, no book file, its lines its record's (the first sections). */
const noDefaults = async (w) => {
  const s = await open(w);
  try {
    const r = await row(s);
    const asked = s.asked.filter((u) => /\/data\/default-picks\/[^/]+\.bin$/u.test(u));
    const L = await lines(s, { from: 0, to: 4 }), rec = readRecord(recordPath(K3, w));
    const f = law("D14").faults;
    if (!r.groupHidden || !r.noteHidden) f.push(`${w}: the pills ${r.groupHidden ? "are hidden" : "show"}, the note ${r.noteHidden ? "is hidden" : "shows"}`);
    if (asked.length) f.push(`${w}: asked for ${asked.join(", ")}`);
    if (!rec || !L) f.push(`${w}: ${!rec ? "no record" : "the lines were not read"}`);
    else L.sections.forEach((sec, i) => { if (!same(sec.units, rec.sections[i] ? rec.sections[i][1] : null)) f.push(`${w} section ${sec.label}: the lines are not the record's`); });
    law("D14").saw.push(`${w}: no pills, no note, no book file; ${L ? L.sections.length : 0} section(s), ${L ? unitCount(L) : 0} lines, as the record`);
  } finally { await s.close(); }
};

// the book file refused: every line is the line as it rests (the layer under STEP, its second's fills and its own words
// where today's line is bare and where its reading stands, a pair among those, which the index alone carries: one rule
// while a source waits for its file, or could not have it), the note says it could not be fetched, nothing throws
const restModel = (b, B) => modelOf(b, "step", autoSecond(IX.books[b].fills, "step"), B);
const judgeRefused = (d, r, errors) => {
  const out = [];
  if (d.length) out.push(`with the book file refused, ${d.length} line(s) are not the line as it rests · ${d.slice(0, 2).map((x) => (x.got !== undefined ? sayDiff(x) : x.where)).join(" | ")}`);
  if (r.noteHidden || !/could not be fetched/u.test(r.say || "")) out.push(`with the book file refused, the note ${r.noteHidden ? "is hidden" : `says ${said(r.say || "", 80)}`}`);
  if (errors.length) out.push(`with the book file refused, the page threw: ${errors[0]}`);
  return out;
};

/** D15 on w1: what is asked for, and when; the book file refused. */
const fetches = async (b) => {
  const f = law("D15").faults;
  const isIndex = (u) => /\/data\/default-picks\/index\.json$/u.test(u), isBook = (u) => u.endsWith(`/data/default-picks/${IX.books[b].file}`);
  const s = await open(b);
  try {
    const i0 = s.asked.filter(isIndex).length, b0 = s.asked.filter(isBook).length;
    await firstCards(s, 1); await ready(s.p); await s.p.waitForTimeout(400);
    const b1 = s.asked.filter(isBook).length;
    await firstCards(s, 2);
    const b2 = s.asked.filter(isBook).length, i2 = s.asked.filter(isIndex).length;
    if (i0 !== 1 || i2 !== 1) f.push(`the index asked ${i0} time(s) at load, ${i2} in all`);
    if (b0 !== 0 || b1 !== 1 || b2 !== 1) f.push(`the book file asked ${b0} time(s) at load, ${b1} by the first card, ${b2} after a second`);
    law("D15").saw.push(`${b} at rest: the index once at load, the book file ${b0} at load, ${b1} with the first card, ${b2 - b1} more with the second`);
  } finally { await s.close(); }
  const k = await open(b, { kept: { "fh.defaults": "ubs" } });
  try {
    const n = k.asked.filter(isBook).length;
    if (n !== 0) f.push(`with UBS only kept on the device, the book file asked ${n} time(s) at load`);
  } finally { await k.close(); }
  const q = await open(b, { query: "&default=ubs" });
  try {
    const n = q.asked.filter(isBook).length;
    if (n !== 1) f.push(`with ?default=ubs, the book file asked ${n} time(s) at load`);
  } finally { await q.close(); }
  const B = await baseOf(b);
  const x = await open(b, { query: "&default=ubs", refuse: [bookAt(b)] });
  try {
    const L = await lines(x), r = await row(x);
    const d = L && B ? differ(b, restModel(b, B), L) : [{ where: "the lines were not read" }];
    const judged = judgeRefused(d, r, x.errors);
    f.push(...judged);
    law("D15").saw.push(`${b} under UBS with its book file refused: ${L ? unitCount(L) : 0} lines as they rest, the note ${said(r.say || "", 60)}`);
  } finally { await x.close(); }
};
/** D17 on w1: under «oldest first». */
const oldestFirst = async (b) => {
  const f = law("D17").faults;
  const kept = { "fh.def.order": "oldest" };
  const s0 = await open(b, { kept, query: "&card=spelling", refuse: [INDEX_AT] });
  const Bo = await lines(s0).finally(() => s0.close());
  // (a kept order waits for the older card: the place card stands on no order)
  const s = await open(b, { kept, query: "&card=spelling" });
  try {
    const r = await row(s), L = await lines(s);
    const d = L && Bo ? differ(b, Bo.sections.map((sec) => new Map(sec.units.map((u) => [u[0], u]))), L) : [{ where: "the lines were not read" }];
    if (r.pills.some((x) => x.pressed === "true")) f.push(`under oldest first ${r.pills.filter((x) => x.pressed === "true").map((x) => x.text).join(", ")} is lit`);
    if (d.length) f.push(`under oldest first ${d.length} line(s) are not today's · ${d.slice(0, 2).map((x) => (x.got !== undefined ? sayDiff(x) : x.where)).join(" | ")}`);
    if (r.noteHidden || !/^The line reads «oldest first» on the switches\./u.test(r.say || "")) f.push(`under oldest first the note ${r.noteHidden ? "is hidden" : `says ${said(r.say || "", 80)}`}`);
    await press(s, "default-ubs");
    const r2 = await row(s);
    if (!same(r2.pills.filter((x) => x.pressed === "true").map((x) => x.id), ["default-ubs"]) || r2.order !== "place" || !r2.state || r2.state.on !== "ubs") f.push(`UBS pressed under oldest first: lit ${r2.pills.filter((x) => x.pressed === "true").map((x) => x.text).join(", ") || "none"}, the order kept ${r2.order}`);
    law("D17").saw.push(`${b}: ${L ? unitCount(L) : 0} lines as today's under oldest first, no pill lit; UBS pressed puts the line on the source here`);
  } finally { await s.close(); }
};

/** D18 on w1: MACULA switched off on the rail's sources. */
const sourceOff = async (b) => {
  const f = law("D18").faults;
  const R = REST.get(b);
  const off = [...new Set([...((R && R.state && R.state.sources_off) || []), MOF("macula")])];
  const kept = { "fh.sources.off": JSON.stringify(off) };
  // today's lines with MACULA off, read as baseOf reads them: the index naming no source
  const s0 = await open(b, { kept, serve: [NO_SOURCE] });
  const Bo = await lines(s0).finally(() => s0.close());
  const s = await open(b, { kept });
  try {
    const r = await row(s), L = await lines(s);
    const on = IDS.filter((x) => x !== "macula");
    const want = autoSecond(IX.books[b].fills, "step", on);
    const mac = r.pills.find((x) => x.id === "default-macula");
    if (!mac || !mac.disabled || !/ is switched off on the switches$/u.test(mac.title)) f.push(`MACULA's pill ${mac ? (mac.disabled ? `says ${said(mac.title, 60)}` : "can be pressed") : "is absent"}`);
    if (!r.state || (r.state.second || null) !== want) f.push(`the second is ${r.state ? r.state.second : "unsaid"}, counted here among the sources on: ${want}`);
    const d = L && Bo ? differ(b, modelOf(b, "step", want, Bo), L) : [{ where: "the lines were not read" }];
    if (d.length) f.push(`${d.length} line(s) off the model · ${d.slice(0, 2).map((x) => (x.got !== undefined ? sayDiff(x) : x.where)).join(" | ")}`);
    const named = L ? L.sections.flatMap((sec) => sec.units.filter((u) => String(u[3]).split(" ").includes(MOF("macula")))) : [];
    if (named.length) f.push(`${named.length} chip(s) name MACULA, switched off`);
    law("D18").saw.push(`${b} with MACULA off: its pill dead, the second ${want ? PILL[want] : "none"}, ${L ? unitCount(L) : 0} lines, no chip names it`);
  } finally { await s.close(); }
};

// a few pages at a time, each job's throw said under its law
const pool = async (jobs, k = 3) => {
  let next = 0;
  const run = async () => {
    while (next < jobs.length) {
      const [name, job] = jobs[next]; next += 1;
      try { await job(); } catch (e) { law(name).faults.push(`it threw: ${String((e && e.message) || e).split("\n")[0].slice(0, 160)}`); }
    }
  };
  await Promise.all(Array.from({ length: Math.min(k, jobs.length) }, run));
};
/** w3: the smallest work with a fill at rest at a word today's line draws bare, read off today's page. */
const findW3 = async () => {
  for (const b of byPlaces.filter((x) => FILLS.get(x).size || STEP_WORDS.get(x).size)) {
    const B = await baseOf(b);
    if (B && [...restFillsOf(b, B).keys()].some((n) => bareIn(B, slim(b).places[n - 1]))) return b;
  }
  return null;
};
const verdict = (k, title, judged = (v) => v.saw.length > 0) => {
  const v = law(k);
  check(`${k}  ${title}`, !v.faults.length && judged(v), v.faults.length ? `${v.faults.length} · ${first(v.faults, 2)}` : v.saw.length ? v.saw.join(" · ").slice(0, 700) : "nothing was judged");
};

if (PAGE) {
  let W3 = null;
  try {
    if (!W1 || !W2) side("the works", `w1 ${W1 || "none"}, w2 ${W2 || "none"}: the page laws that need them are not judged here`);
    await pool([["D5", () => baseOf(W1)], ["D5", () => baseOf(W2)], ["D5", async () => { W3 = await findW3(); }]]);
    if (!W3) side("D5  on w3 not judged here", "no work has a fill at rest at a word today's line draws bare");
    const works = [...new Set([W1, W2, W3].filter(Boolean))];
    console.log(`the works: w1 ${W1} (both STEP and its second leave a place), w2 ${W2} (STEP has no second), w3 ${W3} (a fill at a word today draws bare), w4 ${W4 || "none"} (not in the index), w5 ${W5 || "none"} (each source reads a reading across words in part, outside a run drawn whole)`);
    if (!W5) side("D7  on w5 not judged here", "no work holds a reading across words that each source reads in part outside a run drawn whole");
    else { const h = heldHalvesIn(W5); law("D7").saw.push(`${W5} (w5) holds the hold under ${IDS.filter((x) => x !== "step").map((x) => `${PILL[x]} at ${h[x].length} (${h[x].slice(0, 2).join(", ")})`).join(", ")}`); }
    await pool([
      ...works.map((b) => ["D5", () => atRest(b, b === W1)]),
      ...works.map((b) => ["D7", () => underEach(b, b === W1)]),
      ...(W5 && !works.includes(W5) ? [["D7", () => underEach(W5, false)]] : []),
      ["D4", () => pillsAndNote(W1)],
      ["D15", () => fetches(W1)],
      ["D17", () => oldestFirst(W1)],
      ...(W4 ? [["D14", () => noDefaults(W4)]] : []),
    ]);
    await pool([["D9", () => rulingAndReset(W1)], ["D18", () => sourceOff(W1)]]);
  } finally { await browser.close(); await tree.close(); }
  if (!wholeRunFaults) law("D7").saw.unshift(wholeRunsSaid());
  verdict("D4", "a first visit: «STEP» alone lit, the index's pills in its order, no note, nothing kept, the second counted here, and the Menu holds none of the four and no chooser");
  verdict("D5", "at rest every line is today's, except exactly where STEP's second fills a place it leaves, or STEP's own words fill a word today's line draws bare, or are the line where STEP's own reading stands: that line, its chip, its card pressed on it");
  verdict("D6", "each pill pressed on the row leaves one lit and is kept on the device, a reload rests on STEP all the same, ?default= is not kept; the note and its shares are this check's; a lit pill pressed again does as the plan says");
  verdict("D7", "under each source every line of w1-w3 and w5 is the model: a pair and a run the source does not read whole keep today's line, else the source's, else its second's (STEP's: today's line, or its own words where that is bare or where its reading stands), else today's");
  verdict("D8", "the second can be changed: the lines that move are the model's, the note follows, the choice is kept for that source, the auto source pressed clears it");
  verdict("D9", "a ruling outranks a source: across every source, joined words out and back, and back on STEP");
  verdict("D10", "reset from a source with a chosen second and two rulings: STEP with its auto second, every line the first paint's");
  verdict("D11", "back on STEP after each source is the first paint: every line, and the first five cards");
  if (!macPiecesSeen) side("D12  the cards at places whose pieces are MACULA's alone not judged here", "no work read at rest holds one");
  verdict("D12", "the card answers as the line under each source on the first twenty words, the source's own pick first and pressed; at rest the pieces' line names whose they are (every place of w1-w3 whose pieces are MACULA's alone opened for it, STEP's picks there on their own line), and the BSB's line");
  // judged only where a card was read: a work's line of what it samples (D13_SAMPLED) and a line not on its card are
  // said, and judge nothing
  verdict("D13", "a source's picks 2..n stand on the card in the ledger's order, UBS's numbered in each piece, a variant's letter as given", (v) => v.saw.some((x) => !/not on this card/u.test(x) && !x.includes(D13_SAMPLED)));
  if (W4) verdict("D14", "a work the index does not list: no pills, no note, no book file asked, its lines its record's");
  else side("D14  not judged here: every work on this disk is in the index");
  verdict("D15", "the index is asked once at boot; the book file not at rest, once at the first card, at load under ?default=, and not where a source is only kept; refused, every line is the line as it rests and the note says so");
  check("D16 no page error anywhere, and every reading came to rest", !pageErrors.length && !unsettled.length, pageErrors.length || unsettled.length ? first([...pageErrors, ...unsettled]) : "none");
  verdict("D17", "under «oldest first» no pill is lit and every line is today's; a pill pressed puts the line back on «the source here»");
  verdict("D18", "MACULA switched off: its pill dead, the second found again among the sources on, every line the model's, no chip names it");
  verdict("D19", "(page) at rest no line prints a \"/\" today's line does not");
} else if (!SELF_TEST) side("D4-D19 (page) not judged here: --node", "the node laws only");

// ==== THE FAULT HARNESS =============================================================================================
if (SELF_TEST) {
  console.log("\nthe fault harness: each law run again on a fault");
  const went = (h, base, red, what) => check(`${h}  the law went red as it should`, base && red, `${what}${base ? "" : " · the law is red without the fault, so this proves nothing"}`);
  // H1, H2: D1 on the harness's book
  if (!ledgerHere || !harnessBook) { side("H1  not judged here: the ledger is not on this machine"); side("H2  not judged here: the ledger is not on this machine"); }
  else {
    const hb = harnessBook, ledgerLines = LEDGER_BOOKS.get(hb), zp = slim(hb).places;
    const want = expectedPlaces(hb, ledgerLines, zp);
    const base = placesDiffer(hb, bookRead(hb), want.places);
    const copy = structuredClone(bookRead(hb));
    const at = copy.places.findIndex((x) => x && Array.isArray(x[0]) && hasText(x[0][0][1]));
    copy.places[at][0][0][1] = `${copy.places[at][0][0][1]} (a fault)`;
    const red1 = placesDiffer(hb, copy, want.places);
    went("H1", !base.length, red1.length === 1 && red1[0].includes(`n ${at + 1}:`), `one STEP pick's words changed in ${hb} at n ${at + 1}: D1 (b) finds ${red1.length} place(s)`);
    // H2: the lane's list of the picks with no row with one line left off
    const c0 = judgeC(NO_ROW), c2 = judgeC(NO_ROW.slice(1));
    went("H2", !c0.faults.length, c2.faults.length === 1, `one line left off the lane's list of the picks with no row (${NO_ROW[0][0]} ${NO_ROW[0][1]}, ${NO_ROW[0][2]}): D1 (c) finds ${c2.faults.length} · ${first(c2.faults, 1)}`);
    // H16: one row another source's pick names, its `also` taken off
    const at16 = PICKS.find((x) => x.src === "step_r" && x.rows.length === 1 && KEPT_ROWS[x.rows[0]] && KEPT_ROWS[x.rows[0]][3] !== "M4");
    if (!at16) side("H16 not judged here", "no reading of STEP's names another source's row");
    else {
      const rows16 = [...KEPT_ROWS], r16 = structuredClone(rows16[at16.rows[0]]);
      delete r16[10].also;
      rows16[at16.rows[0]] = r16;
      const a0 = judgeAlso(KEPT_ROWS), a16 = judgeAlso(rows16);
      went("H16", !a0.faults.length, a16.faults.length > 0, `the \`also\` of the row ${at16.b} ${at16.at} names taken off: D2 finds ${a16.faults.length}${a16.faults.length === 20 ? " or more" : ""} · ${first(a16.faults, 1)}`);
    }
  }
  // H17: a record whose line at one place is a dictionary's whole entry
  {
    const b17 = byPlaces.find((b) => readWithThisIndex(recordOf(b)));
    if (!b17) side("H17 not judged here", "no record read with this index");
    else {
      const rec17 = structuredClone(recordOf(b17)), u17 = rec17.sections[0][1][0];
      u17[2] = "noun feminine: a whole entry"; u17[3] = "M46";
      const d0 = judgeD22(recordOf), d17 = judgeD22((b) => (b === b17 ? rec17 : recordOf(b)));
      went("H17", !d0.faults.length, d17.faults.length === 1, `${b17}'s first line made a whole entry of BDB's: D22 finds ${d17.faults.length} · ${first(d17.faults, 1)}`);
    }
  }
  // H3: D2 on one row with its sha16 flipped
  if (!ledgerHere) side("H3  not judged here: the ledger is not on this machine");
  else {
    const row0 = ROWS[0], flipped = [row0[0], row0[1], row0[2], `${row0[3].slice(0, 15)}${row0[3][15] === "0" ? "1" : "0"}`];
    const base = resolveRows([row0]), red = resolveRows([flipped]);
    went("H3", !base.missing.length, red.missing.length === 1, `row 0 (${row0[2]}, rank ${row0[1]}) with its sha16 flipped: D2 finds ${red.missing.length} missing`);
  }
  // H4, H5: D3
  // H4: a tie for a second broken the other way, the later source put before the earlier; where no second ties in
  // any book, one is made in memory in the smallest book
  const T = (() => {
    for (const b of byPlaces) for (const x of IDS) {
      const fl = IX.books[b].fills, s = autoSecond(fl, x), z = s ? IDS.find((y) => y !== x && y !== s && fl[x][y] === fl[x][s]) : null;
      if (z) return { b, x, s, z, made: false };
    }
    const b = byPlaces[0];
    for (const x of IDS) {
      const s = autoSecond(IX.books[b].fills, x), z = s ? IDS.find((y) => y !== x && IDS.indexOf(y) > IDS.indexOf(s)) : null;
      if (z) return { b, x, s, z, made: true };
    }
    return null;
  })();
  if (!T) side("H4  not judged here", "no first has a second in any book");
  else {
    const order = IDS.filter((y) => y !== T.z);
    order.splice(order.indexOf(T.s), 0, T.z);
    const base = T.made ? judgeD3({ tie: T }) : D3, h4 = judgeD3({ order, tie: T });
    went("H4", !base.faults.length, h4.faults.length > 0, `${T.made ? `no second ties in the data; a tie made in memory in ${T.b}, ${PILL[T.z]} filling as much of what ${PILL[T.x]} leaves as ${PILL[T.s]}` : `the tie in ${T.b} for ${PILL[T.x]}'s second`}, broken toward ${PILL[T.z]}: D3 finds ${h4.faults.length} fault(s) · ${first(h4.faults, 1)}`);
  }
  const h5 = judgeD3({ any: true });
  went("H5", !D3.faults.length, h5.faults.length > 0, `a sign alone (UBS's «-», MACULA's «?» and «\u0060», STEP's «\u00bf») and BDB's picks with no words counted as lines, the pairs still none: D3 finds ${h5.faults.length} fault(s) · ${first(h5.faults, 1)}`);
  // H13: D3 on an index whose has.step counts the places where STEP's line rests bare, in the book holding most of them
  const restsIn = new Map();
  for (const x of D3.bare) { const b = x.split(" ")[0]; restsIn.set(b, (restsIn.get(b) || 0) + 1); }
  const h13At = [...restsIn.entries()].sort((a, c) => c[1] - a[1] || (a[0] < c[0] ? -1 : 1))[0];
  if (!h13At) side("H13 not judged here", "STEP's line rests bare at no place");
  else {
    const ix13 = structuredClone(IX);
    ix13.books[h13At[0]].has.step += h13At[1];
    const h13 = judgeD3({ index: ix13 });
    went("H13", !D3.faults.length, h13.faults.length > 0, `an index whose has.step counts the ${h13At[1]} place(s) of ${h13At[0]} where STEP's line rests bare: D3 finds ${h13.faults.length} fault(s) · ${first(h13.faults, 1)}`);
  }
  // H14: D5's law beside STEP's words on a record whose gap beside them is written back as its sign, as the page drew
  // it before STEP's words stood there (in memory: the first place whose gap stands only because STEP's words do).
  // The law names the word once for each place of STEP's words it stands beside (two at Daniel 1:16, a word of two
  // entries), so every fault is held to the planted word and there is at least one
  const g14 = GAPS.beside.alone[0] || GAPS.beside.bare[0] || GAPS.beside.today[0] || null;
  if (!g14) side("H14 not judged here", "no record draws a word beside STEP's words whose own reading is a sign alone");
  else {
    const rec14 = structuredClone(recordOf(g14.b)), u14 = recordLineOver(rec14, g14.q);
    if (u14) u14[2] = g14.q.signAlone;
    const h14 = judgeGaps((b) => (b === g14.b ? rec14 : recordOf(b)));
    went("H14", !GAPS.faults.length, h14.faults.length >= 1 && h14.faults.every((f) => f.startsWith(`${g14.b} ${g14.q.label} `)), `${g14.b} ${g14.q.label}, beside STEP's words at ${g14.p.label}, drawn ${said(g14.q.signAlone)} in its record: D5 finds ${h14.faults.length} · ${first(h14.faults, 1)}`);
  }
  // H15: D20 on a receipt one of whose cells by the rows a pill's pick names is one off (with the ledger)
  const c15 = RECEIPT && RECEIPT.picks_printed && RECEIPT.picks_printed.by_first ? IDS.flatMap((x) => Object.keys(RECEIPT.picks_printed.by_first[x] || {}).map((y) => [x, y])).find(([x, y]) => (RECEIPT.picks_printed.by_first[x][y].names_no_row || 0) > 0) : null;
  if (!ROW_M || !c15) side("H15 not judged here", !ROW_M ? "the ledger is not on this machine" : "no cell of the receipt counts a pill whose pick names no row");
  else {
    const r15 = structuredClone(RECEIPT);
    r15.picks_printed.by_first[c15[0]][c15[1]].names_no_row -= 1;
    r15.picks_printed.by_first[c15[0]][c15[1]].names_a_row_of_its_own_source += 1;
    const base = judgeD20(RECEIPT), h15 = judgeD20(r15);
    went("H15", !base.length, h15.length === 1, `under ${PILL[c15[0]]}, one of ${PILL[c15[1]]}'s pills that names no row counted as naming one of its own source's: D20 finds ${h15.length} · ${first(h15, 1)}`);
  }
  // H6: D6's note with the left share printed as a remainder
  const noteFaults = (notes, b, left) => notes.filter((x) => { const Y = autoSecond(IX.books[b].fills, x.X); return x.say !== noteSay({ first: x.X, second: Y, auto: Y, counts: IX.books[b], work: slim(b).work, left, macula: maculaPiecesIn(b), stands: standsIn(b) }); });
  let pageNotes = null;
  if (HARNESS_PAGE && W1) {
    tree = tree || await serveTree(K3);
    try {
      const s = await open(W1);
      try { pageNotes = []; for (const X of [...IDS.filter((x) => x !== "step"), "step"]) { await press(s, `default-${X}`); pageNotes.push({ X, say: (await row(s)).say }); } } finally { await s.close(); }
    } catch (e) { pageNotes = null; side("H6  the page's notes were not read", String(e.message).slice(0, 120)); }
  }
  if (pageNotes) {
    const base = noteFaults(pageNotes, W1, leftOwn), red = noteFaults(pageNotes, W1, leftRemainder);
    went("H6", !base.length, red.length > 0, `the left share as a remainder: D6 finds ${red.length} of ${pageNotes.length} notes of ${W1} wrong · ${red.length ? said(red[0].say, 90) : ""}`);
  } else if (!HARNESS_PAGE) side("H6  not judged here: --node", "D6 is a law of the page's own notes, and no page was read");
  else if (!W1) side("H6  not judged here: no work w1", "D6 is judged on w1's notes");
  // H7-H10, through p.route
  if (!HARNESS_PAGE || !W1) side("H7-H12 not judged here: --node", "the page side of the harness opens the page");
  else {
    try {
      const B = await baseOf(W1);
      const Y = autoSecond(IX.books[W1].fills, "macula");
      const model = modelOf(W1, "macula", Y, B);
      // H7: one MACULA pick changed in the served book file
      const p7 = slim(W1).places.find((p) => !p.mark && !p.kq && lineAt(bookRead(W1), p, "macula") && same((model[p.i].get(p.e) || [])[1], 1) && (model[p.i].get(p.e) || [])[3] === MOF("macula"));
      const mod = structuredClone(bookRead(W1));
      mod.places[p7.n - 1][1] = `${mod.places[p7.n - 1][1]} (a fault)`;
      const body = gzipSync(Buffer.from(JSON.stringify(mod), "utf8"), { level: 9 });
      const s0 = await open(W1, { query: "&default=macula" });
      let d0 = null;
      try { const L = await lines(s0); d0 = L ? differ(W1, model, L) : null; } finally { await s0.close(); }
      const s7 = await open(W1, { query: "&default=macula", serve: [[bookAt(W1), (r) => r.fulfill({ status: 200, contentType: "application/octet-stream", body })]] });
      let d7 = null;
      try { const L = await lines(s7); d7 = L ? differ(W1, model, L) : null; } finally { await s7.close(); }
      went("H7", !!d0 && !d0.length, !!d7 && d7.length === 1 && d7[0].i === p7.i && d7[0].e === p7.e, `${W1} ${p7.label}'s MACULA pick changed in the served file: D7 finds ${d7 ? d7.length : "no reading"} line(s) off the model${d7 && d7.length ? `, ${sayDiff(d7[0])}` : ""}`);
      // H8: the book file refused: D15 stays green
      const s8 = await open(W1, { query: "&default=macula", refuse: [bookAt(W1)] });
      try {
        const L = await lines(s8), r = await row(s8);
        const d = L ? differ(W1, restModel(W1, B), L) : [{ where: "the lines were not read" }];
        const j = judgeRefused(d, r, s8.errors);
        check("H8  the law stayed green as it should", !j.length, j.length ? first(j) : `${W1} under MACULA with its book file refused: every line as it rests, the note ${said(r.say || "", 60)}`);
      } finally { await s8.close(); }
      // H9: an index with another fills
      const ix9 = structuredClone(IX);
      ix9.books[W1].fills.step.ubs = IX.books[W1].fills.step.macula + 1;
      const s9a = await open(W1);
      let base9 = null;
      try { base9 = judgeD4(await row(s9a), W1, null); } finally { await s9a.close(); }
      const s9 = await open(W1, { serve: [[INDEX_AT, (r) => r.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(ix9) })]] });
      try { const red = judgeD4(await row(s9), W1, null); went("H9", !base9.length, red.length > 0, `an index whose fills make UBS STEP's second in ${W1}: D4 finds ${first(red, 1)}`); } finally { await s9.close(); }
      // H10: a source kept before a "first visit"
      const s10 = await open(W1, { kept: { "fh.defaults": "ubs" } });
      try {
        const r = await row(s10), red = judgeD4(r, W1, null);
        const L = await lines(s10, { from: 0, to: 1 });
        const st = (L && L.state) || {};
        // the resting lines' own bake asked: the state as linesInPage records it, the files the page asked for here
        const why = defaultsNotAtRest(K3, W1, st, tree.asked);
        went("H10", !base9.length, red.length > 0 && !!why, `UBS kept before a first visit: D4 finds ${first(red, 1)}; the state the resting lines record (${st.defaults}, second ${st.second}) is refused by bake-resting-lines-v1: ${why ? said(why, 120) : "no"}`);
      } finally { await s10.close(); }
      // H11, H12: the cards of w1 at rest at the places whose pieces are MACULA's alone (D12) and where STEP's picks
      // 2..n stand on a line of their own (D13's sample), judged as read, and again with a fault: the pieces' line
      // naming STEP (H11); STEP's picks 2..n dropped from its own line (H12)
      const macP = macPiecePlaces(W1), ownP = d13Sample(W1).stepOwn;
      const s11 = await open(W1);
      try {
        const readAt = async (list) => { const out = []; for (const p of list) { out.push([p, await openAt(s11, p.label)]); await shut(s11); } return out; };
        // the first card asks for the book's file; the cards are read once it is here
        if (macP.length || ownP.length) { await openAt(s11, (macP[0] || ownP[0]).label); await ready(s11.p); await s11.p.waitForTimeout(300); await shut(s11); }
        const cm = await readAt(macP), co = await readAt(ownP);
        if (!cm.length) side("H11 not judged here", `${W1} holds no place whose pieces are MACULA's alone`);
        else {
          const base = cm.map(([p, c]) => macPieceFault(W1, p, c)).filter(Boolean);
          const red = cm.map(([p, c]) => macPieceFault(W1, p, { ...c, piece: c.piece ? { ...c.piece, i: `here ${PILL.step} reads ` } : c.piece })).filter(Boolean);
          went("H11", !base.length, red.length === cm.length, `the line of the pieces naming STEP at the ${cm.length} place(s) of ${W1} whose pieces are MACULA's alone: D12 finds ${red.length} · ${first(red, 1)}`);
        }
        if (!co.length) side("H12 not judged here", `${W1} holds no place where STEP's picks 2..n stand on a line of their own`);
        else {
          const base = co.map(([p, c]) => moreJudged(W1, p, "step", true, c)).filter((j) => j.fault);
          const red = co.map(([p, c]) => moreJudged(W1, p, "step", true, { ...c, dflt: c.dflt.map((x) => (x.src === "step" ? { ...x, more: [] } : x)) })).filter((j) => j.fault);
          went("H12", !base.length, red.length === co.length, `STEP's picks 2..n dropped from its own line at the ${co.length} place(s) of ${W1} D13 samples so: D13 finds ${red.length} · ${red.length ? red[0].fault.slice(0, 120) : ""}`);
        }
      } finally { await s11.close(); }
    } catch (e) { check("H7-H12 the page side of the harness ran", false, String(e.message).split("\n")[0].slice(0, 160)); }
    finally { if (browser) await browser.close(); if (tree) await tree.close(); }
  }
}

console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
