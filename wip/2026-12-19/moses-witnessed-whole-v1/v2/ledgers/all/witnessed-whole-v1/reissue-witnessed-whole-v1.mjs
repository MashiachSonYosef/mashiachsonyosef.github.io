#!/usr/bin/env node
// witnessed-whole-rule-v1 (RULE.md beside this file): the corpus lane's witnessed
// orders (orders-witnessed-v2.7) reissued over the whole rows of v230. Each shipped
// entry keeps the row the lane chose; its value becomes that row whole, and its
// credit is built from that row as the serving lane builds one.
//
// Usage: node reissue-witnessed-whole-v1.mjs --shipped reader/data/witnessed-orders-v2.7
//          --served reader/data/route-store --whole <v230 run-1>/route-store --out <dir>
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { openRouteStore, routePrinted } from "../../../../../../../reader/tools/gloss-store-v1.mjs";
import { glossCarriers } from "../../../../../../../reader/tools/gloss-m-v1.mjs";

const RULE_ID = "witnessed-whole-rule-v1-each-shipped-reading-carried-to-the-whole-row-the-lane-chose";
const arg = (f) => { const i = process.argv.indexOf(f); return i > 0 ? process.argv[i + 1] : null; };
const SHIPPED = arg("--shipped"), SERVED = arg("--served"), WHOLE = arg("--whole"), OUT = arg("--out");
for (const [f, v] of [["--shipped", SHIPPED], ["--served", SERVED], ["--whole", WHOLE], ["--out", OUT]]) if (!v) { console.error(`missing ${f}`); process.exit(2); }
const old = openRouteStore(SERVED);
const now = openRouteStore(WHOLE);
const sha = (b) => createHash("sha256").update(b).digest("hex");
const WS = (t) => String(t).replace(/\s+/gu, "");
const declarations = JSON.parse(readFileSync(new URL("../../../../../../../reader/tools/declarations-v1.json", import.meta.url), "utf8")).export_postures;
const lic = (p) => (p ? ((declarations[p] || {}).name || p) : "License unrecorded");

mkdirSync(OUT, { recursive: true });
const shippedIndex = JSON.parse(readFileSync(join(SHIPPED, "index.json"), "utf8"));
const books = readdirSync(SHIPPED).filter((f) => f.endsWith(".bin")).map((f) => f.slice(0, -4)).sort();
const counts = {}; const ledger = []; const outIndex = { schema_version: "WITNESSED_ORDERS_SHIPPED_INDEX_V1", rule: RULE_ID, version: "whole-v1", built_from: { shipped: { dir: SHIPPED, version: shippedIndex.version, build: shippedIndex.build, manifest: shippedIndex.manifest }, served_store: old.index.store_version, whole_store: now.index.store_version_whole_units || null }, books: {} };
const tally = (col, what) => { const c = (counts[col] ||= { shipped: 0, unchanged: 0, made_whole: 0, dropped: 0, dropped_why: {}, credit_changed: 0 }); c[what] = (c[what] || 0) + 1; return c; };

for (const book of books) {
  const shipped = JSON.parse(gunzipSync(readFileSync(join(SHIPPED, `${book}.bin`))).toString("utf8"));
  const out = { schema_version: shipped.schema_version, rule: RULE_ID, book, taken_from: `v231 witnessed-whole-v1, reissued from ${shipped.taken_from}`, reissued_on: "2026-12-19", columns: {} };
  outIndex.books[book] = { file: `${book}.bin`, columns: {} };
  for (const [col, c] of Object.entries(shipped.columns)) {
    const entries = {}, mEntries = {};
    for (const [k, text] of Object.entries(c.entries || {})) {
      const M = (c.m_entries || {})[k];
      const C = tally(col, "shipped");
      const drop = (why) => { C.dropped += 1; C.shipped -= 0; C.dropped_why[why] = (C.dropped_why[why] || 0) + 1; ledger.push({ book, col, key: k, shipped: text, result: "dropped", why }); };
      const ids = M && Array.isArray(M.by) ? M.by : M && M.m ? old.mIdsOfLabel(M.m) : null;
      const chosen = typeof text === "string" && text ? old.rowOfText(k, text, ids) : null;
      if (!chosen) { drop("no served row accounts for the shipped text"); continue; }
      const holds = (r) => {
        const t = routePrinted(r), want = String(text).trim();
        if (t === text || String(r[1]) === text) return 0;
        if (t.split(/[;,]/u).map((x) => x.trim()).includes(want) || t.split(/[;,]/u).map((x) => x.trim().replace(/\.$/u, "")).includes(want.replace(/\.$/u, ""))) return 1;
        // whole words, spaces aside: no letter or digit touching the text on either side
        const flat = WS(t), w = WS(want); let at = flat.indexOf(w);
        while (at >= 0) {
          const before = at > 0 ? flat[at - 1] : "", after = flat[at + w.length] || "";
          if (!/[\p{L}\p{N}]/u.test(before) && !/[\p{L}\p{N}]/u.test(after)) return r[0] === chosen[0] ? 2 : 3;
          at = flat.indexOf(w, at + 1);
        }
        return null;
      };
      const mine = (now.routesFor(k) || []).filter((r) => r[3] === chosen[3]).map((r, i) => ({ r, i, s: holds(r) })).filter((x) => x.s !== null);
      mine.sort((a, b) => a.s - b.s || a.i - b.i);
      const pick = mine.length ? mine[0].r : null;
      if (!pick) { drop("the chosen row has no whole row in the v230 store that holds its text"); continue; }
      const value = String(pick[1]);
      if (value === text) { entries[k] = text; mEntries[k] = M; C.unchanged += 1; continue; }  // the lane's row was whole: its own value and credit stand
      const src = now.index.m_sources[pick[3]];
      const yr = Number.parseInt(pick[4], 10);
      const car = glossCarriers(now, k, routePrinted(pick));
      const credit = { lic: lic(src.licensePosture), m: src.label || "", y: src.sourceYear || "", ...(Number.isInteger(yr) ? { wy: String(yr) } : {}), by: car ? car.by : [pick[3]], ...(car && car.alt ? { alt: car.alt } : {}), built_from_row: true };
      entries[k] = value; mEntries[k] = credit;
      const changed = value !== text;
      if (changed) C.made_whole += 1; else C.unchanged += 1;
      if (!M || M.m !== credit.m || JSON.stringify([...(M.by || [])].sort()) !== JSON.stringify(credit.by)) C.credit_changed += 1;
      if (changed) ledger.push({ book, col, key: k, shipped: text, result: "made_whole", value, m: pick[3], field: pick[11] ?? null });
    }
    const orderBody = JSON.stringify(entries), mBody = JSON.stringify(mEntries);
    out.columns[col] = { order_file: c.order_file.replace("-v2.7-", "-whole-v1-"), order_sha256: sha(orderBody), m_file: c.m_file.replace("-v2.7-", "-whole-v1-"), m_sha256: sha(mBody), version: "whole-v1", build: "moses-witnessed-whole-v1", reissued_from: { version: c.version, build: c.build, order_sha256: c.order_sha256, m_sha256: c.m_sha256 }, store_version_rows_and_years: now.index.store_version_whole_units || null, values_are: c.values_are, m_rule: "witnessed-whole-rule-v1 §3: built from the row the lane chose, made whole (v230), as tools/gloss-m-v1.mjs builds a credit; marked built_from_row", entries, m_entries: mEntries };
    outIndex.books[book].columns[col] = { order_sha256: out.columns[col].order_sha256, m_sha256: out.columns[col].m_sha256, shipped: Object.keys(c.entries || {}).length, reissued: Object.keys(entries).length };
  }
  const bytes = gzipSync(Buffer.from(JSON.stringify(out)), { level: 9 });
  writeFileSync(join(OUT, `${book}.bin`), bytes);
  outIndex.books[book].sha256 = sha(bytes);
}
outIndex.counts = counts;
writeFileSync(join(OUT, "index.json"), JSON.stringify(outIndex, null, 1) + "\n");
writeFileSync(join(OUT, "changes-v1.jsonl.gz"), gzipSync(Buffer.from(ledger.map((x) => JSON.stringify(x)).join("\n") + "\n"), { level: 9 }));
console.log(JSON.stringify(counts));
