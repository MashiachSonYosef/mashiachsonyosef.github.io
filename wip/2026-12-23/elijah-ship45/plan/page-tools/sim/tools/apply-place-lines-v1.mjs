#!/usr/bin/env node
// apply-place-lines-v1 · the line under a word of the thirty-nine books is STEP's own row at the word's place: where the zone does not draw it, STEP's row is laid as the word's pieces, cut onto our letters
//
// GUARDS: place-lines-rule-v1-the-line-under-a-word-is-steps-own-row-at-its-place-cut-onto-our-letters
// LEDGER: -
// no frame letter. This reads the place answers (data/place-answers-v1/page/,
// made by tools/make-place-answers-v1.sh from the sources at their pinned
// revisions) and the list of the words it lays (data/place-answers-v1/
// place-lines-v1.tsv), and writes on the zones those words' pieces. It moves
// no word, no position, no count, no key and no tag.
//
// THE RULE (ship 24, 29 November 2026). The line under a word is STEP's own
// row at the word's place, the place answers' line (the one rule of the fresh
// build: a reading stands at a word only where a source puts it there by its
// own address). At 305,290 of the 305,431 words of the thirty-nine books the
// zone already draws that line. At the other 141 it draws another: a
// dictionary's reading of the key's letters wherever they stand («mother»
// under אם written and not read, Ruth 3:12, where STEP reads «if»), MACULA's
// pieces where STEP gives its own, a span store's line across two words, or
// nothing. tools/compare-place-answers-page-with-resting-lines-v1.mjs finds
// them, each with its cause, and --write-list makes this tool's list from its
// list. At each word of the list the word carries STEP's row at the place as
// its pieces (pg), as the spelling bridge lays STEP's pieces at the places our
// text spells otherwise (tools/apply-spelling-bridge-v1.mjs), and the reader
// draws the place's line from them as it does at every word that carries
// pieces.
//
// THE PIECES, CUT ONTO OUR LETTERS. Each of STEP's parts carries STEP's
// English as STEP writes it and STEP's letters for it. Where our text spells
// the word as STEP's text does, the letters are ours; where it spells it
// otherwise, STEP's letters are laid against ours by the fewest changes, each
// of our letters going to the part its neighbor in STEP's letters belongs to,
// and the pieces must spell our letters exactly, or nothing is written there.
// A piece's role is STEP's: the part STEP marks as the word's core is the
// core, the parts before it prefixes, the parts after it suffixes.
//
// ONE ROW ACROSS TWO OF OUR WORDS, UNDIVIDED. At six places our text writes
// two words joined by a maqaf where STEP's text writes one, and STEP's row has
// no division between them (Daniel 1:8, 1:13, 1:15, 1:16, 2 Kings 6:25, Psalms
// 9:1): STEP's English for the whole is the reading of both. Each word carries
// the part over its own letters, with the whole part's English, and `pu`, the
// unit they are: STEP's row, how many words, this word's place among them, and
// the row's line. The reader prints that line once over the words, as it
// prints any one reading of several words of a run (refreshJoinGloss). Where
// STEP divides its word between ours (seventeen places), each word takes its
// own share, as the place answers give it.
//
// WHAT IT PROVES FIRST, every one a refusal that writes nothing. The list's
// every word is found on its zone by its verse and its place among the verse's
// entries, the zone's word there spelling the place answers' entry. The place
// answers give STEP's parts at it. Its pieces spell our letters. A word that
// carries pieces of another source or other words is written over only where
// the list names it.
//
// A LINE CREDITS THE SOURCE WHOSE WORDS IT PRINTS (ship 32, 30 November 2026). At 21 words the line at rest
// printed STEP's own line at the place letter for letter while its chip credited another source: 20 where the zone
// carried MACULA's pieces of the same words (Genesis 9:21 word 7, «tent + his»), 1 where a pair with no pieces read
// the line from a dictionary's row of the same words (1 Chronicles 23:9, «Shelomith», credited to Strong's). The
// comparison of the lines finds no difference there, so they were on no list. --write-credits finds them, from the
// lines recorded at rest (data/resting-lines/) and the place answers, and adds them to the list under the cause «the
// line prints STEP's words; today's credit <who>»; laid as every listed word is laid, the line keeps its words and
// its chip names STEP.
//
// IT IS RUN BY THE ROUND, IN ITS ZONES STEP, right after the spelling bridge
// (tools/round-v1.sh), for the same reason: the tools after it read a place's
// pieces. Run over zones that carry its work it writes nothing.
//
// The write is typed on each zone it changes (single-pass-exemption-v1,
// tools/zone-post-build-v1.mjs), with what the zone carries in
// emitted_from.place_lines.
//
// Run: node tools/apply-place-lines-v1.mjs --stamp <YYYY-MM-DD> [--zones data/zones] [--page data/place-answers-v1/page] [--list data/place-answers-v1/place-lines-v1.tsv] [--dry] [--show]
//      node tools/apply-place-lines-v1.mjs --write-list [--known data/place-answers-v1/lines-known-to-differ.tsv]
//      node tools/apply-place-lines-v1.mjs --write-credits [--lines data/resting-lines]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { typePostBuildWrite, writeZone } from "./zone-post-build-v1.mjs";
import { drawnForms, plainLine, lettersOnly } from "./place-answers-page-v1.mjs";

export const PLACE_LINES_RULE_ID = "place-lines-rule-v1-the-line-under-a-word-is-steps-own-row-at-its-place-cut-onto-our-letters";
export const PLACE_LINES_TOOL = "tools/apply-place-lines-v1.mjs";
const arg = (name, dflt = null) => { const i = process.argv.indexOf(`--${name}`); return i > 0 ? process.argv[i + 1] : dflt; };
const STAMP = arg("stamp"), ZONES = arg("zones", "data/zones"), PAGE = arg("page", "data/place-answers-v1/page");
const LIST = arg("list", "data/place-answers-v1/place-lines-v1.tsv"), KNOWN = arg("known", "data/place-answers-v1/lines-known-to-differ.tsv");
const DRY = process.argv.includes("--dry"), SHOW = process.argv.includes("--show"), WRITE_LIST = process.argv.includes("--write-list"), WRITE_CREDITS = process.argv.includes("--write-credits");
const gz = (path) => JSON.parse(gunzipSync(readFileSync(path)).toString("utf8"));
const n = (x) => Number(x).toLocaleString("en-US");

// the causes of the comparison's list this tool lays. The others: the page's own drawing, not a zone's pieces (a
// tied word of two signs); a place no source reads (a word our text has and STEP's text lacks, which stands bare,
// the corpus lane's answer L3 of relay v223); and a read form of several words whose pieces the corpus lane's read
// words list lays (credit PIECE:TAHOT, tools/apply-read-words-v1.mjs, which refuses any others), worded by its
// form rows, where STEP's own English differs from them only by STEP's square brackets
export const LAID_CAUSES = (cause) => (cause.startsWith("different; today's credit ") && cause !== "different; today's credit PIECE:TAHOT") || ["no line today", "today's line stands under more than one word", "the live line is another source's"].includes(cause);

if (WRITE_LIST) {
  if (!existsSync(KNOWN)) { console.log(`the comparison's list is not on this disk (${KNOWN})`); process.exit(3); }
  const rows = readFileSync(KNOWN, "utf8").split("\n").slice(1).filter(Boolean).map((l) => l.split("\t"));
  const laid = rows.filter((c) => LAID_CAUSES(c[3]));
  writeFileSync(LIST, ["book\tverse\tentry\tcause", ...laid.map((c) => [c[0], c[1], c[2], c[3]].join("\t"))].join("\n") + "\n");
  console.log(`the list is made: ${n(laid.length)} of the comparison's ${n(rows.length)} words in ${LIST}; ${n(rows.length - laid.length)} left to the page (${[...new Set(rows.filter((c) => !LAID_CAUSES(c[3])).map((c) => c[3]))].join("; ")})`);
  process.exit(0);
}
if (WRITE_CREDITS) {
  // the words whose line at rest is STEP's line at the place (the place answers' drawn forms: a form's t.g where a sign
  // is hidden, else its parts trimmed and joined; a pair's read form) and whose chip names no source of STEP's label
  const LINES = arg("lines", "data/resting-lines");
  if (!existsSync(LIST) || !existsSync(join(PAGE, "index.json")) || !existsSync(LINES)) { console.log(`the list (${LIST}), the place answers (${PAGE}) or the lines at rest (${LINES}) are not on this disk`); process.exit(3); }
  const have = new Set(readFileSync(LIST, "utf8").split("\n").slice(1).filter(Boolean).map((l) => l.split("\t").slice(0, 3).join("|")));
  const ix = JSON.parse(readFileSync(join(PAGE, "index.json"), "utf8")); const add = [];
  for (const b of ix.books) {
    const rl = gz(join(LINES, `${b.book}.json.gz`)); const lineOfVerse = new Map(rl.sections.map(([label, rows]) => [label, rows]));
    const stepLabel = (rl.sources["PIECE:TAHOT"] || {}).label || null;
    for (const ch of b.chapters) for (const v of gz(join(PAGE, b.book, `${ch}.json.gz`)).verses) {
      const lineAt = new Map(); for (const r of lineOfVerse.get(v.l) || []) for (let k = 0; k < r[1]; k += 1) lineAt.set(r[0] + k, r);
      for (const e of v.e) {
        if (e.m !== undefined) continue;
        const lines = []; for (const f of drawnForms(e)) { if (!f.t || !f.t.p) continue; const g = f.t.g !== undefined ? f.t.g : plainLine(f.t.p); if (!lines.includes(g)) lines.push(g); }
        const mine = lines.join(" + "), row = lineAt.get(e.i);
        if (!mine || !row || row[1] !== 1 || row[2] !== mine) continue;
        const ids = String(row[3] || "").split(" ").filter(Boolean);
        if (!ids.length || ids.every((id) => (rl.sources[id] || {}).label === stepLabel)) continue;
        if (!have.has(`${b.book}|${v.l}|${e.i}`)) add.push([b.book, v.l, String(e.i), `the line prints STEP's words; today's credit ${row[3]}`]);
      }
    }
  }
  if (add.length) writeFileSync(LIST, readFileSync(LIST, "utf8").replace(/\n*$/u, "\n") + add.map((r) => r.join("\t")).join("\n") + "\n");
  console.log(`${n(add.length)} words added to ${LIST}: the line prints STEP's words and its chip credits another source`);
  for (const r of add) console.log(`  ${r.join(" · ")}`);
  process.exit(0);
}
if (!STAMP || !/^\d{4}-\d{2}-\d{2}$/u.test(STAMP)) { console.log("usage: --stamp <YYYY-MM-DD> [--zones data/zones] [--page data/place-answers-v1/page] [--list …] [--dry] [--show] | --write-list"); process.exit(2); }
if (!existsSync(LIST) || !existsSync(join(PAGE, "index.json"))) { console.log(`the list (${LIST}) or the place answers (${PAGE}) are not on this disk`); process.exit(3); }

const faults = [];
const fault = (say) => { faults.push(say); console.log(`FAIL  ${say}`); };
const refuse = () => { console.log(`\napply-place-lines-v1: ${faults.length} fault(s); nothing written`); process.exit(1); };

// ── STEP's letters laid against ours: each of STEP's letters to one of ours or none, by the fewest changes ──
/** For STEP's letters T and ours O, the index in O of each letter of T (or -1), by a least-cost alignment;
 *  ties keep the letters in step. */
export function alignLetters(T, O) {
  const a = [...T], b = [...O], m = a.length, k = b.length;
  const D = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: k + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i += 1) for (let j = 1; j <= k; j += 1) D[i][j] = Math.min(D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), D[i - 1][j] + 1, D[i][j - 1] + 1);
  const to = new Array(m).fill(-1);
  for (let i = m, j = k; i > 0 || j > 0;) {
    if (i > 0 && j > 0 && D[i][j] === D[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) { to[i - 1] = j - 1; i -= 1; j -= 1; }
    else if (i > 0 && D[i][j] === D[i - 1][j] + 1) i -= 1;
    else j -= 1;
  }
  return to;
}
/** STEP's parts (each [english, tag, core, letters]) cut onto our letters O: for each part the range of O it
 *  stands over, our letters STEP's text lacks going to the part of the letter before them (or after, at the
 *  start). Null where a part stands over none of our letters or the ranges do not tile O in order. */
export function cutOnto(parts, O) {
  const T = parts.map((p) => lettersOnly(p[3])).join(""), to = alignLetters(T, O), L = [...O].length;
  const owner = new Array(L).fill(-1);
  let at = 0;
  parts.forEach((p, x) => { for (let c = 0; c < [...lettersOnly(p[3])].length; c += 1, at += 1) if (to[at] >= 0) owner[to[at]] = x; });
  for (let j = 0; j < L; j += 1) if (owner[j] < 0) owner[j] = j > 0 ? owner[j - 1] : -1;
  for (let j = L - 1; j >= 0; j -= 1) if (owner[j] < 0) owner[j] = j + 1 < L ? owner[j + 1] : -1;
  if (owner.some((x) => x < 0)) return null;
  const ranges = parts.map(() => null);
  owner.forEach((x, j) => { if (!ranges[x]) ranges[x] = [j, j + 1]; else if (ranges[x][1] === j) ranges[x][1] = j + 1; else ranges[x] = "broken"; });
  if (ranges.some((r) => r === null || r === "broken")) return null;
  for (let x = 1; x < ranges.length; x += 1) if (ranges[x][0] !== ranges[x - 1][1]) return null;
  return ranges;
}
const roleOf = (parts) => { const core = parts.findIndex((p) => p[2] === 1); return (x) => (parts[x][2] === 1 ? "core" : core < 0 || x < core ? "prefix" : "suffix"); };

// ── the list, and each word of it found ────────────────────────────────────
const keyOf = (book, verse, entry) => `${book}|${verse}|${entry}`;
const listed = new Map();
for (const line of readFileSync(LIST, "utf8").split("\n").slice(1)) { const c = line.split("\t"); if (c.length >= 4 && c[0]) listed.set(keyOf(c[0], c[1], c[2]), { book: c[0], verse: c[1], entry: Number(c[2]), cause: c[3] }); }
const index = JSON.parse(readFileSync(join(PAGE, "index.json"), "utf8"));
const chaptersOf = new Map(index.books.map((b) => [b.book, b.chapters]));
const books = [...new Set([...listed.values()].map((x) => x.book))];
const verseOf = new Map();   // book|verse -> the place answers' verse
for (const book of books) {
  const chapters = new Set([...listed.values()].filter((x) => x.book === book).map((x) => x.verse.split(":")[0]));
  for (const ch of chapters) {
    if (!(chaptersOf.get(book) || []).map(String).includes(ch)) { fault(`${book} ${ch}: no chapter of the place answers`); continue; }
    for (const v of gz(join(PAGE, book, `${ch}.json.gz`)).verses) verseOf.set(`${book}|${v.l}`, v);
  }
}
if (faults.length) refuse();

/** Our letters a drawn form stands over: the form's own (a pair's read or written form), else the entry's. */
const lettersOfForm = (e, f) => lettersOnly(f.s !== undefined ? f.s : e.s);
/** The drawn forms of an entry that carry STEP's parts. */
const stepForms = (e) => drawnForms(e).filter((f) => f.t && Array.isArray(f.t.p) && f.t.p.length);
/** The entries of a verse that one undivided STEP row stands under (the place answers' kind 6), for an entry
 *  among them: the run of entries in a row that carry a form of kind 6 with the same rows. */
const undividedRun = (v, e) => {
  const rowsOf = (x) => { const f = x && x.f && stepForms(x).find((g) => g.t.w === 6); return f ? JSON.stringify(f.t.rows) : null; };
  const r = rowsOf(e); if (!r) return null;
  const es = v.e.filter((x) => x.m === undefined), at = es.indexOf(e);
  let a = at, z = at;
  while (a > 0 && rowsOf(es[a - 1]) === r) a -= 1;
  while (z + 1 < es.length && rowsOf(es[z + 1]) === r) z += 1;
  return z > a ? es.slice(a, z + 1) : null;
};

const zones = new Map();
const zoneOf = (book) => { if (!zones.has(book)) { const zPath = join(ZONES, `${book}.bin`); zones.set(book, existsSync(zPath) ? { zone: gz(zPath), zPath, here: [], secs: null } : null); } return zones.get(book); };
const sectionOf = (z, label) => { if (!z.secs) { z.secs = new Map(); for (const s of z.zone.sections || []) z.secs.set(s.label, s); } return z.secs.get(label); };
const plans = new Map();   // book|verse|entry -> { word, pg, pu, before }
const samePieces = (a, b) => JSON.stringify(a || null) === JSON.stringify(b || null);

for (const x of listed.values()) {
  const where = `${x.book} ${x.verse} entry ${x.entry}`;
  const z = zoneOf(x.book); if (!z) { fault(`${where}: no zone for ${x.book}`); continue; }
  const v = verseOf.get(`${x.book}|${x.verse}`); if (!v) { fault(`${where}: no verse of the place answers`); continue; }
  const e = v.e.find((y) => y.i === x.entry); if (!e) { fault(`${where}: no entry of the place answers`); continue; }
  const sec = sectionOf(z, x.verse); const word = sec && sec.words[x.entry];
  if (!word || word.mark || word.s !== e.s) { fault(`${where}: the zone's word there is not the place answers' entry ${e.s}`); continue; }
  const run = undividedRun(v, e);
  const group = run || [e];
  // STEP's parts over the group's letters, each part once, in order
  const parts = [], seen = new Set(), letters = [];
  for (const y of group) {
    const fs = stepForms(y); if (!fs.length) { fault(`${x.book} ${x.verse} entry ${y.i}: the place answers give no parts of STEP's here`); continue; }
    letters.push(fs.map((f) => lettersOfForm(y, f)).join(""));
    for (const f of fs) for (const p of f.t.p) { const k = JSON.stringify([p[0], p[1], p[3]]); if (!seen.has(k)) { seen.add(k); parts.push(p); } }
  }
  if (letters.length !== group.length) continue;
  const O = letters.join(""), ranges = cutOnto(parts, O);
  if (!ranges) { fault(`${where}: STEP's parts (${parts.map((p) => `${p[3]} «${p[0].trim()}»`).join(" + ")}) do not cut onto our letters ${O}`); continue; }
  const role = roleOf(parts);
  let from = 0;
  group.forEach((y, gi) => {
    const to = from + [...letters[gi]].length, pg = [];
    ranges.forEach(([a, b], px) => {
      const lo = Math.max(a, from), hi = Math.min(b, to);
      if (lo < hi) pg.push({ k: [...O].slice(lo, hi).join(""), g: parts[px][0] === null ? "" : parts[px][0], s: "tahot", r: role(px) });
    });
    from = to;
    const ys = sectionOf(z, x.verse).words[y.i];
    const pu = run ? { row: stepForms(y).find((f) => f.t.w === 6).t.rows[0], n: run.length, at: gi, g: plainLine(parts) } : null;
    const k = keyOf(x.book, x.verse, y.i);
    if (!plans.has(k)) plans.set(k, { where: `${x.book} ${x.verse} entry ${y.i}`, book: x.book, word: ys, pg, pu, listed: listed.has(k), cause: (listed.get(k) || x).cause });
  });
}
if (faults.length) refuse();

// ── what there is to do ─────────────────────────────────────────────────
const plan = [...plans.values()];
const toLay = plan.filter((p) => !samePieces(p.word.pg, p.pg) || !samePieces(p.word.pu, p.pu));
for (const p of plan) zoneOf(p.book).here.push(p);
const recordOf = (here) => ({
  rule_id: PLACE_LINES_RULE_ID,
  applied_by: PLACE_LINES_TOOL,
  list: { file: LIST, sha256: createHash("sha256").update(readFileSync(LIST)).digest("hex") },
  counts: { words: here.length, listed: here.filter((p) => p.listed).length, in_one_row_undivided: here.filter((p) => p.pu).length },
  here: here.map((p) => ({ ref: p.where, cause: p.listed ? p.cause : "a word of one undivided STEP row with a listed word", pieces: p.pg.map((x) => x.k).join("+"), reads: p.pu ? p.pu.g : plainLine(p.pg.map((x) => [x.g])) })),
  what: "the line under these words was another than STEP's own row at the place; each now carries STEP's row at its place as its pieces (pg): our letters as STEP's parts stand over them, and for each piece STEP's English as STEP writes it, so the reader draws the place's line from them as it does at every word that carries pieces. Where one undivided row of STEP's stands under two of our words joined by a maqaf, each carries the part over its own letters and the unit (pu), and the reader prints the row's line once over them. No word, position, count, key or tag moved",
});
console.log(`${n(listed.size)} words listed; ${n(plan.length)} words carry the rule (${n(plan.filter((p) => p.pu).length)} of them in ${n(new Set(plan.filter((p) => p.pu).map((p) => p.book + p.pu.row)).size)} undivided rows), on ${[...zones.values()].filter((z) => z && z.here.length).length} zones`);
console.log(`  ${n(toLay.length)} to lay · ${n(plan.length - toLay.length)} already laid, the same`);
if (process.argv.includes("--same")) for (const p of plan.filter((q) => !toLay.includes(q))) console.log(`  same: ${p.where} ${JSON.stringify(p.word)}`);
if (SHOW) for (const p of plan) console.log(`  ${p.where}: ${JSON.stringify(p.word.pg ? p.word.pg.map((x) => String(x.g || "").trim()).join(" + ") : null)} → ${p.pg.map((x) => `${x.k} «${String(x.g).trim()}»`).join(" + ")}${p.pu ? ` · once over ${p.pu.n} words «${p.pu.g}»` : ""}`);
const stale = [...zones.values()].filter((z) => z && z.here.length && (() => { const has = (z.zone.emitted_from || {}).place_lines; if (!has) return true; const { applied_on, ...rest } = has; return JSON.stringify(rest) !== JSON.stringify(recordOf(z.here)); })());
if (!toLay.length && !stale.length) { console.log("nothing to write"); process.exit(0); }
if (DRY) { console.log("--dry: nothing written"); process.exit(0); }

// ── the write ───────────────────────────────────────────────────────────
for (const z of zones.values()) {
  if (!z || !z.here.length) continue;
  for (const p of z.here) { p.word.pg = p.pg; if (p.pu) p.word.pu = p.pu; else delete p.word.pu; }
  const ef = z.zone.emitted_from || (z.zone.emitted_from = {});
  const { rule_id, ...rest } = recordOf(z.here);
  ef.place_lines = { rule_id, applied_on: STAMP, ...rest };
  typePostBuildWrite(z.zone, {
    tool: PLACE_LINES_TOOL,
    fields: ["emitted_from.place_lines", "sections[].words[].pg", "sections[].words[].pu"],
    why: "the line under these words was a dictionary's reading of the key's letters, MACULA's pieces, a span store's line or nothing, where the place answers give STEP's own row at the place; the one rule of the fresh build lets a reading stand at a word only by its source's own address",
    expires: "with this zone's projection from a lattice that gives these words STEP's own row at their place",
    stamp: STAMP,
  });
  writeZone(z.zPath, z.zone);
  console.log(`wrote ${z.zPath} · ${z.here.length} word(s)`);
}
