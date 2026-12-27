// step-reader-lib-v1 · what the tools that read a book's file share about the served line (step-reader-rule-v1, tools/step-reader-v1.mjs)
//
// A word of the thirty-nine books carries two sets of pieces: pg, the served line's (STEP's reader), and pgv, STEP's aligned translation's, its
// English in the verse, which every tool before 27 December 2026 knew as pg. pgn says that the word had no pieces of its own before, and pgw keeps those
// of another source (MACULA's) that it had. A form of the
// place answers carries the same two: t.p served, t.v in the verse. A tool whose rule is about the aligned translation reads it here.
import { createHash } from "node:crypto";

export const STEP_READER_RULE_ID = "step-reader-rule-v1-the-line-under-a-word-is-the-short-english-steps-reader-shows-there-byte-for-byte";
export const CHAIN = "../chain/step-reader-1", PAGE = "data/place-answers-v1/page", ZONES = "data/zones";
export const sha = (t) => createHash("sha256").update(t).digest("hex");
/** A word's pieces as the aligned translation parts and reads it. */
export const versePieces = (w) => (w && w.pgn ? undefined : w && Array.isArray(w.pgv) ? w.pgw || w.pgv : w ? w.pg : undefined);
/** A form's parts of the aligned translation. */
export const verseParts = (t) => (t ? t.v || t.p : undefined);
/** A book's file with the aligned translation's pieces in their place, as the tools that lay them left it (in place; the file on the disk is not touched). */
export const asVerse = (zone) => {
  for (const s of (zone && zone.sections) || []) for (const w of s.words || []) { if (!w || (!w.pgv && !w.pgn)) continue; if (w.pgn) delete w.pg; else w.pg = w.pgw || w.pgv; if (w.pu && w.pu.gv) { w.pu.g = w.pu.gv; delete w.pu.gv; } delete w.pgv; delete w.pgn; delete w.pgw; w.served = true; }
  const l = (((zone || {}).emitted_from || {}).toggles || {}).lattice, wit = l && l.pieces && l.pieces.witnesses;
  if (wit && wit.english_step_verse) { wit.english_tahot = wit.english_step_verse; delete wit.english_step_verse; }
  if (zone && zone.emitted_from) delete zone.emitted_from.step_reader;
  return zone;
};
/** What the voice reads at a word, until she has read the served line: STEP's English in the verse where the word carries both, else the line as drawn. */
export const voiceLine = (w, drawn) => (w && w.pu && w.pu.gv ? (w.pu.at ? "" : w.pu.gv) : w && Array.isArray(w.pgv) ? w.pgv.map((x) => String(x.g || "").trim()).join(" + ") : drawn);
