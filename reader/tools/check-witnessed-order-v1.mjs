#!/usr/bin/env node
// RUN: page
// TABLED: spelling-card
// GUARDS: witnessed-order-bake-rule-v3-every-entry-by-the-row-it-names-the-credit-the-lanes-the-second-readings-the-stores-at-rest-and-an-entry-whose-row-prints-only-strongs-signed-renderings-is-refused-where-the-pool-holds-a-plain-one, zone-orders-rule-v1-the-witnessed-orders-ride-in-a-sidecar-fetched-when-one-is-pressed-and-an-entry-is-named-by-its-row-never-laid-on-a-line
// LEDGER: -
// no frame letter. A check reads what is served and judges it; it is not the ledger for one.
//
// THE WITNESSED ORDER, PRESSED.
//
//   W0  the orders were baked from the shipped input kept in the repository
//       (data/witnessed-orders-whole-v1.3: the corpus lane's orders by the
//       rows they name), which read back over the store is what the lane
//       wrote, by the lane's own two sums a column; at the bytes the receipt
//       pins, and against the store this book is served from
//   W1  the book's sidecar carries the three orders at the bytes the zone
//       names, with their receipt: every shipped entry is on a line, or named
//       by its row, or refused and typed; the counts by source and by work are
//       the receipt's; and the zone holds none of it
//   W2  every shipped key derived again here from its row: what the bake
//       refuses is in neither place and typed (Strong's sign over a plain
//       pool, signed-rendering-rule-v1; a row that prints no pill); a reading
//       a gloss row of the key gives at rest is on the line, with the lane's
//       credit, the sources whose rows say it, and the second readings the
//       store gives at rest, by source and by work; and one only an entry, a
//       definition or a list gives is named by its row and on no line
//       (line-rule-v1)
//   W3  the order switch offers the three positions, live on this book
//   W4  under each, the lines move, and every sampled moved line is what its
//       card offers first and has pressed, with a chip
//   W5  back to oldest first, every line is what it was
//   W6  under each, a word whose entry is named by its row keeps the line it
//       had, and its card opens on that row's pill, pressed; sampled
//   W7  nothing asks for the sidecar until one of the three is pressed: not
//       the page at rest, nor the page with every switch drawn; and then it is
//       asked for once
//
// WHAT CHANGED ON 23 DECEMBER 2026 (ship 45) AND WHY. Until then the three
// columns stood in the zone, and W1 and W2 read them there; the lane's credit
// was kept and mended by the projection where it named a source that rests
// shut, and this check typed what was mended. Now the bake draws the credit at
// rest itself and nothing mends it, so those laws are gone with what they
// guarded, and W2 asks the whole credit of every key instead of excusing the
// ones a receipt named. W4 and W5 were red since the place card (it stands on
// no order, so its first pill is not the order's): they are asked on the
// older card, the only one these positions are offered with.
//
// Run: node tools/check-witnessed-order-v1.mjs [url] [--zone <book>] [--zones <dir>] [--node]
//   --zones reads the book's zone and sidecar from another folder (a proof on
//   a book baked in a scratch folder; the store and the shipped input are
//   this tree's); --node judges W0 to W2 alone and exits 3 where they hold,
//   since a law not judged is not passed; --zone all judges those three on
//   every served book (with --node)
//
// THE BAKE KNOWS THE STORE'S SOURCES (as check-card-opens-on-the-line-v1 C2
// judges it). The dictionaries beside the store sort on the card like every
// other (overlay-rule-v2), but no overlay ever carries the line, so where one
// of their readings is the oldest the card leads with it while the line
// keeps the store's (Amos 1:1's בימי: Jastrow's "Bimi" before "in + days").
// W4 asks whether the column and the card's sort agree, so it is judged with
// the overlays' chips off, the sources the orders were baked from.
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { defaultZoneUrl, zonesServed } from "./zones-on-disk-v1.mjs";
import { openRouteStore, opensWithStrongSign, readingKey } from "./gloss-store-v1.mjs";
import { glossMFor, worksOf } from "./gloss-m-v1.mjs";
import { WITNESSED_DIR, openShipped } from "./witnessed-orders-v1.mjs";
import { nameOfRow, rowNamed, openOrders } from "./zone-orders-v1.mjs";
import { isEntryRow } from "./line-rule-v1.mjs";
import { readKinds, restsOffIn, restsOffIds } from "./dictionary-kinds-v1.mjs";
import { lineOfPill } from "./card-readings-v1.mjs";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { gunzipSync } from "node:zlib";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : d; };
const ZONE = arg("zone", "amos"), ZONES_DIR = arg("zones", "data/zones"), NODE_ONLY = process.argv.includes("--node"), FROM = arg("from", WITNESSED_DIR);
const COLS = [["witnessed_same_place", "witnessed here"], ["witnessed_entry", "witnessed in entry"], ["witnessed_entry_and_lists", "witnessed in lists"]];
if (ZONE === "all" && !NODE_ONLY) { console.log("FAIL  --zone all judges the files alone: say --node"); process.exit(1); }
const store = openRouteStore("data/route-store"), { index } = store, kinds = readKinds("data");
const rest = openRouteStore("data/route-store", { atRest: true, signLast: true }), restIds = new Set(restsOffIds(kinds.rec, index.m_sources));
const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null), nf = (n) => Number(n).toLocaleString("en-US");

const gz = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8"));
const ix = existsSync(join(FROM, "index.json")) ? JSON.parse(readFileSync(join(FROM, "index.json"), "utf8")) : { books: {} };
/** W0 to W2 on one book: { said, w0, w1, w2, keys, signs, lines, rows, sidecar } or null where it carries no witnessed order. */
const judge = (book) => {
  const zone = gz(join(ZONES_DIR, `${book}.bin`)), rec = (zone.emitted_from || {}).witnessed_order, w0 = [], w1 = [], w2 = [];
  if (!rec) return null;
  const at = (rec.columns || {}), rests = restsOffIn(kinds.rec, zone), drawn = rests ? rest : store, shut = rests ? restIds : new Set();
  let shipped = null;
  if (rec.version !== 3 || !rec.shipped_from) w0.push("the receipt is not a version 3 bake (each entry by the row it names)");
  try { shipped = openShipped(FROM, book, store); if (!shipped) w0.push(`${join(FROM, `${book}.bin`)} is not on disk`); } catch (e) { w0.push(String((e && e.message) || e)); }
  if (shipped) {
    if ((rec.shipped_from || {}).sha256 !== shipped.sha256) w0.push(`the receipt pins ${String((rec.shipped_from || {}).sha256).slice(0, 10)}…, the shipped input on disk is ${shipped.sha256.slice(0, 10)}…`);
    if (!ix.books[book] || ix.books[book].sha256 !== shipped.sha256) w0.push("the shipped input's index does not pin this book's file at these bytes");
    if (ix.store !== index.store_version) w0.push(`the orders name the rows of store ${ix.store}, and this book is served from ${index.store_version}: their sums are not asked`);
    for (const [o] of COLS) if (!at[o] || shipped.columns[o].order_sha256 !== at[o].order_sha256 || shipped.columns[o].m_sha256 !== at[o].m_sha256) w0.push(`${o}: the receipt's sums are not the shipped input's`);
  }
  if ((rec.baked_against_store ?? null) !== (index.store_version ?? null)) w0.push(`baked against store ${rec.baked_against_store}, served from store ${index.store_version}`);

  const said = (zone.emitted_from || {}).orders_sidecar || {}, side = openOrders(join(ZONES_DIR, `${book}.bin`), index);
  if (!side) return { w0, w1: [`no ${book}.orders.bin stands beside the zone`], w2, keys: 0, signs: 0, rec, side: null, zone };
  if (said.sha256 !== side.sha256 || side.side.book !== book || side.side.store_version !== rec.baked_against_store) w1.push(`the sidecar on disk is ${side.side.book}'s over store ${side.side.store_version} at ${side.sha256.slice(0, 10)}…, the zone names ${String(said.sha256).slice(0, 10)}… over ${rec.baked_against_store}`);
  let keys = 0, signs = 0, lines = 0, rows = 0;
  for (const [o] of COLS) {
    const c = at[o] || {}, col = side.gloss_orders[o], ms = side.gloss_m_orders[o], ent = side.entries[o];
    if (!col || !ent) { w1.push(`${o}: missing`); continue; }
    if ((zone.gloss_orders || {})[o] || (zone.gloss_m_orders || {})[o]) w1.push(`${o}: the zone still holds the column`);
    const nl = Object.keys(col).length, ne = Object.keys(ent).length, sgn = Array.isArray(c.strongs_sign_refused_keys) ? c.strongs_sign_refused_keys : [], noPill = Array.isArray(c.no_pill_withdrawals) ? c.no_pill_withdrawals : [];
    lines += nl; rows += ne;
    if (nl !== c.a_line_reads_it || ne !== c.an_entry_the_card_opens_on || nl + ne !== c.baked || c.baked + c.refused !== c.shipped || c.baked !== (said.orders || {})[o]) w1.push(`${o}: ${nl} on a line and ${ne} by their rows; the receipt says ${c.a_line_reads_it} and ${c.an_entry_the_card_opens_on}, ${c.baked} baked and ${c.refused} refused of ${c.shipped}`);
    if (!rests && "strongs_sign_refused" in c) w1.push(`${o}: the receipt types refusals for Strong's sign, and the record's scope does not reach ${book}`);
    if (rests && c.strongs_sign_refused !== sgn.length) w1.push(`${o}: the receipt counts ${c.strongs_sign_refused} refusals for Strong's sign and lists ${sgn.length}`);
    for (const k of [...Object.keys(col), ...Object.keys(ent)]) if (!(k in zone.gloss)) w1.push(`${o}/${k}: not a key of the book`);
    for (const k of Object.keys(col)) if (!ms[k] || !ms[k].lic || !ms[k].m) w1.push(`${o}/${k}: no credit`);
    if (!shipped) continue;
    // W2, and the counts by source and by work the receipt gives (W1), over every key the lane shipped
    const S = shipped.columns[o], mine = new Set(); let twoSources = 0, twoWorks = 0;
    for (const k of S.keys) {
      keys += 1;
      const e = S.entry(k), there = k in col || k in ent;
      if (!e || !(k in zone.gloss) || (rests && rest.restsOff(e.row))) { if (there) w2.push(`${o}/${k}: baked, and ${!e ? "the row it names does not stand" : !(k in zone.gloss) ? "no key of the book" : "its row rests shut here"}`); continue; }
      const rs = store.readingsOf(e.row), pool = drawn.readingPool(drawn.routesFor(k) || [], "oldest");
      if (!rs.length) { if (there) w2.push(`${o}/${k}: baked, and its row prints no pill`); continue; }
      if (rests && rs.every((x) => opensWithStrongSign(x)) && pool.some((g) => !opensWithStrongSign(g.text))) {
        signs += 1;
        if (there) w2.push(`${o}/${k}: its row prints only renderings carrying Strong's sign over a pool that holds a plain one, and it is baked`);
        if (!sgn.includes(k)) w2.push(`${o}/${k}: refused for Strong's sign by the rule, and the receipt does not type it so`);
        continue;
      }
      if (sgn.includes(k)) { w2.push(`${o}/${k}: typed as refused for Strong's sign, and the rule does not refuse it`); continue; }
      mine.add(k);
      const by = e.M.by.filter((id) => !shut.has(id));
      if (by.length > 1) twoSources += 1;
      if (worksOf(index, by).length > 1) twoWorks += 1;
      // whether a gloss row says it, asked of the rows themselves and not of the store's pool
      const saying = (drawn.routesFor(k) || []).filter((r) => index.m_sources[r[3]] && store.readingsOf(r).some((t) => readingKey(t) === readingKey(rs[0])));
      if (saying.every(isEntryRow)) {
        if (k in col) w2.push(`${o}/${k}: on the line, and only an entry, a definition or a list gives «${rs[0].slice(0, 40)}»`);
        else if (!ent[k] || rowNamed(store.routesWhole(k), ent[k]) !== e.row || !same(ent[k], nameOfRow(store.routesWhole(k), e.row))) w2.push(`${o}/${k}: named by the row ${(ent[k] || []).join(" ") || "none"}, the lane's is ${nameOfRow(store.routesWhole(k), e.row).join(" ")}`);
        continue;
      }
      if (k in ent) { w2.push(`${o}/${k}: named by its row, and a gloss row gives «${rs[0].slice(0, 40)}» too`); continue; }
      if (col[k] !== rs[0]) { w2.push(`${o}/${k}: "${String(col[k]).slice(0, 40)}", and its row reads "${rs[0].slice(0, 40)}"`); continue; }
      const m = ms[k], of = glossMFor(drawn, { [k]: rs[0] }).gloss_m[k] || {};
      if (!["lic", "m", "y", "wy"].every((f) => m[f] === e.M[f])) w2.push(`${o}/${k}: credited to ${m.m} ${m.wy || ""}, the lane's row is ${e.M.m} ${e.M.wy || ""}`);
      else if (!same(m.by, [...new Set(saying.map((r) => String(r[3])))].sort())) w2.push(`${o}/${k}: said by ${(m.by || []).join(" ")}, and the rows that say it are of ${[...new Set(saying.map((r) => r[3]))].join(" ")}`);
      else if (!same(m.alt, of.alt) || !same(m.alt_by_work === undefined ? "as alt" : m.alt_by_work, of.alt_by_work === undefined ? "as alt" : of.alt_by_work)) w2.push(`${o}/${k}: its second readings are not the ones the store at rest gives`);
    }
    for (const k of [...Object.keys(col), ...Object.keys(ent)]) if (!mine.has(k)) w2.push(`${o}/${k}: baked, and the lane shipped no such entry the rule bakes`);
    if (twoSources !== c.said_by_more_than_one_source || twoWorks !== c.said_by_more_than_one_work) w1.push(`${o}: ${twoSources} entries have more than one source and ${twoWorks} more than one work, the receipt says ${c.said_by_more_than_one_source} and ${c.said_by_more_than_one_work}`);
    if (noPill.some((x) => x.key in col || x.key in ent)) w1.push(`${o}: an entry typed as printing no pill is baked`);
  }
  return { w0, w1, w2, keys, signs, lines, rows, rec, side, zone, store };
};
const books = ZONE === "all" ? zonesServed(ZONES_DIR).filter((z) => ix.books[z]) : [ZONE];
const got = books.map((z) => [z, judge(z)]).filter(([, r]) => r);
if (!got.length) { console.log(`SKIPPED — ${ZONE} carries no witnessed order; run tools/bake-witnessed-order-v1.mjs`); process.exit(3); }
const faultsOf = (w) => got.flatMap(([z, r]) => r[w].map((x) => (got.length > 1 ? `${z}: ${x}` : x))), sum = (f) => got.reduce((n, [, r]) => n + (r[f] || 0), 0);
const say = (l) => `${nf(l.length)} · ${l.slice(0, 3).join(" | ")}`;
const R = got[0][1], on = got.length > 1 ? `${got.length} books` : got[0][0];
{ const f = faultsOf("w0"); check("W0  the orders were baked from the shipped input in the repository, which reads back as the lane wrote it, against the store this book is served from", !f.length, f.length ? say(f) : `${on} · store ${index.store_version}`); }
{ const f = faultsOf("w1"); check("W1  the sidecar carries the three orders with their receipt, every shipped entry on a line, named by its row or refused, the counts by source and by work the receipt's, and the zone none of it", !f.length,
  f.length ? say(f) : `${on} · ${nf(sum("lines"))} on a line, ${nf(sum("rows"))} by their rows${got.length > 1 ? "" : ` · ${COLS.map(([o]) => { const c = R.rec.columns[o]; return `${o.replace("witnessed_", "")} ${c.baked} of ${c.shipped} (${c.said_by_more_than_one_source} said by more than one source, ${c.said_by_more_than_one_work} by more than one work)`; }).join(" · ")}`}`); }
{ const f = faultsOf("w2"); check("W2  each entry is what its own row reads: a gloss's on the line with the lane's credit, the sources whose rows say it and the store's second readings at rest, by source and by work; an entry's, a definition's or a list's by its row alone; and one whose row prints only renderings carrying Strong's sign over a plain pool refused and typed", !f.length, f.length ? say(f) : `${nf(sum("keys"))} shipped keys · ${nf(sum("signs"))} refused for Strong's sign`); }

// W3–W7 on the page
if (NODE_ONLY) { console.log("  --  W3 to W7 not judged: --node asks the laws over the files alone, and the page's laws are not passed"); console.log(bad ? `\n${bad} FAILED` : "\nW0 to W2 green; the page not judged"); process.exit(bad ? 1 : 3); }
const pw = await loadPlaywright();
const BASE = defaultZoneUrl(/^https?:/u.test(process.argv[2] || "") ? process.argv[2] : "").split("?")[0];
const b = await pw.chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 } });
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
const asked = []; p.on("request", (r) => { if (/\.orders(\.[0-9a-f]+)?\.bin/u.test(r.url())) asked.push(r.url()); });
// W7, first half: the page at rest, a word pressed, asks for no orders
await p.goto(`${BASE}?b=${ZONE}`, { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb");
await p.evaluate(async () => { const w = document.querySelector("section.seg .he-text .wb .w"); if (w) w.click(); await new Promise((r) => setTimeout(r, 1500)); });
const atRest = asked.length;
await p.addInitScript(() => { try { localStorage.clear(); } catch { /* fresh reader */ } });
// every source id beside the store, read off the overlays' own indexes, off
const OV_DIR = join("data", "overlays");
const OV_IDS = existsSync(OV_DIR) ? readdirSync(OV_DIR).filter((d) => existsSync(join(OV_DIR, d, "index.json")))
  .flatMap((d) => Object.keys(JSON.parse(readFileSync(join(OV_DIR, d, "index.json"), "utf8")).m_sources || {})) : [];
if (OV_IDS.length) await p.addInitScript((ids) => { try { localStorage.setItem("fh.sources.off", JSON.stringify(ids)); } catch { /* as above */ } }, OV_IDS);
// THE ORDER THESE CLAIMS ARE WRITTEN AGAINST: oldest first, on the older card, with every switch drawn (?rail=all): the
// orders stand behind «readings matched by spelling», and the place card, where the page rests, sorts by none of them
await p.addInitScript(() => { try { if (!localStorage.getItem("fh.def.order")) localStorage.setItem("fh.def.order", "oldest"); localStorage.setItem("fh.card", "spelling"); } catch { /* a device that remembers nothing still reads */ } });
// W7, second half: on a device that never pressed a pointing the press moves the pointing's default too (settleDefaultPointing),
// and the sidecar is asked for all the same: until 23 December 2026 that press returned before it asked, and every first press
// of the three showed the line at rest
await p.goto(`${BASE}?b=${ZONE}&rail=all&card=spelling`, { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb");
const firstBefore = asked.length;
await p.evaluate((l) => { const r = document.getElementById("rail"); if (r && !r.open) r.open = true; const x = [...document.querySelectorAll("#defRow button")].find((y) => y.textContent === l); if (x) x.click(); }, COLS[0][1]);
await p.waitForTimeout(2500);
const first = { asked: asked.length - firstBefore, laid: await p.evaluate(() => !!window.__ordersStore) };
asked.length = 0;
// the rest with the pointing pressed («keep»), so that a line that moves was moved by the order alone
await p.addInitScript(() => { try { localStorage.setItem("fh.def.order", "oldest"); localStorage.setItem("fh.pointing-stands-2026-11-06", "1"); localStorage.setItem("fh.masorah", "keep"); } catch { /* as above */ } });
await p.goto(`${BASE}?b=${ZONE}&rail=all&card=spelling`, { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb");
await p.evaluate(async () => { let g = 0; while (g < 4000) { const n = document.querySelector("section.seg.seg-wait"); if (!n) break; n.scrollIntoView({ block: "center" }); await new Promise((r) => setTimeout(r, 5)); g += 1; } window.scrollTo(0, 0); });
const beforePress = asked.length;
const offered = await p.evaluate(() => [...document.querySelectorAll("#defRow button")].map((x) => ({ t: x.textContent, dead: x.disabled })));
check("W3  the order switch offers the three positions, live on this book",
  COLS.every(([, lab]) => offered.some((x) => x.t === lab && !x.dead)), offered.map((x) => `${x.t}${x.dead ? " (dead)" : ""}`).join(" | "));

const lines = () => p.evaluate(() => [...document.querySelectorAll("section.seg .he-text .wb")].map((wb) => { const g = wb.querySelector(".g"); if (!g) return null; const c = g.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return { t: c.textContent.trim(), chip: !!g.querySelector(".g-lic"), alone: !wb.closest(".wjoin"), k: ((wb.querySelector(".w") || {}).textContent || "").normalize("NFKD").replace(/[^\u05d0-\u05ea]/gu, "") }; }));
const press = async (lab) => { await p.evaluate((l) => { const r = document.getElementById("rail"); if (r && !r.open) r.open = true; const x = [...document.querySelectorAll("#defRow button")].find((y) => y.textContent === l); if (x) x.click(); }, lab); await p.waitForTimeout(1500); };
const cardAt = (i) => p.evaluate(async (at) => {
  const wb = document.querySelectorAll("section.seg .he-text .wb")[at];
  wb.scrollIntoView({ block: "center" });
  (wb.querySelector(".w span") || wb.querySelector(".w")).click();
  const t0 = Date.now(); while (Date.now() - t0 < 5000 && !document.querySelector("#hud .r-pills button")) await new Promise((r) => setTimeout(r, 50));
  await new Promise((r) => setTimeout(r, 300));
  const say = (x) => ({ t: ((x || {}).textContent || "").trim(), by: x ? x.dataset.pointerBy || "" : "", witnessed: x ? x.dataset.witnessed || "" : "", entry: x ? x.dataset.entry === "1" : false });
  const f = { first: say(document.querySelector("#hud .r-pills button")), pressed: say(document.querySelector('#hud .r-pills button[aria-pressed="true"]')) };
  const c = document.querySelector("#hud .head button"); if (c) c.click();
  await new Promise((r) => setTimeout(r, 200));
  return f;
}, i);
const before = await lines();
const w4 = [], w6 = []; let sampled = 0;
for (const [o, lab] of COLS) {
  await press(lab);
  const now = await lines();
  const moved = now.map((x, i) => [i, x]).filter(([i, x]) => x && before[i] && x.t !== before[i].t);
  if (!moved.length && Object.keys(R.side.gloss_orders[o]).length) w4.push(`${lab}: no line moved`);
  for (const [i, x] of moved.slice(0, 5)) {
    const c = await cardAt(i);
    // a reading that took the pointers resolving to it prints them beside it on its pill alone (pointer-one-pill-rule-v1,
    // ship 5): its pill is read as the line prints it (lineOfPill)
    for (const [what, pill] of [["first", c.first], ["pressed", c.pressed]]) if (lineOfPill(pill.t, pill.by).toLowerCase() !== x.t.toLowerCase()) w4.push(`${lab}: line "${x.t}", the card's ${what} pill "${pill.t.slice(0, 60)}"`);
    if (!x.chip && !x.t.includes(" + ")) w4.push(`${lab}: "${x.t}" has no chip`);
  }
  // the words whose witnessed reading is an entry's: the first standing alone of three keys
  const ent = R.side.entries[o], seen = new Set();
  for (const [i, x] of now.map((y, j) => [j, y])) {
    if (seen.size >= 3 || !x || !x.alone || !x.t || !ent[x.k] || seen.has(x.k)) continue;
    seen.add(x.k); sampled += 1;
    if (before[i].t !== x.t) w6.push(`${lab}: ${x.k} is named by its row, and its line moved from "${before[i].t}" to "${x.t.slice(0, 60)}"`);
    const c = await cardAt(i);
    if (c.pressed.witnessed !== ent[x.k].join("|") || !c.pressed.entry) w6.push(`${lab}: ${x.k} opens on "${c.pressed.t.slice(0, 40)}"${c.pressed.witnessed ? ` of the row ${c.pressed.witnessed}` : ""}, owed the pill of the row ${ent[x.k].join("|")}`);
    // and the pill is that row's own words, not another row's of its rank and source
    else { const own = R.store.readingsOf(rowNamed(R.store.routesWhole(x.k), ent[x.k])).map(readingKey); if (!own.includes(readingKey(c.pressed.t))) w6.push(`${lab}: ${x.k} opens on "${c.pressed.t.slice(0, 40)}", and the row it names reads "${own[0].slice(0, 40)}"`); }
  }
  console.log(`  ..  ${lab}: ${moved.length} lines moved · ${seen.size} words opened on their entry`);
}
check("W4  under each, the lines move, and each sampled line is its card's first pill, pressed, with a chip", w4.length === 0, w4.slice(0, 3).join(" | "));
await press("oldest first");
const after = await lines();
const w5 = before.map((x, i) => [x, after[i]]).filter(([x, y]) => x && y && x.t !== y.t).length;
check("W5  back to oldest first, every line is what it was", w5 === 0, `${w5} differ`);
check("W6  a word whose witnessed reading is an entry keeps its line, and its card opens on that entry's pill, pressed", w6.length === 0 && sampled > 0, w6.length ? `${w6.length} · ${w6.slice(0, 3).join(" | ")}` : `${sampled} cards opened`);
check("W7  the orders sidecar is asked for when one of the three is pressed, once, and not before", atRest === 0 && firstBefore === 0 && beforePress === 0 && asked.length === 1 && first.asked === 1 && first.laid, `at rest ${atRest}, with every switch drawn ${firstBefore}, a first visit's first press ${first.asked}${first.laid ? "" : " and not laid"}, after three presses ${asked.length}`);
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall green");
process.exit(bad ? 1 : 0);
