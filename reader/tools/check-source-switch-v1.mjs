#!/usr/bin/env node
// RUN: page
// TABLED: spelling-card
// GUARDS: source-switch-rule-v1-a-reading-remembers-who-carried-it
// GUARDS: source-short-names-rule-v1-a-shelf-chip-wears-a-short-name-this-record-keeps-and-the-full-name-on-press
//
// THE SOURCE SWITCHES, PRESSED.
//
// The primary toggle the two lanes settled on: the source itself, each one
// removable, on every card. A source turned off is not asked — its rows never
// enter the pool — and the line under every word follows without a fetch,
// from the carriers and the alternate baked on the key. Two harms, told
// apart: a line that CHANGES because another carrier remains or an alternate
// leads, and a line that goes DARK because nobody else carries anything.
//
//   S1  the sources row is on the rail: one row per source key, every one
//       ON, each carrying two numbers (change · dark) and its ledger ids
//   S2  the receipt's sources agree with the chips, and its counts with the
//       zone's own gloss_m (every printed reading carries its carriers)
//   S3  a source with SOLE carriage of some line, switched off: that line
//       moves to its alternate, the chip on the line names the alternate's
//       witness, and the card's first pill says the same. Under "only this
//       pointing" (the default, 2026-11-06) a graded word's line is the
//       sidecar's row-level leader (o.l) with ITS carriers, and its
//       alternate the filter's own (o.la, 7 November 2026); an ungraded
//       word's line is the table's, with gloss_m's carriers and alternate
//   S4  a line the same source carries WITH another carrier stays carried:
//       it never goes dark, it says what its card's first pill says, and it
//       does not move unless its card's lead moved (the switched-off carrier
//       can be what ranked the reading first; the line follows the card)
//   S5  the card says how many records the switch withheld, and no pill on
//       it is carried only by the switched-off ids
//   S6  the Hebrew of the section never changed by a byte (the ink alone:
//       the English lines under it are S3's and S4's to move)
//   S7  switched back on, the line and the pool are exactly what they were
//   S8  a key whose every carrier is off and whose alternate is absent goes
//       bare on the line, marked as the reader's own doing — found on this
//       shelf or stated absent, never assumed
//
// Runs against the first served zone whose receipt carries the switches.
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import { defaultZoneUrl, zonesServed } from "./zones-on-disk-v1.mjs";
import { onlyLeaders } from "./place-leaders-v1.mjs";
import { lineOfPill } from "./card-readings-v1.mjs";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { unpackLeaders } from "./lattice-lib-v1.mjs";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };

let ZONE = null, zone = null;
for (const z of zonesServed()) {
  const s = JSON.parse(gunzipSync(readFileSync(`data/zones/${z}.bin`)).toString("utf8"));
  if (s.emitted_from && s.emitted_from.toggles && s.emitted_from.toggles.sources && s.emitted_from.toggles.sources.sources) { ZONE = z; zone = s; break; }
}
if (!ZONE) { console.log("SKIPPED — no served zone carries the source switches' receipt; run tools/regloss-zone.mjs"); process.exit(3); }
const rec = zone.emitted_from.toggles.sources;
// the lattice sidecar, for what the line reads under the default pointing
const side = existsSync(`data/zones/${ZONE}.lattice.bin`) ? unpackLeaders(JSON.parse(gunzipSync(readFileSync(`data/zones/${ZONE}.lattice.bin`)).toString("utf8"))) : null;
const spanJoin = (t) => String(t).split("/").map((x) => x.trim()).filter(Boolean).join(" + ").replace(/\.$/u, "");
// WHAT THE LINE READS AND WHO CARRIES IT, for a word standing alone under
// "oldest first" with the pointing kept ("only", the default): a graded
// surface reads the sidecar's filter leader (o.l: since 16 November 2026,
// unpointed-row-rule-v1, the rows the pointing keeps are those graded a
// match wherever any row is), carried by the kept rows it
// names, and falls to the filter's own alternate; a name that leads under
// "only" (nl) is the table's line and is left out here, its carriage being
// the table's and its alternate the leader's; an ungraded surface reads the
// table, with gloss_m's carriers and alternate
const modelOf = (surface, k, tags = null, np = false) => {
  const gm = zone.gloss_m[k]; if (!gm || !gm.by) return null;
  const gr = side && side.grades ? side.grades[surface] : null;
  if (gr && gr.o && Object.prototype.hasOwnProperty.call(gr.o, "l")) {
    // the leaders under "only" at the word's own place: its own where its gates move them (its entry's tags
    // and whether it is a name; a book whose places were not read for names reads every place as one)
    const lead = onlyLeaders(gr, tags, !side.names || np);
    if (lead.nl && zone.gloss_names && Object.prototype.hasOwnProperty.call(zone.gloss_names, k) && zone.gloss[k] === zone.gloss_names[k]) return null;
    const l = lead.l; if (!l || !Array.isArray(l[4]) || !l[4].length) return null;
    const la = lead.la;
    return { text: l[0], by: l[4], alt: la ? { text: la[0], m: la[1], by: la[4] } : null, from: "sidecar" };
  }
  return { text: zone.gloss[k], by: gm.by, alt: gm.alt || null, from: "table" };
};
// THE OVERLAYS' CHIPS (overlay-book-counts-rule-v1): Jastrow's and the
// Samaritan dictionaries' sources stand on the strip beside the receipt's, one
// chip per source key that carries something on this book, from their own
// per-book record. They never carry the line, so each costs nothing on it.
// The piece store's sources (data/piece-store, 2026-10-17) are counted in the
// same record; they share their keys with the store's TAHOT and MACULA, so
// they ride those chips (one chip per source key) and add none of their own.
const ovRec = existsSync("data/overlay-book-counts-v1.json") ? JSON.parse(readFileSync("data/overlay-book-counts-v1.json", "utf8")) : null;
const ovBook = Object.fromEntries(Object.entries((ovRec && ovRec.books && ovRec.books[ZONE]) || {})
  .filter(([, e]) => e.carries > 0 && (existsSync(`data/overlays/${e.overlay}/index.json`) || existsSync(`data/${e.overlay}/index.json`))));
// (an overlay's source the record of dictionary kinds rests shut whole on a
// book at rest stands in the rail's «Off by default» block, not on the strip:
// the owner's twelve, 19 November 2026; read off the page once it has loaded)
let ovIds = new Set(Object.keys(ovBook));
let ovKeys = new Set(Object.entries(ovBook).map(([id, e]) => e.key || id));

const BASE = (defaultZoneUrl()).split("?")[0];
const b = await pw.chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 } });
// THE ORDER THESE CLAIMS ARE WRITTEN AGAINST: oldest first. The owner made
// "at this place" the default (2026-10-03: "we dont do blanket oldest first
// anymore thats a subtoggle"); it leads wherever TAHOT reads the word, and it
// has its own check (check-line-reads-the-place-v1). A stored choice is kept.
await p.addInitScript(() => { try { if (!localStorage.getItem("fh.def.order")) localStorage.setItem("fh.def.order", "oldest"); } catch { /* a device that remembers nothing still reads */ } });
// the source signs printed, so this check asks about the source switches
// alone (signs off, the page's default since 2026-10-03, is held by
// check-line-reads-the-place-v1)
await p.addInitScript(() => { try { if (!localStorage.getItem("fh.signs")) localStorage.setItem("fh.signs", "printed"); } catch { /* a device that remembers nothing still reads */ } });
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
await p.goto(`${BASE}?b=${ZONE}&card=spelling&rail=all`, { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb");
await p.waitForTimeout(600);
console.log(`— ${ZONE} —`);
{
  const shutWhole = new Set(await p.evaluate(() => (window.__kindsHere ? window.__restsOffIds || [] : [])));
  const kept = Object.entries(ovBook).filter(([id]) => !shutWhole.has(id));
  if (kept.length !== Object.keys(ovBook).length) console.log(`  --  ${Object.keys(ovBook).length - kept.length} overlay source(s) rest shut whole here and stand in the «Off by default» block, not on the strip`);
  ovIds = new Set(kept.map(([id]) => id));
  ovKeys = new Set(kept.map(([id, e]) => e.key || id));
}

// S0 · THE SOURCES THAT REST OFF (source-defaults-rule-v1). A fresh reader is
// given the record's defaults: the sources it rests off are off, every other
// chip is on. Then this check sets an all-on reader who has seen the defaults,
// and presses the switches from there, as it always did.
// THE LINE IS THE STORE'S (overlay-rule-v2): a dictionary beside the store
// sorts on the card like any other, so a card's first pill can be Jastrow's,
// or a store reading Jastrow's 1903 year lifted, while the line, baked from the
// store, reads the store's. "The card's first pill" here is the first pill no
// overlay source carries: the sort and the bake agree among the readings the
// bake was made from (as check-card-opens-on-the-line-v1 C2 judges it).
const OV_IDS = (() => { try { return readdirSync("data/overlays").filter((d) => existsSync(`data/overlays/${d}/index.json`)).flatMap((d) => Object.keys(JSON.parse(readFileSync(`data/overlays/${d}/index.json`, "utf8")).m_sources || {})); } catch { return []; } })();
const DEFAULTS = existsSync("data/source-defaults-v1.json") ? JSON.parse(readFileSync("data/source-defaults-v1.json", "utf8")) : null;
{
  await p.waitForFunction(() => document.querySelectorAll('.rail .row[data-toggle="sources"] .dfp').length > 0, null, { timeout: 20000 }).catch(() => {});
  const fresh = await p.evaluate(() => [...document.querySelectorAll('.rail .row[data-toggle="sources"] .dfp')].map((c) => ({ key: c.dataset.key, on: c.getAttribute("aria-pressed") === "true" })));
  const rest = new Set(Object.keys((DEFAULTS && DEFAULTS.off) || {}));
  const wrong = fresh.filter((c) => c.on === rest.has(c.key));
  check("S0  a fresh reader finds the sources the record rests off switched off, and every other chip on", fresh.length > 0 && wrong.length === 0,
    `${fresh.length} chips · ${fresh.filter((c) => !c.on).length} resting off${wrong.length ? ` · astray: ${wrong.slice(0, 3).map((c) => c.key).join(", ")}` : ""}`);
  await p.evaluate((ver) => { localStorage.setItem("fh.sources.defaults", ver); localStorage.setItem("fh.sources.off", "[]"); }, String((DEFAULTS && DEFAULTS.version) || ""));
  await p.reload({ waitUntil: "networkidle" });
  await p.waitForSelector("section.seg .he-text .wb");
  await p.waitForFunction(() => document.querySelectorAll('.rail .row[data-toggle="sources"] .dfp').length > 0, null, { timeout: 20000 }).catch(() => {});
  await p.waitForTimeout(600);
}

// S1
const rail = await p.evaluate(() => {
  const row = document.querySelector('.rail .row[data-toggle="sources"]'); if (!row) return null;
  const chips = [...row.querySelectorAll(".dfp")];
  return {
    dead: row.classList.contains("dead"),
    n: chips.length,
    allOn: chips.every((c) => c.getAttribute("aria-pressed") === "true"),
    // a ledger id (M12, MSAM1) or the piece store's (PIECE:TAHOT, the lane's m id), or the BSB's (data/source-suggested)
    withIds: chips.filter((c) => /^(M[A-Z]*\d+|PIECE:[A-Z]+|BSB)( (M[A-Z]*\d+|PIECE:[A-Z]+|BSB))*$/u.test(c.dataset.ids || "")).length,
    keys: chips.map((c) => c.dataset.key),
    // what each chip says its switch costs, read off the chip — the two
    // numbers by value, in whatever words, never by the shape of a separator.
    // Since 2026-09-23 the strip wears short names and the cost rides on the
    // chip's title and on its shelf's line; a reader on a phone sees the cost
    // on the shelf switch and on press, not printed beside every chip.
    said: Object.fromEntries(chips.map((c) => [c.dataset.key, (String(c.title || "").match(/[\d,]+/gu) || []).map((x) => Number(x.replace(/,/gu, "")))])),
    // the strip's short names: which chips fell back for want of a record entry
    fallbacks: window.__shortNameFallbacks || [],
    shelvings: [...row.querySelectorAll(".shelve-opt")].map((b) => b.dataset.shelving),
    shelves: [...row.querySelectorAll(".shelf")].length,
  };
});
const keysInReceipt = new Set(Object.values(rec.sources).map((s) => s.key || ""));
// the two costs the chip must be saying, by value: the JOINT price the
// receipt bakes for the chip's own set of ids (joint-switch-cost-rule-v1),
// never a sum over its ids — a set thrown together is not the sum of its
// members. A receipt from before the rule carries no joint prices; then the
// chip says "not baked" and the cost half of S1 is not judged.
const joint = rec.joint && rec.joint.sets ? rec.joint.sets : null;
const idsByKey = new Map();
for (const [id, s] of Object.entries(rec.sources)) { const k = s.key || id; if (!idsByKey.has(k)) idsByKey.set(k, []); idsByKey.get(k).push(id); }
const costOf = new Map();
const said = (j) => (typeof j.lines_change === "number" ? { changes: Number(j.lines_change) || 0, darkens: Number(j.lines_bare) || 0 } : { changes: Number(j.changes) || 0, darkens: Number(j.darkens) || 0 });
for (const [k, ids] of idsByKey) { const j = joint && joint[[...ids].sort().join(" ")]; if (j) costOf.set(k, said(j)); }
// a key only beside the store costs nothing on the line; a key the store
// also carries keeps the store's price (its piece rows move no line)
// (and the BSB, a chip since ship 31: its readings are a file of their own, data/source-suggested, and never the line at rest)
const SUGGESTED = existsSync(join("data", "source-suggested", "index.json")) ? JSON.parse(readFileSync(join("data", "source-suggested", "index.json"), "utf8")).m || null : null;
if (rail && rail.keys.includes("bsb") && SUGGESTED) { ovIds.add("BSB"); ovKeys.add("bsb"); }
for (const k of ovKeys) if (!idsByKey.has(k)) costOf.set(k, { changes: 0, darkens: 0 });
const wrongCost = rail ? rail.keys.filter((k) => {
  const want = costOf.get(k), said = (rail.said || {})[k] || [];
  if (!want) return !!joint;   // no joint price baked: not judged
  // a cost of zero may be left unsaid in words; a non-zero one may not
  return (want.changes && !said.includes(want.changes)) || (want.darkens && !said.includes(want.darkens));
}) : [];
check("S1  the sources row is on the rail, every chip on, each saying what its switch costs and carrying its ids",
  rail && !rail.dead && rail.n > 0 && rail.allOn && wrongCost.length === 0 && rail.withIds === rail.n,
  rail ? `${rail.n} chips · ${joint ? `${rail.n - wrongCost.length} say their joint costs` : "no joint prices baked on this book; costs not judged"} · ${rail.withIds} with ids${wrongCost.length ? ` · not saying them: ${wrongCost.slice(0, 3).join(", ")}` : ""}` : "no row");
// S1f · every shelf's cost is the baked joint price of its own set of ids
const shelfCosts = await p.evaluate(() => {
  const row = document.querySelector('.rail .row[data-toggle="sources"]');
  const out = [];
  for (const sid of ["century", "language", "license"]) {
    row.querySelector(`.shelve-opt[data-shelving="${sid}"]`).click();
    for (const sh of row.querySelectorAll(".shelf")) { const sw = sh.querySelector(".shelf-sw"); out.push({ sid, title: sh.dataset.shelf, ids: (sw.dataset.ids || "").split(" ").filter(Boolean).sort().join(" "), known: sw.dataset.costKnown === "true", said: (String(sw.title).match(/[\d,]+/gu) || []).map((x) => Number(x.replace(/,/gu, ""))) }); }
  }
  row.querySelector('.shelve-opt[data-shelving="century"]').click();
  return out;
});
// a shelf is priced by its store ids: an overlay's ids move no line
for (const s of shelfCosts) s.storeIds = s.ids.split(" ").filter((id) => id && !ovIds.has(id)).join(" ");
const shelfWrong = joint ? shelfCosts.filter((s) => {
  if (!s.storeIds) return !s.known;   // a shelf of overlay sources alone: priced, and it moves no line
  const j = joint[s.storeIds]; if (!j) return !s.known ? false : true; const w = said(j); return (w.changes && !s.said.includes(w.changes)) || (w.darkens && !s.said.includes(w.darkens)); }) : [];
const shelfUnbaked = shelfCosts.filter((s) => !s.known);
check("S1f every shelf says the joint price baked for its own set, or says it is not baked — never a sum",
  shelfWrong.length === 0 && (!joint || shelfUnbaked.length === 0),
  `${shelfCosts.length} shelves · ${shelfUnbaked.length} not baked${shelfWrong.length ? ` · astray: ${shelfWrong.slice(0, 2).map((s) => `${s.sid}/${s.title}`).join(", ")}` : ""}`);
// S1b · the short names. Every chip on the strip wears the record's name for
// its key (source-short-names-rule-v1); a chip with no entry falls back to its
// own label cut short, and this says which, so the record can be completed.
check("S1b every chip wears a short name from the record",
  rail && rail.fallbacks.length === 0,
  rail ? (rail.fallbacks.length ? `falling back: ${rail.fallbacks.join(", ")}` : `${rail.n} chips named by data/source-short-names-v1.json`) : "no row");

// S1c · THREE SHELVINGS, ONE STRIP. The chooser offers century, language and
// license; under each the same chips stand with the same ids — a shelving is a
// way of reading the strip, not a different set of switches. A shelving may
// hold every chip on one shelf (since 19 November 2026 only the Bible
// dictionaries stand on the strip of a book at rest, so «language» is one
// shelf, the Bible's Hebrew), and at least one shelving divides the strip.
const under = async (id) => p.evaluate((sid) => {
  const row = document.querySelector('.rail .row[data-toggle="sources"]');
  const b = row && row.querySelector(`.shelve-opt[data-shelving="${sid}"]`); if (!b) return null;
  b.click();
  const chips = [...row.querySelectorAll(".dfp")].map((c) => `${c.dataset.key}=${c.dataset.ids}`).sort();
  return { chips, shelves: [...row.querySelectorAll(".shelf")].map((sh) => ({ title: sh.dataset.shelf, n: sh.querySelectorAll(".dfp").length, state: sh.querySelector(".shelf-sw").getAttribute("aria-checked") })), pressed: b.getAttribute("aria-pressed") };
}, id);
const byShelving = {};
for (const id of ["century", "language", "license"]) byShelving[id] = await under(id);
const sameChips = ["language", "license"].every((id) => byShelving[id] && byShelving.century && JSON.stringify(byShelving[id].chips) === JSON.stringify(byShelving.century.chips));
check("S1c the chooser offers three shelvings and each regroups the same chips with the same ids",
  rail && JSON.stringify(rail.shelvings) === JSON.stringify(["century", "language", "license"]) && sameChips
    && Object.values(byShelving).every((v) => v && v.shelves.length >= 1 && v.shelves.reduce((a, x) => a + x.n, 0) === rail.n)
    && Object.values(byShelving).some((v) => v && v.shelves.length >= 2),
  Object.entries(byShelving).map(([k, v]) => `${k}: ${v ? v.shelves.map((x) => `${x.title} ${x.n}`).join(" · ") : "?"}`).join("  |  "));

// S1d · the century shelves are cut where the reading order cuts its era
// tier — one constant, said in AM, read off the page rather than typed here
const eraCut = await p.evaluate(() => window.__eraCutAD);
const centuryOK = await p.evaluate((cut) => {
  const row = document.querySelector('.rail .row[data-toggle="sources"]');
  row.querySelector('.shelve-opt[data-shelving="century"]').click();
  const bad = [];
  for (const sh of row.querySelectorAll(".shelf")) {
    const title = sh.dataset.shelf;
    // a chip stands on the shelf of its WORDING century (the owner's ruling),
    // said in AM; "none" stands on no year given
    const cutC = Math.ceil((cut + 3760) / 100);
    for (const c of sh.querySelectorAll(".dfp")) {
      const cen = String(c.dataset.century);
      const dated = /^\d+$/.test(cen);
      if (title === "no year given" ? dated : !dated) bad.push(`${c.dataset.key}@${title}`);
      else if (dated && parseInt(title, 10) !== Number(cen)) bad.push(`${c.dataset.key}:${cen}@${title}`);
      else if (dated && (Number(cen) <= cutC) !== (parseInt(title, 10) <= cutC)) bad.push(`${c.dataset.key}:${cen}@${title}`);
    }
  }
  return bad;
}, eraCut);
check("S1d the century shelves follow the era cut the reading order uses",
  Number.isInteger(eraCut) && eraCut + 3760 === 5700 && centuryOK.length === 0,
  `era cut ${eraCut} AD = ${eraCut + 3760} AM${centuryOK.length ? ` · astray: ${centuryOK.slice(0, 3).join(", ")}` : ""}`);

// S1e · A SHELF SWITCH FLIPS THE WHOLE SHELF. Off turns off exactly its chips
// and no other; one chip pressed back on makes the shelf say "mixed"; pressing
// a mixed shelf turns it off; pressing an off shelf turns it on. Then every
// chip is on again for the rest of this check.
const shelfPlay = await p.evaluate(() => {
  const row = document.querySelector('.rail .row[data-toggle="sources"]');
  const sh = [...row.querySelectorAll(".shelf")].find((x) => x.querySelectorAll(".dfp").length >= 2); if (!sh) return null;
  const title = sh.dataset.shelf;
  const inShelf = () => [...row.querySelector(`.shelf[data-shelf="${CSS.escape(title)}"]`).querySelectorAll(".dfp")];
  const others = () => [...row.querySelectorAll(".dfp")].filter((c) => !inShelf().includes(c));
  const sw = () => row.querySelector(`.shelf[data-shelf="${CSS.escape(title)}"] .shelf-sw`);
  const out = { title, n: inShelf().length };
  sw().click();
  out.afterOff = { shelfAllOff: inShelf().every((c) => c.getAttribute("aria-pressed") === "false"), othersAllOn: others().every((c) => c.getAttribute("aria-pressed") === "true"), state: sw().getAttribute("aria-checked"), says: row.querySelector(`.shelf[data-shelf="${CSS.escape(title)}"] .shelf-count`).textContent };
  inShelf()[0].click();
  out.afterOne = { state: sw().getAttribute("aria-checked"), says: row.querySelector(`.shelf[data-shelf="${CSS.escape(title)}"] .shelf-count`).textContent };
  sw().click();
  out.afterMixedPress = { state: sw().getAttribute("aria-checked"), shelfAllOff: inShelf().every((c) => c.getAttribute("aria-pressed") === "false") };
  sw().click();
  out.afterOn = { state: sw().getAttribute("aria-checked"), allOn: [...row.querySelectorAll(".dfp")].every((c) => c.getAttribute("aria-pressed") === "true") };
  return out;
});
check("S1e a shelf switch turns off exactly its shelf, says mixed when one comes back, and turns the shelf on again",
  shelfPlay && shelfPlay.afterOff.shelfAllOff && shelfPlay.afterOff.othersAllOn && shelfPlay.afterOff.state === "false" && /off:/.test(shelfPlay.afterOff.says)
    && shelfPlay.afterOne.state === "mixed" && new RegExp(`\\b${shelfPlay.n - 1} off\\b`).test(shelfPlay.afterOne.says)
    && shelfPlay.afterMixedPress.state === "false" && shelfPlay.afterMixedPress.shelfAllOff
    && shelfPlay.afterOn.state === "true" && shelfPlay.afterOn.allOn,
  shelfPlay ? `${shelfPlay.title} (${shelfPlay.n}) · off "${shelfPlay.afterOff.says}" · one back "${shelfPlay.afterOne.says}" · mixed→${shelfPlay.afterMixedPress.state} · on→${shelfPlay.afterOn.state}` : "no shelf with two chips");

// S2
const byCount = Object.values(zone.gloss_m || {}).filter((e) => Array.isArray(e.by) && e.by.length).length;
check("S2  the receipt agrees with the chips and with gloss_m",
  rail && rail.n === new Set([...keysInReceipt, ...ovKeys]).size && rec.counts.keys_with_carriers === byCount && byCount > 0,
  `${rail ? rail.n : "?"} chips vs ${keysInReceipt.size} source keys + ${[...ovKeys].filter((k) => !keysInReceipt.has(k)).length} beside the store only${[...ovKeys].some((k) => keysInReceipt.has(k)) ? ` (${[...ovKeys].filter((k) => keysInReceipt.has(k)).length} riding a store chip)` : ""} · ${byCount} keys carry their carriers (receipt ${rec.counts.keys_with_carriers})`);

// pick the switch: a source key whose ids solely carry some visible line with
// a baked alternate, AND carry some other visible line with a second carrier
const visible = await p.evaluate(() => [...document.querySelectorAll("section.seg .he-text .wb")].slice(0, 120).map((wb, i) => {
  const g = wb.querySelector(".g"); const w = wb.querySelector(".w");
  return { i, s: w ? w.textContent.trim() : "", tg: wb.__word && wb.__word.tg ? [].concat(wb.__word.tg) : wb.__word && wb.__word.te ? [].concat(wb.__word.te) : null, np: !!(wb.__word && wb.__word.np), bare: !g || g.classList.contains("bare"), regions: wb.querySelectorAll(".wr").length, line: g ? g.textContent.replace(/\s+/g, " ").trim() : "" };
}));
const kOf = (s) => { for (const sec of zone.sections) for (const w of sec.words || []) if (w.s === s) return w.k || (w.w && w.w[0] && w.w[0].k) || null; return null; };
const groups = new Map();
for (const [id, s] of Object.entries(rec.sources)) { const gk = s.key || id; if (!groups.has(gk)) groups.set(gk, []); groups.get(gk).push(id); }
let pick = null, modelled = 0, disagree = 0;
const lineSays = (v) => v.line.replace(/\s*(CC|Public|License).*$/u, "").trim().toLowerCase();
for (const [gk, ids] of groups) {
  const set = new Set(ids);
  let sole = null, shared = null, dark = null;
  for (const v of visible) {
    if (v.bare || v.regions > 1) continue;
    const k = kOf(v.s); const gm = k && zone.gloss_m[k]; if (!gm || !gm.by) continue;
    const model = modelOf(v.s, k, v.tg, v.np); if (!model) continue;
    // the model must read what the page prints, or it models nothing
    modelled += 1;
    if (spanJoin(model.text).toLowerCase() !== lineSays(v)) { disagree += 1; continue; }
    const all = model.by.every((m) => set.has(m)), some = model.by.some((m) => set.has(m));
    if (all && model.alt && !model.alt.by.every((m) => set.has(m)) && !sole) sole = { ...v, k, gm, model };
    if (all && !model.alt && !dark) dark = { ...v, k, gm, model };
    if (some && !all && !shared) shared = { ...v, k, gm, model };
  }
  if (sole && shared) { pick = { gk, ids, sole, shared, dark }; break; }
}
check("  a source that solely carries one visible line (with an alternate) and shares another stands on the page, and the lines read as modelled", !!pick && disagree === 0,
  `${modelled} lines modelled, ${disagree} read otherwise · ${pick ? `${pick.gk} (${pick.ids.join(" ")}) · sole: ${pick.sole.s} "${pick.sole.line}" (${pick.sole.model.from}) · shared: ${pick.shared.s}` : "none in the first 120 words"}`);
// the Hebrew ink of the first section, without the English lines under it
const inkOf = () => p.evaluate(() => { const c = document.querySelector("section.seg .he-text").cloneNode(true); c.querySelectorAll(".g").forEach((x) => x.remove()); return c.textContent; });
// what a word's card offers first, and its line without the chip
const leadOf = (i) => p.evaluate(async ([i, ov]) => {
  const wb = document.querySelectorAll("section.seg .he-text .wb")[i];
  (wb.querySelector(".w span") || wb.querySelector(".w")).click();
  const t0 = Date.now(); while (Date.now() - t0 < 5000 && !document.querySelector("#hud .r-pills button")) await new Promise((r) => setTimeout(r, 50));
  await new Promise((r) => setTimeout(r, 300));
  const ovs = new Set(ov);
  const lead = [...document.querySelectorAll("#hud .r-pills button")].find((b) => !String(b.dataset.by || "").split(" ").some((m) => ovs.has(m))) || {};
  const first = (lead.textContent || "").trim(), firstBy = (lead.dataset && lead.dataset.pointerBy) || "";
  const x = document.querySelector("#hud .head button"); if (x) x.click();
  await new Promise((r) => setTimeout(r, 200));
  const g = wb.querySelector(".g").cloneNode(true); g.querySelectorAll(".g-lic").forEach((c) => c.remove());
  return { first, firstBy, line: g.textContent.replace(/\s+/g, " ").trim() };
}, [i, OV_IDS]);
const sharedBefore = pick ? await leadOf(pick.shared.i) : null;
const heBefore = await inkOf();

// switch it off
const pressed = await p.evaluate((gk) => {
  const r = document.getElementById("rail"); if (r && !r.open) r.open = true;
  const btn = document.querySelector(`.rail .row[data-toggle="sources"] .dfp[data-key="${CSS.escape(gk)}"]`);
  if (!btn) return false; btn.click(); return true;
}, pick ? pick.gk : "");
await p.waitForTimeout(700);
const after = await p.evaluate((idx) => idx.map((i) => { const wb = document.querySelectorAll("section.seg .he-text .wb")[i]; const g = wb.querySelector(".g"); return { line: g.textContent.replace(/\s+/g, " ").trim(), chip: (g.querySelector(".g-lic") || {}).title || "", bare: g.classList.contains("bare") }; }), pick ? [pick.sole.i, pick.shared.i] : [0, 0]);
// S3
const altText = pick ? spanJoin(pick.sole.model.alt.text) : "";
check("S3  the solely-carried line moved to its alternate, and its chip names the alternate's witness",
  pressed && pick && after[0].line.toLowerCase().startsWith(altText.toLowerCase().slice(0, 12)) && after[0].chip.includes(pick.sole.model.alt.m.slice(0, 20)),
  pick ? `"${pick.sole.line}" -> "${after[0].line}" · alt "${altText}" · chip "${after[0].chip.slice(0, 50)}"` : "");
// S4 · held still outright until the line came to follow the card
// (2026-09-24): with one carrier off, the card can rank the reading lower —
// the carrier switched off may be what put it first — and the line says what
// the card now says. It never goes dark, and it moves only with the card.
const sharedAfter = pick ? await leadOf(pick.shared.i) : null;
const same = (a, b) => String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
// a reading that took the pointers resolving to it prints them beside it on its pill alone (pointer-one-pill-rule-v1,
// ship 5): a first pill is read as the line prints it (lineOfPill)
const s4 = pick && sharedBefore && sharedAfter && !after[1].bare && same(sharedAfter.line, lineOfPill(sharedAfter.first, sharedAfter.firstBy))
  && (same(sharedBefore.first, sharedAfter.first) ? after[1].line === pick.shared.line : true);
check("S4  the shared line stays carried: never dark, its card's first pill, and still unless the card's lead moved", s4,
  pick && sharedAfter ? `"${pick.shared.line}" (carriers ${pick.shared.model.by.join(",")}) -> "${after[1].line}" · card led "${sharedBefore.first}", now "${sharedAfter.first}" · line "${sharedAfter.line}" bare ${after[1].bare}` : "");

// S5 · open the card on the moved word
await p.evaluate((i) => { const w = document.querySelectorAll("section.seg .he-text .wb")[i]; (w.querySelector(".w span") || w.querySelector(".w")).click(); }, pick ? pick.sole.i : 0);
await p.waitForTimeout(900);
const card = await p.evaluate((ov) => {
  const h = document.querySelector("#hud"); if (!h || h.hidden) return null;
  const pills = h.querySelector(".r-pills");
  const ovs = new Set(ov);
  const firstStore = [...pills.querySelectorAll("button")].find((b) => !String(b.dataset.by || "").split(" ").some((m) => ovs.has(m)));
  return { withheld: Number(pills.dataset.withheldBySources || 0), rows: Number(pills.dataset.rows || 0), note: (h.querySelector(".sources-withheld") || {}).textContent || "", first: (firstStore || {}).textContent || "", firstBy: ((firstStore || {}).dataset || {}).pointerBy || "", bys: [...pills.querySelectorAll("button")].map((x) => x.dataset.by || "") };
}, OV_IDS);
const off = new Set(pick ? pick.ids : []);
const creditsOff = card ? card.bys.filter((by) => by.split(" ").every((m) => off.has(m))).length : -1;
check("S5  the card says how many records the switch withheld, and no pill is carried only by the switched-off ids",
  card && card.withheld > 0 && /withheld by your source switch/u.test(card.note) && creditsOff === 0,
  card ? `${card.withheld} of ${card.rows} withheld · "${card.note}" · pills credited only to the off ids: ${creditsOff}` : "no card");
check("    and the card's first pill no overlay source carries is the line", card && pick && lineOfPill(card.first.trim(), card.firstBy).toLowerCase() === after[0].line.replace(/\s*(CC|Public|License).*$/u, "").trim().toLowerCase(), card ? `pill "${card.first}" · line "${after[0].line}"` : "");

// S6
const heAfter = await inkOf();
check("S6  the Hebrew of the section never changed by a byte", heBefore === heAfter, `${heAfter.length} characters`);

// S7 · back on
await p.evaluate(() => { const h = document.getElementById("hud"); const x = h && h.querySelector(".head button"); if (x) x.click(); });
await p.evaluate((gk) => { const btn = document.querySelector(`.rail .row[data-toggle="sources"] .dfp[data-key="${CSS.escape(gk)}"]`); if (btn) btn.click(); }, pick ? pick.gk : "");
await p.waitForTimeout(700);
const back = await p.evaluate((i) => { const g = document.querySelectorAll("section.seg .he-text .wb")[i].querySelector(".g"); return g.textContent.replace(/\s+/g, " ").trim(); }, pick ? pick.sole.i : 0);
const onAgain = await p.evaluate(() => [...document.querySelectorAll('.rail .row[data-toggle="sources"] .dfp')].every((c) => c.getAttribute("aria-pressed") === "true"));
check("S7  switched back on, the line is what it was and every chip is on", pick && back === pick.sole.line && onAgain, pick ? `"${back}"` : "");

// S8 · the dark case, if this book has one in view
if (pick && pick.dark) {
  await p.evaluate((gk) => { const btn = document.querySelector(`.rail .row[data-toggle="sources"] .dfp[data-key="${CSS.escape(gk)}"]`); if (btn) btn.click(); }, pick.gk);
  await p.waitForTimeout(700);
  const d = await p.evaluate((i) => { const g = document.querySelectorAll("section.seg .he-text .wb")[i].querySelector(".g"); return { bare: g.classList.contains("bare"), line: g.textContent.trim() }; }, pick.dark.i);
  check("S8  a line whose every carrier is off and which has no alternate goes bare", d.bare && d.line === "", `${pick.dark.s} · was "${pick.dark.line}"`);
  await p.evaluate((gk) => { const btn = document.querySelector(`.rail .row[data-toggle="sources"] .dfp[data-key="${CSS.escape(gk)}"]`); if (btn) btn.click(); }, pick.gk);
} else {
  console.log(`  --  S8  no visible word in the first 120 is solely carried by ${pick ? pick.gk : "the chosen source"} with no alternate — the dark case has no site here today`);
}

await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
