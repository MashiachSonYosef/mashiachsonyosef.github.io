// RUN: page
// TABLED: spelling-card pieces
// THE PIECE STORE SERVED (Moses, FOR-ELIJAH-v77, 2026-10-17; the owner,
// 2026-10-16: "each piece in the + sign is RMD (r pill, M license, D
// definition)"; "share the record, never share the claim"; "no default
// outside the system"): the lane's normalized piece store, records once under
// a hash id and claims apart, served per book by tools/bake-piece-store-v1.mjs
// and read by the card at one cell's own place. Every place asked of the page
// is found in the served data, never named here (check-scope-derived S1).
//   P1  data/piece-store/index.json names PIECE:TAHOT and PIECE:MACULA, each
//       CC BY 4.0, lists its books, and received what the relays state (v77's
//       first line: 778,083 records, 1,296,994 claims; v86, the mend of the
//       pieces with no English: 15 records new, so 778,098; its counts table:
//       per kind); for each kind, the claims the files serve and the claims
//       the index's rules withhold add up to the relay's, and no piece of a
//       division is withheld as a join
//   P2  the book files hold exactly the served claims; every claim's rid
//       names a record in its file; a record is [m, headword, R, year] with
//       m a named source; letters a <= b; a claim is ten short slots, its
//       only text its English slice (share the record, never the claim)
//   P3  the first word both sources divide alike, reading its first piece
//       alike: that piece reads so by PIECE:MACULA and PIECE:TAHOT, and the
//       word's whole form carries no join of the lane's; the first word
//       neither divides carries every whole-word claim at its place, and no
//       other
//   P4  the same for an undivided word in another book (its own file)
//   P5  the piece sources ride their source's chip on the sources row (one
//       chip per source key), and TAHOT switched off takes PIECE:TAHOT off
//       the card
//   P6  A CELL GETS ITS OWN PLACE'S CLAIMS AND NO OTHER (the review of
//       2026-10-17): in the first maqaf pair whose first word opens with a
//       letter the next word's suffix repeats, the first word's piece
//       carries its own claims and never the suffix's; in the first word
//       whose division opens and closes on the same letter, that letter
//       claims nothing (the card asks once per surface and cannot say which)
//       and the piece between carries exactly its own claims
//   P7  A PIECE ROW NEVER LEADS: on every card opened here, no reading the
//       store or an overlay also prints is led by a piece row (the record
//       shown, its M, its license and the line's credit are theirs)
//   P8  the export cites no piece row, after a card at the section was open
//       (the verse of an undivided word whose whole-word claims the card
//       showed: the old page's open place leaked into the export there)
//   P9  a piece file that did not arrive is asked again: the first fetch of
//       the book's file fails, and the next card at the same cell carries
//       its claims (a card that opens on the core block of its set asks as it
//       opens, core-block-rule-v1: that open is the first ask)
// P2 also: no TAHOT record is named at two words of a verse (a line over two
// ink words gives the later word the first word's English), and the sources
// row's counts record pins this piece index and counts what its files serve.
// P7's place is found too: the first undivided word whose MACULA reading a
// store row prints, every such row undated or dated after MACULA's 2022, the
// place the old record order let MACULA lead.
// Usage: node tools/check-piece-store-v1.mjs [url]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { openRouteStore } from "./gloss-store-v1.mjs";
import { gunzipSync } from "node:zlib";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { defaultZoneUrl, zonesServed } from "./zones-on-disk-v1.mjs";
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const DIR = "data/piece-store/";
// what the relays state they handed over: v77's first line ("records
// 778,083; claims 1,296,994") and its counts table ("claims, kind WHOLE_WORD
// | 608,654", DIVISION 615,724, RUN 72,616), the 39 books of the lane's
// index, and v86's "new records 15" (a mended claim keeps its kind, so the
// claims and their kinds stand)
const RELAY = { claims: 1296994, records: 778083 + 15, books: 39, kinds: { WHOLE_WORD: 608654, DIVISION: 615724, RUN: 72616 } };
const ix = JSON.parse(readFileSync(`${DIR}index.json`, "utf8"));
const M = ix.m_sources || {};
const c = ix.counts || {};
const W = c.withheld || {};
check("P1 the two PIECE sources, CC BY 4.0", ["PIECE:TAHOT", "PIECE:MACULA"].every((m) => M[m] && M[m].licensePosture === "cc_by_4_0"), Object.keys(M).join(" "));
check("P1 the relay's claims and records received, its books listed", c.claims_received && c.claims_received.value === RELAY.claims && c.records_received && c.records_received.value === RELAY.records && Array.isArray(ix.books) && ix.books.length === RELAY.books,
  `claims ${c.claims_received && c.claims_received.value} · records ${c.records_received && c.records_received.value} · ${Array.isArray(ix.books) ? ix.books.length : "no"} books listed`);
// the book files are the index's books (the blank ledger stands beside the
// index under its own name and is read by P10)
const here = new Set(readdirSync(DIR));
const files = (ix.books || []).map((bk) => `${bk}.json`).filter((f) => here.has(f));
let claims = 0, badRid = 0, badRec = 0, badLetters = 0, long = 0, recs = 0;
const byKind = {};
const BOOKS = {};
for (const f of files) {
  const pb = JSON.parse(readFileSync(DIR + f, "utf8")); BOOKS[pb.book] = pb;
  for (const r of Object.values(pb.records)) { recs += 1; if (!(Array.isArray(r) && r.length === 4 && M[r[0]])) badRec += 1; }
  for (const cl of Object.values(pb.places)) for (const k of cl) {
    claims += 1; byKind[k[2]] = (byKind[k[2]] || 0) + 1;
    if (k.length !== 10) long += 1;
    if (k[7] && !pb.records[k[7]]) badRid += 1;
    if (k[4] != null && !(k[4] <= k[5])) badLetters += 1;
  }
}
const withheldOf = (kind) => Object.values(W).reduce((t, w) => t + ((w.per_kind || {})[kind] || 0), 0);
const kindsAdd = Object.entries(RELAY.kinds).map(([k, v]) => ({ k, served: byKind[k] || 0, withheld: withheldOf(k), relay: v }));
check("P1 each kind: served in the files + withheld by the index's rules = the relay's", kindsAdd.every((x) => x.served + x.withheld === x.relay) && Object.values(W).every((w) => w.why),
  kindsAdd.map((x) => `${x.k} ${x.served} + ${x.withheld} = ${x.served + x.withheld} (relay ${x.relay})`).join(" · "));
check("P1 no piece of a division is withheld as a join", Object.entries(W).filter(([k]) => /^joins_/u.test(k)).every(([, w]) => !((w.per_kind || {}).DIVISION)), Object.entries(W).map(([k, w]) => `${k} ${JSON.stringify(w.per_kind)}`).join(" · "));
check("P2 the book files, the index's served claims and records", files.length === RELAY.books && claims === c.claims.value && recs === c.records_named.value && c.records_named.value + ((c.records_not_named || {}).value || 0) === RELAY.records, `${files.length} books ${claims} claims ${recs} records (+ ${(c.records_not_named || {}).value} not named)`);
check("P2 every rid names a record in its file", badRid === 0, `${badRid} unnamed`);
check("P2 records [m, headword, R, year], m a named source", badRec === 0, `${badRec} off`);
check("P2 letters a <= b; a claim is ten short slots", badLetters === 0 && long === 0, `${badLetters} letters, ${long} long`);
{ let twice = 0; const eg = [];
  for (const [bk, pb] of Object.entries(BOOKS)) {
    const at = new Map();
    for (const [key, cl] of Object.entries(pb.places)) { const [cc, vv, ww] = key.split(":"); for (const k of cl) if (k[1] === "tahot" && k[7]) { const id = `${k[7]}\u0001${cc}:${vv}`; if (!at.has(id)) at.set(id, new Set()); at.get(id).add(ww); } }
    for (const [id, ws] of at) if (ws.size > 1) { twice += 1; if (eg.length < 3) eg.push(`${bk} ${id.split("\u0001")[1]} words ${[...ws].join(",")}`); }
  }
  check("P2 no TAHOT record is named at two words of a verse", twice === 0, twice ? eg.join(" | ") : "every TAHOT line at one word"); }
{ const rec = JSON.parse(readFileSync("data/overlay-book-counts-v1.json", "utf8"));
  const pinned = ((rec.overlays || {})["piece-store"] || {}).index_sha256;
  const sha = createHash("sha256").update(readFileSync(`${DIR}index.json`)).digest("hex");
  let off = 0; const eg = [];
  for (const [bk, pb] of Object.entries(BOOKS)) {
    const want = {};
    for (const cl of Object.values(pb.places)) { const seen = new Set(); for (const k of cl) { const r = k[6] && !k[9] && k[7] ? pb.records[k[7]] : null; if (!r || !M[r[0]]) continue; const e = want[r[0]] || (want[r[0]] = { carries: 0, rows: 0 }); e.rows += 1; if (!seen.has(r[0])) { seen.add(r[0]); e.carries += 1; } } }
    for (const m of Object.keys(M)) { const have = ((rec.books || {})[bk] || {})[m] || { carries: 0, rows: 0 }; const w = want[m] || { carries: 0, rows: 0 }; if (have.carries !== w.carries || have.rows !== w.rows) { off += 1; if (eg.length < 3) eg.push(`${bk} ${m} ${have.carries}/${have.rows} vs ${w.carries}/${w.rows}`); } }
  }
  check("P2 the sources row's counts record pins this piece index and counts what its files serve", pinned === sha && off === 0, `${pinned === sha ? "pinned" : `pins ${String(pinned).slice(0, 12)}, served ${sha.slice(0, 12)}`} · ${off} book-source counts off${eg.length ? ": " + eg.join(" | ") : ""}`); }

// P2b THE COUNTS RECORD IS TODAY'S (10 November 2026). The record the sources
// row is drawn from is baked from the served zones and from the dictionaries
// beside the store. A work went up on 8 November and the record was not
// baked again: that work's page drew no chip for any of those dictionaries,
// the record's pins were a week old, and nothing said so. The bake is a step
// of the round now, and this holds its outcome: the record lists every work
// the door serves and no other, and pins each index as it stands.
{ const rec = JSON.parse(readFileSync("data/overlay-book-counts-v1.json", "utf8"));
  const served = zonesServed();
  const counted = Object.keys(rec.books || {});
  const missing = served.filter((z) => !(rec.books || {})[z]), extra = counted.filter((z) => !served.includes(z));
  const stale = Object.entries(rec.overlays || {}).filter(([name, o]) => {
    const at = [`data/overlays/${name}/index.json`, `data/${name}/index.json`].find((x) => existsSync(x));
    return !at || createHash("sha256").update(readFileSync(at)).digest("hex") !== o.index_sha256;
  }).map(([name]) => name);
  check("P2b the counts record lists every served work and pins each dictionary beside the store as it stands",
    missing.length === 0 && extra.length === 0 && stale.length === 0,
    `${served.length} served, ${counted.length} counted${missing.length ? ` · served and not counted: ${missing.join(", ")}` : ""}${extra.length ? ` · counted and not served: ${extra.join(", ")}` : ""}${stale.length ? ` · pinned as it no longer stands: ${stale.join(", ")}` : ` · ${Object.keys(rec.overlays || {}).length} indexes pinned as they stand`}`); }

// P10 THE BLANK LEDGER BESIDE THE INDEX (piece store v2.1, FOR-ELIJAH-v86):
// every served row with no English is listed with one of the lane's classes,
// at its own place and key; no listed row is served with English; the mended
// rows are under mended, as many as the patch's lines
{ const bl = JSON.parse(readFileSync(`${DIR}blank-ledger-v1.json`, "utf8"));
  const key = (x) => x.slice(0, 6).join("|");
  let blank = 0, listed = 0, unlisted = 0, withEnglish = 0, badClass = 0;
  for (const [bk, pb] of Object.entries(BOOKS)) {
    const bb = (bl.books || {})[bk] || {};
    for (const [place, rows] of Object.entries(pb.places)) {
      const want = (bb[place] || []).map(key);
      for (const r of rows) { if (r[6] === null || r[6] === "") { blank += 1; const i = want.indexOf(key(r)); if (i < 0) unlisted += 1; else want.splice(i, 1); } }
      withEnglish += want.length;
    }
    for (const rows of Object.values(bb)) for (const r of rows) { listed += 1; if (!(bl.classes || [])[r[6]]) badClass += 1; }
  }
  const mendedRows = Object.values(bl.mended || {}).reduce((t, b) => t + Object.values(b).reduce((u, rows) => u + rows.length, 0), 0);
  check("P10 the blank ledger beside the index lists every served row with no English, with a class, and no row with English", blank > 0 && blank === listed && unlisted === 0 && withEnglish === 0 && badClass === 0 && (bl.classes || []).every((c) => c.name && c.def) && mendedRows === ((bl.counts || {}).mended_served || {}).value + ((bl.counts || {}).mended_withheld || {}).value,
    `${blank} served rows with no English · ${listed} listed · ${unlisted} unlisted · ${withEnglish} listed but served with English · ${mendedRows} mended (${JSON.stringify(Object.fromEntries((bl.classes || []).map((c) => [c.name, ((bl.counts || {}).per_class || {})[c.name] && bl.counts.per_class[c.name].served_blank])))})`); }

// ---- the places, found in the served data ----
const letters = (s) => [...String(s || "")].filter((ch) => ch >= "\u05d0" && ch <= "\u05ea").join("");
const low = (t) => String(t).trim().toLowerCase();
const SERVED = zonesServed("data/zones").filter((bk) => BOOKS[bk]);
const zoneCache = new Map();
const zoneOf = (bk) => zoneCache.get(bk) || zoneCache.set(bk, JSON.parse(gunzipSync(readFileSync(`data/zones/${bk}.bin`)).toString("utf8"))).get(bk);
const numbered = (sec) => (sec.words || []).filter((w) => !w.mark);   // as the page numbers them
const isKq = (w) => !!(w.kq || (w.w && w.w.some((r) => r.role)));
const joinsNext = (w) => !!(w.presentation_join && w.presentation_join.join_next_without_separator);
const joinsPrev = (w) => !!(w.presentation_join && w.presentation_join.join_previous_without_separator);
const alone = (ws, i) => !isKq(ws[i]) && !joinsNext(ws[i]) && !joinsPrev(ws[i]) && !(i > 0 && joinsNext(ws[i - 1]));
const servedAt = (bk, ref, n) => (BOOKS[bk].places[`${ref}:${n}`] || []).filter((k) => k[6] && !k[9] && BOOKS[bk].records[k[7]]);
const claimsAt = (bk, ref, n, a, b, reading = "form") => servedAt(bk, ref, n).filter((k) => k[4] === a && k[5] === b && k[3] === reading).map((k) => ({ R: low(k[6]), m: BOOKS[bk].records[k[7]][0] }));
// a word's TAHOT division on the page (its pg), as letter ranges
const pgRanges = (w) => { if (!Array.isArray(w.pg) || w.pg.length < 2 || w.pg.some((x) => !x || !x.k)) return null; let a = 0; return w.pg.map((x) => { const L = letters(x.k).length; const r = [a, a + L - 1]; a += L; return r; }); };
const divides = (bk, ref, n, src, ranges) => ranges.every(([a, b]) => servedAt(bk, ref, n).some((k) => k[1] === src && k[2] === "DIVISION" && k[3] === "form" && k[4] === a && k[5] === b));
const find = (pred, books = SERVED) => {
  for (const bk of books) for (const sec of zoneOf(bk).sections || []) {
    const ws = numbered(sec);
    for (let i = 0; i < ws.length; i += 1) { const hit = pred(bk, sec.label, ws, i); if (hit) return { book: bk, ref: sec.label, n: i + 1, at: `${sec.label}:${i + 1}`, ...hit }; }
  }
  return null;
};
// A: both sources divide the word as the page does, and read its first piece alike
const A = find((bk, ref, ws, i) => {
  const w = ws[i]; if (!alone(ws, i)) return null;
  const rg = pgRanges(w); if (!rg || rg[0][0] !== 0 || rg[0][1] !== 0) return null;
  if (!divides(bk, ref, i + 1, "macula", rg) || !divides(bk, ref, i + 1, "tahot", rg)) return null;
  const first = claimsAt(bk, ref, i + 1, 0, 0);
  const mac = first.find((x) => x.m === "PIECE:MACULA"), tah = first.find((x) => x.m === "PIECE:TAHOT");
  if (!mac || !tah || mac.R !== tah.R || !mac.R) return null;
  return { cut: w.pg.map((x) => x.k).join(" + "), cell: w.pg[0].k, R: mac.R, L: letters(w.k).length };
});
// B: neither source divides the word; each reads it whole
const undivided = (books) => find((bk, ref, ws, i) => {
  const w = ws[i]; if (!alone(ws, i) || (Array.isArray(w.pg) && w.pg.length > 1)) return null;
  const L = letters(w.k).length; if (L < 2) return null;
  const whole = claimsAt(bk, ref, i + 1, 0, L - 1);
  if (!whole.some((x) => x.m === "PIECE:MACULA") || !whole.some((x) => x.m === "PIECE:TAHOT")) return null;
  if (servedAt(bk, ref, i + 1).some((k) => k[2] === "DIVISION")) return null;
  return { L };
}, books);
const B = undivided(SERVED);
const B2 = B ? undivided(SERVED.filter((bk) => bk !== B.book)) : null;
// C: a maqaf pair whose first word opens with a letter the next word's suffix repeats, read otherwise
const C = find((bk, ref, ws, i) => {
  const w = ws[i], nx = ws[i + 1]; if (!nx || !joinsNext(w) || isKq(w) || isKq(nx) || (i > 0 && joinsNext(ws[i - 1])) || joinsNext(nx)) return null;
  const rg = pgRanges(w); if (!rg || rg[0][1] !== 0) return null;
  const X = letters(w.pg[0].k); const own = claimsAt(bk, ref, i + 1, 0, 0); if (!own.length) return null;
  const NL = letters(nx.k);
  const foreign = servedAt(bk, ref, i + 2).filter((k) => k[2] === "DIVISION" && k[3] === "form" && k[4] === k[5] && k[4] > 0 && NL[k[4]] === X).map((k) => low(k[6])).filter((R) => !own.some((o) => o.R === R));
  return foreign.length ? { cut: w.pg.map((x) => x.k).join(" + "), cell: w.pg[0].k, foreign } : null;
});
// D: a word whose division opens and closes on the same letter
const D = find((bk, ref, ws, i) => {
  const w = ws[i]; if (!alone(ws, i)) return null;
  const rg = pgRanges(w); if (!rg || rg.length !== 3) return null;
  const first = w.pg[0].k, last = w.pg[2].k; if (first !== last || letters(first).length !== 1 || w.pg[1].k === first) return null;
  const mid = claimsAt(bk, ref, i + 1, rg[1][0], rg[1][1]); if (!mid.length || !claimsAt(bk, ref, i + 1, 0, 0).length) return null;
  return { cut: w.pg.map((x) => x.k).join(" + "), X: first, mid: w.pg[1].k, midA: rg[1][0], midB: rg[1][1] };
});
// P7's place: an undivided word whose MACULA whole-word reading a store row
// prints (case folded, whole or one of its senses), every such row undated or
// dated after 2022
const store = openRouteStore("data/route-store");
const sensesOf = (t) => String(t).split(";").flatMap((x) => [x, ...x.split(",")]).map(low).filter(Boolean);
const E = find((bk, ref, ws, i) => {
  const w = ws[i]; if (!alone(ws, i) || (Array.isArray(w.pg) && w.pg.length > 1) || !w.k) return null;
  const L = letters(w.k).length; if (L < 2) return null;
  const mac = claimsAt(bk, ref, i + 1, 0, L - 1).find((x) => x.m === "PIECE:MACULA"); if (!mac) return null;
  let rows; try { rows = store.routesFor(w.k) || []; } catch { return null; }
  const same = rows.filter((r) => sensesOf(r[1]).includes(mac.R) || low(r[1]) === mac.R);
  if (!same.length || !same.every((r) => { const y = Number.parseInt(r[4], 10); return !Number.isInteger(y) || y > 2022; })) return null;
  return { R: mac.R, L };
});
check("P3-P6 the served data holds every case asked of the page", !!(A && B && B2 && C && D && E), JSON.stringify({ A: A && `${A.book} ${A.at}`, B: B && `${B.book} ${B.at}`, B2: B2 && `${B2.book} ${B2.at}`, C: C && `${C.book} ${C.at}`, D: D && `${D.book} ${D.at}`, E: E && `${E.book} ${E.at} "${E.R}"` }));

// ---- the page ----
const pw = await loadPlaywright();
const BASE = defaultZoneUrl(/^https?:/u.test(process.argv[2] || "") ? process.argv[2] : "").split("?")[0];
const b = await pw.chromium.launch(launchOptions());
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, acceptDownloads: true });
const p = await ctx.newPage();
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
// a fresh reader on every load, unless this tab asked to keep what it set (P5)
await p.addInitScript(() => { try { if (!sessionStorage.getItem("fh.check.keep")) localStorage.clear(); } catch { /* fresh reader */ } });
const pills = () => p.evaluate(() => [...document.querySelectorAll("#hud .band.b-read button")].map((x) => ({ t: x.textContent.trim(), by: (x.dataset.by || "").split(/\s+/u).filter(Boolean) })));
const press = async (sel, t, nth = 0) => { const ok = await p.evaluate(({ sel, t, nth }) => { const xs = [...document.querySelectorAll(sel)].filter((y) => y.textContent.trim() === t); const x = xs[nth]; if (x) x.click(); return !!x; }, { sel, t, nth }); await p.waitForTimeout(1100); return ok; };
const CUT = "#hud .b-cut .s-pills button, #hud .b-chain .s-pills button", CELL = "#hud .b-cell .s-pills button";
const land = async (book, at, query = "") => {
  await p.goto(`${BASE}?b=${book}&card=spelling&pieces=on${query}#${at}`, { waitUntil: "networkidle" });
  await p.waitForSelector("section.seg .he-text .wb");
  const t0 = Date.now(); while (Date.now() - t0 < 15000 && !(await p.$("#hud .r-pills button"))) await p.waitForTimeout(100);
  await p.waitForTimeout(700);
};
const leads = []; let groupsSeen = 0;
const noteLead = async (where) => {
  const r = await p.evaluate(() => ({ by: window.__poolBy || [], lead: window.__poolLead || [], text: window.__pool || [] }));
  r.by.forEach((ids, i) => {
    const all = String(ids).split(" ").filter(Boolean);
    if (!all.some((id) => id.startsWith("PIECE:")) || !all.some((id) => !id.startsWith("PIECE:"))) return;
    groupsSeen += 1;
    if (String(r.lead[i] || "").startsWith("PIECE:")) leads.push(`${where} "${r.text[i]}" led by ${r.lead[i]} over ${ids}`);
  });
};
const piecePills = async () => (await pills()).filter((x) => x.by.some((id) => id.startsWith("PIECE:"))).map((x) => ({ t: low(x.t), by: x.by.filter((id) => id.startsWith("PIECE:")) }));
const samePieces = (have, want) => want.every((w) => have.some((h) => h.t === w.R && h.by.includes(w.m))) && have.every((h) => h.by.every((m) => want.some((w) => w.R === h.t && w.m === m)));
const wholeCut = async () => { const cut = await p.evaluate(() => [...document.querySelectorAll("#hud .band.b-cut button")].map((x) => x.textContent.trim())); const w = cut.find((t) => !/\+/u.test(t)); if (w) await press(CUT, w); };

if (A) {
  await land(A.book, A.at); await press(CUT, A.cut);
  const ok = await press(CELL, A.cell); await noteLead(`${A.book} ${A.at} piece`);
  const row = (await pills()).find((x) => low(x.t) === A.R);
  check(`P3 ${A.book} ${A.at}: its first piece reads "${A.R}" by PIECE:MACULA and PIECE:TAHOT`, ok && !!row && row.by.includes("PIECE:MACULA") && row.by.includes("PIECE:TAHOT"), row ? row.by.join(" ") : "no row");
  await wholeCut(); await noteLead(`${A.book} ${A.at} whole`);
  const have = await piecePills();
  check(`P3 ${A.book} ${A.at}: the divided word's whole form carries no join of the lane's`, have.length === 0 && claimsAt(A.book, A.ref, A.n, 0, A.L - 1).length === 0, `${have.length} piece pills`);
}
for (const [tag, U] of [["P3", B], ["P4", B2]]) if (U) {
  await land(U.book, U.at); await wholeCut(); await noteLead(`${U.book} ${U.at}`);
  const want = claimsAt(U.book, U.ref, U.n, 0, U.L - 1), have = await piecePills();
  check(`${tag} ${U.book} ${U.at}: an undivided word carries every whole-word claim at its place, and no other`, want.length >= 2 && samePieces(have, want), `want ${JSON.stringify(want)} · have ${JSON.stringify(have)}`);
}
if (C) {
  await land(C.book, C.at); await press(CUT, C.cut);
  const ok = await press(CELL, C.cell); await noteLead(`${C.book} ${C.at}`);
  const have = await piecePills(), want = claimsAt(C.book, C.ref, C.n, 0, 0);
  check(`P6 ${C.book} ${C.at}: in a maqaf pair the first word's piece carries its own claims, never the next word's suffix`, ok && samePieces(have, want) && !have.some((h) => C.foreign.includes(h.t)), `want ${JSON.stringify(want)} · have ${JSON.stringify(have)} · the suffix reads ${JSON.stringify(C.foreign)}`);
}
if (D) {
  await land(D.book, D.at); await press(CUT, D.cut);
  const okX = await press(CELL, D.X, 0); const x = await piecePills(); await noteLead(`${D.book} ${D.at} ${D.X}`);
  const okM = await press(CELL, D.mid, 0); const mid = await piecePills(); const want = claimsAt(D.book, D.ref, D.n, D.midA, D.midB); await noteLead(`${D.book} ${D.at} middle`);
  check(`P6 ${D.book} ${D.at}: a letter that opens and closes the division claims nothing; the piece between carries exactly its own`, okX && okM && x.length === 0 && samePieces(mid, want), `letter ${JSON.stringify(x)} · middle want ${JSON.stringify(want)} have ${JSON.stringify(mid)}`);
}
let eSeen = false;
if (E) {
  await land(E.book, E.at); await wholeCut();
  const r = await p.evaluate((R) => { const by = window.__poolBy || [], lead = window.__poolLead || [], text = window.__pool || []; const i = text.findIndex((t) => String(t).trim().toLowerCase() === R); return i >= 0 ? { by: by[i], lead: lead[i] } : null; }, E.R);
  eSeen = !!r && String(r.by).split(" ").some((id) => id.startsWith("PIECE:")) && String(r.by).split(" ").some((id) => !id.startsWith("PIECE:"));
  if (r && String(r.lead || "").startsWith("PIECE:")) leads.push(`${E.book} ${E.at} "${E.R}" led by ${r.lead} over ${r.by}`);
  await noteLead(`${E.book} ${E.at}`);
}
check(`P7 ${E ? `${E.book} ${E.at} ` : ""}the reading MACULA shares with undated or later store rows is led by a store row`, eSeen && !leads.some((x) => E && x.startsWith(`${E.book} ${E.at}`)), E ? (eSeen ? "seen, led by its store row" : "the shared reading was not on the card") : "no such place");
check("P7 no reading the store or an overlay also prints is led by a piece row, on any card opened here", groupsSeen > 0 && leads.length === 0, leads.slice(0, 3).join(" | ") || `${groupsSeen} shared readings, every one led by its own source`);

// P8: the export of a section, after a card at it was open: the verse of an
// undivided word, its card showing its whole-word claims
const X = B;
if (X) {
  await land(X.book, X.at); await wholeCut();
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  const sec = await p.evaluateHandle((ref) => [...document.querySelectorAll("section.seg")].find((s) => (s.querySelector(".vnum") || {}).textContent === ref), X.ref);
  // the export is one button in the section's pill row that drops a menu (the owner, 2026-10-30)
  if (sec) { const xo = await sec.$(".seg-row .xp-open").catch(() => null); if (xo) { await xo.click(); await p.waitForTimeout(300); } }
  const xp = sec ? await sec.$(".xp-menu .xp-row .xp:nth-of-type(2)") : null;
  let exported = "";
  if (xp) {
    await xp.click();
    await p.waitForFunction((el) => el && /Press again/.test((el.querySelector(".xp-note") || {}).textContent || ""), sec, { timeout: 25000 }).catch(() => {});
    const armed = await sec.$(".xp-menu .xp-row .xp.armed");
    const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 25000 }).catch(() => null), armed ? armed.click() : Promise.resolve()]);
    if (dl) exported = readFileSync(await dl.path(), "utf8");
  }
  check(`P8 the export of ${X.book} ${X.ref} cites no piece row`, exported.length > 0 && !/PIECE:|the morphology's pieces|the aligned translation's pieces/u.test(exported), `${exported.length} bytes`);
}

// P5
if (A) {
  await land(A.book, A.at);
  const chips = await p.evaluate(() => [...document.querySelectorAll('.rail .row[data-toggle="sources"] .dfp[data-ids]')].map((x) => ({ key: x.dataset.key, ids: x.dataset.ids.split(" ") })));
  const rides = ["PIECE:TAHOT", "PIECE:MACULA"].map((m) => { const x = chips.find((y) => y.ids.includes(m)); return { m, ok: !!x && x.key === (M[m] || {}).key && x.ids.some((id) => !id.startsWith("PIECE:")), with: x ? x.ids.join(" ") : "no chip" }; });
  check("P5 each piece source rides its source's chip", rides.every((r) => r.ok), rides.map((r) => `${r.m}: ${r.with}`).join(" · "));
  const tahot = chips.find((x) => x.ids.includes("PIECE:TAHOT"));
  if (tahot) {
    await p.evaluate((ids) => { try { sessionStorage.setItem("fh.check.keep", "1"); localStorage.setItem("fh.sources.off", JSON.stringify(ids)); } catch { /* the check reads what the page keeps */ } }, tahot.ids);
    // a load under ?rail=all, where the switches are drawn and what a device keeps is read (at rest the page reads
    // nothing kept, ship 32)
    await land(A.book, A.at, "&rail=all"); await press(CUT, A.cut); await press(CELL, A.cell);
    const row = (await pills()).find((x) => low(x.t) === A.R);
    check("P5 TAHOT switched off takes its piece rows off the card", !!row && !row.by.includes("PIECE:TAHOT") && row.by.includes("PIECE:MACULA"), row ? row.by.join(" ") : `no "${A.R}" pill`);
    await p.evaluate(() => { try { localStorage.setItem("fh.sources.off", "[]"); sessionStorage.removeItem("fh.check.keep"); } catch { /* as above */ } });
  }
}
// P9: the book's piece file does not arrive while it is held back; let through, the next card asks again
if (A) {
  let failed = 0, holding = true;
  await p.route(`**/data/piece-store/${A.book}.json`, (r) => { if (holding) { failed += 1; return r.abort(); } return r.continue(); });
  // a fresh load (the same address would only move the hash, and the page
  // would keep the file it already has); routing turns the HTTP cache off
  await p.goto("about:blank");
  await land(A.book, A.at);
  // a card on the core block of its set asks the book's file as it opens (core-block-rule-v1); the block is then
  // pressed as before, and the page's own second ask a moment later is refused too
  const onCore = await p.evaluate(() => !!document.querySelector('#hud .b-cell .s-pills button[aria-pressed="true"]') && document.querySelectorAll("#hud .b-cell .s-pills button").length > 1);
  await press(CUT, A.cut); await press(CELL, A.cell);
  await p.waitForTimeout(1500);
  const first = await piecePills();
  holding = false;
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  // the same word again, on the same page: no reload
  await p.evaluate(({ ref, n }) => { const sec = [...document.querySelectorAll("section.seg")].find((s) => (s.querySelector(".vnum") || {}).textContent === ref); const wb = sec ? [...sec.querySelectorAll(".he-text .wb:not(.mark)")][n - 1] : null; if (wb) (wb.querySelector(".w span") || wb.querySelector(".w")).click(); }, { ref: A.ref, n: A.n });
  const t0 = Date.now(); while (Date.now() - t0 < 12000 && !(await p.$("#hud .r-pills button"))) await p.waitForTimeout(100);
  await p.waitForTimeout(600);
  await press(CUT, A.cut); await press(CELL, A.cell);
  const again = await piecePills();
  await p.unroute(`**/data/piece-store/${A.book}.json`);
  check("P9 a piece file that did not arrive is asked again on the next card", failed >= 1 && first.length === 0 && again.some((h) => h.t === A.R), `${failed} fetch(es) refused while held · the card opened on ${onCore ? "its core block" : "the set or a remembered cell"} · then ${first.length} piece pills · again ${JSON.stringify(again)}`);
}
await b.close();
console.log(bad ? `FAIL ${bad}` : "PASS piece-store-v1");
process.exit(bad ? 1 : 0);
