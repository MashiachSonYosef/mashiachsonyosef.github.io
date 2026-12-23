#!/usr/bin/env node
// Synthesis lane · STEP's transliteration of each word, at its place, kept beside the zones
//
// LEDGER: -
// no frame letter. This reads STEP's own files and the served zones, and
// writes one record per work, data/transliteration/<work>.json.gz. It
// transliterates nothing: every string is STEP's, byte for byte.
//
// THE OWNER, 12 December 2026: «i would also find it very helpful to have
// transliterations, does step already provide this for example?», and then
// «make all 3 toggleable: hebrew on/off, english on/off, transliteration
// on/off». STEP does: the Translators Amalgamated Hebrew OT (TAHOT) gives each
// word of the Leningrad codex a transliteration of its own, in the same files
// whose readings the line already prints (CC BY 4.0). In STEP's own form a
// dot parts the syllables, the capital marks the stressed one and a slash
// parts the pieces: Genesis 1:1 «be./re.Shit ba.Ra' 'E.lo.Him».
//
// THE RULE (transliteration-rule-v1-a-words-transliteration-is-steps-own-at-its-place-laid-only-where-steps-letters-are-the-words).
// A row of STEP's names its place, its verse by the Hebrew count where the
// English count differs («Exo.8.1(7.26)#01») and its word by number, as the
// page numbers a verse's words: the marks not counted. That place is the one
// the piece store already reads STEP's lines at (302,250 of STEP's 303,853
// Leningrad rows carry the same Hebrew there). A row's transliteration is laid
// on the word at its place only where STEP's letters are the word's letters
// (its consonants, the written or the read form of a pair); anywhere else the
// word has none, and the count says why. Absent over wrong, always: a verse
// STEP numbers otherwise (the Ten Words) is not guessed at. Words STEP adds
// from other witnesses (its «X» rows, «#0501») stand at no place of this text.
//
// WHAT A RECORD SAYS OF ITSELF. STEP's file it was read from, by name, by the
// commit of STEP's repository it was taken at and by its sha256; the zone it
// was laid on, by its sha256 (a zone that changed is laid again); its counts;
// then every section's entries in the section's own order, marks counted, each
// STEP's string or null.
//
// Run (from reader/), STEP's four TAHOT files in one folder, as the
// repository names them:
//   node tools/bake-transliteration-v1.mjs --step <folder>              every served work
//   node tools/bake-transliteration-v1.mjs --step <folder> --only a,b   those works
//   node tools/bake-transliteration-v1.mjs --verify                     write nothing: fail where a served work's
//                                                                       record is missing or names its zone otherwise
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import { startedAs } from "./main-guard-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";

export const TRANSLIT_RULE_ID = "transliteration-rule-v1-a-words-transliteration-is-steps-own-at-its-place-laid-only-where-steps-letters-are-the-words";
export const TRANSLIT_SCHEMA = "TRANSLITERATION_V1";
export const TRANSLIT_DIR = join("data", "transliteration");
export const translitPath = (readerDir, work) => join(readerDir, TRANSLIT_DIR, `${work}.json.gz`);
export const readTranslit = (path) => (existsSync(path) ? JSON.parse(gunzipSync(readFileSync(path)).toString("utf8")) : null);
const sha256Of = (buf) => createHash("sha256").update(buf).digest("hex");

/** STEP's repository and the commit its files are taken at: the commit whose
 *  notes the card's STEP legend quotes (ship 34). */
export const STEP_REPOSITORY = "https://github.com/STEPBible/STEPBible-Data";
export const STEP_COMMIT = "5de0a47f35f0fc13dfe1430d104e5db8a4285f9c";
/** The four files, as the repository names them, with each one's sha256 at that commit. */
export const STEP_FILES = Object.freeze([
  ["TAHOT Gen-Deu - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt", "7763ef367bb0e6e1"],
  ["TAHOT Jos-Est - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt", "b79add01a8c95673"],
  ["TAHOT Job-Sng - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt", "e0416880bb78f467"],
  ["TAHOT Isa-Mal - Translators Amalgamated Hebrew OT - STEPBible.org CC BY.txt", "d5a609f5a4b9f775"],
]);
/** STEP's book codes, as its references write them, to this site's work ids. */
export const STEP_BOOKS = Object.freeze({
  Gen: "genesis", Exo: "exodus", Lev: "leviticus", Num: "numbers", Deu: "deuteronomy", Jos: "joshua", Jdg: "judges", Rut: "ruth",
  "1Sa": "i-samuel", "2Sa": "ii-samuel", "1Ki": "i-kings", "2Ki": "ii-kings", "1Ch": "i-chronicles", "2Ch": "ii-chronicles",
  Ezr: "ezra", Neh: "nehemiah", Est: "esther", Job: "job", Psa: "psalms", Pro: "proverbs", Ecc: "ecclesiastes", Sng: "song-of-songs",
  Isa: "isaiah", Jer: "jeremiah", Lam: "lamentations", Ezk: "ezekiel", Dan: "daniel", Hos: "hosea", Jol: "joel", Amo: "amos",
  Oba: "obadiah", Jon: "jonah", Mic: "micah", Nam: "nahum", Hab: "habakkuk", Zep: "zephaniah", Hag: "haggai", Zec: "zechariah", Mal: "malachi",
});
/** A row's reference: book, the English chapter and verse, the Hebrew ones where they differ, the word, the row's kind. */
const REF = /^([1-3]?[A-Z][a-z]{1,2})\.(\d+)\.(\d+)(?:\((\d+)\.(\d+)\))?#(\d+)=(\S+)$/u;
/** A word's letters: its consonants alone, the final forms as written. */
export const lettersOf = (s) => [...String(s || "")].filter((c) => c >= "\u05D0" && c <= "\u05EA").join("");
/** STEP's Hebrew for a row, before the marks it writes after a backslash (the verse's end, a section's open or closed mark). */
const rowHebrew = (s) => String(s || "").split("\\")[0];

/** Every row of STEP's files: [work, "c:v:n", kind, letters, transliteration]. */
export const stepRows = (folder) => {
  const rows = [], files = [];
  for (const [name, pin] of STEP_FILES) {
    const path = join(folder, name);
    if (!existsSync(path)) throw new Error(`STEP's file is not in ${folder}: ${name}`);
    const buf = readFileSync(path), sha = sha256Of(buf);
    if (!sha.startsWith(pin)) throw new Error(`${name}: sha256 ${sha.slice(0, 16)}, not the ${pin} of STEP's commit ${STEP_COMMIT.slice(0, 10)}`);
    files.push({ name, sha256: sha });
    for (const line of buf.toString("utf8").split("\n")) {
      const c = line.replace(/\r$/u, "").split("\t");
      const m = REF.exec((c[0] || "").trim());
      if (!m) continue;
      const work = STEP_BOOKS[m[1]];
      if (!work) throw new Error(`a book code STEP's map does not name: ${m[1]}`);
      const [ch, vs] = m[4] ? [m[4], m[5]] : [m[2], m[3]];
      rows.push([work, `${Number(ch)}:${Number(vs)}:${Number(m[6])}`, m[7], lettersOf(rowHebrew(c[1])), c[2] || ""]);
    }
  }
  return { rows, files };
};

/** One work laid: the zone's entries, each STEP's transliteration or null, and the counts. */
export const layWork = (zone, rows) => {
  const byPlace = new Map();
  for (const r of rows) { if (!byPlace.has(r[1])) byPlace.set(r[1], []); byPlace.get(r[1]).push(r); }
  const counts = { words: 0, laid: 0, no_row: 0, letters_differ: 0, rows_not_at_a_word: 0, steps_other_witnesses: 0 };
  const used = new Set();
  const sections = zone.sections.map((sec) => {
    let n = 0;
    return [String(sec.label), (sec.words || []).map((w) => {
      if (w.mark) return null;
      n += 1; counts.words += 1;
      const place = `${sec.label}:${n}`;
      const at = (byPlace.get(place) || []).filter((r) => r[2] !== "X");
      if (!at.length) { counts.no_row += 1; return null; }
      const mine = new Set([lettersOf(w.k)]);
      for (const r of w.w || []) if (r.role === "KETIV" || r.role === "QERE") mine.add(lettersOf(r.k));
      const hit = at.find((r) => mine.has(r[3]));
      if (!hit) { counts.letters_differ += 1; return null; }
      used.add(place); counts.laid += 1;
      return hit[4];
    })];
  });
  for (const r of rows) {
    if (r[2] === "X") counts.steps_other_witnesses += 1;
    else if (!used.has(r[1])) counts.rows_not_at_a_word += 1;
  }
  return { sections, counts };
};

if (startedAs(import.meta.url)) {
  const arg = (f, d = null) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : d; };
  const folder = arg("--step");
  if (process.argv.includes("--verify")) {
    const READER = process.cwd(), stale = [];
    const works = zonesServed(join(READER, "data", "zones"));
    for (const work of works) {
      const rec = readTranslit(translitPath(READER, work));
      const zsha = sha256Of(readFileSync(join(READER, "data", "zones", `${work}.bin`)));
      if (!rec) stale.push(`${work}: no record`);
      else if (rec.schema_version !== TRANSLIT_SCHEMA || rec.rule_id !== TRANSLIT_RULE_ID || !rec.source || rec.source.commit !== STEP_COMMIT) stale.push(`${work}: a record of another rule or commit`);
      else if (!rec.read_off || rec.read_off.sha256 !== zsha) stale.push(`${work}: its zone has moved since it was laid`);
    }
    if (stale.length) { console.error(`the transliteration is not of this tree: ${stale.join("; ")} (lay it again: --step <folder holding STEP's four TAHOT files>)`); process.exit(1); }
    console.log(`${works.length} works · every record of this tree`);
    process.exit(0);
  }
  if (!folder) { console.error("usage: node tools/bake-transliteration-v1.mjs --step <folder holding STEP's four TAHOT files> [--only a,b]"); process.exit(2); }
  const READER = process.cwd();
  const only = arg("--only") ? new Set(arg("--only").split(",")) : null;
  const { rows, files } = stepRows(folder);
  const byWork = new Map();
  for (const r of rows) { if (!byWork.has(r[0])) byWork.set(r[0], []); byWork.get(r[0]).push(r); }
  const works = zonesServed(join(READER, "data", "zones")).filter((w) => !only || only.has(w));
  const total = { words: 0, laid: 0 };
  for (const work of works) {
    const zpath = join(READER, "data", "zones", `${work}.bin`);
    const zbuf = readFileSync(zpath);
    const zone = JSON.parse(gunzipSync(zbuf).toString("utf8"));
    const mine = byWork.get(work) || [];
    const { sections, counts } = layWork(zone, mine);
    const record = {
      schema_version: TRANSLIT_SCHEMA,
      rule_id: TRANSLIT_RULE_ID,
      generated_by: "tools/bake-transliteration-v1.mjs",
      work,
      what_this_is: "STEP's transliteration of each word of this work, at its place, byte for byte as STEP's TAHOT gives it: laid only where STEP's letters at the place are the word's letters, else null. Each section: [its label, its entries in its own order, marks counted, each STEP's string or null].",
      source: {
        name: "STEPBible-Data, Translators Amalgamated Hebrew OT (TAHOT), column «Transliteration»",
        credit: "Data created by www.STEPBible.org based on work at Tyndale House Cambridge (CC BY 4.0)",
        license: "CC BY 4.0",
        repository: STEP_REPOSITORY,
        commit: STEP_COMMIT,
        files,
      },
      read_off: { zone: `data/zones/${work}.bin`, sha256: sha256Of(zbuf) },
      counts,
      sections,
    };
    const out = translitPath(READER, work);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, gzipSync(Buffer.from(JSON.stringify(record), "utf8"), { level: 9 }));
    total.words += counts.words; total.laid += counts.laid;
    console.log(`${work.padEnd(16)} ${String(counts.laid).padStart(6)} of ${String(counts.words).padStart(6)} words · no row ${counts.no_row} · letters differ ${counts.letters_differ} · STEP's rows at no word ${counts.rows_not_at_a_word} · other witnesses ${counts.steps_other_witnesses}`);
  }
  console.log(`${works.length} works · ${total.laid.toLocaleString("en-US")} of ${total.words.toLocaleString("en-US")} words carry STEP's transliteration`);
}
