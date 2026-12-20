#!/usr/bin/env node
// witnessed-whole-rule-v1.1 (RULE.md beside this file): v231's reissue, less the
// entries no open row stands on at rest, each removal justified in DEVIATIONS-v1.json.
// Every other byte of v231 is carried over unchanged.
//
// Usage: node remove-with-justification-v1.mjs --v231 <v231 run-1> --whole <v230 route-store> --out <dir>
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { openRouteStore } from "../../../../../../../reader/tools/gloss-store-v1.mjs";
import { readKinds } from "../../../../../../../reader/tools/dictionary-kinds-v1.mjs";

const arg = (f) => { const i = process.argv.indexOf(f); return i > 0 ? process.argv[i + 1] : null; };
const V231 = arg("--v231"), WHOLE = arg("--whole"), OUT = arg("--out");
for (const [f, v] of [["--v231", V231], ["--whole", WHOLE], ["--out", OUT]]) if (!v) { console.error(`missing ${f}`); process.exit(2); }
const RULE_ID = "witnessed-whole-rule-v1.1-an-entry-no-open-row-stands-on-is-removed-and-justified";
const RULING = { words: "if theyre errors go ahead. we justify bro. remove and justify.", by: "the owner", on: "2026-12-20" };
// the entries v231's own check named (letter v231, section 4), by book, column and key
const REMOVE = [
  ["psalms", "witnessed_entry_and_lists", "פחד"],
  ["psalms", "witnessed_entry_and_lists", "אילת"],
  ["proverbs", "witnessed_entry_and_lists", "אילת"],
];
const sha = (b) => createHash("sha256").update(b).digest("hex");
const kinds = readKinds(join(WHOLE, ".."));
const atRest = openRouteStore(WHOLE, { atRest: true, signLast: true });
const families = kinds.rec.families;
const familyOf = (key) => families.find((f) => (f.keys || []).includes(key)) || null;
const shutEntryOf = (fam) => (kinds.rec.rests_off || []).find((r) => (r.kinds || []).includes(fam.kind) || ((r.families || []).includes(fam.id) && !r.fact)) || null;

mkdirSync(OUT, { recursive: true });
const deviations = [];
const touched = new Map();
for (const [book, col, key] of REMOVE) {
  if (!touched.has(book)) touched.set(book, JSON.parse(gunzipSync(readFileSync(join(V231, `${book}.bin`))).toString("utf8")));
  const z = touched.get(book), c = z.columns[col];
  if (!(key in c.entries)) { console.error(`REFUSED: ${book} ${col} ${key} is not in v231`); process.exit(1); }
  const text = c.entries[key], credit = c.m_entries[key];
  const whole = atRest.carriersOf(atRest.routesWhole(key) || [], text);
  const open = atRest.carriersOf(atRest.routesFor(key) || [], text);
  if (open.length) { console.error(`REFUSED: ${book} ${col} ${key}: an open row gives «${text}»`); process.exit(1); }
  const sources = [...new Set(whole.map((r) => r[3]))].map((m) => {
    const s = atRest.index.m_sources[m], fam = familyOf(s.key), shut = fam ? shutEntryOf(fam) : null;
    return { m, label: s.label, family: fam ? fam.family : null, kind: fam ? fam.kind : null, rests_shut_by: shut ? { id: shut.id, say: shut.say, ruling: shut.ruling } : null, rows: whole.filter((r) => r[3] === m).map((r) => ({ rank: r[0], text: r[1] })) };
  });
  if (!sources.length || sources.some((s) => !s.rests_shut_by)) { console.error(`REFUSED: ${book} ${col} ${key}: a source giving it is not shut by a kind`); process.exit(1); }
  deviations.push({
    shipped: { book, column: col, key, text, credit },
    why_it_cannot_stand: `Over the whole rows of v230 (store ${atRest.index.store_version_whole_units}), no source that rests open on the 39 books gives «${text}» whole at ${key}. The only rows that do are of ${sources.map((s) => `${s.label} (${s.m})`).join(" and ")}, which the record of dictionary kinds rests shut on the 39 books (${sources.map((s) => `«${s.rests_shut_by.say}»`).join("; ")}). Before v230 this reading also stood on rows cut out of Strong's, which v230 made whole.`,
    sources_giving_it_whole: sources,
    the_rule_it_would_break: "The serving lane's projection (tools/regloss-zone.mjs) re-credits a witnessed reading at rest and never drops it: «a witnessed reading is re-credited at rest, never dropped». With no open row to re-credit it to, it stops on this entry.",
    what_happens_instead: "The key leaves this column. Under this ordering the word's readings are ranked as the base table ranks them, as at any key the column does not hold.",
    nothing_at_rest_changes: "The resting line is STEP's own words; this ordering applies only when the reader chooses it.",
    ruling: RULING,
  });
  delete c.entries[key]; delete c.m_entries[key];
  (c.removed_with_justification ||= []).push(key);
}
for (const [book, z] of touched) {
  for (const c of Object.values(z.columns)) {
    if (!c.removed_with_justification) continue;
    c.order_sha256 = sha(JSON.stringify(c.entries)); c.m_sha256 = sha(JSON.stringify(c.m_entries));
    c.amended_by = { rule: RULE_ID, deviations: "DEVIATIONS-v1.json" };
  }
}
const index = JSON.parse(readFileSync(join(V231, "index.json"), "utf8"));
for (const f of readdirSync(V231).sort()) {
  if (f.endsWith(".bin") && touched.has(f.slice(0, -4))) {
    const book = f.slice(0, -4), z = touched.get(book);
    const bytes = gzipSync(Buffer.from(JSON.stringify(z)), { level: 9 });
    writeFileSync(join(OUT, f), bytes);
    index.books[book].sha256 = sha(bytes);
    for (const [col, c] of Object.entries(z.columns)) if (c.removed_with_justification) Object.assign(index.books[book].columns[col], { order_sha256: c.order_sha256, m_sha256: c.m_sha256, reissued: Object.keys(c.entries).length, removed_with_justification: c.removed_with_justification });
  } else if (f.endsWith(".bin") || f === "changes-v1.jsonl.gz") copyFileSync(join(V231, f), join(OUT, f));
}
index.amended = { rule: RULE_ID, ruling: RULING, removed_with_justification: REMOVE.map(([book, column, key]) => ({ book, column, key })), deviations: "DEVIATIONS-v1.json", v231_index_sha256: sha(readFileSync(join(V231, "index.json"))) };
writeFileSync(join(OUT, "index.json"), JSON.stringify(index, null, 1) + "\n");
writeFileSync(join(OUT, "DEVIATIONS-v1.json"), JSON.stringify({ rule: RULE_ID, ruling: RULING, removed: deviations }, null, 1) + "\n");
console.log(`removed ${deviations.length}: ${deviations.map((d) => `${d.shipped.book} ${d.shipped.key} «${d.shipped.text}» (${d.sources_giving_it_whole.map((s) => s.m).join(",")})`).join("; ")}`);
