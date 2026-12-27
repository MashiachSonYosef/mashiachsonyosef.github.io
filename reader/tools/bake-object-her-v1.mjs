#!/usr/bin/env node
// Synthesis lane · where STEP's «her» is the one something is done to, and not the owner of a thing
//
// LEDGER: -
// no frame letter. This reads STEP's own files and the served lines, and writes one record, data/object-her-v1.json.
//
// SAID ALOUD, an owner's word goes before its thing: STEP's «shepherd + my» is said «my shepherd» (the one hop, the owner,
// 14 October 2026). English has one word that is both: «son + her» is her son, and «he hated + her» is not her anything. STEP's
// reading does not tell the two apart, and STEP's grammar does: the same row says what the letters before the suffix are.
// THE RULE (spoken-order-rule-v1): «her» is the object where STEP's grammar gives the letters before it as a preposition, a
// particle, an adverb of place, or a verb; of a participle, only where STEP's own words make it a deed («[one who] fathered»).
// Anywhere else it is an owner. Nothing is guessed: a place STEP's file does not give, or gives in other letters, is not named here.
// Every place: [the section's label, the entry the line stands at, as resting-lines counts it].
//
// Run (from reader/), STEP's four TAHOT files in one folder, as the repository names them:
//   node tools/bake-object-her-v1.mjs --step <folder>
//   node tools/bake-object-her-v1.mjs --verify     write nothing: fail where a place named no longer ends in «her», or the lines have others than were read
import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { startedAs } from "./main-guard-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";
import { voiceLine } from "./step-reader-lib-v1.mjs";
import { STEP_BOOKS, STEP_COMMIT, STEP_FILES, STEP_REPOSITORY, lettersOf } from "./bake-transliteration-v1.mjs";

export const OBJECT_HER_PATH = join("data", "object-her-v1.json");
const REF = /^([1-3]?[A-Z][a-z]{1,2})\.(\d+)\.(\d+)(?:\((\d+)\.(\d+)\))?#(\d+)=(\S+)$/u;
/** Every line of a work the voice reads that has «her» after its first piece: [label, entry, how many entries it stands over, text]. */
export const herLines = (work) => { const read = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8")), r = read(join("data", "resting-lines", `${work}.json.gz`)), words = new Map(read(join("data", "zones", `${work}.bin`)).sections.map((s) => [String(s.label), s.words]));
  return r.sections.flatMap(([l, ls]) => ls.map((x) => [String(l), x[0], Number.isInteger(x[1]) ? x[1] : 1, String(voiceLine((words.get(String(l)) || [])[x[0]], x[2]))]).filter((x) => x[3].split(" + ").slice(1).some((p) => p.trim().toLowerCase() === "her"))); };
/** STEP's grammar of a word with a suffix: is what stands before the suffix something an owner has? */
export const isObject = (grammar, text) => { const a = grammar.slice(1).split("/"), at = a.reduce((n, x, i) => (x.startsWith("S") ? i : n), -1), c = at > 0 ? a[at - 1] : ""; if (!c) return false;
  return /^[RT]/u.test(c) || c.startsWith("Ac") || (c.startsWith("V") && (!/^V.[rs]/u.test(c) || /\[[^\]]*(?:who|am)\]/u.test(text))); };

if (startedAs(import.meta.url)) {
  const arg = (f) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : null; }, folder = arg("--step"), works = zonesServed(join("data", "zones")).filter((w) => { try { herLines(w); return true; } catch { return false; } });
  if (process.argv.includes("--verify")) {
    const rec = JSON.parse(readFileSync(OBJECT_HER_PATH, "utf8")), wrong = []; let lines = 0;
    for (const w of works) { const at = new Set(herLines(w).map((x) => `${x[0]} ${x[1]}`)); lines += at.size; for (const [l, i] of rec.works[w] || []) if (!at.has(`${l} ${i}`)) wrong.push(`${w} ${l} ${i}`); }
    if (lines !== rec.counts.lines_with_her) wrong.push(`${lines} lines with «her», ${rec.counts.lines_with_her} when it was read`);
    if (wrong.length) { console.error(`the record of STEP's object «her» is not of this tree: ${wrong.slice(0, 5).join("; ")} (read it again: --step <folder holding STEP's four TAHOT files>)`); process.exit(1); }
    console.log(`${lines} lines with «her» · ${rec.counts.object} the object · of this tree`); process.exit(0);
  }
  if (!folder) { console.error("usage: node tools/bake-object-her-v1.mjs --step <folder holding STEP's four TAHOT files>"); process.exit(2); }
  const rows = new Map();
  for (const [name] of STEP_FILES) for (const line of readFileSync(join(folder, name), "utf8").split("\n")) { const c = line.split("\t"), m = REF.exec((c[0] || "").trim()); if (!m || m[7] === "X" || !/\/S/u.test(c[5] || "")) continue; rows.set(`${STEP_BOOKS[m[1]]} ${Number(m[4] || m[2])}:${Number(m[5] || m[3])}:${Number(m[6])}`, [lettersOf(c[1].split("\\")[0]), c[5]]); }
  const out = {}, counts = { lines_with_her: 0, object: 0, no_row: 0 };
  for (const w of works) { const zone = JSON.parse(gunzipSync(readFileSync(join("data", "zones", `${w}.bin`))).toString("utf8")), words = new Map(zone.sections.map((s) => [String(s.label), s.words]));
    for (const [l, i, n, text] of herLines(w)) { counts.lines_with_her += 1; let k = 0, hit = null; (words.get(l) || []).forEach((x, j) => { if (!x.mark) k += 1; const r = !x.mark && j >= i && j < i + n && rows.get(`${w} ${l}:${k}`); if (r) hit = r; });
      if (!hit) { counts.no_row += 1; continue; } if (isObject(hit[1], text)) { counts.object += 1; (out[w] = out[w] || []).push([l, i]); } } }
  writeFileSync(OBJECT_HER_PATH, `${JSON.stringify({ schema_version: "OBJECT_HER_V1", rule_id: "spoken-order-rule-v1-an-owners-word-is-said-before-the-thing-and-after-what-step-writes-in-front-of-it", generated_by: "tools/bake-object-her-v1.mjs", what_this_is: "the lines at rest whose «her» is an object by STEP's grammar, and so is said where it stands: a work, then [the section's label, the line's first entry]",
    source: { name: "STEPBible-Data, Translators Amalgamated Hebrew OT (TAHOT), column «Grammar»", credit: "Data created by www.STEPBible.org based on work at Tyndale House Cambridge (CC BY 4.0)", license: "CC BY 4.0", repository: STEP_REPOSITORY, commit: STEP_COMMIT }, counts, works: out })}\n`);
  console.log(`${counts.lines_with_her} lines with «her» · ${counts.object} the object · ${counts.no_row} at no row of STEP's`);
}
