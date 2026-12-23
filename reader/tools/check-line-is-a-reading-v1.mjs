#!/usr/bin/env node
// RUN: tree
// GUARDS: line-rule-v1-a-line-under-a-word-is-a-reading-never-an-entry
// LEDGER: -
// no frame letter. A check reads the record and judges it; it is not the
// ledger for one.
//
// A LINE UNDER A WORD IS A READING, NEVER AN ENTRY (ship 45, 23 December
// 2026). Since the reissued store (relay v246) a row is its source's whole
// entry, and the oldest row of a key is often a page of Brown-Driver-Briggs:
// 16,718 characters under the letter bet, 45,591 the longest. The bake put it
// under the word, and held it again in the public domain's column, and the file
// every reader of Genesis fetches grew from 0.95 to 2.63 MB. The rule stands in
// tools/line-rule-v1.mjs and tools/gloss-store-v1.mjs (rule 8), and the page
// carries it under the same names. This reads the zones and the store and asks:
//
//   N1  the page and the store say one thing of every row of the store: what
//       it reads, and whether it is an entry, a definition or a list (the
//       page's functions lifted out of its own text, tools/page-reading-v1.mjs)
//   N2  a row of the UBS dictionary reads its meaning's glosses, each word
//       UBS's own, and no row reads our own respelling of it (`respelled`)
//   N3  every line of every zone (the table, and the two orders the store
//       defines) is a reading some gloss row gives, wherever a row of its key
//       that the zone reads is a gloss. A line a name leads is the name
//   N4  no license column holds an entry, whatever its key has
//
// The zones are those of data/zones, or of --zones <folder> (files named
// <book>.bin and <book>.commentary.bin), each read over the store as its own
// bake read it: at rest where the zone says so (emitted_from.rests_off).
//
// Run: node tools/check-line-is-a-reading-v1.mjs [--zones <folder>]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { openRouteStore, readingKey, factsOf } from "./gloss-store-v1.mjs";
import { isEntryRow, glossKeys, LINE_RULE_ID } from "./line-rule-v1.mjs";
import { pageReading } from "./page-reading-v1.mjs";

const K3 = join(dirname(fileURLToPath(import.meta.url)), "..");
const at = process.argv.indexOf("--zones");
const ZONES = at > 0 ? process.argv[at + 1] : join(K3, "data", "zones"), STORE = join(K3, "data", "route-store");
let bad = 0;
const check = (name, ok, say) => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${name}  ·  ${say}`); };
const first = (xs) => `${xs.slice(0, 3).join(" | ")}${xs.length > 3 ? ` | and ${xs.length - 3} more` : ""}`;
const nf = (n) => Number(n).toLocaleString("en-US");
if (!existsSync(join(STORE, "index.json")) || !existsSync(ZONES)) { console.log("SKIPPED — the store or the zones are not here"); process.exit(3); }
const whole = openRouteStore(STORE), rest = openRouteStore(STORE, { atRest: true, signLast: true });
console.log(`— ${LINE_RULE_ID} · store ${whole.index.store_version} —`);

// N1, N2: over every row
{
  let page = null, why = "";
  try { page = pageReading(readFileSync(join(K3, "zone.html"), "utf8"), whole.index); } catch (e) { why = e.message; }
  const parted = [], ours = []; let rows = 0, ubs = 0;
  for (const f of readdirSync(join(STORE, "shards")).filter((x) => x.endsWith(".bin"))) {
    for (const [k, list] of Object.entries(JSON.parse(gunzipSync(readFileSync(join(STORE, "shards", f))).toString("utf8")))) for (const row of list) {
      rows += 1;
      const mine = whole.readingsOf(row), facts = factsOf(row) || {};
      if (page && (JSON.stringify(page.readingsOfRow(row)) !== JSON.stringify(mine) || page.isEntryRow(row) !== isEntryRow(row))) parted.push(`${k} ${row[3]} rank ${row[0]}`);
      if (typeof facts.respelled === "string" && mine.includes(facts.respelled) && facts.respelled !== row[1]) ours.push(`${k} ${row[3]}: «${facts.respelled}» is our spelling`);
      if (Array.isArray(facts.ubs)) {
        ubs += 1;
        const glosses = facts.ubs.flatMap((x) => (x[1] || []).map((g) => String(g).replace(/\s+/gu, " ").trim())).filter((g) => g && g !== "NO DATA YET");
        // (what is left of the reading when UBS's own glosses are taken out of it is the commas that join them)
        const left = [...new Set(glosses)].sort((a, b) => b.length - a.length).reduce((t, g) => t.split(g).join(""), mine.join(", "));
        if (glosses.length ? !/^[,\s]*$/u.test(left) : !isEntryRow(row)) ours.push(`${k} ${row[3]} rank ${row[0]}: «${mine.join(" | ").slice(0, 60)}»`);
      }
    }
  }
  check("N1  the page and the store say one thing of every row: what it reads, and whether it is an entry", !!page && !parted.length, !page ? `the page's functions could not be read: ${why}` : parted.length ? `${nf(parted.length)} part: ${first(parted)}` : `${nf(rows)} rows`);
  check("N2  a row of the UBS dictionary reads its glosses, UBS's own words, and no row reads our own spelling", ubs > 0 && !ours.length, ours.length ? `${nf(ours.length)}: ${first(ours)}` : `${nf(ubs)} UBS rows`);
}

// N3, N4: over every zone
{
  const lines = [], columns = []; let asked = 0, only = 0, held = 0, zones = 0;
  for (const f of readdirSync(ZONES).filter((x) => /^[a-z0-9-]+(\.commentary)?\.bin$/u.test(x) && !x.startsWith("fixture-")).sort()) {   // (a fixture is served to no reader, and no round reads its line again)
    const z = JSON.parse(gunzipSync(readFileSync(join(ZONES, f))).toString("utf8"));
    if (!z.gloss) continue;
    zones += 1;
    const st = (z.emitted_from || {}).rests_off ? rest : whole, name = f.replace(/\.bin$/u, ""), names = z.gloss_names || {}, orders = z.gloss_orders || {};
    const cache = new Map();
    const glosses = (k) => { if (!cache.has(k)) cache.set(k, glossKeys((st.routesFor(k) || []).filter((r) => st.index.m_sources[r[3]]), st.readingsOf, readingKey)); return cache.get(k); };
    for (const [what, col] of [["the table", z.gloss], ["characters", orders.characters], ["corpus", orders.corpus]]) for (const [k, t] of Object.entries(col || {})) {
      if (what === "the table" && names[k] === t) continue;
      asked += 1;
      if (!glosses(k).size) { only += 1; continue; }
      if (!glosses(k).has(readingKey(t))) lines.push(`${name} ${k} (${what}): «${t.slice(0, 50)}», ${nf(t.length)} characters`);
    }
    for (const c of ["licence_pd", "licence_by", "licence_by_sa"]) for (const [k, t] of Object.entries(orders[c] || {})) { held += 1; if (!glosses(k).has(readingKey(t))) columns.push(`${name} ${k} (${c}): «${t.slice(0, 50)}», ${nf(t.length)} characters`); }
  }
  check("N3  every line is a reading a gloss row gives, wherever its key has one", zones > 0 && !lines.length, lines.length ? `${nf(lines.length)} of ${nf(asked)} lines are no gloss row's reading: ${first(lines)}` : `${nf(asked)} lines of ${zones} zones, ${nf(only)} of keys that have nothing but entries`);
  check("N4  no license column holds an entry", zones > 0 && !columns.length, columns.length ? `${nf(columns.length)} of ${nf(held)}: ${first(columns)}` : `${nf(held)} readings of the columns`);
}
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
