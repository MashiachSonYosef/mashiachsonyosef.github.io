// each store source: its rows, and how many carry the dictionary numbers the corpus lane laid on them (facts slot n)
import { readdirSync, readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
const K3 = process.argv[2];
const ix = JSON.parse(readFileSync(join(K3, "data/route-store/index.json"), "utf8"));
const by = {};
for (const f of readdirSync(join(K3, "data/route-store/shards"))) {
  const body = JSON.parse(gunzipSync(readFileSync(join(K3, "data/route-store/shards", f))).toString("utf8"));
  for (const rows of Object.values(body)) for (const r of rows) {
    const m = String(r[3]); const x = by[m] || (by[m] = { rows: 0, n: 0 });
    x.rows += 1; const facts = r[10]; if (facts && Array.isArray(facts.n) && facts.n.length) x.n += 1;
  }
}
for (const [m, x] of Object.entries(by).sort((a, b) => b[1].rows - a[1].rows)) {
  const s = ix.m_sources[m] || {};
  console.log(`${m.padEnd(8)} ${String(x.rows).padStart(7)} rows · ${String(Math.round(100 * x.n / x.rows)).padStart(3)}% numbered · ${s.key || ""} · ${(s.label || "").slice(0, 70)}`);
}
