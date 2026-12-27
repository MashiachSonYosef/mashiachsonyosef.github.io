// step-lines-lib-v1 · what the tools share about the line that is served (step-verse-rule-v1, tools/step-verse-v1.mjs) and STEP's other line, kept beside it (step-reader-rule-v1, tools/step-reader-v1.mjs)
//
// The served line under a word is pg, STEP's one English for that word in that verse, as every tool has known it. Two words of the thirty-nine books had
// no pieces of their own (II Samuel 7:22 and Psalms 68:27): tools/step-verse-v1.mjs gives them theirs and marks them pgn, so that a tool whose rule is about
// the pieces as they were laid before it can pass them by.
import { createHash } from "node:crypto";

export const STEP_VERSE_RULE_ID = "step-verse-rule-v1-the-line-under-a-word-is-steps-one-english-for-that-word-in-that-verse-byte-for-byte";
export const STEP_READER_RULE_ID = "step-reader-rule-v1-the-short-english-steps-reader-shows-is-a-subchain-of-its-own-and-serves-nothing-until-it-is-cut";
export const CHAINS = "../chain", SERVED = "step-verse-1", PAGE = "data/place-answers-v1/page", ZONES = "data/zones";
export const sha = (t) => createHash("sha256").update(t).digest("hex");
/** A word's pieces as the tools before the last step laid them. */
export const versePieces = (w) => (w && !w.pgn ? w.pg : undefined);
/** A form's parts of STEP's English in the verse. */
export const verseParts = (t) => (t ? t.p : undefined);
/** A book's file without what the last step gave the two words (in place; the file on the disk is not touched). */
export const asVerse = (zone) => { for (const s of (zone && zone.sections) || []) for (const w of s.words || []) if (w && w.pgn) { delete w.pg; delete w.pgn; w.served = true; } if (zone && zone.emitted_from) delete zone.emitted_from.step_verse; return zone; };
