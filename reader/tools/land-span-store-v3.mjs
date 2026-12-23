#!/usr/bin/env node
// LEDGER: COMPspan D
// the corpus lane's span store v3, copied: the records (D) that stand on each
// stretch of words a dictionary files as one thing (COMPspan). No record, no
// place and no text is made or moved here.
//
// THE SPAN STORE IS COPIED, NOT BAKED (relay v250, 22 December 2026: «Copy the
// files, do not bake them»). v3 brings its records whole, so
// tools/bake-span-store-v2.mjs, which looked each text up in the dictionary
// records, has nothing left to look up and is not run on it. The 39 book files
// are written byte for byte as the lane wrote them; its index keeps every field
// of the lane's, and after them the page's own two records, which the lane's
// index does not carry (its was_index names them):
//
//   ledgers       the divisions the page's ledgers wrote on the rows that are
//                 not whole (the sources outside the twelve dictionaries),
//                 which the lane carried as served, counted again here
//   source_years  the years list, whose sources' rows already carry its years
//
// span_grade is written after this, by tools/apply-span-grade-v1.mjs, with held
// on each place: this tool writes neither.
//
// REFUSED, each in words and with nothing written:
//   - a file that is not the bytes the pin names (data/span-store-pin-v1.json),
//     or a book file whose sha256 the lane's own index does not name;
//   - a record or a place of the store served now that v3 neither holds nor
//     folds: a row_id is held where it stands, or named in the folded of one
//     record, under the same key;
//   - a record of a source outside the twelve that is not the served one letter
//     for letter, its rank (slot 0) and nothing else aside;
//   - a whole record (one with units) that carries a mark at slot 7, 8 or 9.
//
// Run once, when its input arrives (as every tool that changes the store is),
// and again only over the same input: a second run writes the same bytes, so
// run tools/apply-span-grade-v1.mjs after it every time.
//
// Run: node tools/land-span-store-v3.mjs --from <the ship's span-whole-v3 folder> [--on <moment>] [--dry]
//        [--span-store data/span-store] [--pin data/span-store-pin-v1.json]
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { givenMoment, momentOf } from "./step-moment-v1.mjs";

const HERE = dirname(fileURLToPath(import.meta.url)), K3 = join(HERE, "..");
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const FROM = arg("from", ""), DRY = process.argv.includes("--dry");
const SPAN = arg("span-store", join(K3, "data", "span-store")), PIN = arg("pin", join(K3, "data", "span-store-pin-v1.json"));
const TOOL = "tools/land-span-store-v3.mjs";
if (!FROM || !existsSync(join(FROM, "span-store-v3", "index.json"))) { console.error("usage: --from <the folder that holds span-store-v3/>"); process.exit(2); }
let GIVEN = null; try { GIVEN = givenMoment(); } catch (e) { console.error(`land-span-store-v3: ${e.message}`); process.exit(2); }
const sha = (b) => createHash("sha256").update(b).digest("hex"), n = (x) => Number(x).toLocaleString("en-US");
const faults = []; const fault = (s) => { faults.push(s); if (faults.length < 12) console.log(`FAIL  ${s}`); };
const done = () => { if (faults.length) { console.log(`\nland-span-store-v3: ${n(faults.length)} fault(s); nothing written`); process.exit(1); } };

const pin = JSON.parse(readFileSync(PIN, "utf8")), IN = join(FROM, "span-store-v3");
const bytes = new Map();
for (const [f, p] of Object.entries(pin.files)) { const path = join(IN, f); if (!existsSync(path)) { fault(`${f} is not in ${IN}`); continue; } const b = readFileSync(path); if (b.length !== p.bytes || sha(b) !== p.sha256) fault(`${f} is not the bytes the pin names`); bytes.set(f, b); }
for (const f of readdirSync(IN)) if (!pin.files[f]) fault(`${f} stands in ${IN} and the pin does not name it`);
done();
const lane = JSON.parse(bytes.get("index.json").toString("utf8")); const books = [...bytes.keys()].filter((f) => f !== "index.json").sort();
for (const f of books) { const b = lane.books[f.replace(/\.json$/u, "")]; if (!b || b.sha256 !== sha(bytes.get(f)) || b.bytes !== bytes.get(f).length) fault(`${f}: the lane's own index names other bytes`); }

// ---- what stands now against what lands ------------------------------------------------------------
const TWELVE = new Set(pin.the_twelve);
const c = { rows: 0, whole: 0, dividing: 0, part: 0, none: 0, stood: 0, folded: new Set(), places: 0, places_new: 0 }; const ids = new Set();
for (const f of books) {
  const now = existsSync(join(SPAN, f)) ? JSON.parse(readFileSync(join(SPAN, f), "utf8")) : null, next = JSON.parse(bytes.get(f).toString("utf8"));
  const at = (p) => `${p.ref}|${p.first}|${p.last}|${p.key}`;
  const placed = new Set(next.placesList.map(at)); c.places += placed.size;
  for (const p of (now && now.placesList) || []) if (!placed.has(at(p))) fault(`${f}: the place ${at(p)} is lost`);
  if (now) { const had = new Set(now.placesList.map(at)); for (const p of placed) if (!had.has(p)) c.places_new += 1; }
  for (const [k, rs] of Object.entries(next.keys)) {
    const byId = new Map(rs.map((r) => [r.row_id, r])), foldedIn = new Map(); for (const r of rs) for (const id of r.folded || []) { if (foldedIn.has(id)) fault(`${f} ${k}: ${id} is folded into two records`); foldedIn.set(id, r.row_id); c.folded.add(id); }
    for (const r of rs) {
      c.rows += 1; ids.add(r.row_id); const s = r.slots;
      if (Array.isArray(r.units)) { c.whole += 1; if (!TWELVE.has(s[3]) || s[7] || s[8] || s[9] || !s[10] || s.length > 12) fault(`${f} ${k} ${r.row_id}: a whole record of ${s[3]} with a mark, no facts or another shape`); }
      else if (TWELVE.has(s[3])) fault(`${f} ${k} ${r.row_id}: a record of ${s[3]} that names no unit`);
      if (Array.isArray(s[7]) && s[7].length) c.dividing += 1; if (Array.isArray(s[8])) { if (s[8].length) c.part += 1; else c.none += 1; }
    }
    for (const r of (now && now.keys[k]) || []) {
      const stands = byId.get(r.row_id);
      if (!stands && !foldedIn.has(r.row_id)) { fault(`${f} ${k}: the record ${r.row_id} (${r.slots[3]}) neither stands nor is folded`); continue; }
      if (stands) c.stood += 1;
      if (!Array.isArray(r.units) && !TWELVE.has(r.slots[3])) { const bare = (x) => JSON.stringify({ ...x, slots: x.slots.slice(1) }); if (bare(r) !== bare(stands)) fault(`${f} ${k}: the record ${r.row_id} of ${r.slots[3]}, outside the twelve, is not the served one`); }
    }
  }
}
const cn = lane.counts; if (cn.places !== c.places || cn.records !== ids.size) fault(`the lane counts ${cn.places} places and ${cn.records} records; the files hold ${c.places} and ${ids.size}`);
done();

// ---- the index: the lane's, then the page's own records ----------------------------------------------
const rix = JSON.parse(readFileSync(join(K3, "data", "route-store", "index.json"), "utf8"));
const had = existsSync(join(SPAN, "index.json")) ? JSON.parse(readFileSync(join(SPAN, "index.json"), "utf8")) : {}; const on = momentOf(GIVEN);
const index = { ...lane,
  landed: { on, by: TOOL, relay: pin.relay, pin: "data/span-store-pin-v1.json", what: "the lane's book files byte for byte (each place's held, the page's own, is written after by tools/apply-span-grade-v1.mjs); this index is the lane's with the page's records after it" },
  ledgers: { rule_id: (rix.ledgers || {}).rule_id || (had.ledgers || {}).rule_id, applied_on: (had.ledgers || {}).applied_on, applied_by: (had.ledgers || {}).applied_by, recounted_on: on, recounted_by: TOOL,
    what: "a record that names its units is its source's own unit, whole, and carries no division slot; a record of the other sources carries the page's slots as its ledger gives them: slots[7] the marks it divides at, slots[8] the texts it prints ([] for no pill)",
    counts: { books: books.length, rows: c.rows, rows_whole: c.whole, rows_dividing: c.dividing, rows_printing_a_part: c.part, rows_no_pill: c.none } },
  ...(had.source_years ? { source_years: had.source_years } : {}) };
console.log(`span store v3 · relay ${pin.relay} · ${books.length} books · ${n(c.places)} places (${n(c.places_new)} new) · ${n(ids.size)} records, ${n(c.rows)} rows under keys (${n(c.whole)} whole, ${n(c.dividing)} dividing, ${n(c.part)} printing a part) · ${n(c.folded.size)} old records folded, each named once · nothing lost`);
if (DRY) { console.log("--dry: nothing written"); process.exit(0); }
for (const f of books) writeFileSync(join(SPAN, f), bytes.get(f));
writeFileSync(join(SPAN, "index.json"), JSON.stringify(index, null, 1));
console.log(`written: ${books.length} book files and the index. Run next: node tools/apply-span-grade-v1.mjs`);
