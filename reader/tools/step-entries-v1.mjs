#!/usr/bin/env node
// Synthesis lane · STEP's entry for a word, whole, for the card, and its parts as subchains
//
// RULE: step-card-rule-v1-under-a-word-its-card-shows-steps-entry-whole-each-part-as-step-cuts-it-and-says-what-is-left-out
// LEDGER: -
// no frame letter. It reads STEP's entries from the corpus lane's store and writes them for the card, letter for letter, with their fingerprints.
//
// THE OWNER, 27 December 2026: «the whole word yes which means the whole definition»; «full card on my actual look for step that was 5 subchains»;
// «we wear their garments». The line under a word is STEP's one English for it in that verse. Its card opens the word in STEP's dictionary: the Hebrew,
// the transliteration, the short English WHOLE as STEP writes it («in/on/with», slashes and all: what the word can mean, never a part of it), and
// every paragraph STEP gives it. STEP cuts its own entry into parts, and each part stands on a subchain of its own.
//
//   data/step-entries-v1/<nnn>.json.gz      the words for the card, filed by STEP's number, fifty numbers a file
//   chain/step-card-head/entries.tsv.gz     number, and the SHA-256 of the Hebrew, the transliteration and the short English
//   chain/step-card-<k>/entries.tsv.gz      the k-th part of every entry that has one: number, STEP's row, SHA-256; a part that may not be shown keeps its
//                                           place, with why in place of a fingerprint, and none of its words is here or anywhere on the site
//
// The address of an entry is STEP's number for the word, as STEP puts it on the word in the verse. A number with no entry of its own gets none: no other is guessed.
//
// Run: node tools/step-entries-v1.mjs --rows <the store's step-reader folder> [--out <the folder of the cards>] [--verify]
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { CHAINS, sha } from "./step-lines-lib-v1.mjs";

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; }, ROWS = arg("rows"), CARDS = arg("out") || join("data", "step-entries-v1"), VERIFY = process.argv.includes("--verify"), n = (x) => Number(x).toLocaleString("en-US");
if (!ROWS) { console.log("usage: --rows <the store's step-reader folder> [--out <the folder of the cards>] [--verify]"); process.exit(3); }
const NAME = "entries-v1.tsv", raw = readFileSync(join(ROWS, NAME)), sums = readFileSync(join(ROWS, "SHA256SUMS"), "utf8").split("\n");
if (!sums.some((l) => l.startsWith(sha(raw)) && /(?:^|[\s*/])entries-v1\.tsv$/u.test(l))) { console.log(`FAIL  ${NAME} is not the file its fingerprint names: nothing is written`); process.exit(1); }
const LEFT = { ONLINE_BIBLE_PERMISSION: 1, NOT_IN_STEPS_NAMES_FILE: 2 }, HEAD = ["hebrew", "transliteration", "gloss"], SHUT = new Set(["brief", "type"]);   // (the last two STEP's own panel does not print)
const entries = new Map(), parts = []; const count = { entries: 0, parts: 0, left_out: { 1: 0, 2: 0 } };
for (const l of raw.toString("utf8").split("\n").slice(1)) {
  if (!l) continue; const [tag, row, kind, text, why] = l.split("\t"); if (SHUT.has(kind)) continue; if (!/^H\d{4,5}[A-Za-z]?$/u.test(tag) || (why && !LEFT[why])) { console.log(`FAIL  a row this does not know: ${tag} ${row} ${why || ""}`); process.exit(1); }
  if (!entries.has(tag)) entries.set(tag, ["", "", "", []]); const e = entries.get(tag), h = HEAD.indexOf(kind); if (h >= 0) { e[h] = text; continue; }
  e[3].push(why ? LEFT[why] : text); const k = e[3].length; (parts[k - 1] = parts[k - 1] || []).push([tag, row, why ? `left-out:${why}` : sha(text)].join("\t")); if (why) count.left_out[LEFT[why]] += 1; else count.parts += 1;
}
count.entries = entries.size;
const out = new Map(), pack = (t) => gzipSync(t, { level: 9 }), shards = new Map();
for (const [tag, e] of entries) { const s = String(Math.floor(Number(/\d+/u.exec(tag)[0].slice(0, 4)) / 50)).padStart(3, "0"); if (!shards.has(s)) shards.set(s, {}); shards.get(s)[tag] = e; }
for (const [s, tags] of shards) out.set(join(CARDS, `${s}.json.gz`), JSON.stringify({ schema: "STEP_ENTRIES_V1", rule_id: "step-card-rule-v1-under-a-word-its-card-shows-steps-entry-whole-each-part-as-step-cuts-it-and-says-what-is-left-out", source: "STEP Bible, Tyndale House, Cambridge, and STEPBible.org, CC BY 4.0", shape: "number: [Hebrew, transliteration, short English whole, [part, or 1 where Online Bible's permission is needed, or 2 where it is not in STEP's published names file]]", tags }));
out.set(join(CHAINS, "step-card-head", "entries.tsv.gz"), `${[...entries].map(([t, e]) => [t, ...e.slice(0, 3).map((x) => sha(x))].join("\t")).join("\n")}\n`);
parts.forEach((rows, i) => out.set(join(CHAINS, `step-card-${i + 1}`, "entries.tsv.gz"), `${rows.join("\n")}\n`));
const stand = [...(existsSync(CARDS) ? readdirSync(CARDS).map((f) => join(CARDS, f)) : []), ...readdirSync(CHAINS).filter((d) => /^step-card-/u.test(d)).map((d) => join(CHAINS, d, "entries.tsv.gz"))], faults = stand.filter((p) => !out.has(p)).map((p) => `${p}: nothing of STEP's makes it`);
for (const [p, text] of out) { if (VERIFY) { if (!existsSync(p) || gunzipSync(readFileSync(p)).toString("utf8") !== text) faults.push(`${p}: not the one STEP's entries make`); } else { mkdirSync(join(p, ".."), { recursive: true }); writeFileSync(p, pack(text)); } }
for (const f of faults.slice(0, 10)) console.log(`FAIL  ${f}`);
console.log(faults.length ? `${n(faults.length)} FAILED` : `ok  ${n(count.entries)} entries of STEP's, whole · ${n(count.parts)} parts on ${parts.length} subchains · left out and said: ${n(count.left_out[1])} that need Online Bible's permission, ${n(count.left_out[2])} not in STEP's names file${VERIFY ? " · as STEP's file makes them" : ""}`); process.exit(faults.length ? 1 : 0);
