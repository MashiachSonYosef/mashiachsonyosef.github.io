#!/usr/bin/env node
// whole-units-rule-v1, road B: the count by the page's own rule.
//
// Road A (rebuild-whole-units-v1.py) decides each row from the build's three
// cutting roads and each dictionary's own unit, reading the raw rows in
// Python. This road shares none of that code. It opens the served store with
// the page's own reader (tools/gloss-store-v1.mjs: readingsOf is the function
// every line and every card pill is printed by), takes every pill each row
// prints today, and asks the rebuilt store whether that pill is one of the
// units the same source holds at the same key, byte for byte. A row is
// counted smaller when one of its pills is not. A row that prints nothing
// (a note, or no pill) is counted apart.
//
// Usage: node count-by-the-page-v1.mjs --served reader/data/route-store
//          --whole <dir>/route-store --rows <dir>/rows-v1.jsonl.gz --out <file>
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { openRouteStore, senseOpened, routePrinted } from "../../../../../../../reader/tools/gloss-store-v1.mjs";

const arg = (f) => { const i = process.argv.indexOf(f); return i > 0 ? process.argv[i + 1] : null; };
const served = arg("--served"), whole = arg("--whole"), rowsA = arg("--rows"), out = arg("--out");
const store = openRouteStore(served);
const wstore = openRouteStore(whole);
const ms = store.index.m_sources;
const fam = (m) => (ms[m] && (ms[m].ledger || ms[m].key)) || "?";

const counts = {};
const disagree = {};
const c = (f) => (counts[f] ||= { rows: 0, smaller: 0, whole: 0, prints_nothing: 0, pills: 0, pills_smaller: 0 });
// road A's verdict per row, in the same order as the store's own (shard, key, row)
const A = gunzipSync(readFileSync(rowsA)).toString("utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
let ai = 0;
for (const name of readdirSync(join(served, "shards")).sort()) {
  const body = JSON.parse(gunzipSync(readFileSync(join(served, "shards", name))).toString("utf8"));
  const wbody = JSON.parse(gunzipSync(readFileSync(join(whole, "shards", name))).toString("utf8"));
  for (const k of Object.keys(body)) {
    const units = new Map();
    for (const r of wbody[k] || []) { const s = units.get(r[3]) || new Set(); s.add(String(r[1])); s.add(routePrinted(r).trim()); const rp = wstore.readingsOf(r); if (rp.length === 1) s.add(rp[0]); units.set(r[3], s); }
    for (const r of body[k]) {
      const f = fam(r[3]); const x = c(f); x.rows++;
      const a = A[ai++];
      if (!a || a[0] !== k || a[1] !== r[3] || a[2] !== r[0]) throw new Error(`road A's rows are not in the store's order at ${k} ${r[3]} ${r[0]}`);
      const pills = store.readingsOf(r);
      let verdict;
      if (!pills.length) { x.prints_nothing++; verdict = senseOpened(r) ? "note" : "hidden"; }
      else {
        const mine = units.get(r[3]) || new Set();
        const small = pills.filter((p) => !mine.has(p));
        x.pills += pills.length; x.pills_smaller += small.length;
        if (small.length) { x.smaller++; verdict = "smaller"; } else { x.whole++; verdict = "whole"; }
      }
      const av = a[3] === "unplaced" ? "whole" : a[3];
      if (av !== verdict) {
        const d = (disagree[f] ||= { count: 0, by_pair: {}, first: [] });
        d.count++; const pair = `A ${a[3]} / B ${verdict}`; d.by_pair[pair] = (d.by_pair[pair] || 0) + 1;
        if (d.first.length < 12) d.first.push({ key: k, m: r[3], rank: r[0], pills, a: a[3], a_why: a[4], b: verdict, units_of_the_source_here: [...(units.get(r[3]) || [])].slice(0, 8) });
      }
    }
  }
}
if (ai !== A.length) throw new Error(`road A holds ${A.length} rows and the store ${ai}`);
const tot = {}; for (const v of Object.values(counts)) for (const [kk, n] of Object.entries(v)) tot[kk] = (tot[kk] || 0) + n;
const sorted = (o) => Object.fromEntries(Object.entries(o).sort(([p], [q]) => (p < q ? -1 : p > q ? 1 : 0)));
const res = { rule_id: "whole-units-rule-v1-every-dictionary-by-its-own-units-never-smaller", road: "B: the page's own readingsOf over the served store, each pill asked of the rebuilt store's units of the same source at the same key (as stored, and as the page prints them, its made spaces closed)", totals: tot, by_dictionary: sorted(counts), disagreements_with_road_a: sorted(disagree) };
const body = JSON.stringify(res, null, 1) + "\n";
writeFileSync(out, body);
console.log(JSON.stringify(tot), "disagreements:", Object.values(disagree).reduce((s, d) => s + d.count, 0), "sha256", createHash("sha256").update(body).digest("hex").slice(0, 16));
