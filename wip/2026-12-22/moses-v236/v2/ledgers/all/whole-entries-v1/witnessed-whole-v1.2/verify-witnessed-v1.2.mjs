#!/usr/bin/env node
// A second road over the witnessed orders of relay v236: what stood still, what every value
// stands on in the new store, and whether an open row gives it at rest.
// Usage: node verify-witnessed-v1.2.mjs --reader <reader> --orders <v231.1> --new <built> --was <store> --now <store> --out <file>
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
const arg = (f) => process.argv[process.argv.indexOf(f) + 1];
const { openRouteStore } = await import(pathToFileURL(resolve(arg("--reader"), "tools/gloss-store-v1.mjs")).href);
const open = (d) => { const m = new Map(); for (const f of readdirSync(join(d, "shards"))) if (f.endsWith(".bin")) for (const [k, r] of Object.entries(JSON.parse(gunzipSync(readFileSync(join(d, "shards", f)))))) m.set(k, r); return m; };
const rows = open(arg("--now")), sources = JSON.parse(readFileSync(join(arg("--now"), "index.json"))).m_sources;
const rest = openRouteStore(arg("--now"), { atRest: true }), restWas = openRouteStore(arg("--was"), { atRest: true });
const z = (d, f) => JSON.parse(gunzipSync(readFileSync(join(d, f)))), sha = (s) => createHash("sha256").update(s).digest("hex");
const gives = (s, k, t) => s.carriersOf(s.routesFor(k) || [], t).length > 0;
const idx = JSON.parse(readFileSync(join(arg("--new"), "index.json"))), out = {}, bad = [];
for (const f of readdirSync(arg("--orders")).filter((x) => x.endsWith(".bin")).sort()) {
  const a = z(arg("--orders"), f), b = z(arg("--new"), f), book = f.slice(0, -4);
  if (idx.books[book].sha256 !== sha(readFileSync(join(arg("--new"), f)))) bad.push([book, "the index names other bytes"]);
  for (const [col, C] of Object.entries(b.columns)) {
    const A = a.columns[col], t = (out[col] ||= { entries: 0, same_value_and_credit: 0, value_moved: 0, value_is_a_bdb_rows_whole_text: 0, at_rest_an_open_row_gives_it: 0, at_rest_was: 0, no_row_gives_it: 0, longest: 0 });
    if (JSON.stringify(Object.keys(A.entries)) !== JSON.stringify(Object.keys(C.entries))) bad.push([book, col, "the keys moved"]);
    if (C.order_sha256 !== sha(JSON.stringify(C.entries)) || C.m_sha256 !== sha(JSON.stringify(C.m_entries))) bad.push([book, col, "a sha256 is not its bytes'"]);
    for (const [k, v] of Object.entries(C.entries)) {
      t.entries++; t.longest = Math.max(t.longest, v.length);
      const m = C.m_entries[k], m0 = A.m_entries[k], here = rows.get(k) || [], touched = [m0?.by, m0?.alt?.by].flat().some((x) => x === "M5" || x === "M46");
      if (v === A.entries[k] && JSON.stringify(m) === JSON.stringify(m0)) t.same_value_and_credit++; else if (!touched) bad.push([book, col, k, "moved, and BDB was not on it"]);
      if (v !== A.entries[k]) { t.value_moved++; if (!here.some((r) => (r[3] === "M5" || r[3] === "M46") && r[1] === v)) bad.push([book, col, k, "moved to no BDB row's text"]); else t.value_is_a_bdb_rows_whole_text++; }
      if (touched && !(m.by || []).some((x) => sources[x].label === m.m)) bad.push([book, col, k, "credited to none of its carriers"]);
      if (touched) for (const x of m.by) if (!here.some((r) => r[3] === x)) bad.push([book, col, k, x, "a carrier with no row here"]);
      if (!gives(rest, k, v)) { if (touched) (t.touched_not_at_rest = (t.touched_not_at_rest || 0) + 1); } else t.at_rest_an_open_row_gives_it++;
      if (gives(restWas, k, A.entries[k])) t.at_rest_was++;
      if (!here.some((r) => rest.carriersOf([r], v).length)) t.no_row_gives_it++;
    }
  }
}
const r = { what: "the witnessed orders of relay v236 read a second way", wrong: bad.length, first: bad.slice(0, 20), columns: out };
writeFileSync(arg("--out"), JSON.stringify(r, null, 1) + "\n"); console.log(JSON.stringify(r, null, 1)); process.exit(bad.length ? 1 : 0);
