// Synthesis lane · language-lead-rule-v1-a-commentary-word-reads-step-first-in-its-works-own-language
// GUARDS: language-lead-rule-v1-a-commentary-word-reads-step-first-in-its-works-own-language
// LEDGER: -
// no frame letter. What STEP reads for each run of letters at the places of the thirty-nine books, most often first, counted
// apart where STEP marks the word Aramaic: data/step-most-read-v1.json.gz, for the keys the commentaries hold. One STEP word
// over one written word alone is counted; among equals the first by its letters. Beside them, how many places each run of
// letters has as a Hebrew word, and for each Aramaic word of the Bible, by its number, its places and what STEP reads there.
// Usage:
//   node tools/bake-step-most-read-v1.mjs [--zones data/zones] [--answers data/place-answers-v1/page] [--out data/step-most-read-v1.json.gz]
import { verseParts } from "./step-reader-lib-v1.mjs";
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { COUNTS_FILE, LANGUAGE_LEAD_RULE_ID, plainNumber } from "./language-leads-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";
const read = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8"));
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const ZONES = arg("zones", "data/zones"), PAGE = arg("answers", "data/place-answers-v1/page"), OUT = arg("out", join("data", COUNTS_FILE));
const MOST = 4, want = new Set();
for (const f of readdirSync(ZONES).filter((x) => x.endsWith(".commentary.bin") && !x.startsWith("fixture-"))) for (const k of Object.keys(read(join(ZONES, f)).gloss || {})) want.add(k);
const by = { aramaic: new Map(), hebrew: new Map() }; let places = 0;
const words = { a: new Map(), h: new Map() }, hebrewPlaces = {};
for (const book of zonesServed(ZONES).filter((b) => existsSync(join(PAGE, b))).sort()) {
  const written = new Map((read(join(ZONES, `${book}.bin`)).sections || []).map((s) => [s.label, s.words]));
  for (const f of readdirSync(join(PAGE, book)).sort()) for (const v of Object.values(read(join(PAGE, book, f)).verses)) {
    const ws = written.get(v.l) || [];
    for (const e of v.e || []) for (const x of e.f || []) {
      if (!x.t || !x.t.p || x.t.w !== 1) continue;
      for (const [p, n, main] of verseParts(x.t)) { const id = main === 1 && plainNumber(n); if (!id) continue; const m = words[x.t.lg === "a" ? "a" : "h"]; if (!m.has(id)) m.set(id, new Map()); m.get(id).set(p.trim(), (m.get(id).get(p.trim()) || 0) + 1); }
      const w = ws[e.i]; if (!w || !w.k || !want.has(w.k)) continue;
      if (x.t.lg !== "a") hebrewPlaces[w.k] = (hebrewPlaces[w.k] || 0) + 1;
      const m = by[x.t.lg === "a" ? "aramaic" : "hebrew"], t = verseParts(x.t).map((p) => p[0]).join("/");
      if (!m.has(w.k)) m.set(w.k, new Map()); m.get(w.k).set(t, (m.get(w.k).get(t) || 0) + 1); places += 1;
    }
  }
}
const said = (m) => Object.fromEntries([...m].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([k, q]) => [k, [...q].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, MOST).map(([t]) => t)]));
const total = (q) => (q ? [...q.values()].reduce((a, b) => a + b, 0) : 0);
// (an Aramaic word: a number STEP marks Aramaic at more places than Hebrew)
const aramaicWords = Object.fromEntries([...words.a].filter(([n, q]) => total(q) > total(words.h.get(n))).sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(([n, q]) => [n, { places: total(q), reads: [...q].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, MOST).map(([t]) => t) }]));
const out = { rule: LANGUAGE_LEAD_RULE_ID, from: "data/place-answers-v1/page: STEPBible TAHOT, CC BY 4.0", places, aramaic: said(by.aramaic), hebrew: said(by.hebrew), hebrew_places: Object.fromEntries(Object.entries(hebrewPlaces).sort((a, b) => (a[0] < b[0] ? -1 : 1))), aramaic_words: aramaicWords };
const b = gzipSync(Buffer.from(JSON.stringify(out)), { level: 9 }); writeFileSync(OUT, b);
console.log(`${COUNTS_FILE}: ${places} places · ${Object.keys(out.aramaic).length} Aramaic keys, ${Object.keys(out.hebrew).length} Hebrew · ${Object.keys(aramaicWords).length} Aramaic words · ${b.length} bytes`);
