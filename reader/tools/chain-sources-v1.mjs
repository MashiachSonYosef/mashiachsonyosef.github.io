#!/usr/bin/env node
// Synthesis lane · what hangs under a source: its license, its legend and its rules, once for all its subchains
//
// RULE: chain-source-rule-v1-a-sources-license-legend-and-rules-hang-under-it-in-its-own-words-and-the-gate-reads-them
// LEDGER: -
// no frame letter. It quotes a source's own words out of the source's own file and writes their fingerprint; it adds no rule of its own.
//
// THE OWNER, 27 December 2026: «the licensing, legends, dictionary rules are all subsubchains». A place is one a word; these are one a source, and every
// subchain of the source stands under them. The meta-chain holds none of them: it names them by their fingerprints and enforces what they say.
//   chain/sources/<source>/license.json   the license by its name, and the source's own words for it
//   chain/sources/<source>/legend.json    what its signs mean, in its own words: the file of the tree that quotes them, and its fingerprint
//   chain/sources/<source>/rules.json     how its English is cut, each rule with who says so
//
// A sign means what its own source uses it for, in the column it stands in. Nothing learned of one source is laid on another.
//
// Run: node tools/chain-sources-v1.mjs [--tahot <STEP's four TAHOT files>] [--verify]     (with --tahot every quotation of STEP's is found in STEP's own file, letter for letter)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { STEP_FILES } from "./bake-transliteration-v1.mjs";
import { CHAINS, sha } from "./step-lines-lib-v1.mjs";

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : null; }, VERIFY = process.argv.includes("--verify"), TAHOT = arg("tahot"), faults = [];
const legend = (key) => { const p = join("data", "legends", `${key}.json`), b = readFileSync(p); return { file: `reader/${p}`, sha256: sha(b), says: JSON.parse(b).the_dictionary_itself }; };
const STEP = legend("stepbible_tahot_aligned_translation"), MACULA = legend("macula_hebrew_cherith_surface_english_2022"), BEREAN = legend("berean_standard_bible"), HEAD = `the head of «${STEP_FILES[0][0]}»`;
const OWNER = "the owner, 27 December 2026, from STEP's own page";
const OWNER_LICENSE = "the owner, 27 December 2026: «we are non commercial making no changes»";
const SOURCES = {
  step: {
    license: { name: "CC BY 4.0", may_be_shown: true, words: ["Data created by www.STEPBible.org based on work at Tyndale House Cambridge (CC BY 4.0)", "* Include any part of this data in software or publications and send it to AI servers  without requesting permission", "* Attribute the data to Tyndale House and STEPBible.org, and include a link to STEPBible.github.io/STEPBible-Data as the source of this data."], from: HEAD,
      shown_whole: [{ what: "the short English of STEP's reader", in: "step-card-head", how: "on the card, the whole line as STEP writes it, slashes and all, labeled as what the word can mean", why: "its program states its license two ways, CC BY 4.0 in one file and CC BY-NC-ND 4.0 in another. This site is not commercial and changes nothing: where a line stands on the page is a place, and a place is no change; a part of a line would be one", from: OWNER_LICENSE }],
      held_back: [{ what: "that line cut into its readings (step-reader-1, -2, -3)", why: "the cuts are kept as fingerprints and are not shown: the line is shown whole or not at all" }, { what: "STEP's longer definitions that rest on Online Bible's", why: "Online Bible's permission is needed, and the owner has ruled that none is asked for" }, { what: "parts of STEP's entries for names that are not in its published names file", why: "STEP's program shows them and its published data does not have them, so nothing says they may be handed on" }] },
    rules: [
      { sign: "/", in: ["step-verse-1"], does: "divides the parts of the Hebrew word: prefix, root, suffix", words: STEP.says.the_slash, from: HEAD },
      { sign: "<>", in: ["step-verse-1"], does: "is printed as it stands", words: STEP.says.angle_brackets, from: HEAD },
      { sign: "[]", in: ["step-verse-1"], does: "is printed as it stands", words: STEP.says.square_brackets, from: HEAD },
      { sign: "/", in: ["step-reader-1", "step-reader-2", "step-reader-3"], does: "divides one reading from the next, in STEP's order", from: OWNER },
      { sign: ";", in: ["the card of STEP's reader"], does: "divides one part of the card from the next", from: OWNER }], legend: STEP },
  berean: { license: { name: "Public domain", may_be_shown: true, words: BEREAN.says.the_license, from: "the head of bsb.txt; the terms page of berean.bible, 28 December 2026" }, rules: [{ sign: "a verse", in: ["berean-1"], does: "is served whole, as bsb.txt has it; it is divided only where the Berean's own tables mark that the Hebrew's next verse begins", from: "bsb_tables.tsv" }], legend: BEREAN },
  macula: { license: { name: "CC BY 4.0", may_be_shown: true, from: "LICENSE.md of macula-hebrew, as the legend quotes it" }, rules: [], legend: MACULA },
};
if (TAHOT) { const flat = (t) => t.replace(/\s+/gu, " "), head = flat(readFileSync(join(TAHOT, STEP_FILES[0][0]), "utf8").slice(0, 60000)); for (const w of [...SOURCES.step.license.words, ...SOURCES.step.rules.map((r) => r.words).filter(Boolean)]) for (const part of w.split(/(?<=\.)\s/u)) if (!head.includes(flat(part).trim())) faults.push(`not in STEP's own file: «${part}»`); }
const out = {};
for (const [name, s] of Object.entries(SOURCES)) for (const [kind, body] of Object.entries({ license: s.license, legend: { file: s.legend.file, sha256: s.legend.sha256 }, rules: s.rules })) {
  const p = join(CHAINS, "sources", name, `${kind}.json`), text = `${JSON.stringify({ schema: "CHAIN_SOURCE_V1", source: name, kind, [kind]: body }, null, 1)}\n`; (out[name] = out[name] || {})[kind] = sha(text);
  if (VERIFY) { if (!existsSync(p) || readFileSync(p, "utf8") !== text) faults.push(`chain/sources/${name}/${kind}.json is not the one the sources make`); } else { mkdirSync(join(CHAINS, "sources", name), { recursive: true }); writeFileSync(p, text); }
}
for (const f of faults) console.log(`FAIL  ${f}`); console.log(faults.length ? `${faults.length} FAILED` : `ok  ${Object.keys(out).length} sources, each with its license, its legend and its rules${TAHOT ? " · STEP's words found in STEP's own file" : ""}${VERIFY ? " · as the tree holds them" : ""}`); process.exit(faults.length ? 1 : 0);
