#!/usr/bin/env node
// GUARDS: witnessed-order-bake-rule-v3-every-entry-by-the-row-it-names-the-credit-the-lanes-the-second-readings-the-stores-at-rest-and-an-entry-whose-row-prints-only-strongs-signed-renderings-is-refused-where-the-pool-holds-a-plain-one
// LEDGER: M R
// THE WITNESSED ORDERS' SHIPPED INPUT, KEPT BY THE ROWS IT NAMES (tools/witnessed-orders-v1.mjs says the shape).
//
// Reads the corpus lane's folder of one relay (index.json and one gzipped JSON a book, as v249 shipped them) and the
// store those orders name, and writes the tree's copy: each entry by its row. It refuses a book whose file is not the
// sha256 the lane's index gives, a column whose entries or credits are not the sums its own head gives, an entry whose
// row does not stand in the store by rank, M and hash or whose text is not that row's, and any column that does not
// come back, read over the store again, as the lane wrote it, letter for letter. The lane's own rule rides beside them.
//
// Run: node tools/import-witnessed-orders-v1.mjs --dir <the lane's folder> --relay v249 [--store data/route-store] [--out <dir>] --stamp YYYY-MM-DD
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { openRouteStore } from "./gloss-store-v1.mjs";
import { WITNESSED_DIR, WITNESSED_COLUMNS, sha256, slimOf, openShipped } from "./witnessed-orders-v1.mjs";

const RULE = "witnessed-order-bake-rule-v3-every-entry-by-the-row-it-names-the-credit-the-lanes-the-second-readings-the-stores-at-rest-and-an-entry-whose-row-prints-only-strongs-signed-renderings-is-refused-where-the-pool-holds-a-plain-one";
const arg = (f, d = null) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : d; };
const DIR = arg("--dir"), RELAY = arg("--relay"), STORE = arg("--store", "data/route-store"), OUT = arg("--out", WITNESSED_DIR), STAMP = arg("--stamp");
if (!DIR || !RELAY || !STAMP) { console.error("usage: --dir <the lane's folder> --relay <vNNN> --stamp YYYY-MM-DD [--store data/route-store] [--out <dir>]"); process.exit(2); }
const refuse = (msg) => { console.log(`REFUSED — ${msg}`); process.exit(1); };
const store = openRouteStore(STORE), theirsBytes = readFileSync(join(DIR, "index.json")), theirs = JSON.parse(theirsBytes.toString("utf8"));
mkdirSync(OUT, { recursive: true });
const books = {}, standing = new Set(); let entries = 0;
for (const [book, b] of Object.entries(theirs.books)) {
  const raw = readFileSync(join(DIR, b.file));
  if (sha256(raw) !== b.sha256) refuse(`${b.file} is ${sha256(raw).slice(0, 12)}…, the lane's index says ${String(b.sha256).slice(0, 12)}…`);
  const z = JSON.parse(gunzipSync(raw).toString("utf8")), { columns, ...head } = z, out = { ...head, columns: {} }, ix = {};
  if (z.book !== book) refuse(`${b.file} is ${z.book}'s`);
  for (const [o] of WITNESSED_COLUMNS) {
    const { entries: E, m_entries: ME, ...h } = columns[o];
    if (sha256(JSON.stringify(E)) !== h.order_sha256 || sha256(JSON.stringify(ME)) !== h.m_sha256) refuse(`${book} ${o}: the entries or the credits are not the sums the column's head gives`);
    if (Object.keys(E).join("\n") !== Object.keys(ME).join("\n")) refuse(`${book} ${o}: the entries and the credits are not of the same keys`);
    // a column can name the store it was first made over and stand on this one (relay v253 moved the years of 112 rows and no
    // row's place): it is taken where every entry reads over this store as the lane wrote it, which openShipped asks below
    const earlier = h.store_version_rows_and_years !== store.index.store_version; if (earlier) standing.add(book);
    out.columns[o] = { ...h, ...(earlier ? { read_back_over: store.index.store_version } : {}), rows: Object.fromEntries(Object.entries(ME).map(([k, M]) => [k, slimOf(M)])) };
    ix[o] = { order_sha256: h.order_sha256, m_sha256: h.m_sha256, entries: Object.keys(E).length }; entries += Object.keys(E).length;
  }
  const bytes = gzipSync(Buffer.from(JSON.stringify(out)), { level: 9 });
  writeFileSync(join(OUT, `${book}.bin`), bytes);
  try { openShipped(OUT, book, store); } catch (e) { refuse(String((e && e.message) || e)); }
  books[book] = { file: `${book}.bin`, sha256: sha256(bytes), shipped: { file: b.file, sha256: b.sha256 }, columns: ix };
}
const ruleText = readFileSync(join(DIR, "RULE.md")); writeFileSync(join(OUT, "RULE.md"), ruleText);
writeFileSync(join(OUT, "index.json"), JSON.stringify({
  schema_version: "WITNESSED_ORDERS_BY_ROWS_INDEX_V1", rule: RULE, imported_on: STAMP, imported_by: "tools/import-witnessed-orders-v1.mjs",
  what: "the corpus lane's witnessed orders as shipped, each entry and each second reading by the row it names ([rank, M, the first 16 hex of the sha256 of the row's text]) and the sources that say its words; read over the store named here, each column is the lane's own, by its two sums",
  relay: RELAY, version: theirs.version, their_rule: theirs.rule, their_rule_file: { file: "RULE.md", sha256: sha256(ruleText) }, their_index_sha256: sha256(theirsBytes), store: store.index.store_version,
  counts: { books: Object.keys(books).length, columns: Object.keys(books).length * WITNESSED_COLUMNS.length, entries }, books,
}, null, 1));
console.log(`imported ${Object.keys(books).length} books · ${entries.toLocaleString("en-US")} entries by their rows, every column read back as the lane wrote it${standing.size ? `, ${standing.size} books named over the store before and read back over this one` : ""} · store ${store.index.store_version} · ${OUT}`);
