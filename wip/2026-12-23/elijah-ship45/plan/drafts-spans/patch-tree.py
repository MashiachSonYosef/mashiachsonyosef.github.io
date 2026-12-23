#!/usr/bin/env python3
# Ship 45, area spans: every code edit of the area, as exact replacements. Each old text must stand exactly once, else nothing is written.
#   python3 -I patch-tree.py <the reader folder> [--check]     (--check: say whether every edit would apply, write nothing)
import sys, os
R = sys.argv[1]; CHECK = '--check' in sys.argv
E = []
def edit(f, old, new): E.append((f, old, new))

Z = 'zone.html'
edit(Z, '''  const SPAN_BY_KEY = new Map();        // ink key -> rows, in the store's order (NAME rows first)
  // a row of a dictionary that rests shut stands on no span line, open or
  // shut (dictionary-kinds-rule-v1): a line never reads a shut row; a span
  // store row carries its source's own M and no facts, so only a whole
  // source's entry reaches it
''', '''  const SPAN_BY_KEY = new Map();        // ink key -> rows, in the store's order (NAME rows first)
  // A RECORD BY ITS row_id, AND BY EVERY OLDER ONE FOLDED INTO IT (relay v250, 22 December 2026: «The row_ids of v2.1
  // that this record stands for now. A saved link to one of them should open this record»)
  const SPAN_BY_ID = new Map();
  // a row of a dictionary that rests shut stands on no span line, open or
  // shut (dictionary-kinds-rule-v1): a line never reads a shut row. Since the
  // span store v3 (relay v250) a row of the twelve dictionaries carries its
  // facts and its label as a store row does (slots 10 and 11), so an entry of
  // the record that names a fact reaches it as it reaches the store's
''')
edit(Z, '''  // for a check to ask instead of a copy of it: the rows of a key that rest
  // open, and the one a line over the key reads where no place holds a row
  window.__spanLine = (key) => ({ rows: spanRowsOn(key).map((r) => r.row_id), line: (spanLineRow(key) || {}).row_id || null });
''', '''  // WHAT SUCH A LINE SAYS IS THE ROW'S OWN PILL (22 December 2026, the span store v3's whole entries): one reading,
  // that reading (UBS's meaning by its glosses, its definition whole on the record under them); a row its ledger
  // divides says its text whole, as before
  const spanSays = (row) => { const rs = readingsOfRow(row.slots); return spanJoin(rs.length === 1 ? rs[0] : row.slots[1]); };
  // for a check to ask instead of a copy of it: the rows of a key that rest
  // open, and the one a line over the key reads where no place holds a row
  window.__spanLine = (key) => ({ rows: spanRowsOn(key).map((r) => r.row_id), line: (spanLineRow(key) || {}).row_id || null });
  // and the record a row_id opens now, its own or one folded into it
  window.__spanRow = (id) => { const r = SPAN_BY_ID.get(String(id)); return r ? { row_id: r.row_id, m: r.slots[3], keys: r.keys, folded: r.folded || [] } : null; };
''')
edit(Z, '''    SPAN_BY_KEY.clear();
    if (SPAN_BOOK && SPAN_BOOK.book === BOOK && SPAN_BOOK.keys) for (const [k, rs] of Object.entries(SPAN_BOOK.keys)) SPAN_BY_KEY.set(k, rs);
''', '''    SPAN_BY_KEY.clear(); SPAN_BY_ID.clear();
    if (SPAN_BOOK && SPAN_BOOK.book === BOOK && SPAN_BOOK.keys) for (const [k, rs] of Object.entries(SPAN_BOOK.keys)) {
      SPAN_BY_KEY.set(k, rs);
      for (const r of rs) for (const id of [r.row_id, ...(r.folded || [])]) if (!SPAN_BY_ID.has(id)) SPAN_BY_ID.set(id, r);
    }
''')
edit(Z, '''    // the span store's rows stand in the book's file, the seven slots as the
    // lane wrote them
''', '''    // the span store's rows stand in the book's file, every slot as the
    // lane wrote it
''')
edit(Z, '''    // a span row carries the page's division slots beyond the lane's seven
    // where its source is under a ledger (apply-ledger-divisions-v1, 6
    // November 2026); sliced at seven they were lost, and the row printed
    // whole where its ledger cuts it
    if (o.local) return (SPAN_BY_KEY.get(key) || []).map((r) => { const row = r.slots.slice(0, 9); OVERLAY_ROWS.set(row, o.id); SPAN_SERVED.set(row, r); return row; });
''', '''    // a span row is taken whole, every slot at its own place as on a store
    // row: the marks its ledger divides at and the texts it prints (7, 8:
    // apply-ledger-divisions-v1, 6 November 2026), and since the span store
    // v3 (relay v250) the facts and the label of the twelve dictionaries'
    // whole entries (10, 11), which the card reads as it reads a store row's
    // (sliced at nine, a UBS meaning lost its glosses and a Strong's record
    // the entry it names)
    if (o.local) return (SPAN_BY_KEY.get(key) || []).map((r) => { const row = [...r.slots]; OVERLAY_ROWS.set(row, o.id); SPAN_SERVED.set(row, r); return row; });
''')
edit(Z, '''if (row) return spanJoin(row.slots[1]); }
      // on the source's own division''', '''if (row) return spanSays(row); }
      // on the source's own division''')
edit(Z, '''        const text = spanJoin(row.slots[1]);
        l.replaceChildren(); l.textContent = text; l.title = text; l.classList.remove("bare", "parts");
        l.dataset.span = run.__key;''', '''        const text = spanSays(row);
        l.replaceChildren(); l.textContent = text; l.title = text; l.classList.remove("bare", "parts");
        l.dataset.span = run.__key;''')

G = 'tools/apply-span-grade-v1.mjs'
edit(G, '''  const out0 = (laneReceipt.outputs || [])[0] || {};
''', '''  // (since v250 the lane's receipt names its one output, output, and holds its second count inside it, verifier: the
  // count is of the list the same receipt names, at every one of its lines)
  const out0 = (laneReceipt.outputs || [])[0] || laneReceipt.output || {};
  if (!laneVerify && laneReceipt.verifier) laneVerify = { verdict: laneReceipt.verifier.verdict, checked: { list: { sha256: (laneReceipt.verifier.places || {}).agree === out0.lines ? out0.sha256 : null } } };
''')
C = 'tools/check-span-grade-v1.mjs'
edit(C, '''  const out = laneReceipt && (laneReceipt.outputs || [])[0];
''', '''  // (since v250 the lane's receipt names its one output, output, and holds its second count inside it, verifier)
  const out = laneReceipt && ((laneReceipt.outputs || [])[0] || laneReceipt.output);
  if (!laneVerify && laneReceipt && laneReceipt.verifier && out) laneVerify = { verdict: laneReceipt.verifier.verdict, checked: { list: { sha256: (laneReceipt.verifier.places || {}).agree === out.lines ? out.sha256 : null } } };
''')

P = 'tools/check-span-store-v1.mjs'
edit(P, '''const slotsOk = (r) => { const key =''', '''// a record of the twelve dictionaries (one that names its units: the span store v3, relay v250) is its source's own unit
// whole: no mark at 7, 8 or 9, its facts at 10, and at 11 its label where it has one
const wholeOk = (s) => (s.length === 11 || s.length === 12) && !s[7] && !s[8] && !s[9] && !!s[10] && typeof s[10] === "object" && (s.length === 11 || typeof s[11] === "string");
const slotsOk = (r) => { if (Array.isArray(r.units)) return wholeOk(r.slots); const key =''')
edit(P, '''let places = 0, badRows = 0, badM = 0, rowsSeen = new Set();
''', '''const pin = JSON.parse(readFileSync("data/span-store-pin-v1.json", "utf8"));
let places = 0, badRows = 0, badM = 0, rowsSeen = new Set();
const offBytes = [], foldedOff = [], foldedSeen = new Set();
''')
edit(P, '''  const b = JSON.parse(readFileSync(`${DIR}/${f}`, "utf8"));
  places += b.places;
''', '''  const b = JSON.parse(readFileSync(`${DIR}/${f}`, "utf8"));
  // the lane's bytes: the file with each place's held, the page's own, taken out
  const lane = Buffer.from(JSON.stringify({ ...b, placesList: b.placesList.map((pl) => { const { held, ...rest } = pl; return rest; }) }), "utf8");
  const named = (ix.books || {})[b.book] || {}, pinned = (pin.files || {})[f] || {}, is = createHash("sha256").update(lane).digest("hex");
  if (is !== named.sha256 || is !== pinned.sha256 || lane.length !== pinned.bytes) offBytes.push(f);
  for (const [k, rs] of Object.entries(b.keys)) { const mine = new Set(rs.map((r) => r.row_id)), met = new Set(); for (const r of rs) for (const id of r.folded || []) { if (mine.has(id) || met.has(id)) foldedOff.push(`${b.book} ${k} ${id}`); met.add(id); foldedSeen.add(id); } }
  places += b.places;
''')
edit(P, '''every row the lane's seven slots (and the page's division slots only on a ledgered source's row), every M licensed", places === ix.counts.places.value && badRows === 0 && badM === 0 && files.length === ix.counts.books.value,
  `${places} places [places] in ${files.length} books (index: ${ix.counts.places.value}, ${ix.counts.books.value}) · ${rowsSeen.size} rows seen under keys''', '''every whole entry with its facts and no mark, every other row the lane's seven slots (and the page's division slots only on a ledgered source's row), every M licensed, every file the lane's bytes with held set aside", places === ix.counts.places && rowsSeen.size === ix.counts.records && badRows === 0 && badM === 0 && files.length === Object.keys(ix.books || {}).length && offBytes.length === 0,
  `${places} places [places] in ${files.length} books (index: ${ix.counts.places}, ${Object.keys(ix.books || {}).length})${offBytes.length ? ` · not the lane's bytes: ${offBytes.slice(0, 4).join(", ")}` : ""} · ${rowsSeen.size} rows seen under keys''')
edit(P, '''check("S4  the sources the shelf lacked''', '''check("S7  every record id the lane folded is named by one record of its key and is no record of its own", foldedOff.length === 0 && foldedSeen.size === pin.counts.folded, foldedOff.length ? foldedOff.slice(0, 4).join(" | ") : `${foldedSeen.size} ids folded (the pin: ${pin.counts.folded})`);
check("S4  the sources the shelf lacked''')
edit(P, '''import { readFileSync, readdirSync, existsSync } from "node:fs";
''', '''import { readFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
''')
edit(P, '''    const dOk = litRows.some((r) => r.slots[2].trim() === got.d.trim());
''', '''    // (the record as the page prints a text: one closing period dropped, spanJoin; a whole entry closes with one)
    const dOk = litRows.some((r) => [r.slots[2].trim(), spanJoin(r.slots[2]).replace(/\\.$/u, "").trim()].includes(got.d.trim()));
''')
edit(P, '''  // S3: the first spaced place''', '''  // S8: a row_id folded into a record opens that record on the page (relay v250, a saved link)
  { const want = Object.fromEntries(Object.values(onDisk.keys || {}).flat().flatMap((r) => [r.row_id, ...(r.folded || [])].map((id) => [id, r.row_id])));
    const off = await p.evaluate((want) => Object.entries(want).filter(([id, at]) => ((window.__spanRow ? window.__spanRow(id) : null) || {}).row_id !== at).map(([id]) => id), want);
    check(`S8  ${book}: every record of the book is found by its row_id and by each one folded into it`, off.length === 0, off.length ? off.slice(0, 4).join(", ") : `${Object.keys(want).length} ids`); }
  // S3: the first spaced place''')
edit(P, '''// asked of each row: a span row carries its source's own M and no facts.
''', '''// asked of each row: a span row carries its source's own M, and since the
// span store v3 (relay v250) the facts and label of the lane's own row.
''')

V = 'tools/check-ledger-divisions-v1.mjs'
edit(V, '''  const faults = []; let rows = 0, ledgered = 0, divided = 0, printed = 0, noPill = 0, books = 0;
  if (!existsSync(join(SPAN, "index.json")))''', '''  const faults = []; let rows = 0, ledgered = 0, whole = 0, divided = 0, printed = 0, noPill = 0, books = 0;
  if (!existsSync(join(SPAN, "index.json")))''')
edit(V, '''        rows += 1;
        const key = keyOfSpanM(String(row[3]));
''', '''        rows += 1;
        // a record that names its units is its source's own unit, whole (the span store v3, relay v250): nothing divides it
        if (Array.isArray(r.units)) { whole += 1; if (row[7] || row[8]) faults.push(`${f} ${k} (${row[3]}): a whole entry carries a division slot`); continue; }
        const key = keyOfSpanM(String(row[3]));
''')
edit(V, '''    if (sc.rows !== undefined && (sc.rows !== rows || sc.rows_of_ledgered_sources !== ledgered || sc.rows_dividing !== divided)) faults.push(`the span store's index counts ${sc.rows} rows, ${sc.rows_of_ledgered_sources} ledgered, ${sc.rows_dividing} dividing; the files hold ${rows}, ${ledgered}, ${divided}`);
    check("D8  every span-store row of a ledgered source carries the slots its source's own classifier gives under the index's answers, and no other row carries one", faults.length === 0,
      faults.length ? faults.slice(0, 4).join(" · ") : `${books} books · ${nf(rows)} span rows, ${nf(ledgered)} of ledgered sources re-classified''', '''    if (sc.rows !== rows || sc.rows_whole !== whole || sc.rows_dividing !== divided || sc.rows_printing_a_part !== printed || sc.rows_no_pill !== noPill) faults.push(`the span store's index counts ${sc.rows} rows, ${sc.rows_whole} whole, ${sc.rows_dividing} dividing, ${sc.rows_printing_a_part} printing a part, ${sc.rows_no_pill} with no pill; the files hold ${rows}, ${whole}, ${divided}, ${printed}, ${noPill}`);
    check("D8  every span-store row of a ledgered source carries the slots its source's own classifier gives under the index's answers, a whole entry none, and no other row carries one", faults.length === 0,
      faults.length ? faults.slice(0, 4).join(" · ") : `${books} books · ${nf(rows)} span rows, ${nf(whole)} whole entries, ${nf(ledgered)} of ledgered sources re-classified''')

L = 'tools/apply-ledger-divisions-v1.mjs'
edit(L, '''      const row = r.slots; if (!Array.isArray(row)) continue;
      spanCounts.rows += 1;
''', '''      const row = r.slots; if (!Array.isArray(row)) continue;
      spanCounts.rows += 1;
      // a record that names its units is its source's own unit, whole (the span store v3, relay v250; the lane: «nothing
      // is cut»): no ledger divides it, and its slots stand as the lane wrote them
      if (Array.isArray(r.units)) { spanCounts.rows_whole = (spanCounts.rows_whole || 0) + 1; continue; }
''')

for v in ('v1', 'v2'):
    pass
B = 'tools/bake-span-store-v2.mjs'
edit(B, '''const sha = (b) => createHash("sha256").update(b).digest("hex");
const stop = (m) => { console.error(`STOP: ${m}`); process.exit(1); };
''', '''const sha = (b) => createHash("sha256").update(b).digest("hex");
const stop = (m) => { console.error(`STOP: ${m}`); process.exit(1); };
// SINCE THE SPAN STORE v3 (relay v250, 22 December 2026) THE STORE IS COPIED, NOT BAKED: its records are whole and bring
// their own texts (tools/land-span-store-v3.mjs), and this bake, which looks each text up, never writes over it
if (existsSync(join(OUT, "index.json")) && !["span-store-v1", "span-store-v2", "span-store-v2.1"].some((x) => String(JSON.parse(readFileSync(join(OUT, "index.json"), "utf8")).from || "").startsWith(x))) stop(`${OUT} holds a store this bake did not write; the span store is copied since v3 (tools/land-span-store-v3.mjs)`);
''')

by = {}
for f, old, new in E: by.setdefault(f, []).append((old, new))
out, bad = {}, 0
for f, xs in by.items():
    s = open(os.path.join(R, f), encoding='utf-8').read()
    for old, new in xs:
        n = s.count(old)
        if n != 1: bad += 1; print(f'NOT APPLIED {f}: the old text stands {n} times: {old[:90]!r}')
        else: s = s.replace(old, new)
    out[f] = s
print(f'{len(E)} edits over {len(by)} files, {bad} not applied')
if bad: sys.exit(1)
if not CHECK:
    for f, s in out.items(): open(os.path.join(R, f), 'w', encoding='utf-8').write(s)
    print('written: ' + ', '.join(out))
