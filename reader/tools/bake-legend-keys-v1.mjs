#!/usr/bin/env node
// Page lane · legend-keys-rule-v1-an-entry-shows-the-abbreviations-that-stand-in-it-by-its-own-dictionarys-list
// LEDGER: -
// no frame letter. The owner (23 December 2026): under a dictionary's entry stand only the abbreviations that appear in
// it, each in the source's own words. The corpus lane's relay v247 gives BDB's own list (892 lines) and the place of each
// abbreviation in the BDB rows of the store. A card asks which lines, and no place, so this writes for every BDB entry the
// place card holds the numbers of its lines, in small files a card fetches by the entry's id:
//
//   data/legend-keys-v1/bdb.json      the 892 lines as they are shown, and the credit the letter gives them
//   data/legend-keys-v1/o/<a>.json    the Open Scriptures BDB, by the first part of an entry's id (a.ab.ab: a)
//   data/legend-keys-v1/u/<nnn>.json  the unabridged BDB, filed as its records are (index.json filed.unabridged_records_a_file)
//   data/legend-keys-v1/r/<xx>.json   the rows of the store in either BDB, for the older card, which prints a row whole:
//                                     { key: { the row's number among the key's rows: its lines } }, filed as the store's shards are
//   data/legend-keys-v1/strongs.json  Strong's own list and his words on + and ×, from his page 4 (data/legends/); and, for
//                                     the entries whose served text is damaged, his own words as the corpus lane's relay v246
//                                     quotes them from another edition (the store's strongs_definition and plus)
//   data/legend-keys-v1/PIN.json      what each is made from, the counts, and the files' own bytes
//
// An entry's record is [whole] or [whole, opening]: the items of the whole entry, and of its opening paragraph where that
// shows fewer. An item is a line's number; or [the number, the letters as they stand] where those are not the line's own
// form; or [the letters, [the lines]] where the lane says it can be two things: both lines are shown and neither chosen.
//
// WHICH ABBREVIATION STANDS WHERE IS THE LANE'S, never decided here. An entry that is a row of the store takes the row's
// pieces (by relay v246's list of the entries each row is). An entry that is no row takes the lane's own rule run over it
// (tools/read-bdb-no-row-v1.py), and its id stands in its file's by_the_rule. A key held back is one of
// data/bdb-abbreviations/held-keys-v1.json, where the unabridged edition of the same entry writes the word out as another.
// It refuses, in words, a piece whose letters do not stand at its place in the card's own text, a store v247 was not made
// over, and a held key whose words do not stand where its line says.
//
// Usage: node tools/bake-legend-keys-v1.mjs --row-entries <relay v246 row-entries-v1.4.jsonl> [--out <folder>]
//   held by tools/check-legend-keys-v1.mjs; about 5 seconds
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const READER = join(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };
const refuse = (why) => { console.error(`refused: ${why}`); process.exit(1); };
const LED = arg("row-entries"); if (!LED) refuse("--row-entries names relay v246's list of the entries each row is");
const OUT = arg("out") || join(READER, "data", "legend-keys-v1");
const LANE = join(READER, "data", "bdb-abbreviations", "bdb-abbreviations-v1");
const PAGE = join(READER, "data", "place-answers-v1", "page");
const FROM = {
  list: [join(LANE, "bdb-abbreviations-v1.json"), "98c585b22c96f864bd234f3dd8a2e67fb5b257bece0cedb94078774245143cdd"],
  places_in_the_rows: [join(LANE, "bdb-abbreviations-in-the-rows-v1.jsonl.gz"), "fbfde45991f573c1b1a43c15730115a45f8e4b922aeb65cfee989acfbc501359"],
  entries_of_the_rows: [LED, "1febd2652c56a76d79644a1170499eb78a2944af3ed9fd6049b7f58d3f7f594d"],
  entries_with_no_row: [join(READER, "data", "bdb-abbreviations", "entries-with-no-row-v1.jsonl.gz"), null],
  held_keys: [join(READER, "data", "bdb-abbreviations", "held-keys-v1.json"), null],
  strongs_legend: [join(READER, "data", "legends", "openscriptures_strongs.json"), "f4fe05478e58c3539a71288c97491a4582aa432af8cfe01fdb383e55e01687c4"],
};
const sha = (b) => createHash("sha256").update(b).digest("hex");
for (const [k, [p, want]] of Object.entries(FROM)) { const got = sha(readFileSync(p)); if (want && got !== want) refuse(`${p} is not the file this was made to read (${k}: ${got.slice(0, 16)}, not ${want.slice(0, 16)})`); FROM[k][1] = got; }
const text = (p) => { const b = readFileSync(p); return (/\.(?:gz|bin)$/u.test(p) ? gunzipSync(b) : b).toString("utf8"); };
const jsonl = (p) => text(p).split("\n").filter(Boolean).map((l) => JSON.parse(l));

// ---- the list, each line as the letter says to show it: our lane's reading where the typing slipped, else the line; the
//      name that «Id.» stands for in its place where the meaning opens with it; the comma or semicolon before the next line off
const D = JSON.parse(text(FROM.list[0]));
if (D.lines.length !== 892 || D.lines.some((o, i) => o.n !== i + 1)) refuse("the list is not its 892 lines in order");
const shown = (o) => {
  const s = (o.reading || o.line).replace(/[;,]$/u, "");
  if (!o.id_is || !/^Id\./u.test(o.meaning)) return s;
  const who = o.id_is.replace(/\.$/u, "");
  return s.includes("= Id.") ? s.split("= Id.").join(`= ${who}`) : s.replace(" Id.,", ` ${who},`);
};
const lines = [null, ...D.lines.map(shown)];
const fold = (s) => String(s).normalize("NFC").toLowerCase().replace(/['\u2019]s$/u, "").replace(/[\s.'\u2019-]/gu, "");
const forms = [null, ...D.lines.map((o) => new Set([...o.forms, ...(o.forms_read || [])].flatMap(([b, r]) => [fold(b), fold(`${b}${r || ""}`)])))];

/** An entry's items, in the order of the list, each line once. */
const itemsOf = (pieces, doubts) => {
  const by = new Map(), two = new Map(doubts.map((d) => [d[0], d[3]]));
  for (const [n, as] of pieces) { if (!by.has(n)) by.set(n, new Set()); if (!forms[n].has(fold(as))) by.get(n).add(as.trim()); }
  for (const ns of two.values()) for (const n of ns) by.delete(n);   // (a line a doubt names stands in the doubt, beside the other)
  return [...[...by].map(([n, as]) => [n, 0, as.size ? [n, [...as].sort().join(", ")] : n]), ...[...two].map(([as, ns]) => [Math.min(...ns), 1, [as, ns]])]
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]).map((x) => x[2]);
};

// ---- the rows, and the row each entry is
const strongsNotes = [];   // [the row's text, its facts]: Strong's rows whose words the lane found damaged
const rows = new Map(jsonl(FROM.places_in_the_rows[0]).map((r) => [r.slice(0, 4).join("\u0001"), { ps: r[4], ds: r[5], t: null }]));
for (const f of readdirSync(join(READER, "data", "route-store", "shards")).sort()) for (const [k, rs] of Object.entries(JSON.parse(text(join(READER, "data", "route-store", "shards", f))))) for (const [i, r] of rs.entries()) {
  if (r[3] === "M9" && r[10] && (r[10].strongs_definition || r[10].plus)) strongsNotes.push([r[1], r[10]]);
  if (r[3] !== "M5" && r[3] !== "M46") continue;
  const at = [k, r[0], r[3], sha(Buffer.from(r[1], "utf8")).slice(0, 16)].join("\u0001"), row = rows.get(at);
  if (!row) refuse(`the store's row ${at.split("\u0001").join(" ")} is not in relay v247: this is not the store v247 was made over`); row.t = r[1]; (row.at = row.at || []).push([f.slice(0, 2), k, i]);
}
if ([...rows.values()].some((r) => r.t === null)) refuse("relay v247 names a row the store does not hold");
const rowOf = new Map();
for (const o of jsonl(LED)) for (const r of o.rows) if (r[1] === "M5" || r[1] === "M46") {
  const row = rows.get([o.k, r[0], r[1], r[2]].join("\u0001")); if (!row) refuse(`${o.k} ${r.slice(0, 3).join(" ")} is the row of an entry, and relay v247 has no line for it`);
  for (const e of r[4]) { const id = Array.isArray(e) ? e[0] : e; if (!rowOf.has(id)) rowOf.set(id, row); }
}
const noRow = new Map(jsonl(FROM.entries_with_no_row[0]).map((o) => [o.id, { ps: o.pieces, ds: o.doubts, t: o.text }]));

// ---- the card's own text of an entry; blanks, the file's stray backslashes and composed letters set aside, a piece's place
//      in the row is its place in the entry
const NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", emsp: "\u2003", nbsp: "\u00a0" };
const printable = (s) => String(s).replace(/\\?&(#x[0-9A-Fa-f]+|#[0-9]+|amp|lt|gt|quot|apos|emsp|nbsp);/gu, (all, r) => (r[0] === "#" ? String.fromCodePoint(r[1] === "x" ? parseInt(r.slice(2), 16) : parseInt(r.slice(1), 10)) : NAMED[r]));
const bare = (s) => String(s).normalize("NFC").replace(/[\s\ufeff\\]/gu, "");
const runText = (p) => (typeof p === "string" ? printable(p) : p[0] === "<" ? "" : printable(p[1]));
const held = JSON.parse(text(FROM.held_keys[0])).held, heldSeen = new Set(), unText = new Map(), osText = new Map();
const none = () => ({ entries: 0, by_a_row: 0, by_the_rule: 0, with_a_key: 0, by_the_rule_with_a_key: 0, pieces: 0, doubts: 0 });
const counts = { openscriptures_bdb_1906: none(), unabridged_bdb_1906: none(), held: 0 };
const keyOf = (id, whole, end, c) => {
  const from = rowOf.get(id) || noRow.get(id); if (!from) refuse(`${id} is no row of the store and the lane's rule was not run over it (tools/read-bdb-no-row-v1.py)`);
  c.entries += 1; c[rowOf.has(id) ? "by_a_row" : "by_the_rule"] += 1;
  const T = bare(from.t), W = whole.endsWith(T) ? whole : whole.normalize("NFC"); if (!W.endsWith(T)) refuse(`${id}: the card's text does not end as the lane's text of it does`);
  const place = (start) => W.length - T.length + bare(from.t.slice(0, start)).length;
  for (const p of from.ps) { const w = bare(p[1]); if (W.slice(place(p[2]), place(p[2]) + w.length) !== w) refuse(`${id}: «${p[1]}» does not stand at its place on the card`); }
  const mine = held.filter((h) => h.entry === id);
  const ps = from.ps.filter((p) => { const h = mine.find((x) => x.line === p[0] && x.as === p[1] && x.start === p[2]); if (h) { heldSeen.add(h); (from.held = from.held || new Set()).add(p); } return !h; });
  c.pieces += ps.length; c.doubts += from.ds.length;
  const all = itemsOf(ps, from.ds); if (!all.length) return null;
  c.with_a_key += 1; if (!rowOf.has(id)) c.by_the_rule_with_a_key += 1;
  if (end === null) return [all];
  const opening = itemsOf(ps.filter((p) => place(p[2]) < end), from.ds.filter((d) => place(d[1]) < end));
  return JSON.stringify(opening) === JSON.stringify(all) ? [all] : [all, opening];
};
const files = new Map();
const file = (rel) => { if (!files.has(rel)) files.set(rel, { keys: {}, by_the_rule: [] }); return files.get(rel); };
const lay = (rel, id, k) => { const F = file(rel); if (k) { F.keys[id] = k; if (!rowOf.has(id)) F.by_the_rule.push(id); } };
const a_file = JSON.parse(text(join(PAGE, "index.json"))).filed.unabridged_records_a_file;
for (const f of readdirSync(join(PAGE, "entries", "t")).sort()) for (const [id, e] of Object.entries(JSON.parse(text(join(PAGE, "entries", "t", f))).entries.openscriptures_bdb_1906 || {})) {
  if (osText.has(id)) continue; osText.set(id, printable(e.text));
  lay(`o/${id.split(".")[0]}.json`, id, keyOf(id, bare(osText.get(id)), null, counts.openscriptures_bdb_1906));
}
for (const f of readdirSync(join(PAGE, "entries", "u")).sort()) { file(`u/${f.slice(0, 3)}.json`); for (const [id, e] of Object.entries(JSON.parse(text(join(PAGE, "entries", "u", f))).entries)) {
  const parts = e.k.map(runText), hk = ((e.blocks || [])[0] || {}).head; unText.set(id, parts.join(""));
  lay(`u/${String(Math.floor(Number(id.slice(3)) / a_file)).padStart(3, "0")}.json`, id, keyOf(id, bare(parts.join("")), hk && hk.k ? bare(parts.slice(0, hk.k[1] + 1).join("")).length : 0, counts.unabridged_bdb_1906));
} }
// ---- the rows themselves, for the older card: a row's lines whole, less a line held back from the entry it is (after the
//      entries, which name those)
counts.rows = { rows: 0, with_a_key: 0 };
for (const row of rows.values()) {
  const all = itemsOf(row.held ? row.ps.filter((p) => !row.held.has(p)) : row.ps, row.ds);
  for (const [shard, k, i] of row.at) { counts.rows.rows += 1; if (!all.length) continue; counts.rows.with_a_key += 1; const F = file(`r/${shard}.json`).keys; (F[k] = F[k] || {})[i] = all; }
}
const one = (s) => String(s || "").replace(/\s+/gu, " ");
for (const h of held) {
  if (!heldSeen.has(h)) refuse(`held-keys-v1.json: ${h.entry} has no «${h.as}» led to line ${h.line} at ${h.start}`);
  if (!one(osText.get(h.entry)).includes(h.the_text_says) || !one(unText.get(h.the_unabridged_entry)).includes(h.writes)) refuse(`held-keys-v1.json: ${h.entry}'s words do not stand in the two editions as its line says`);
  if (!lines[h.line].endsWith(h.the_line_says)) refuse(`held-keys-v1.json: line ${h.line} is «${lines[h.line]}», not «${h.the_line_says}»`);
}
counts.held = held.length;

// ---- Strong's: his own list, and his own words on his two signs (one abbreviation of the scan's page lost two letters: it
//      stands between second. and transp. as «te .», and his list there is in the order of the alphabet: tech., technical)
const S = JSON.parse(text(FROM.strongs_legend[0])).the_dictionary_itself.front_matter;
const strongs = {
  schema: "LEGEND_KEY_STRONGS_V1", from: "data/legends/openscriptures_strongs.json: page 4 of his Concise Dictionary (1890)",
  abbreviations: Object.fromEntries(S.abbreviations.entries.map((e) => [e.abbreviation === "te ." ? "tech." : e.abbreviation, e.meanings])),
  signs: Object.fromEntries(S.signs.lines.filter((l) => /^[+\u00d7]/u.test(l)).map((l) => [l[0], l.replace(/\*/gu, "")])),
};

// HIS OWN WORDS WHERE THE SERVED FILE IS DAMAGED (relay v246, section 3; the owner: Strong's own bytes stay as published, with
// the notes beside them). own_words: the definition as another edition has it, by the entry's number. own_list: his list as
// that edition has it, only where the card's own record of the entry notes no lost sign (the rest say it line by line).
const strongsAt = {}, flatOf = (s) => bare(printable(s)).replace(/\.$/u, "");
for (const f of readdirSync(join(PAGE, "entries", "t")).sort()) Object.assign(strongsAt, JSON.parse(text(join(PAGE, "entries", "t", f))).entries.openscriptures_strongs || {});
const byWords = (of) => { const m = new Map(); for (const [id, e] of Object.entries(strongsAt)) { const t = of(e); if (!t) continue; const k = flatOf(t); m.set(k, [...(m.get(k) || []), id]); } return m; };
const byMeaning = byWords((e) => e.meaning && e.meaning.t), byList = byWords((e) => e.usage && e.usage.t);
const own = { own_words: {}, own_list: {} }, notOnTheCard = new Set(); let noted = 0;
for (const [t, f] of strongsNotes) {
  if (f.strongs_definition) {
    const ids = byMeaning.get(flatOf(t)) || []; if (ids.length !== 1) refuse(`Strong's «${t.slice(0, 60)}» is the meaning of ${ids.length} entries on the card, not one`);
    own.own_words[ids[0]] = { t: f.strongs_definition.text, from: f.strongs_definition.quoted_from.replace(/ \(M\d+\)$/u, "") };
  }
  if (f.plus) {
    const ids = byList.get(flatOf(t)) || []; if (!ids.length) { notOnTheCard.add(t); continue; }
    for (const id of ids) {
      if ((strongsAt[id].usage.renderings || []).some((x) => x.lost_sign_trace || x.lost_sign_trace_inside)) { noted += 1; continue; }
      own.own_list[id] = { t: f.plus.strongs_list.trim(), from: f.plus.quoted_from.replace(/ \(M\d+\)$/u, "") };
    }
  }
}
for (const k of Object.keys(own)) strongs[k] = Object.fromEntries(Object.entries(own[k]).sort((a, b) => (a[0] < b[0] ? -1 : 1)));
counts.strongs_own_words = Object.keys(own.own_words).length; counts.strongs_own_list = Object.keys(own.own_list).length;
console.log(`Strong's own words beside ${counts.strongs_own_words} definitions and ${counts.strongs_own_list} lists; ${noted} lists note their lost signs already; ${notOnTheCard.size} list of the store is on no entry of the card`);

rmSync(OUT, { recursive: true, force: true });
const made = [];
const put = (rel, o) => { const p = join(OUT, rel); mkdirSync(dirname(p), { recursive: true }); const b = Buffer.from(`${JSON.stringify(o)}\n`, "utf8"); writeFileSync(p, b); made.push([rel, b.length, sha(b)]); };
put("bdb.json", { schema: "LEGEND_KEY_BDB_V1", what: D.what,
  credit: { words: "Abbreviations: Brown, Driver and Briggs, 1906. Typed text: English Wikisource, CC BY-SA 4.0.", license: "CC BY-SA 4.0", license_href: "https://creativecommons.org/licenses/by-sa/4.0/",
    source_href: "https://en.wikisource.org/wiki/Page:A_Hebrew_and_English_Lexicon_(Brown-Driver-Briggs).djvu/17",
    changed: "Changed here: \u00abId.\u00bb gives way to the name it stands for, twenty-nine slips of the typing are read as the print or the sense has them, and the comma or semicolon between one line and the next is left off." },
  pages: D.pages, lines });
put("strongs.json", strongs);
for (const rel of [...files.keys()].sort()) { const F = files.get(rel); if (rel.startsWith("r/")) { put(rel, Object.fromEntries(Object.keys(F.keys).sort().map((k) => [k, F.keys[k]]))); continue; } put(rel, { keys: Object.fromEntries(Object.keys(F.keys).sort().map((k) => [k, F.keys[k]])), by_the_rule: F.by_the_rule.sort() }); }
const list = made.slice().sort((a, b) => (a[0] < b[0] ? -1 : 1));
writeFileSync(join(OUT, "PIN.json"), `${JSON.stringify({ schema: "LEGEND_KEYS_PIN_V1", rule_id: "legend-keys-rule-v1-an-entry-shows-the-abbreviations-that-stand-in-it-by-its-own-dictionarys-list",
  made_by: "tools/bake-legend-keys-v1.mjs; held by tools/check-legend-keys-v1.mjs", relay: "v247", letter: "r2:mishkan/v2/letters/moses-legends-v1/FOR-ELIJAH-v247.md",
  by_the_rule: "an id in a file's by_the_rule is an entry of the card that is no row of the store: its key was not in the lane's ship and is made by the lane's own rule and code (tools/read-bdb-no-row-v1.py)",
  made_from: Object.fromEntries(Object.entries(FROM).map(([k, [p, s]]) => [k, { file: k === "entries_of_the_rows" ? "relay v246: row-entries-v1.4.jsonl (not kept here)" : p.slice(READER.length + 1), sha256: s }])),
  counts, a_list_is: "sha256_of_the_list is the sha256 of the lines \u00abpath TAB bytes TAB sha256 NEWLINE\u00bb in the order of the paths",
  files: { n: list.length, bytes: list.reduce((n, x) => n + x[1], 0), sha256_of_the_list: sha(list.map((x) => `${x.join("\t")}\n`).join("")) } }, null, 1)}\n`);
for (const k of ["openscriptures_bdb_1906", "unabridged_bdb_1906"]) { const c = counts[k]; console.log(`${k}: ${c.entries} entries, ${c.by_a_row} by a row, ${c.by_the_rule} by the rule; ${c.with_a_key} with a key`); }
console.log(`${list.length} files, ${list.reduce((n, x) => n + x[1], 0)} bytes; ${held.length} keys held back`);
