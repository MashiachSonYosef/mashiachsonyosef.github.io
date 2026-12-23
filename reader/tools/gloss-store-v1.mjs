// Synthesis lane · zone-gloss-rule-v9-a-gloss-before-an-entry-printed-form-ledger-division-whole-without-a-ledger-at-rest-a-rendering-carrying-strongs-sign-after-every-plain-one-antiquity-1940-lastuary
//
// The default reading printed under a word used to be chosen in the browser,
// which meant the rule lived in a page: it could not be reviewed, diffed, or
// rerun. It lives here now, in one function, and both the table emitter and
// the zone builder call it. The page still computes the same pool for the HUD
// — it has to, so the pill that comes up pressed is the reading already
// printed under the word — but what they agree on is a build output.
//
// The rule, declared before output:
//   1. Key exactly. A gloss is found by the byte-exact K of the written form
//      (k-normalization-v1.mjs, FRAME rule 7). Nothing folded, nothing split.
//   2. A row divides into readings only as its source's own ledger says
//      (ledger-division-rule-v2: the marks in row[7], the prints in row[8]);
//      a source with no ledger is one reading as written, whole, until its
//      ledger lands (the owner, 7 November 2026: the comma rule the page
//      had guessed for every dictionary retired that day; what still had no
//      ledger, the dictionaries beside the store and the span store's own
//      two sources, prints whole). One reading is displayed at a time, in
//      every packing — so a stored gloss is one reading, never a joined list.
//      A row of the UBS dictionary is one meaning: its text is UBS's
//      definition, and what it reads is that meaning's glosses on one line
//      (ubsReadings, below; zone-gloss-rule-v9, 23 December 2026), as UBS's
//      own page and the place card print a meaning. The definition is the
//      record beneath it.
//   3. Senses pool across every exact route for that K, deduped by the PRINTED
//      FORM, case folded: the "/" pieces joined with " + ", one closing stop
//      dropped (readingKey below, the page's spanJoin). Two readings that print
//      the same are one reading with every carrier of either (the owner,
//      2 October 2026: "shouldnt it be bundled into 1 pill with 2 M"; until 7
//      November the pool keyed on the reading as written, closing stop and all,
//      so Strong's «Amos.» and a second source's «Amos» stood as two pills that
//      read alike, and the page deferred the join until the bake made it too).
//      The group's text is the first reading to arrive (the catalog's rank
//      order), merging the OLDEST source year and the LOWEST semantic rank seen.
//   4. Antiquity leads: senses whose oldest source is 1940 or earlier come
//      first, everything later and everything unyeared follows. Within a tier,
//      older first, then the catalog's own semantic rank.
//
//      The number 1940 is this project's, not anybody's record. Nothing
//      attests it, no source proposes it, and it was chosen here. It sits in
//      the rule's own name, which advertises it as the thing deciding which
//      reading a reader meets first — and it is not.
//
//      Measured over the 4,984 distinct keys the store answers for in Genesis:
//      moving the cutoff to 1900 changes 0 printed readings. Moving it to 1950
//      changes 0. Removing the tier entirely changes 0. It cannot change any,
//      because the sort that follows it is already ascending by year and an
//      unyeared sense carries Infinity — so the tier can only ever agree with
//      the comparison after it. It is inert.
//
//      It is left in place rather than removed because the rule id is written
//      into the receipts of every zone already published, and rebuilding the
//      corpus to delete a clause that does nothing is a worse trade than
//      saying plainly that it does nothing. check-antiquity-tier-v1 asserts
//      the inertness on every run, so if a catalog ever arrives where the tier
//      would decide something, that is a finding and not a surprise.
//   5. A route whose M record is missing from the store index is not eligible
//      — the page would have no license to print beside it.
//   6. The sense is stored verbatim, "/" morpheme packing included. The page
//      joins those spans with " + " at render; the ledger text is never
//      rewritten here.
//   7. Strong's sign follows (zone-gloss-rule-v8, 15 November 2026). On a
//      zone the record of dictionary kinds rests (its scope: the thirty-nine
//      books, asked of the zone's own fields by restsOffIn), a reading that
//      carries Strong's sign (opensWithStrongSign, below) sorts after every
//      reading that does not: the first key of every order, so the oldest
//      first, the catalog's rank and the corpus orders alike. It is a sort,
//      not a filter: a pool whose every reading carries the sign keeps its
//      order, and nothing leaves a card. The tool that bakes such a zone
//      opens the store { signLast: true } and stamps what it baked
//      (signsRestLastStamp); every other zone (the Tikkunei Zohar, a Targum
//      beside a book, a fixture) keeps today's order, the store opened
//      without it. It rests on the lead's call of 15 November 2026 on call 7
//      of relay v189 («a rendering carrying its source's sign does not lead
//      the line while the signs switch rests off»), held in every position
//      of the signs switch by his call 3 of the same day (one order, so no
//      card disagrees with its line), the sign held alone in a bracket
//      taken in by his call 1, and the scope by his call 2.
//   8. A line under a word is a reading, never an entry (line-rule-v1,
//      tools/line-rule-v1.mjs; zone-gloss-rule-v9, 23 December 2026). Since
//      the reissued store (relay v246) a row is its source's whole entry, so
//      the oldest row of a key is often a page of a dictionary. A reading no
//      gloss row gives, only an entry, a definition or a list, sorts after
//      every reading a gloss row gives: the first key of every order, before
//      the sign's, on every zone. It is a sort, not a filter: a key with
//      nothing but entries keeps its order, and nothing leaves a card. Among
//      glosses the order is what rules 3, 4 and 7 make it, a reading's year
//      and rank being its gloss rows' own where it has one.

import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { readKinds, restsOffOf, DICTIONARY_KINDS_RULE_ID, DICTIONARY_KINDS_RECORD } from "./dictionary-kinds-v1.mjs";
import { isEntryRow } from "./line-rule-v1.mjs";

export const GLOSS_RULE_ID = "zone-gloss-rule-v9-a-gloss-before-an-entry-printed-form-ledger-division-whole-without-a-ledger-at-rest-a-rendering-carrying-strongs-sign-after-every-plain-one-antiquity-1940-lastuary";
// THE PRINTED FORM (rule 3): what a reader sees of a reading. Two readings
// whose printed forms agree, case folded, are one reading. Exported so the
// projector, the checks and the page's mirror key the pool the same way.
export const printedForm = (t) => String(t ?? "").split("/").map((x) => x.trim()).filter(Boolean).join(" + ").replace(/\.$/u, "");
export const readingKey = (t) => printedForm(t).toLowerCase();
// THE HIDDEN SIGN'S GAP (sign-gap-joiner-rule-v1-a-joiner-stands-between-two-pieces-that-print-and-never-beside-a-hidden-signs-gap):
// a printed form as the line draws it under the signs switch at rest. A piece
// that is a sign alone (a mark in angle or square brackets, «¿», «~», «X»,
// «×», «+») beside pieces that carry words is drawn as the hidden sign's gap,
// a zero-width space; where every piece is a sign, they stand; and a joiner
// stands only between two pieces that print. The page carries these under the
// same names (its signsOffLine is signsOff where the signs are off), so a
// tool that reads a line the page drew reads it by the page's own rule. The
// gap and the signs are written as escapes, as the page writes them: a
// zero-width space typed raw is one an editor's whitespace cleanup can drop
// unseen, and the gap would be "" (the review of the toggles fixes, 15
// November 2026).
export const SIGN_GAP = "\u200b";
export const signOnly = (t) => /^(<[^>]*>|\[[^\]]*\]|\u00bf|~|X|\u00d7|\+)$/u.test(String(t).trim());
// STRONG'S SIGN ON A RENDERING (rule 7 above; zone-gloss-rule-v8). The sign
// the source-signs ledger of 3 October 2026 counts as Strong's (its
// STRONG_SIGN: a reading that begins with X, the multiplication sign or +,
// and a space), which is the page's first source sign byte for byte; and, by
// the lead's call 1 of 15 November 2026, the sign held alone in a round
// bracket at the head of a rendering (\u00ab(+) archer\u00bb, \u00ab(X) very\u00bb, \u00ab(+)valiant(-ly)\u00bb):
// the M14 declaration's open_paren.holds_sign_alone, \u00abopens only a sign set on
// the word after the bracket: the print's + ... or its multiplication sign
// ..., which the edition writes as the capital X\u00bb, the sign on that
// rendering by the source's own key. A bracket that holds the sign and words
// (\u00ab(X great) delight\u00bb, open_paren.holds_words_before_the_word) sets the sign
// on an optional word, not on the rendering, and is not taken. Source-blind,
// as the ledger's pattern is. Measured over the combined ship's store
// (ccec4fa3071b): 16,358 readings open with the sign (M14 15,605, M9 751,
// M3 2) and 84 hold it alone in a bracket (M14 83, M9 1); no reading holds it
// so anywhere but at its head.
// ONE RULE, ONE PLACE: the page carries the lines from the one that opens
// "const STRONG_SIGN = " to the line "// end of Strong's sign
// (tools/gloss-store-v1.mjs)", as they stand below but for "export", and the
// check of the sign rule lifts both copies out and runs them over every
// reading of the store. So nothing between those two lines reaches outside
// them.
export const STRONG_SIGN = /^(X|\u00d7|\+) /u;
export const STRONG_SIGN_ALONE = /^\(\s*(X|\u00d7|\+)\s*\)/u;
export const opensWithStrongSign = (t) => { const s = String(t ?? ""); return STRONG_SIGN.test(s) || STRONG_SIGN_ALONE.test(s); };
// end of Strong's sign (tools/gloss-store-v1.mjs)
export const isGap = (x) => String(x ?? "").trim() === SIGN_GAP;
export const joinDrawn = (pieces) => pieces.map((x, i) => `${i && !isGap(x) && pieces.slice(0, i).some((y) => !isGap(y)) ? " + " : ""}${x}`).join("");
export const signsOff = (text) => { const pieces = String(text).split(" + "); return joinDrawn(pieces.every(signOnly) ? pieces : pieces.map((x) => (signOnly(x) ? SIGN_GAP : x))); };
// THE SIGNS AT REST ARE PRINTED (signs-at-rest-rule-v1-the-line-at-rest-prints-a-sources-signs-as-the-source-printed-them;
// the owner, 7 December 2026, of STEP's «of / <the face of>» at Deuteronomy 1:17, which the line drew «of» and a
// gap: «match them, bracket ours too»). Until then the switch rested off (2026-10-03, «preselect it off for now»).
// The page's SWITCHES_DEFAULT.signs says the same; a tool that reads a line as the page draws it at rest draws it
// by restDrawn, so the two never part. Off stays a position of the switch, and signsOff is still its drawing.
export const SIGNS_AT_REST = "printed";
export const restDrawn = (text) => (SIGNS_AT_REST === "off" ? signsOff(text) : String(text));
// MADE SPACES CLOSE AT PRINT (made-spaces-rule-v1, 13 November 2026). Our own
// build put one space where each tag of a provider's XML stood, so the store
// serves «Amos , an Israelite prophet» where the provider wrote «Amos, an
// Israelite prophet». The corpus lane traces every such space, source by
// source, and lists the places that close (data/made-spaces/, one folder per
// relay: v168, v178), and
// tools/apply-made-spaces-v1.mjs writes them on the row, in slot 9: [the
// route text's closes or null, the definition text's or null], UTF-16 units
// from 0, rising. The texts stay the served bytes, because every list, ledger
// and lattice names a row by them; the characters at those places are taken
// out here, where a text is printed. The page carries the same three
// functions under the same names.
export const MADE_SPACES_RULE_ID = "made-spaces-rule-v1-a-space-our-build-put-where-a-tag-stood-closes-at-print-as-the-corpus-lanes-list-names-it";
export const CLOSES_SLOT = 9;
/** `text` from `from` to `to` with the characters at `places` left out. */
export const closed = (text, places, from = 0, to = text.length) => {
  let out = "", at = from;
  for (const c of places || []) if (c >= at && c < to) { out += text.slice(at, c); at = c + 1; }
  return out + text.slice(at, to);
};
const closesOf = (row, field) => (Array.isArray(row[CLOSES_SLOT]) ? row[CLOSES_SLOT][field - 1] : null) || null;
/** A row's route text as it prints, and its record: the definition text, or the route where it has none. */
export const routePrinted = (row) => closed(String(row[1] ?? ""), closesOf(row, 1));
export const recordPrinted = (row) => (row[2] ? closed(String(row[2]), closesOf(row, 2)) : routePrinted(row));
// THE PROVIDER'S NOTE ON ITS OWN FILE PRINTS APART FROM THE TEXT IT STANDS IN
// (provider-note-rule-v1, 16 November 2026: the owner's «ok go ahead» to card
// 3 of the four cards, wip/2026-11-16/the-four-cards/FOUR-CARDS-2026-11-16.md).
// A list of the made spaces marks a provider's remark on its own file standing
// inside a text (its `note`: Strong's "sister", H269, «[like 251 number 250,
// corrected to 251 ]»), and gives the text as it prints without it
// (`prints_without_the_note`). The print step takes the remark out with the
// closes: the places slot 9 names for such a text are its closes, the note's
// words, and the spaces our build made on either side of them (made spaces,
// kept or closing), so every reader above prints the text without the note
// and no reader changes. The remark rides on the row in slot 9's third place,
// { words, by }: its words byte for byte, and the provider whose file it is,
// as the made spaces' pin names it (note_print.by). The card prints it apart,
// as the file's own note.
export const PROVIDER_NOTE_RULE_ID = "provider-note-rule-v1-the-providers-remark-on-its-own-file-prints-apart-from-the-text-it-stands-in";
/** The provider's note a row carries (slot 9's third place: { words, by }), or null. */
export const providerNoteOf = (row) => { const x = Array.isArray(row[CLOSES_SLOT]) ? row[CLOSES_SLOT][2] : null; return x && typeof x === "object" && typeof x.words === "string" && x.words && typeof x.by === "string" && x.by ? x : null; };
// WHAT THE CORPUS LANE'S LEDGERS SAY OF A ROW RIDES ON THE ROW (13 November
// 2026): slot 10, an object, each key written by the tool of its own ledger
// and by no other. Its keys so far:
//   n     the Strong's numbers of the entries its own source files the row
//         under ("H1254"), as the row entries ledger gives them (relay v172)
//   t     for a row whose entries are STEP's own tags, those of them that
//         carry STEP's letter ("H1254A")
//   b     for a row of a source that names BDB's own entries, those entries
//   name  1 where every entry its own source gives the row is a name (relay
//         v177)
//   opens for a row that is only the words opening a numbered sense of its
//         entry, that entry and the sense's point as the source names them
//         ("BDB1300 1."; relay v174)
//   collocations  for a row of the UBS dictionary every meaning of whose
//         text UBS marks with a collocation (its own field LEXCollocations,
//         read through the catalog's route file; data/ubs-collocations/),
//         those collocations, byte for byte (ship 5, 15 November 2026)
//   picked_at  for such a row, the places where UBS's own default pick
//         names it, each "<book slug> <chapter>:<verse>:<word>" as the bake
//         of the default picks labels a place ("i-samuel 6:10:15")
// The reissue of the twelve dictionaries (relay v246) wrote more, named below (FACTS_OF_THE_REISSUE).
// A row with none of these carries no such slot. The texts are not touched.
export const FACTS_SLOT = 10;
// WHICH TOOL WRITES EACH KEY of the slot, by the key of the store's index
// under which that tool records its run: the keys above, as data, in one
// place. A key this does not name is no fact of the slot, and setFacts
// refuses it; a fact whose tool has not recorded a run on a store is not
// yet on it (check-dictionary-kinds-v1 K1 says so, and does not pass it).
export const FACTS_WRITTEN_BY = Object.freeze({ n: "row_entries", t: "row_entries", b: "row_entries", name: "name_rows", opens: "sense_openings", collocations: "ubs_collocations", picked_at: "ubs_collocations" });
// THE FACTS THE CORPUS LANE'S REISSUE WROTE (relay v246, 22 December 2026, section 3; its RULE.md, the table of
// fields). Slot 10 came with them on the shards: no tool here writes one, so setFacts refuses each as it refuses a key
// nothing names, and leaves those a row has where they are. Each with the sources whose rows may carry it; `work` says
// whose work a source's rows are, and a witness is counted by it. `respelled` is our spelling where STEP's bracket cut
// a word: it is never printed as the source's. What each must be is check-entry-gate-v1's E2.
export const FACTS_OF_THE_REISSUE = Object.freeze({
  work: { M4: "STEP", M19: "STEP", M9: "Strong", M14: "Strong", M5: "BDB", M46: "BDB", M17: "UBS", M18: "UBS" },
  senses: ["M3", "M4", "M19"], also: ["M3", "M4", "M5", "M7", "M9", "M14", "M18", "M19", "M45"],
  shown: ["M4", "M33", "M45"], repeats: ["M4", "M33", "M45"], respelled: ["M4"], nothing_shown: ["M4"], witness: ["M4"], moved: ["M4"],
  ubs: ["M18"], read_at: ["M17", "M18"], plus: ["M9"], strongs_definition: ["M9", "M14"],
  bdb_word: ["M7"], whose: ["M7", "M33", "M45"], sense: ["M7", "M97"], head: ["M97"], stem: ["M7", "M97"], after: ["M97"], phrase: ["M97"],
});
/** Whether a row of the source `m` may carry the fact `key` of the reissue. */
export const reissueFactOn = (key, m) => { const x = Object.hasOwn(FACTS_OF_THE_REISSUE, key) ? FACTS_OF_THE_REISSUE[key] : null; return !!x && (Array.isArray(x) ? x.includes(m) : Object.hasOwn(x, m)); };
export const factsOf = (row) => { const f = row.length > FACTS_SLOT ? row[FACTS_SLOT] : null; return f && typeof f === "object" && !Array.isArray(f) ? f : null; };
// ONE MEANING OF UBS, ONE READING (zone-gloss-rule-v9). UBS's unit is the lexical meaning: «a short definition,
// accompanied by one or more glosses», and a gloss is only a label for a meaning (its own legend,
// data/legends/ubs_sdbh_hebrew_v0_9_2.json). A row's text is the definition; the glosses ride in its facts
// (ubs: [[meaning id, [glosses]], ...]). So a meaning reads as its glosses on one line, joined by a comma as UBS's
// own page joins them and as the place card prints them (ubsLine there), and a row that holds several meanings
// reads each, once where two print alike. Where UBS gives a meaning no gloss yet its file says «NO DATA YET»: that
// is no reading, and the row then reads its definition, which stands behind every gloss (readsItsDefinition,
// tools/line-rule-v1.mjs). The page carries this under the same name.
export const ubsReadings = (row) => {
  const u = (factsOf(row) || {}).ubs;
  if (!Array.isArray(u)) return null;
  const line = (gs) => [...new Set((gs || []).map((x) => String(x).replace(/\s+/gu, " ").trim()).filter((x) => x && x !== "NO DATA YET"))].join(", ");
  const out = [...new Set(u.map((x) => line(x[1])).filter(Boolean))];
  return out.length ? out : null;
};
// A POINTING WORD THAT LOST ITS REFERENCE IS NO PART OF THE READING. Two sources built from Strong's list print «Kadesh.
// Compare» where Strong wrote «Kadesh. Compare H6947»: the reference was cut in their files, the word before it was not.
// The corpus lane gives such a row's text without it (`shown`, relay v246). It is said of the sources named here alone:
// on STEP's rows `shown` is the text without the words STEP brackets, and STEP's signs print as STEP published them
// (signs-at-rest-rule-v1), so no reader takes it there. `respelled` is our spelling and is read by nothing.
export const LOST_REFERENCE_SOURCES = Object.freeze(["openscriptures_lexical_index", "biblicaltools_living_lexicon"]);
export const shownReading = (row, sourceKey) => { const s = (factsOf(row) || {}).shown; return LOST_REFERENCE_SOURCES.includes(sourceKey) && typeof s === "string" && s.trim() ? s.trim() : null; };
// A ROW'S SLOTS PAST ITS SEVENTH ARE OPTIONAL AND STAND BY POSITION. One is
// set by filling the slots before it with null, and taken off by setting it
// null and dropping every null the row then ends in, never below the seven
// slots every row holds.
export const setSlot = (row, at, value) => {
  if (value === null || value === undefined) { if (row.length > at) row[at] = null; }
  else { while (row.length < at) row.push(null); row[at] = value; }
  while (row.length > 7 && row[row.length - 1] === null) row.length -= 1;
  return row;
};
// some of a row's facts set (a value) or taken off (null). The keys are kept in one order, so a row's bytes do not
// depend on which tool wrote first
export const setFacts = (row, facts) => {
  for (const k of Object.keys(facts)) if (!Object.hasOwn(FACTS_WRITTEN_BY, k)) throw new Error(`setFacts was given the fact ${k}, which is no key of the facts slot (FACTS_WRITTEN_BY): refusing`);
  const now = { ...(factsOf(row) || {}) };
  for (const [k, v] of Object.entries(facts)) { if (v === null || v === undefined) delete now[k]; else now[k] = v; }
  const keys = Object.keys(now).sort();
  return setSlot(row, FACTS_SLOT, keys.length ? Object.fromEntries(keys.map((k) => [k, now[k]])) : null);
};
// THE WORDS THAT OPEN A NUMBERED SENSE ARE A NOTE, NOT A READING
// (sense-openings-rule-v1, 13 November 2026). The catalog made a route of
// the words that open each numbered sense of an entry of the unabridged BDB,
// and BDB opens a sense with what the word is said of as often as with a
// rendering: «object heaven and earth» and «of transformations: a clean
// heart» under "he created", «son of Bela, grandson of Benjm.» under a name.
// An outside reader took four such pills on the verb cards of Genesis 1 for
// broken pieces. The corpus lane listed the served rows that are only such
// an opening (relay v174), and the owner ruled how they print (ruling 4 of
// relay v176, «1-5. agree go ahead»): as a note beside the sense's readings,
// not as a pill. tools/apply-sense-openings-v1.mjs marks each listed row in
// its facts (opens). A marked row gives no reading (readingsOf, below), so
// no line, no pill, no link and no index entry stands on it. It is still a
// row of its key and is asked whatever a row is asked; where it is kept,
// the card prints it among its notes, with its point. The page carries the
// same function under the same name.
export const SENSE_OPENINGS_RULE_ID = "sense-openings-rule-v1-the-words-that-open-a-numbered-sense-print-as-a-note-beside-the-readings-and-not-as-a-pill";
/** How the owner ruled such a row prints, in the ruling's own words. The tool that marks the rows refuses a ruling
 *  that says anything else, since this is what the reader and the page were made to do. */
export const SENSE_OPENINGS_PRINT = "as a note beside the sense's readings, not as a pill";
/** The numbered sense a row opens: its entry and its point as the source names them, and the row's words as they
 *  print. null for a row that opens none. */
export const senseOpened = (row) => {
  const o = (factsOf(row) || {}).opens;
  if (typeof o !== "string" || !o) return null;
  const at = o.indexOf(" ");
  return { entry: at < 0 ? o : o.slice(0, at), point: at < 0 ? "" : o.slice(at + 1), text: routePrinted(row) };
};
// the era cut, one constant: 1940 AD is 5700 AM, the last year of the 57th
// century; the engine derives the same number from ERA_CUT_AM
export const ERA_CUT_AD = 1940;
export const GLOSS_RULE_TEXT =
  "a source under a ledger (index.m_sources[m].ledger; ledger-division-rule-v2) divides its route text into readings " +
  "only at the marks its row names (row[7]), prints the texts its print slot names (row[8]: a part of itself, or no pill) where its ledger and the owner say so, and a row that names neither is one reading as the source wrote it, brackets and all; " +
  "a source with no ledger is one reading as written, whole, until its ledger lands (7 November 2026); " +
  "a space our own build made in a text closes where the text prints, at the places its row names (row[9]; made-spaces-rule-v1); " +
  "a row that is only the words opening a numbered sense of its entry (its facts name the sense; sense-openings-rule-v1) gives no reading and prints as a note; " +
  "a row of the UBS dictionary reads its meaning's glosses, one reading a meaning, and its text, the definition, is the record beneath; " +
  "pool = every reading of every exact route, deduped by " +
  "the printed form case folded (the '/' pieces joined with ' + ', one closing stop dropped), with min year and min rank and every carrier of either; oldest source year (<=1940 tier) leads, ties by semantic rank; " +
  "a reading only an entry, a definition or a list gives (the field its row names, row[11]; line-rule-v1) follows every reading a gloss row gives, the first key of every order, and a reading both give takes its place by its gloss rows' year and rank; " +
  "on a zone the record of dictionary kinds rests (its scope), a reading that carries Strong's sign (X, the multiplication sign or + and a space at its head, the source-signs ledger's STRONG_SIGN; or the sign held alone in a round bracket at its head, the M14 declaration's open_paren.holds_sign_alone) follows every reading that does not, the first key of every order, and a pool whose every reading carries it keeps its order; " +
  "reading stored verbatim; the page joins '/'-packed spans with ' + '; " +
  "one reading on display at a time, everywhere";
// WHAT A ZONE BAKED UNDER RULE 7 SAYS OF ITSELF: emitted_from.signs_rest_last
// on the zone, and the same on its lattice sidecar, written by the tool that
// baked it where it opened the store { signLast: true }, and on no other
// zone. One stamp, made here, so the bakes and the checks hold one shape.
export const SIGNS_REST_LAST_RULING = "the lead, 15 November 2026, on the design of ships 5 and 6: Strong's sign held alone in a bracket is the sign on the rendering (call 1); the sign rule stays on the thirty-nine books, and the Tikkunei Zohar and the Targum sidecars keep today's order (call 2); the sign is a key of the pool's order in every position of the signs switch (call 3)";
/** The stamp of a zone baked with Strong's sign last: { rule, scope, ruling }. `kindsRec` is the record of dictionary
 *  kinds the zone's scope was asked of (readKinds(...).rec); refuses, by throwing one sentence, what is not one. */
export const signsRestLastStamp = (kindsRec) => {
  if (!kindsRec || !kindsRec.scope || typeof kindsRec.scope.say !== "string") throw new Error("signsRestLastStamp was given no record of dictionary kinds with its scope: refusing");
  return { rule: GLOSS_RULE_ID, scope: `${DICTIONARY_KINDS_RECORD} scope: ${kindsRec.scope.say}`, ruling: SIGNS_REST_LAST_RULING };
};

// THE SWITCH, declared here rather than in the check that guards it, because a
// rule whose only witness is its own guard has no author.
//
// A reader may turn a source off. For that to mean anything, a reading has to
// remember who carried it — and until 2026-09-15 it did not: the pool merged
// year and rank and threw identity away, so a switch had nothing to subtract
// and an attribution had nothing to read. The rule is what that costs to fix,
// written out so it cannot quietly narrow to whatever the code does today.
export const SWITCH_RULE_ID = "source-switch-rule-v1-a-reading-remembers-who-carried-it";
export const SWITCH_RULE_TEXT =
  "every pooled reading names, in `by`, the m ids whose licensed routes yield that exact reading, " +
  "and that set survives the merge which collapses year, rank and corpus; `sole` is true of exactly " +
  "one carrier; `omit` withholds those ids' routes BEFORE the pool is built, never filters readings " +
  "after, so order and tie-breaks run unchanged over what is left; a switched pool holds no reading " +
  "the unswitched pool did not hold; and a pool the switch emptied is named apart from a form the " +
  "catalog never carried";

// THE STORE AT REST (dictionary-kinds-rule-v1, 15 November 2026). A country
// called Peru stood on the card of "be fruitful", and the owner answered the
// card with its class: «we need to think in terms of each dictionary as a
// category». The record data/dictionary-kinds-v1.json files every source key
// of this index by what its dictionary says it is, and names what rests shut:
// a kind of dictionary, or a category a dictionary marks in its own data (a
// fact in the row's facts slot). Nothing leaves the store. The card holds a
// shut row back, a press away; the line under a word is baked once and no
// switch moves it, so the bakes read the store as the line reads at rest.
// Opened { atRest: true }, routesFor gives a key's rows that rest open and no
// other ([] where every one rests shut), so every function here that asks it
// (glossFor, tableFor, rowOfText) and every caller that pools or credits the
// rows it gives answers at rest with no other edit; routesWhole gives a key's
// rows whole, from the same shards, for what counts the shut ones, and a key
// whose every reading rests shut is a silence of its own (glossFor's
// EVERY_READING_RESTS_SHUT, apart from a form the catalog never carried). The
// rule is the record's and tools/dictionary-kinds-v1.mjs's (restsOffOf), read
// here and never typed again. A store opened at rest reads the record from
// beside itself (its parent folder, reader/data) and refuses, by throwing one
// sentence, where the record is missing, does not hold, or does not file
// every source key of this index. Which zones are baked at rest is the
// record's scope (restsOffIn), asked by the tool that bakes the zone.
// STRONG'S SIGN LAST (rule 7; zone-gloss-rule-v8). Opened { signLast: true },
// readingPool puts a reading that carries Strong's sign after every reading
// that does not, as the first key of every order, so every leader drawn from
// it (glossFor and tableFor, the columns, the projector's leaders) follows
// with no other edit; opened without it, every order is today's, byte for
// byte. The tool that bakes a zone asks the record's scope of the zone and
// opens { atRest, signLast: atRest }. signLast is true or false; anything
// else is refused.
export const openRouteStore = (storeDir, { atRest = false, signLast = false } = {}) => {
  if (typeof signLast !== "boolean") throw new Error(`openRouteStore was given signLast ${JSON.stringify(signLast)}, which is neither true nor false: refusing`);
  const index = JSON.parse(readFileSync(join(storeDir, "index.json"), "utf8"));
  // v1, or v2 — the same rows with one slot added at [6], the source's own
  // headwords (pointing-store-landing-rule-v1: the served v2 folds to the
  // served v1 byte for byte), and from 6 November 2026 a slot at [7] on the
  // rows a ledger divides (ledger-division-rule-v2), read by readingsOf below.
  if (index.schema_version !== "ROUTE_STORE_V1" && index.schema_version !== "ROUTE_STORE_V2")
    throw new Error(`unexpected store schema ${index.schema_version} — refusing output`);

  // A SHARD THE INDEX COUNTS AND THE DISK DOES NOT HOLD IS A BROKEN COPY.
  // A key lives in the shard named by the first two hex digits of its
  // sha256, so a store whose index counts 256 shards has every one of them.
  // Until 10 November 2026 an absent shard file was read as a shard with no
  // keys: every key of it answered "the catalog has no entry", and whatever
  // was built from that copy counted the hole as the catalog's own silence.
  // A store whose index counts fewer shards (a fixture, a store of a few
  // keys) may lack the others, and there an absent shard is an empty one.
  const everyShardCounted = ((index.counts || {}).shards === 256);
  const shardCache = new Map();
  const shardBody = (name) => {
    if (!shardCache.has(name)) {
      const p = join(storeDir, "shards", `${name}.bin`);
      if (!existsSync(p) && everyShardCounted)
        throw new Error(`the store at ${storeDir} counts 256 shards in its index and shard ${name}.bin is not here: this copy is not whole — refusing output`);
      shardCache.set(name, existsSync(p) ? JSON.parse(gunzipSync(readFileSync(p)).toString("utf8")) : {});
    }
    return shardCache.get(name);
  };
  const shardOf = (k) => createHash("sha256").update(k, "utf8").digest("hex").slice(0, 2);

  /** Every exact route row for K, whole, or null when the catalog has no exact entry. */
  const routesWhole = (k) => shardBody(shardOf(k))[k] || null;
  // AT REST: the record, the rule built over this index once, and what this store says of itself
  let restsOff = null, atRestSaid = null;
  if (atRest) {
    const kinds = readKinds(join(storeDir, ".."));
    restsOff = restsOffOf(kinds.rec, index.m_sources || {}, factsOf);
    atRestSaid = { rule: DICTIONARY_KINDS_RULE_ID, record: DICTIONARY_KINDS_RECORD, version: kinds.rec.version, sha256: kinds.sha256 };
  }
  // a key's open rows, kept once asked: the same row objects as the shard's, the shard's own list where none rests shut
  const openRows = new Map();
  /** Every exact route row for K (at rest, every one that rests open, [] where every one rests shut), or null when
   *  the catalog has no exact entry. */
  const routesFor = !restsOff ? routesWhole : (k) => {
    if (openRows.has(k)) return openRows.get(k);
    const whole = routesWhole(k);
    const open = whole && whole.some((row) => restsOff(row)) ? whole.filter((row) => !restsOff(row)) : whole;
    openRows.set(k, open);
    return open;
  };


  /** LEDGER DIVISION (ledger-division-rule-v2, 6 November 2026). The readings
   *  of one store row. A source under a ledger (index.m_sources[m].ledger: the
   *  corpus lane's own declaration of every mark of that dictionary, ask v1.1)
   *  divides only where tools/apply-ledger-divisions-v1.mjs wrote the marks
   *  into row[7] from the source's own classifier under the owner's answers;
   *  with no slot the row is one reading, as the source wrote it, brackets and
   *  all: the ledger declared every mark, so nothing is "damaged" and nothing
   *  is hidden. A source with no ledger is one reading as written, whole. From
   *  7 November 2026 every store source is under a ledger (Strong's 1890, the
   *  last, untabled by the owner); the dictionaries beside the store and the
   *  span store's own two sources print whole until their ledgers land, and
   *  the store's index names them (index.ledgers.unledgered). The comma rule
   *  the page had guessed for them (sense-split-v1) retired that day. */
  const ledgerOf = (mId) => ((index.m_sources || {})[String(mId)] || {}).ledger || null;
  // `shut` is the made spaces of the route text that close (made-spaces-rule-v1):
  // the row's own for what prints, none for the pieces of the served bytes
  const readingsWith = (row, shut) => {
    // the words that open a numbered sense are a note, not a reading (sense-openings-rule-v1)
    if (senseOpened(row)) return [];
    // a meaning of UBS's reads its glosses; a text whose pointing word lost its reference reads without it
    const shown = shownReading(row, ((index.m_sources || {})[row[3]] || {}).key), said = ubsReadings(row) || (shown ? [shown] : null);
    if (said) return said;
    const text = String(row[1] ?? "");
    if (!ledgerOf(row[3])) { const t = closed(text, shut).trim(); return t ? [t] : []; }
    // the print slot (ledger-division-rule-v2): where the row's ledger and the
    // owner's answer say the row prints a part of itself, or no pill, row[8]
    // holds the texts ([] for no pill), and the row prints those and nothing else
    if (Array.isArray(row[8])) return row[8].map((x) => String(x));
    const cuts = Array.isArray(row[7]) ? row[7] : [];
    if (!cuts.length) { const t = closed(text, shut).trim(); return t ? [t] : []; }
    const pieces = []; let from = 0;
    for (const i of cuts) { pieces.push(closed(text, shut, from, i)); from = i + 1; }
    pieces.push(closed(text, shut, from));
    return pieces.map((x) => x.trim()).filter(Boolean);
  };
  const readingsOf = (row) => readingsWith(row, closesOf(row, 1));
  /** The served row a text the corpus lane shipped came from (the witnessed
   *  orders: a row's whole text, or, before 6 November, a piece the generic
   *  rule cut from one). The credited sources' rows are searched first, and
   *  the others only when none of theirs accounts for the text: the row whose
   *  route is the text, else one whose readings under the store's rule now
   *  hold it, read in the served bytes as the lane's text is (a made space
   *  closes only where a text prints). null where no served row accounts for the text. (The code review of 6 November 2026: an exact
   *  row of ANY source was taken before the credited source's holding row, so
   *  a column kept a reading its credited source no longer gave.) */
  const rowOfText = (k, text, mIds = null) => {
    const t = String(text ?? "");
    const rows = (routesFor(k) || []).filter((r) => (index.m_sources || {})[r[3]]);
    const ids = Array.isArray(mIds) ? mIds.map(String) : [];
    const tk = readingKey(t);
    const exact = (list) => list.find((r) => String(r[1]) === t) || null;
    const holds = (list) => list.find((r) => readingsWith(r, null).some((x) => readingKey(x) === tk)) || null;
    if (ids.length) { const mine = rows.filter((r) => ids.includes(String(r[3]))); const hit = exact(mine) || holds(mine); if (hit) return hit; }
    const others = ids.length ? rows.filter((r) => !ids.includes(String(r[3]))) : rows;
    return exact(others) || holds(others);
  };
  /** The readings the store gives such a text now: its row's; a text no served row
   *  accounts for has none, since the card holds none (7 November 2026: until then
   *  the generic rule cut such a text, and a column could name a reading no card held). */
  const readingsOfText = (k, text, mIds = null) => {
    const row = rowOfText(k, text, mIds);
    return row ? readingsOf(row) : [];
  };
  /** WHO CARRIES A READING. One rule, asked here by every tool that credits a
   *  reading or sorts by who stands behind it (the credit beside the line, the
   *  lattice's leaders, the door's chips, the chain's links): the admitted rows
   *  of `routes` whose own readings, under readingsOf, print as `text` prints
   *  (readingKey, rule 3), oldest WORDING year first (the row's own year, row[4],
   *  never the edition year of its source), a row with no year after every dated
   *  one, the catalog's row order breaking ties. `omit` leaves a set of sources
   *  out before anything is matched, as readingPool's does.
   *
   *  Until 10 November 2026 this was typed again wherever it was needed, and
   *  the copies had drifted: the projector matched the reading as written, so
   *  Strong's «Eden.» was not counted as carrying «Eden» and a lattice order's
   *  leader stood on an incomplete set of carriers; the chain chose the oldest
   *  carrier by the edition year, which most sources do not state; the door's
   *  chips matched as written too. */
  const wordingYear = (row) => { const y = Number.parseInt(row && row[4], 10); return Number.isInteger(y) ? y : Infinity; };
  const carriersOf = (routes, text, omit = null) => {
    const want = readingKey(text);
    return (routes || [])
      .map((row, at) => ({ row, at, y: wordingYear(row) }))
      .filter((x) => index.m_sources[x.row[3]] && !(omit && omit.has(x.row[3])) && readingsOf(x.row).some((t) => readingKey(t) === want))
      .sort((a, b) => (a.y === b.y ? 0 : a.y < b.y ? -1 : 1) || a.at - b.at)
      .map((x) => x.row);
  };
  /** The m ids a source label names, for a credit that carries the label alone. */
  const mIdsOfLabel = (label) => Object.entries(index.m_sources || {}).filter(([, s]) => s && s.label === label).map(([id]) => id);

  /** THE ORDERS A READER MAY PUT THE POOL IN.
   *
   *  Rule 4 above is one of them and stays the default, because it is the one
   *  every published zone was built under. The others are the reader's own
   *  positions, and they are computed HERE rather than in the page for the
   *  same reason rule 4 is: an order that lives in a browser cannot be
   *  reviewed, diffed or rerun, and an order chosen at read time can fail its
   *  fetch and leave the page showing one thing while it claims another.
   *
   *    oldest      antiquity tier, then year, then the catalog's rank — rule 4.
   *    characters  the catalog's own rank alone, undisturbed. This is the
   *                order the shelf's keys are made in, so it disturbs nothing.
   *    corpus      witnesses the corpus lane declared BIBLICAL first; everything
   *                else keeps its own order under them. Note what this does NOT
   *                do: it does not rank UNDECLARED below anything. Unknown is
   *                not the same as later, and ordering on unknown would be the
   *                claim this project refuses — so undeclared and declared-other
   *                share one bucket and are separated only by the rule above.
   */
  const ORDERS = ["oldest", "characters", "corpus"];

  /** Rules 2–5. The ordered reading pool for one K; [] when nothing displays. */
  // `omit` is the source switch, and it lives here rather than on the page
  // because a page that filters readings after the fact is a page choosing
  // what a source said. Given a set of m ids, their routes never enter the
  // pool at all, and everything downstream — the order, the tie-breaks, what
  // leads — runs exactly as it always does over what is left. Switching every
  // source off leaves an empty pool, which is a bare word: a finding, not an
  // error, and the frame already rules it so.
  const readingPool = (routes, order = "oldest", corpusOf = null, omit = null) => {
    const groups = new Map();
    let arrived = 0;
    (routes || []).forEach((row) => {
      const [rank, routeText, , mId, year] = row;
      if (!index.m_sources[mId]) return; // rule 5
      if (omit && omit.has(mId)) return;
      // rule 8: whether the row is an entry, a definition or a list
      const entry = isEntryRow(row);
      const parsed = Number.parseInt(year, 10);
      const yr = Number.isInteger(parsed) ? parsed : Infinity;
      // The row's readings are what its source's rule gives (readingsOf above):
      // a ledgered source's own division, or the whole text where it has none.
      readingsOf(row).forEach((reading) => {
          const key = readingKey(reading);
          const g = groups.get(key);
          // The corpus rank merges the same way year and rank do: a reading
          // carried by any BIBLICAL witness is a BIBLICAL-carried reading,
          // whatever else also carries it.
          const cr = corpusOf && corpusOf(mId) === "BIBLICAL" ? 0 : 1;
          // AND WHO CARRIED IT SURVIVES THE MERGE.
          //
          // Every other field here collapses by Math.min, because for sorting
          // that is the right answer: the oldest year any witness gives this
          // reading, the best rank any witness gives it. Identity does not
          // collapse. Two sources carrying "words" is a different fact from
          // one, and the merge was throwing it away — after this function, a
          // reading knew when it was first attested and not by whom.
          //
          // That cost two things. A per-source toggle could not fire at all:
          // switching a source off cannot remove a reading if nothing records
          // that the source carried it. And on 2026-09-15 it cost a wrong
          // finding — `ledger` holds Number(rank), and reading it as a source
          // id produced a confident, fabricated attribution that had to be
          // retracted. A field that looks like an identity and is not one is
          // worse than no field.
          //
          // `by` is the set of m ids whose licensed routes yield this exact
          // reading. It is what a switch removes and what a credit line names.
          if (!g) groups.set(key, { text: reading, year: yr, ledger: Number(rank), corpus: cr, entry, at: arrived += 1, by: new Set([mId]) });
          else {
            // rule 8: one gloss row that gives the reading makes it a gloss's, and its year and rank are then its
            // gloss rows' own. An entry that is the one word («house», Strong's list of 1890) witnesses the reading
            // and is credited with it, and does not lend it a gloss's place in the order
            if (entry && !g.entry) { /* the group keeps its gloss rows' year and rank */ }
            else if (g.entry && !entry) { g.entry = false; g.year = yr; g.ledger = Number(rank); }
            else { g.year = Math.min(g.year, yr); g.ledger = Math.min(g.ledger, Number(rank)); }
            g.corpus = Math.min(g.corpus, cr);
            g.by.add(mId);
          }
      });
    });
    const tier = (r) => (Number.isFinite(r.year) && r.year <= ERA_CUT_AD ? 0 : 1);
    const byOldest = (a, b) => tier(a) - tier(b) || a.year - b.year || a.ledger - b.ledger;
    // Rule 7: opened { signLast }, a reading that carries Strong's sign follows
    // every reading that does not, the first key of every order; where every
    // reading carries it, or none does, it separates nothing and the order is
    // the order's own.
    // And before it, rule 8: a reading only an entry gives follows every reading a gloss gives, on every zone.
    const classed = (a, b) => Number(a.entry) - Number(b.entry);
    const signed = signLast ? (a, b) => classed(a, b) || Number(opensWithStrongSign(a.text)) - Number(opensWithStrongSign(b.text)) : classed;
    // Every order ends in the same tie-break, so two readings the order cannot
    // separate come out in the order rule 4 gives them rather than in whatever
    // order the shards happened to be read in.
    const cmp = order === "characters"
      ? (a, b) => signed(a, b) || a.ledger - b.ledger || byOldest(a, b) || a.at - b.at
      : order === "corpus"
        ? (a, b) => signed(a, b) || a.corpus - b.corpus || byOldest(a, b)
        : (a, b) => signed(a, b) || byOldest(a, b);
    // `by` leaves as a sorted array, never as the Set it was accumulated in:
    // a Set survives no JSON boundary, and a pool entry that serialises to
    // {} in one consumer and a list in another is the kind of difference
    // nobody finds until a receipt is already written. Sorted so two runs
    // over the same shards produce the same bytes.
    return [...groups.values()]
      .map((g) => ({ ...g, by: [...g.by].sort(), sole: g.by.size === 1 }))
      .sort(cmp);
  };

  /**
   * Rule 6. The one reading a zone prints under this form, or null.
   * Returns why it is null so a builder can count the two cases apart:
   * a form the catalog never carries, and a form whose every route is
   * unlicensed to display.
   */
  const glossFor = (k, order = "oldest", corpusOf = null, omit = null) => {
    const routes = routesFor(k);
    if (!routes) return { text: null, reason: "NO_EXACT_ROUTE" };
    const pool = readingPool(routes, order, corpusOf, omit);
    // A pool emptied by the switch is a different silence from a form the
    // catalog never carried, and the two must stay countable apart: the first
    // is a reader's own choice and the second is the catalog's limit.
    //
    // Which means the switch only gets the blame when the switch is what did
    // it. A form whose every route was unlicensed to display is the catalog's
    // limit whether the reader switched anything off or not, and blaming the
    // switch for it would let a reader's own setting take credit for silence
    // it never caused — the same overstatement in miniature as a mark that
    // covers every word. So when the switched pool is empty the unswitched
    // one is asked, and only a pool that HAD something names the switch.
    //
    // And at rest a third silence: a key whose every reading rests shut. The
    // catalog carries it and the reader switched nothing; the record of what
    // each dictionary is shut it, and it is counted as that, never as the
    // catalog's limit.
    if (!pool.length) {
      if (omit && omit.size && readingPool(routes, order, corpusOf, null).length) return { text: null, reason: "EVERY_CARRIER_SWITCHED_OFF" };
      if (restsOff && readingPool(routesWhole(k), order, corpusOf, null).length) return { text: null, reason: "EVERY_READING_RESTS_SHUT" };
      return { text: null, reason: "NO_DISPLAYABLE_ROUTE" };
    }
    // by/sole ride along for a caller building a source switch: `by` is who
    // carries the printed reading, `sole` says whether turning one of them
    // off leaves the word bare or merely changes it. Measured 2026-09-15:
    // dropping a carried reading NEVER returns the same word, so those are
    // two different harms and a switch has to be able to name both.
    return { text: pool[0].text, reason: null, pool_size: pool.length, by: pool[0].by, sole: pool[0].sole };
  };

  /** Build the K -> sense table for exactly the forms a zone contains.
   *
   *  `table` is the default order and is what it has always been, byte for
   *  byte, so every zone already published and every guard over them is
   *  unaffected. `deltas` carries the other orders — and carries only the
   *  keys where an order DISAGREES with the default. Three full columns would
   *  have tripled the table to say the same thing three times: measured on
   *  Genesis, most keys have one reading, and most of the rest are read the
   *  same way by every order. A key absent from a delta is not a gap and not
   *  a fallback; it is the positive fact that this order agrees here.
   *
   *  A caller with no corpus record gets no corpus column at all rather than
   *  a corpus column that quietly equals the default — a position whose
   *  record is missing is a position that is not live, and it must be
   *  possible to tell those apart from outside.
   */
  const tableFor = (keys, opts = {}) => {
    const corpusOf = opts.corpusOf || null;
    const orders = ORDERS.filter((o) => o !== "oldest" && (o !== "corpus" || corpusOf));
    const table = {};
    const deltas = {};
    for (const o of orders) deltas[o] = {};
    const counts = { keys_asked: 0, glossed: 0, no_exact_route: 0, no_displayable_route: 0, ...(restsOff ? { every_reading_rests_shut: 0 } : {}) };
    const bare = { NO_EXACT_ROUTE: "no_exact_route", EVERY_READING_RESTS_SHUT: "every_reading_rests_shut" };
    for (const k of [...new Set(keys)].sort()) {
      counts.keys_asked += 1;
      const g = glossFor(k);
      if (g.text === null) {
        counts[bare[g.reason] || "no_displayable_route"] += 1;
        continue;
      }
      table[k] = g.text;
      counts.glossed += 1;
      if (g.pool_size > 1) for (const o of orders) {
        const alt = glossFor(k, o, corpusOf);
        if (alt.text !== null && alt.text !== g.text) deltas[o][k] = alt.text;
      }
    }
    const body = JSON.stringify(table);
    for (const o of orders) counts[`differs_${o}`] = Object.keys(deltas[o]).length;
    return { table, deltas, counts, sha256: createHash("sha256").update(body).digest("hex") };
  };

  // readingsOf rides on the store so a consumer that must ask "what does this row
  // print" asks the store's own rule instead of re-implementing it (7 November
  // 2026: the generic split helpers that rode here, packSplit and readingSplit,
  // retired with the comma rule).
  // At rest the store says so (atRest: the rule, the record by its path from the reader's root, its version and the
  // sha256 of its bytes, for the bake's stamp; null opened whole), and carries the rule it was opened under
  // (restsOff: row -> the resting entry that shuts it, or null; null opened whole) for what counts the shut rows.
  // signLast says whether the pool puts Strong's sign last (rule 7), as it was opened.
  return { index, routesFor, routesWhole, readingPool, glossFor, tableFor, readingsOf, readingsOfText, rowOfText, mIdsOfLabel, ledgerOf, carriersOf, wordingYear, ORDERS, atRest: atRestSaid, restsOff, signLast };
};
