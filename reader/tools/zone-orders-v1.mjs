// zone-orders-v1 · a book's witnessed orders, in a file of their own beside its zone
// LEDGER: -
// no frame letter. It carries what tools/bake-witnessed-order-v1.mjs made; it decides nothing.
//
// The zone is the file every reader of a book downloads. The three witnessed orders are positions of «reads first» that
// stand on the older card alone, and over whole rows they outweigh the book: baked into the zone as they were until ship
// 45, Amos goes from 202 KB to 1.7 MB (22 December 2026). So they ride in <book>.orders.bin, which the page fetches the
// first time a reader presses one, as it fetches the lattice.
//
// A LINE UNDER A WORD IS A READING, NEVER AN ENTRY (tools/line-rule-v1.mjs). Most of what an old source witnesses is its
// whole entry. Where the witnessed reading is one some gloss row of the key gives too, it leads the line under its order
// (columns). Where only an entry, a definition or a list gives it, no line moves: the sidecar names the row alone
// (entries), the line keeps its reading at rest, and the word's card opens on that row's pill, pressed.
//
//   { schema_version, rule, book, store_version, kinds, baked_on,
//     texts:   [ each reading once ]
//     credits: [ [M, wording year or 0, by], ... each once ]     lic, m and y are the store index's own of M
//     columns: { order: { key: [text, credit, text, credit, text, credit] } }   the reading, its alt, its alt_by_work
//     entries: { order: { key: [rank, M] } } }                                  the row, in the store named; where the key
//                                                   has more than one row of that rank and source (Strong's entry and his
//                                                   list), [rank, M, n]: row n of the key, counted from 0 (nameOfRow)
//   -1 for a text means nothing: no second reading, or nothing left by work; a pair left out at the end means that
//   alt_by_work is alt.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync, gzipSync } from "node:zlib";
import { basename, dirname, join } from "node:path";
import { licenseName } from "./gloss-m-v1.mjs";

export const ZONE_ORDERS_RULE_ID = "zone-orders-rule-v1-the-witnessed-orders-ride-in-a-sidecar-fetched-when-one-is-pressed-and-an-entry-is-named-by-its-row-never-laid-on-a-line";
export const ZONE_ORDERS_SCHEMA = "ZONE_ORDERS_V1";
export const ORDERS_SUFFIX = ".orders.bin";
/** How the sidecar names a row of a key, and the row a name stands for. rows is the key's rows whole, in the store's order. */
export const nameOfRow = (rows, row) => {
  const alike = (rows || []).filter((r) => r[0] === row[0] && String(r[3]) === String(row[3])), n = (rows || []).findIndex((r) => r === row || (r[0] === row[0] && String(r[3]) === String(row[3]) && r[1] === row[1]));
  if (n < 0) throw new Error(`nameOfRow: row ${row[0]} of ${row[3]} is not among its key's`);
  return alike.length > 1 ? [row[0], String(row[3]), n] : [row[0], String(row[3])];
};
export const rowNamed = (rows, [rank, m, n]) => (n === undefined ? (rows || []).find((r) => r[0] === rank && String(r[3]) === m) : [(rows || [])[n]].find((r) => r && r[0] === rank && String(r[3]) === m)) || null;
/** The sidecar of a book, in the folder of its zone. */
export const ordersPathOf = (zonePath, book = basename(zonePath, ".bin")) => join(dirname(zonePath), `${book}${ORDERS_SUFFIX}`);

/** Pack the baked columns: columns { order: { key: { text, id, wy, by, alt, alt_by_work } } }, each second reading of the
 *  same shape, id the M its credit names; entries { order: { key: nameOfRow } }. */
export const packOrders = ({ book, store_version, kinds = null, baked_on, columns, entries }) => {
  const texts = [], tAt = new Map(), credits = [], cAt = new Map();
  const T = (t) => { if (!tAt.has(t)) { tAt.set(t, texts.length); texts.push(t); } return tAt.get(t); };
  const C = (m) => { const c = [m.id, m.wy || 0, m.by], j = JSON.stringify(c); if (!cAt.has(j)) { cAt.set(j, credits.length); credits.push(c); } return cAt.get(j); };
  const pair = (a) => (a ? [T(a.text), C(a)] : [-1, -1]);
  const packed = (m) => [...pair(m), ...(m.alt || m.alt_by_work !== undefined ? pair(m.alt) : []), ...(m.alt_by_work === undefined ? [] : pair(m.alt_by_work))];
  return { schema_version: ZONE_ORDERS_SCHEMA, rule: ZONE_ORDERS_RULE_ID, book, store_version, kinds, baked_on, texts, credits,
    columns: Object.fromEntries(Object.entries(columns).map(([o, c]) => [o, Object.fromEntries(Object.entries(c).map(([k, m]) => [k, packed(m)]))])), entries };
};
/** The columns of a sidecar as the page lays them: { gloss_orders, gloss_m_orders, entries }. The page's layOrders is the same. */
export const readOrders = (side, index) => {
  const credit = (i) => { const [id, wy, by] = side.credits[i], s = index.m_sources[id]; return { lic: licenseName(s.licensePosture), m: s.label || "", y: s.sourceYear || "", ...(wy ? { wy } : {}), by }; };
  const one = (t, c) => (t < 0 ? null : { text: side.texts[t], ...credit(c) });
  const orders = {}, mOrders = {};
  for (const [o, col] of Object.entries(side.columns)) {
    orders[o] = {}; mOrders[o] = {};
    for (const [k, a] of Object.entries(col)) { const alt = a.length > 2 ? one(a[2], a[3]) : null; orders[o][k] = side.texts[a[0]]; mOrders[o][k] = { ...credit(a[1]), ...(alt ? { alt } : {}), ...(a.length > 4 ? { alt_by_work: one(a[4], a[5]) } : {}) }; }
  }
  return { gloss_orders: orders, gloss_m_orders: mOrders, entries: side.entries };
};
/** Write a sidecar and say what was written, for the zone's own record of it. */
export const writeOrders = (path, side) => { const b = gzipSync(Buffer.from(JSON.stringify(side)), { level: 9 }); writeFileSync(path, b); return { file: basename(path), sha256: createHash("sha256").update(b).digest("hex"), bytes: b.length }; };
/** A book's sidecar read off the disk beside its zone, or null where none stands: { side, sha256, bytes, ...readOrders }. */
export const openOrders = (zonePath, index) => {
  const p = ordersPathOf(zonePath);
  if (!existsSync(p)) return null;
  const b = readFileSync(p), side = JSON.parse(gunzipSync(b).toString("utf8"));
  return { side, sha256: createHash("sha256").update(b).digest("hex"), bytes: b.length, ...readOrders(side, index) };
};
