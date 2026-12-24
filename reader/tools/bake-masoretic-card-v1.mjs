#!/usr/bin/env node
// Page lane · masoretic-card-rule-v1-each-mark-of-a-word-by-the-grammars-own-entry-for-its-book-class-and-place
// LEDGER: -
// no frame letter. The owner (20 December 2026) asked for a card that says each word's accent, how the accents group the
// words, and what each vowel point means. The corpus lane's relay v254 gives a licensed source for it: Gesenius' Hebrew
// Grammar, Kautzsch and Cowley, Oxford 1910, by section and page, every name and sentence the book's own. One sign can
// have two or three entries there, so this picks, for every mark on every word of the thirty-nine books, the entry of its
// book, its class and its place, by section 2 of that letter, and writes it in small files a card asks for:
//
//   data/masoretic-card-v1/names.json    the entries as they are shown, the class sentences, Unicode's names, the credit,
//                                        and the codes the book files are written in: { code: { cp, entries: [ids] } }
//   data/masoretic-card-v1/<book>.json.gz  { book, verses: { ref: "word word word" } }: a word is a code a mark, in the
//                                        order the marks stand in its text, then «+» and a code a sign that stands after it
//   data/masoretic-card-v1/PIN.json      what each is made from, the counts, and the files' own bytes
//
// THE PICK, the letter's section 2 and the lane's help (tell-v1.json, which is never shown as the book's words):
//   - the system: II in Psalms, Proverbs and Job 3:2 to 42:6, else I (the lane's finding from the marks themselves);
//   - U+05BC and U+05BD by the class the marks ledger gives the place (relay v234); its one class DAGESH is two entries of
//     the book, and both are named, never one chosen;
//   - a stroke after the word: in II it makes the three accents of II.6, II.11a and II.11b. In I, after a munah, it is Lgarmeh
//     or a Paseq, and the marks alone do not settle it: both I.13 and I.14 are named;
//     Where the stroke makes the word's accent it is said with it, and no Paseq is said;
//   - U+0596 in I is I.21 where a silluq or an atnah stands in the same word or its maqqef chain, else I.5;
//   - in II, U+05AB and the U+05A5 of the same word, or of the next where the word has none, are II.2; U+0597 is II.5 beside
//     U+059D, II.8 before a word of II.2, else II.4;
//   - U+0598 in I, U+05A2, and a sign with no entry in its system: Unicode's name alone.
// U+034F, the grapheme joiner, is no Masorete's sign and is left out.
//
// Usage: node tools/bake-masoretic-card-v1.mjs --marks <relay v234 marks-v1.2 folder> [--out <folder>]
//   held by tools/check-masoretic-card-v1.mjs; about 20 seconds
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { zonesServed } from "./zones-on-disk-v1.mjs";

export const MASORETIC_CARD_RULE_ID = "masoretic-card-rule-v1-each-mark-of-a-word-by-the-grammars-own-entry-for-its-book-class-and-place";
const READER = join(dirname(fileURLToPath(import.meta.url)), ".."), LANE = join(READER, "data", "masoretic-names", "masoretic-names-v1");
const sha256 = (b) => createHash("sha256").update(b).digest("hex");
const lines = (f) => readFileSync(join(LANE, f), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
const cpOf = (c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`;
/** the signs of a word's text that the card says, in their order: every point and accent, the maqqef, never the joiner */
export const signsOf = (s) => [...s].map((c, i) => ({ c, i, cp: cpOf(c) })).filter(({ c }) => /[\u0591-\u05c7]/u.test(c));
export const systemOf = (book, ref) => {
  if (book === "psalms" || book === "proverbs") return "II";
  if (book !== "job") return "I";
  const [c, v] = String(ref).split(":").map(Number); return (c > 3 || (c === 3 && v >= 2)) && (c < 42 || (c === 42 && v <= 6)) ? "II" : "I";
};
const CLASS = { D: "DAGESH", P: "MAPPIQ", U: "SHURUQ", G: "METEG", Z: "SILLUQ" };

/** The entries of each sign of a verse's words. words: [{ s, k, after: [the signs that stand after it] }]; returns, per
 *  word, [on the word: [ids], …] and [after it: [ids], …] ([] where no entry is the sign's). */
export const pickVerse = (book, ref, words, readings) => {
  const sys = systemOf(book, ref), has = (w, cp) => !!w && signsOf(w.s).some((x) => x.cp === cp), joined = (w) => !!w && w.s.endsWith("\u05be");
  const chainOf = (i) => { let a = i, b = i; while (a > 0 && joined(words[a - 1])) a -= 1; while (joined(words[b]) && b < words.length - 1) b += 1; return words.slice(a, b + 1); };
  const of = (cp) => readings.filter((r) => r.marks.includes(cp) && (r.system === null || r.system === sys));
  const only = (cp, ids) => { const r = of(cp).filter((x) => ids.includes(x.id)).map((x) => x.id); if (r.length !== ids.length) throw new Error(`${cp} has no entry ${ids} in ${sys}`); return r; };
  const ole = (i) => has(words[i], "U+05AB");
  return words.map((w, i) => {
    const classes = [...w.k], stroke = w.after.includes("\u05c0");
    const on = signsOf(w.s).map(({ cp, i: at }) => {
      const all = of(cp), cls = CLASS[classes[at]];
      if (cp === "U+05BC" || cp === "U+05BD") return all.filter((r) => r.ledger_class === cls).map((r) => r.id);
      if (sys === "I") {
        if (cp === "U+0596") { const chain = chainOf(i); return only(cp, [chain.some((x) => has(x, "U+0591") || [...x.k].includes("Z")) ? "I.21" : "I.5"]); }
        if (cp === "U+05A3") return only(cp, stroke ? ["I.13", "I.14"] : ["I.14"]);
        return all.map((r) => r.id);
      }
      if (cp === "U+05A5") return only(cp, [ole(i) || (i > 0 && ole(i - 1) && !has(words[i - 1], cp)) ? "II.2" : "II.12"]);
      if (cp === "U+0597") return only(cp, [has(w, "U+059D") ? "II.5" : ole(i + 1) ? "II.8" : "II.4"]);
      if (cp === "U+0593") return only(cp, [stroke ? "II.6" : "II.19"]);
      if (cp === "U+05A4") return only(cp, [stroke ? "II.11a" : "II.17"]);
      if (cp === "U+05A8") return only(cp, [stroke ? "II.11b" : "II.18"]);
      return all.map((r) => r.id);
    });
    // (a stroke that is part of the word's accent is that accent's; elsewhere it is a Paseq)
    const taken = on.find((ids) => ids.length === 1 && (readings.find((r) => r.id === ids[0]) || {}).stroke);
    return { on, after: w.after.map((c) => (c === "\u05c0" && taken ? taken : of(cpOf(c)).map((r) => r.id))) };
  });
};

/** the verses of a served book: its words, and the strokes and verse ends the zone draws after them */
export const versesOf = (zone) => (zone.sections || []).map((sec) => {
  const words = []; for (const w of sec.words) { if (!w.mark) words.push({ s: w.s, after: [] }); else if (words.length && /^[\u05c0\u05c3\u05c6]$/u.test(w.s)) words[words.length - 1].after.push(w.s); }
  return { ref: sec.label, words };
});

/** the entries as the card shows them: the lane's fields, the entry the book sends to read in where this one says nothing */
export const shownNames = () => {
  const R = lines("readings-v1.jsonl"), by = new Map(R.map((r) => [r.id, r])), M = lines("marks-v1.jsonl"), src = JSON.parse(readFileSync(join(LANE, "sources-v1.json"), "utf8"));
  const heb = (n) => /[\u05d0-\u05ea]/u.test(n), said = (d) => ({ text: d.text, section: d.section, scan: d.scan });
  const entries = Object.fromEntries(R.map((r) => {
    const sent = !(r.does || []).length && r.see ? by.get(r.see) : null;
    return [r.id, { names: r.names.filter((n) => !heb(n)), names_he: r.names.filter(heb), ...(r.name_means ? { means: r.name_means } : {}),
      ...(r.joins_or_divides ? { way: r.joins_or_divides } : {}), ...(Number.isInteger(r.rank) ? { rank: r.rank } : {}), ...(r.rank_words ? { rank_words: said(r.rank_words) } : {}),
      ...(r.stands ? { stands: r.stands } : {}), does: (r.does || []).map(said), ...(sent && (sent.does || []).length ? { sent_to: { id: sent.id, does: sent.does.map(said) } } : {}),
      ...(r.entry ? { section: r.entry.section, scan: r.entry.scan } : {}) }];
  }));
  return { entries, classes: Object.fromEntries(JSON.parse(readFileSync(join(LANE, "classes-v1.json"), "utf8")).map((c) => [c.id, c.said.map(said)])),
    unicode: Object.fromEntries(M.map((m) => [m.cp, m.unicode.name])), readings: R, src };
};

export const bakeBook = (book, zone, ks, readings, codeOf) => {
  const verses = {}, counts = { words: 0, signs: 0, after: 0 }; let at = 0;
  for (const { ref, words } of versesOf(zone)) {
    for (const w of words) { const line = ks[at]; at += 1; if (!line || line.ref !== ref || line.s !== w.s || [...line.k].length !== [...w.s].length) throw new Error(`${book} ${ref}: the marks ledger's word ${at} is not the page's`); w.k = line.k; }
    const got = pickVerse(book, ref, words, readings);
    verses[ref] = words.map((w, i) => {
      const on = signsOf(w.s).map(({ cp }, j) => codeOf(cp, got[i].on[j])).join(""), af = w.after.map((c, j) => codeOf(cpOf(c), got[i].after[j])).join("");
      counts.words += 1; counts.signs += got[i].on.length; counts.after += w.after.length; return on + (af ? `+${af}` : "") || "-";
    }).join(" ");
  }
  if (at !== ks.length) throw new Error(`${book}: the marks ledger has ${ks.length} words and the page ${at}`);
  return { verses, counts };
};
// the characters the codes are written in: every printing ASCII letter, digit and sign but the space, «+», «-», the quote and the backslash
const ALPHABET = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*,./:;<=>?@[]^_{|}~"];

const main = () => {
  const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
  const MARKS = arg("marks"), OUT = arg("out") || join(READER, "data", "masoretic-card-v1");
  if (!MARKS || !existsSync(MARKS)) { console.error("usage: --marks <the marks-v1.2 folder of relay v234> [--out <folder>]"); process.exit(2); }
  const N = shownNames(), codes = new Map();
  const codeOf = (cp, ids) => { const id = `${cp} ${ids.join(",")}`; if (!codes.has(id)) { const c = ALPHABET[codes.size]; if (!c) throw new Error("the codes ran out of characters"); codes.set(id, { c, cp, entries: ids, n: 0 }); } const x = codes.get(id); x.n += 1; return x.c; };
  rmSync(OUT, { recursive: true, force: true }); mkdirSync(OUT, { recursive: true });
  const books = {}, from = {}; const total = { words: 0, signs: 0, after: 0 };
  for (const book of zonesServed(join(READER, "data", "zones")).filter((b) => existsSync(join(MARKS, `${b}.jsonl`))).sort()) {
    const raw = readFileSync(join(MARKS, `${book}.jsonl`)), ks = raw.toString("utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l)).filter((r) => !r.header);
    const zone = JSON.parse(gunzipSync(readFileSync(join(READER, "data", "zones", `${book}.bin`))).toString("utf8")), { verses, counts } = bakeBook(book, zone, ks, N.readings, codeOf);
    const b = gzipSync(Buffer.from(JSON.stringify({ book, verses })), { level: 9 }); writeFileSync(join(OUT, `${book}.json.gz`), b);
    books[book] = { sha256: sha256(b), bytes: b.length, ...counts }; from[book] = sha256(raw); for (const k of Object.keys(total)) total[k] += counts[k];
  }
  const { gkc, unicode } = N.src;
  const names = JSON.stringify({ schema: "MASORETIC_CARD_NAMES_V1", rule_id: MASORETIC_CARD_RULE_ID, entries: N.entries, classes: N.classes, unicode: N.unicode,
    codes: Object.fromEntries([...codes.values()].map((x) => [x.c, { cp: x.cp, entries: x.entries }])),
    credit: { book: `${gkc.title}, ${gkc.editor}, translated by ${gkc.translator}, ${gkc.edition}`, book_license: gkc.book_licence, text: gkc.text, text_href: "https://en.wikisource.org/wiki/Gesenius%27_Hebrew_Grammar", text_license: gkc.text_licence, text_license_href: "https://creativecommons.org/licenses/by-sa/4.0/", cleaned: "the text cleaned of its codes",
      unicode: "Unicode 17.0.0", unicode_license: "Unicode License V3", unicode_license_file: "data/masoretic-names/masoretic-names-v1/unicode-license.txt" } });
  writeFileSync(join(OUT, "names.json"), names);
  writeFileSync(join(OUT, "PIN.json"), JSON.stringify({ schema: "MASORETIC_CARD_PIN_V1", rule_id: MASORETIC_CARD_RULE_ID, made_by: "tools/bake-masoretic-card-v1.mjs; held by tools/check-masoretic-card-v1.mjs",
    relays: { names: "v254", classes: "v234" }, letter: "r2:mishkan/v2/letters/moses-masoretic-names-v1/FOR-ELIJAH-v254.md",
    made_from: { readings: sha256(readFileSync(join(LANE, "readings-v1.jsonl"))), marks: sha256(readFileSync(join(LANE, "marks-v1.jsonl"))), classes: sha256(readFileSync(join(LANE, "classes-v1.json"))), marks_ledger: { what: "masoretic-marks-v1.2/marks-v1.2/<book>.jsonl of relay v234 (not kept here)", sha256: from } },
    counts: { ...total, by_code: Object.fromEntries([...codes.values()].map((x) => [x.c, x.n])) }, names: { sha256: sha256(names), bytes: names.length }, books }, null, 1) + "\n");
  console.log(`masoretic card: ${Object.keys(books).length} books · ${total.words.toLocaleString("en-US")} words · ${total.signs.toLocaleString("en-US")} signs on them, ${total.after.toLocaleString("en-US")} after · ${codes.size} codes · ${Object.values(books).reduce((n, b) => n + b.bytes, 0).toLocaleString("en-US")} bytes`);
  for (const x of [...codes.values()].sort((a, b) => b.n - a.n)) if (process.argv.includes("--say")) console.log(x.cp, N.unicode[x.cp], x.entries.join("|") || "(no entry)", x.n);
};
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
