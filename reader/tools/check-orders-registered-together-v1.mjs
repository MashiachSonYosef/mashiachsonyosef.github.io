#!/usr/bin/env node
// RUN: tree
// GUARDS: orders-registered-together-rule-v1-a-reading-column-and-its-credit-column-are-one-registration
//
// AN ORDER'S READINGS AND THEIR CREDIT ARE REGISTERED TOGETHER. A zone's
// gloss_orders[o] (key -> the reading that leads under order o) and its
// gloss_m_orders[o] (key -> that reading's M) are one thing: a reading with
// no credit draws no chip, and the page then prints an unattributed line;
// a credit with no reading is a chip on nothing. The corpus lane's rule
// (v11/v15): "register both together".
//
//   O1  every reading column has a credit column of the same name
//   O2  every key of a reading column has its credit, and no credit stands
//       on a key the column does not read
//   O3  every credit carries a licence and a name
//   O4  a book whose receipt says it was baked with the witnessed orders has
//       its orders sidecar beside it (tools/zone-orders-v1.mjs), at the bytes
//       the zone names; the sidecar is of this book and of the store the
//       zone's line was read from; and each order holds the readings the zone
//       counts for it, a key once, on a line or by its row, never both
//
// Since ship 45 (23 December 2026) the witnessed columns ride in that
// sidecar, so O1 to O3 read a zone's columns and its sidecar's as one
// registration, as the page lays them.
//
// Off disk, every zone on the shelf. Run: node tools/check-orders-registered-together-v1.mjs [--zones data/zones]
import { readFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { isSidecar } from "./zones-on-disk-v1.mjs";
import { openOrders, ORDERS_SUFFIX } from "./zone-orders-v1.mjs";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const ZONES = arg("zones", "data/zones");
const bins = readdirSync(ZONES).filter((f) => f.endsWith(".bin") && !f.startsWith("fixture-") && !isSidecar(f)).sort();
if (!bins.length) { console.log("SKIPPED — no zones on this disk"); process.exit(3); }

const o1 = [], o2 = [], o3 = [], o4 = [];
const index = JSON.parse(readFileSync("data/route-store/index.json", "utf8"));
let sidecars = 0, rows = 0;
let withOrders = 0, columns = 0, keys = 0;
for (const f of bins) {
  let z;
  try { z = JSON.parse(gunzipSync(readFileSync(`${ZONES}/${f}`)).toString("utf8")); } catch { continue; }
  const said = (z.emitted_from || {}).orders_sidecar || null, receipt = (z.emitted_from || {}).witnessed_order || null;
  const side = openOrders(`${ZONES}/${f}`, index), slug = f.replace(/\.bin$/u, "");
  if (receipt && !said) o4.push(`${f}: baked with the witnessed orders, and names no sidecar`);
  if (said && !side) o4.push(`${f}: names ${said.file}, and none stands beside it`);
  if (side && !said) o4.push(`${slug}${ORDERS_SUFFIX} stands beside a zone that does not name it`);
  if (said && side) {
    sidecars += 1;
    if (said.sha256 !== side.sha256) o4.push(`${f}: names its sidecar at ${String(said.sha256).slice(0, 12)}…, on disk ${side.sha256.slice(0, 12)}…`);
    const over = (((z.emitted_from || {}).gloss_layer || {}).reprojected || {}).store_version;
    if (side.side.book !== slug || side.side.store_version !== over) o4.push(`${said.file} is ${side.side.book}'s over store ${side.side.store_version}, and ${f} is read from ${over}`);
    for (const [o, n] of Object.entries(said.orders || {})) {
      const lines = Object.keys(side.gloss_orders[o] || {}), named = Object.keys(side.entries[o] || {}), both = named.filter((k) => k in (side.gloss_orders[o] || {}));
      rows += named.length;
      if (lines.length + named.length !== n) o4.push(`${said.file} ${o}: ${lines.length} on a line and ${named.length} by their rows, the zone counts ${n}`);
      if (both.length) o4.push(`${said.file} ${o}: ${both.length} keys are on a line and by their rows too (${both[0]})`);
      if ((z.gloss_orders || {})[o]) o4.push(`${f}: still holds the column ${o}, which rides in its sidecar`);
    }
  }
  const go = { ...(z.gloss_orders || {}), ...((side || {}).gloss_orders || {}) }, gm = { ...(z.gloss_m_orders || {}), ...((side || {}).gloss_m_orders || {}) };
  if (!Object.keys(go).length) continue;
  withOrders += 1;
  for (const [o, col] of Object.entries(go)) {
    columns += 1;
    const mcol = gm[o];
    if (!mcol || typeof mcol !== "object") { o1.push(`${f}: ${o}`); continue; }
    const ks = Object.keys(col || {});
    keys += ks.length;
    const missing = ks.filter((k) => !(k in mcol));
    const extra = Object.keys(mcol).filter((k) => !(k in col));
    if (missing.length || extra.length) o2.push(`${f}: ${o} — ${missing.length} readings without credit, ${extra.length} credits without reading`);
    const bare = ks.filter((k) => { const M = mcol[k]; return !M || typeof M !== "object" || Array.isArray(M) || !M.lic || !M.m; });
    if (bare.length) o3.push(`${f}: ${o} — ${bare.length} credits without licence or name`);
  }
}
console.log(`— ${withOrders} zones carry orders, ${sidecars} with a sidecar · ${columns} columns · ${keys.toLocaleString("en-US")} readings · ${rows.toLocaleString("en-US")} entries named by their rows —`);
check("O1  every reading column has a credit column of the same name", o1.length === 0, o1.slice(0, 3).join(" | "));
check("O2  every reading has its credit, and no credit stands on a key the column does not read", o2.length === 0, o2.slice(0, 3).join(" | "));
check("O3  every credit carries a licence and a name", o3.length === 0, o3.slice(0, 3).join(" | "));
check("O4  the witnessed orders ride in the sidecar the zone names, whole, over the store its line was read from", o4.length === 0 && sidecars > 0, o4.length ? `${o4.length} · ${o4.slice(0, 3).join(" | ")}` : sidecars ? "" : "no zone on this disk carries one");
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
