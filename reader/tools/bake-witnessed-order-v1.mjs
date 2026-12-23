#!/usr/bin/env node
// GUARDS: witnessed-order-bake-rule-v3-every-entry-by-the-row-it-names-the-credit-the-lanes-the-second-readings-the-stores-at-rest-and-an-entry-whose-row-prints-only-strongs-signed-renderings-is-refused-where-the-pool-holds-a-plain-one
//
// THE WITNESSED ORDER, BAKED. The owner selected it (2026-09-25): a reading
// order, like "corpus" and "characters". The corpus lane built three columns
// over the served zones:
//
//   witnessed_same_place       a source gives this reading at this verse
//   witnessed_entry            ... in its entry for the word
//   witnessed_entry_and_lists  ... in its entry or its word lists
//
// VERSION 3 (23 December 2026, ship 45; the lane's orders v1.3, relay v249).
// Every entry of the lane's names its row of the store, and so the bake finds
// it by its row and no longer by its words (rowOfText found another row at
// 4,326 entries of the third column). And over the reissued store a row is a
// source's whole entry, so three things moved:
//
//   1. THE COLUMNS LEAVE THE ZONE for a sidecar, <book>.orders.bin
//      (tools/zone-orders-v1.mjs), which this tool writes beside the zone it
//      writes; the zone keeps the receipt and the sidecar's sha256
//      (emitted_from.orders_sidecar).
//   2. NO ENTRY LEADS A LINE (tools/line-rule-v1.mjs). Where the row's
//      reading is one a gloss row of the key gives at rest, it is the line's
//      under its order, with its credit and its second readings. Where only
//      an entry, a definition or a list gives it, the sidecar names the row
//      and no line moves; the word's card opens on that row's pill.
//   3. THE SECOND READINGS ARE THE STORE'S, drawn at rest (secondReadings,
//      tools/gloss-m-v1.mjs): what leads with every source of the reading
//      off, and with every edition of their works off. The lane drew its own
//      over the whole shelf, and 12,051 of its 81,837 stand on a row that
//      rests shut on these books.
//
// The zone's own keys are its words', not its table's: the table is the last
// projection's, and on a store that has just gained a key the zone asks for
// (22 December 2026: 1,370 new ones) it does not hold it until the projection
// that follows this bake.
//
// What follows is how the first two versions came to be; what they say of a
// column in the zone, and of a row found by its words, is history.
//
// The lane ships each reading as the served row's whole text ("fall out,
// come to pass, become, be"); a line under a word is ONE reading, cut from
// the row by the store's own rule — the rule every other line and every
// card pill is cut by, so the card's first pill is the line. Until 6
// November that rule was the generic one (packSplit, then
// the sense-split rule, v3, retired 7 November 2026); from that day it is the row's own ledger
// (ledger-division-rule-v2: the marks row[7] names, the texts row[8]
// prints, else the row whole), and from 7 November 2026 a source with no
// ledger stands whole, the generic rule retired on the owner's word. The
// line takes the row's first reading; the
// M is the one the lane found or built for that row, verbatim. Nothing is
// picked. A key is refused, not baked, when its M lacks a license or a name,
// when the zone has no reading of its own at that key (the column is an
// order over the zone's words, never an addition), or when
// the row prints no pill under the owner's answer to its ledger's branch
// (ledger-division-rule-v2: the card does not hold it, so no column may name
// it), or when the row is only the words opening a numbered sense of its
// entry (sense-openings-rule-v1, 13 November 2026: the card prints it as a
// note, and a note is no line), or when no served row accounts for the text any more (struck, re-keyed
// or retexted since the lane's build: the card holds nothing of it, and until
// 7 November 2026 the generic rule cut such a text into a line no card held).
// Each refusal is typed with its reason.
//
// VERSION 2 (6 November 2026). The shipped input lives in the repository
// (data/witnessed-orders-v2.7, tools/import-witnessed-orders-v1.mjs: the
// lane's files verbatim, at the bytes the first bake's receipt pinned), and
// this bake runs on EVERY store change, before regloss-zone projects the
// store over the zone: a column derived from the shipped whole text cannot
// drift, where one derived from the already-cut piece did (the code review
// of 6 November: 508 readings credited to a source that no longer gave
// them). The receipt names the store the columns were baked against;
// regloss-zone refuses a zone whose columns were baked against another
// store, and check-witnessed-order-v1 W0 reads the same.
//
// The receipt rides on emitted_from.witnessed_order, with every input's
// sha256.
//
// THE RULE'S SECOND VERSION (15 November 2026; the bake's input and its
// receipt's version, 2, are as above). A RENDERING
// CARRYING STRONG'S SIGN LEADS NO LINE WHERE THE KEY'S POOL AT REST HOLDS ONE
// WITHOUT IT. On a book the record of dictionary kinds rests shut (its scope,
// the thirty-nine books, asked of the zone's own fields), the base table
// reads the store's pool with Strong's sign last (zone-gloss-rule-v8, rule 7
// of tools/gloss-store-v1.mjs; the lead's call of 15 November 2026 on call 7
// of relay v189: «a rendering carrying its source's sign does not lead the
// line while the signs switch rests off», in every position of the switch,
// his call 3). A witnessed column cannot follow by taking the row's next
// reading: at every entry it touched on the combined ship, the row the lane
// shipped prints one signed rendering and nothing else («+ advertise», «X
// common», «X after»). So the entry is refused, typed with that reason, where
// every reading of its row opens with the sign (opensWithStrongSign: the
// source-signs ledger's STRONG_SIGN at the head, or the sign held alone in a
// round bracket there, the lead's call 1) and the pool the base table reads
// for the key at rest holds a reading that does not. The key then leaves the
// column, and the page lays a column only over its own keys, so the line
// under that order reads the base table, as the card does. Where the pool
// holds only signed readings too, the entry stands: the sign separates
// nothing there. Off the scope (no book there has a shipped witnessed order
// today) nothing is refused for it. The receipt counts the refusals of each
// column and names their keys (strongs_sign_refused,
// strongs_sign_refused_keys); check-witnessed-order-v1 refuses the same in its
// rebuild.
//
// Run: node tools/bake-witnessed-order-v1.mjs --zone data/zones/<book>.bin --stamp YYYY-MM-DD
//        [--from data/witnessed-orders-whole-v1.3] [--store data/route-store] [--out <file>]
//      The sidecar is written beside --out (or the zone) under the book's own name.
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, basename } from "node:path";
import { openRouteStore, readingKey, senseOpened, opensWithStrongSign } from "./gloss-store-v1.mjs";
import { typePostBuildWrite, writeZone } from "./zone-post-build-v1.mjs";
import { readKinds, restsOffIn, restsOffIds } from "./dictionary-kinds-v1.mjs";
import { WITNESSED_DIR, WITNESSED_COLUMNS, openShipped } from "./witnessed-orders-v1.mjs";
import { secondReadings, worksOf } from "./gloss-m-v1.mjs";
import { nameOfRow, packOrders, writeOrders, ordersPathOf, ZONE_ORDERS_RULE_ID } from "./zone-orders-v1.mjs";
import { wordListsOf } from "./zone-walk-v1.mjs";
import { cellsOf } from "./span-slice-v1.mjs";

export const RULE = "witnessed-order-bake-rule-v3-every-entry-by-the-row-it-names-the-credit-the-lanes-the-second-readings-the-stores-at-rest-and-an-entry-whose-row-prints-only-strongs-signed-renderings-is-refused-where-the-pool-holds-a-plain-one";
export const COLUMNS = WITNESSED_COLUMNS;
const arg = (f, d = null) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : d; };
const ZONE = arg("--zone"), STAMP = arg("--stamp"), FROM = arg("--from", WITNESSED_DIR), OUT = arg("--out", null);
if (!ZONE || !STAMP) { console.error("usage: --zone <book.bin> --stamp YYYY-MM-DD [--from data/witnessed-orders-whole-v1.3] [--store data/route-store] [--out <file>]"); process.exit(2); }
const STORE = arg("--store", "data/route-store");
const store = openRouteStore(STORE);
const book = basename(ZONE, ".bin");
const zone = JSON.parse(gunzipSync(readFileSync(ZONE)).toString("utf8"));
if (!zone.gloss) { console.error(`${book}: no gloss table`); process.exit(1); }
// the rule's second version: on a book of the record's scope, the pool the base table reads for a key at rest (Strong's sign last); a
// record that is missing or does not hold is refused, never guessed past
let rest = null, shutIds = new Set();
try {
  const kinds = readKinds(join(STORE, ".."));
  if (restsOffIn(kinds.rec, zone)) { rest = openRouteStore(STORE, { atRest: true, signLast: true }); shutIds = new Set(restsOffIds(kinds.rec, store.index.m_sources)); }
} catch (e) { console.error(`${book}: REFUSED — ${String((e && e.message) || e)}`); process.exit(1); }
const SIGN_REFUSED = "a rendering carrying Strong's sign leads no line where the key's pool at rest holds one without it";
const plainAtRest = (k) => (rest.readingPool(rest.routesFor(k) || [], "oldest")).some((g) => !opensWithStrongSign(g.text));
let shipped = null;
try { shipped = openShipped(FROM, book, store); } catch (e) { console.error(`${book}: REFUSED — ${String((e && e.message) || e)}`); process.exit(1); }
if (!shipped) { console.log(`${book}: no shipped witnessed order in ${FROM}; nothing baked`); process.exit(3); }
// the zone's own keys: its table's, and its words' (version 3, above)
const own = new Set(Object.keys(zone.gloss));
for (const words of wordListsOf(zone)) for (const w of words) { if (w && w.k) own.add(w.k); if (w && w.h) own.add(w.h); for (const r of (w && w.w) || []) if (r && r.k) own.add(r.k); }
for (const row of Object.values(zone.spans || {})) for (const c of cellsOf(row[0])) own.add(c.surface);
// the store the lines are read from: at rest on a book of the record's scope, whole on any other
const drawn = rest || store;
// the M a reading's chip names is one id, and a label may be several ids' (the framings of one extraction)
const idOf = (m) => { const at = m.by.filter((id) => (store.index.m_sources[id] || {}).label === m.m); if (!at.length) { console.error(`${book}: REFUSED — a credit named ${m.m} is none of its own ids (${m.by.join(" ")})`); process.exit(1); } return at[0]; };
const credited = (a) => (a ? { ...a, id: idOf(a) } : a);

const receipt = { rule: RULE, baked_on: STAMP, baked_by: "tools/bake-witnessed-order-v1.mjs", version: 3,
  shipped_from: { dir: FROM, file: `${book}.bin`, sha256: shipped.sha256, version: shipped.version, taken_from: shipped.taken_from || null },
  baked_against_store: store.index.store_version ?? null, columns: {} };
const columns = {}, entries = {};
for (const [order] of COLUMNS) {
  const c = shipped.columns[order], lines = columns[order] = {}, rows = entries[order] = {};
  const refused = [], noPill = [], signRefused = [], n = { twoSources: 0, twoWorks: 0, alt: 0, byWork: 0, nothing: 0 };
  for (const k of c.keys) {
    if (!own.has(k)) { refused.push([k, "not a key of this zone"]); continue; }
    const e = c.entry(k);
    if (!e) { refused.push([k, "the row it names does not stand in this store"]); continue; }
    const { row, text, M } = e, readings = store.readingsOf(row);
    if (!M.lic || !M.m) { refused.push([k, "no license and name"]); continue; }
    if (rest && rest.restsOff(row)) { refused.push([k, "the row it names rests shut on this book"]); continue; }
    if (!readings.length) {
      const why = senseOpened(row) ? ["prints as a note", "sense-openings-rule-v1: the row is only the words opening a numbered sense of its entry, which the owner ruled a note and not a pill"]
        : store.ledgerOf(row[3]) ? ["prints no pill", "ledger-division-rule-v2: the row prints no pill under the owner's answer to its ledger's branch"] : ["no reading under its rule", null];
      if (why[1]) noPill.push({ key: k, text, m: String(row[3]), on: STAMP, why: why[1] });
      refused.push([k, why[0]]);
      continue;
    }
    // the rule's second version: every reading of the row carries Strong's sign, and the key's pool at rest holds one that does not
    if (rest && readings.every((x) => opensWithStrongSign(x)) && plainAtRest(k)) { signRefused.push(k); refused.push([k, SIGN_REFUSED]); continue; }
    // who says it, a source that rests shut on this book left out: counted by source and by work (the owner's ruling)
    const by = M.by.filter((id) => !shutIds.has(id));
    if (by.length > 1) n.twoSources += 1;
    if (worksOf(store.index, by).length > 1) n.twoWorks += 1;
    // whether a gloss row gives this reading here at rest: the store's own pool says (rule 8 of tools/gloss-store-v1.mjs)
    const text0 = readings[0], pool = drawn.readingPool(drawn.routesFor(k) || [], "oldest"), at = pool.find((g) => readingKey(g.text) === readingKey(text0));
    if (at.entry) { rows[k] = nameOfRow(store.routesWhole(k), row); continue; }
    // the credit is the lane's, its row's own source; what a switch removes is every source with a row that says it (by)
    const second = secondReadings(drawn, k, at.by);
    lines[k] = { text: text0, id: String(row[3]), wy: M.wy, by: at.by, ...(second.alt ? { alt: credited(second.alt) } : {}), ...(second.alt_by_work === undefined ? {} : { alt_by_work: credited(second.alt_by_work) }) };
    if (second.alt) n.alt += 1;
    if (second.alt_by_work) n.byWork += 1; else if (second.alt_by_work === null) n.nothing += 1;
  }
  receipt.columns[order] = {
    order_sha256: c.order_sha256, m_sha256: c.m_sha256, version: c.version, build: c.build, store_version: c.store_version_rows_and_years,
    shipped: c.keys.length, baked: Object.keys(lines).length + Object.keys(rows).length, a_line_reads_it: Object.keys(lines).length, an_entry_the_card_opens_on: Object.keys(rows).length,
    said_by_more_than_one_source: n.twoSources, said_by_more_than_one_work: n.twoWorks,
    second_readings: n.alt, second_readings_by_work: n.byWork, nothing_left_by_work: n.nothing,
    refused: refused.length, refused_why: refused.reduce((a, [, why]) => { a[why] = (a[why] || 0) + 1; return a; }, {}), refused_first: refused.slice(0, 5).map(([k, why]) => [k, why]),
    ...(noPill.length ? { no_pill_withdrawals: noPill } : {}),
    ...(rest ? { strongs_sign_refused: signRefused.length, strongs_sign_refused_keys: signRefused } : {}),
  };
}
// THE COLUMNS LEAVE THE ZONE (zone-orders-rule-v1): what an earlier bake laid in it goes, and the sidecar takes their place
for (const t of [zone.gloss_orders, zone.gloss_m_orders]) if (t) for (const [o] of COLUMNS) delete t[o];
zone.emitted_from = zone.emitted_from || {};
zone.emitted_from.witnessed_order = receipt;
const side = writeOrders(ordersPathOf(OUT || ZONE, book), packOrders({ book, store_version: store.index.store_version ?? null, kinds: rest ? { version: rest.atRest.version, sha256: rest.atRest.sha256 } : null, baked_on: STAMP, columns, entries }));
zone.emitted_from.orders_sidecar = { rule: ZONE_ORDERS_RULE_ID, ...side, baked_on: STAMP, baked_by: "tools/bake-witnessed-order-v1.mjs", orders: Object.fromEntries(COLUMNS.map(([o]) => [o, receipt.columns[o].baked])) };
// typed under the single-pass exemption, merged with what regloss typed, so
// the receipts check counts this write rather than faulting it as patching
typePostBuildWrite(zone, {
  tool: "tools/bake-witnessed-order-v1.mjs",
  fields: ["gloss_orders", "gloss_m_orders", "emitted_from.witnessed_order", "emitted_from.orders_sidecar"],
  why: "the owner selected the corpus lane's witnessed order (2026-09-25); its three columns are baked as shipped over this zone's own keys",
  expires: "with this zone's rebuild by a build-zone run, after which the columns are baked again",
  stamp: STAMP,
});
const zoneBytes = writeZone(OUT || ZONE, zone);
console.log(`${book}: ${COLUMNS.map(([o]) => { const r = receipt.columns[o]; return `${o.replace("witnessed_", "")} ${r.baked}/${r.shipped}: ${r.a_line_reads_it} on the line, ${r.an_entry_the_card_opens_on} an entry${r.strongs_sign_refused ? `, ${r.strongs_sign_refused} refused for Strong's sign` : ""}`; }).join(" · ")} · ${side.file} ${side.bytes.toLocaleString("en-US")} bytes · zone ${zoneBytes.length.toLocaleString("en-US")} · against store ${receipt.baked_against_store}${rest ? " · Strong's sign last at rest" : ""}`);
