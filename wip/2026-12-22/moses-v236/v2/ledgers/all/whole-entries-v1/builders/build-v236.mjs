// build-v236.mjs — 22 December 2026 AD. Corpus lane (Moses). BDB by its own entries, whole; the Strong's numbers and name marks of the
// whole rows; no row ending in an empty slot; and the store's own records of the change. RULE.md beside this file, written first.
// usage: node build-v236.mjs --base <store c975f4411701: index.json, shards/, struck-ranks-v1.json.gz> --pre <the store before v230>
//          --units <v230.1 rows-v1.jsonl.gz> --ledger <row-entries-v1.2.jsonl> --hebrewlexicon <dir> --bdbcsv <file> --dictstore <shards dir>
//          --names <names-v2.jsonl> --round26 <row-strikes-round-26-v1.json.gz> --record <row-strikes-v1.json> --tools <page lane's reader/tools> --on <ISO moment> --out <dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
import { must, arg, sha, sha16, WS, id, readStore, readM5, readM46, kindM5, kindM46, readStrong, readM14, readLedger, carry, CHANGED } from './read-v236.mjs';
const A = Object.fromEntries(['base', 'pre', 'units', 'ledger', 'hebrewlexicon', 'bdbcsv', 'dictstore', 'names', 'round26', 'record', 'tools', 'on', 'out'].map(n => { must(arg(n), 'argument --' + n); return [n, arg(n)]; }));
must(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/u.test(A.on), '--on as an ISO moment');
const { recordStruckRanks, readStruckRanks, STRUCK_RANKS_FILE } = await import(pathToFileURL(path.join(A.tools, 'emit-struck-ranks-v1.mjs')).href);
const RULE_ID = 'legend-rule-v1-bdb-each-entry-whole-as-its-own-legend-divides-it';
const REASON = 'the owner, 21 December 2026: «follow each dictionary\'s own semantic legend. No split without the source\'s own justification.» BDB states no meaning for its numbered points or for ( ), so its unit is the entry (relay v235). Every row of both BDB editions is the entry it names, whole, one row per key and entry.';
const LABEL = 'the entry, whole';
const base = readStore(A.base), pre = readStore(A.pre); must(base.version === 'c975f4411701', 'the store is v230.3\'s, landed', base.version); must(pre.version === '2882324f8ff3', 'the store before v230', pre.version);
const m5 = readM5(path.join(A.hebrewlexicon, 'BrownDriverBriggs.xml')), m46 = readM46(A.bdbcsv), strong = readStrong(path.join(A.hebrewlexicon, 'HebrewStrong.xml')), wiki = readM14(A.dictstore), led = readLedger(A.ledger);
const li = new Map(); for (const m of fs.readFileSync(path.join(A.hebrewlexicon, 'LexicalIndex.xml'), 'utf8').matchAll(/<xref\b([^>]*)\/>/gu)) { const b = m[1].match(/\bbdb="([^"]+)"/u)?.[1], s = m[1].match(/\bstrong="(\d+)"/u)?.[1]; if (b && s) (li.get(b) || li.set(b, new Set()).get(b)).add('H' + s); }
const BDB = { M5: { rec: m5, kind: e => kindM5(m5.get(e).pos), numbers: e => [...(li.get(e) || [])] }, M46: { rec: m46, kind: e => kindM46(m46.get(e).pos), numbers: e => m46.get(e).numbers } };
const byNum = (a, b) => (parseInt(a.slice(1), 10) - parseInt(b.slice(1), 10)) || (a < b ? -1 : 1);
// ---- which entries of the other sources their own source marks a name: names v2's lines name their entries; Strong's is read again
const whole = carry(pre, base, led, A.units); must(whole.noline === 0, 'a piece of a whole row has no line in row entries v1.2', whole.noline);
const nameEntry = { M9: n => strong.get(n)?.kind === 'name', M14: n => strong.get(n)?.kind === 'name' }; const listed = {};
for (const l of fs.readFileSync(A.names, 'utf8').split('\n')) if (l) { const o = JSON.parse(l); if (o.entries.length === 1) (listed[o.m] ??= new Set()).add(o.entries[0]); }
for (const m of ['M17', 'M23', 'M97']) nameEntry[m] = e => !!listed[m]?.has(e);
const EDGE = /^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, bare = t => WS(String(t).normalize('NFC')).replace(EDGE, '');
// ---- the pass over the store
const typedBefore = new Map(Object.entries(readStruckRanks(A.base).keys).map(([k, l]) => [k, new Set(l.map(x => x[0]))]));
const taken = [], folds = { keys: {}, rows: 0, keys_touched: 0 }, touched = new Set(), perSource = {}, cutsTaken = {}, facts = [], openings = [], notFound = [];
const count = {}, add = (k, n = 1) => { count[k] = (count[k] || 0) + n; };
let before = 0, after = 0, retexts = 0, folded = 0, landed = 0, same = 0, alreadyTyped = 0, duplicates = 0; const holes = new Set(), entriesUsed = { M5: new Set(), M46: new Set() };
const trim = r => { while (r.length > 7 && r[r.length - 1] === null) r.pop(); return r; };
const J = JSON.stringify, sorted = o => { const e = Object.keys(o).sort(); return e.length ? Object.fromEntries(e.map(k => [k, o[k]])) : null; };
const noteFacts = (k, r, was, now, why) => { if (J(was ?? null) !== J(now ?? null)) facts.push({ k, rank: r[0], m: r[3], sha: sha16(r[1]), was: was ?? null, now: now ?? null, why }); };
const out = new Map(); for (const n of base.names) out.set(n, {});
for (const [k, { shard, rows }] of base.keys) {
  before += rows.length; const next = []; const place = new Map();
  for (const m of ['M5', 'M46']) {
    const mine = rows.filter(r => r[3] === m); if (!mine.length) continue; const S = BDB[m];
    const names = new Map(mine.map(r => { const e = m === 'M5' ? r[10]?.b : led.get(id(k, r[0], m, sha16(r[1])))?.[0]; must(e?.length, 'a BDB row names no entry', [k, r[0], m, r[1].slice(0, 80)]); for (const x of e) { must(S.rec.has(x), 'an entry is not in the held file', [m, x]); entriesUsed[m].add(x); } return [r, e]; }));
    // rule 7: two entries of one key with the same text are one row
    const groups = [], of = new Map();
    for (const e of new Set([...names.values()].flat())) { const t = S.rec.get(e).text; must(t, 'an entry with no text', [m, e]); let g = groups.find(x => x.text === t); if (!g) groups.push(g = { text: t, entries: [], row: null }); g.entries.push(e); of.set(e, g); }
    const to = new Map(); // rule 3
    for (const r of mine) { const gs = [...new Set(names.get(r).map(e => of.get(e)))]; const free = gs.find(g => !g.row); if (free) { free.row = r; to.set(r, [free]); } else to.set(r, gs); }
    const holeOf = [], named = new Set();
    for (const g of groups) {
      const own = mine.filter(r => names.get(r).every(e => g.entries.includes(e))), all = mine.filter(r => names.get(r).some(e => g.entries.includes(e)));
      const from = g.row || all[0], heads = [...new Set((own.length ? own : all).flatMap(r => r[6] || []))];
      // the numbers: the source's own for the entry; where it gives none, those its rows carry
      const src = [...new Set(g.entries.flatMap(S.numbers))], carried = [...new Set(own.flatMap(r => r[10]?.n || []))]; const n = (src.length ? src : carried).sort(byNum);
      if (src.length && carried.length) must(J(n) === J(carried.sort(byNum)), 'the rows of an entry carry other numbers than its source gives it', [k, m, g.entries, n, carried]);
      if (!src.length && carried.length) add(`${m} rows whose number the source does not give`);
      const isName = g.entries.every(e => S.kind(e) === 'name'); const f = sorted({ ...(m === 'M5' ? { b: [...g.entries].sort() } : {}), ...(n.length ? { n } : {}), ...(isName ? { name: 1 } : {}) });
      for (const r of own) if (!!r[10]?.name !== isName) add(`${m} rows whose name mark the entry's own part of speech changes`);
      for (const r of all) for (const x of Object.keys(r[10] || {})) must(['b', 'n', 'name', 'opens'].includes(x), 'a fact of a BDB row this rule does not name', [k, r[0], x]);
      g.after = trim([from[0], g.text, g.text, m, from[4], null, heads, null, null, null, f, LABEL]);
      must(all.every(r => r[4] === from[4]), 'the rows of an entry bear two years', [k, m, g.entries]);
      const h = g.after; noteFacts(k, h, g.row ? g.row[10] : null, f, g.row ? 'the entry' : 'landed');
      for (const e of g.entries) { const o = S.rec.get(e); add(`${m} opening: ${o.kept || 'left off'}`); openings.push({ k, rank: h[0], m, sha: sha16(h[1]), entry: e, opening: o.opening, ...(o.kept ? { kept_whole: o.kept } : {}) }); }
      if (!g.row) { landed++; add(`${m} landed`); touched.add(k); taken.push({ action: 'land', why: 'list', kind: 'bdb_entry', key: k, rank: h[0], m, route: h[1], row: h, land: { rank: h[0], route: h[1], definition: h[2], headwords: h[6], year: h[4], from: 'bdb_entry', field: LABEL } }); }
    }
    for (const r of mine) {
      const gs = to.get(r), g = gs[0], h = g.after, name = id(r[0], m, r[1]), repeat = named.has(name); named.add(name);
      if (!gs.some(x => WS(x.text).includes(WS(r[1])))) notFound.push({ k, rank: r[0], m, route: r[1], entries: names.get(r) });
      if (r[5] === 1) cutsTaken[m] = (cutsTaken[m] || 0) + 1;
      if (g.row === r) { if (r[1] === h[1]) { same++; continue; } retexts++; touched.add(k); must(!repeat, 'a row before stands twice and is retexted', [k, name]);
        taken.push({ action: 'retext', why: 'list', kind: 'bdb_entry', key: k, rank: r[0], m, route: r[1], row: r, to_text: h[1], from_slot: 'bdb_entry', field: LABEL }); continue; }
      const into = gs.map(x => ({ rank: x.after[0], m, ...(gs.length > 1 ? { sha16: sha16(x.text) } : {}) })); folded++; perSource[m] = (perSource[m] || 0) + 1; touched.add(k);
      if (repeat) duplicates++; else taken.push({ action: 'retext', why: 'list', kind: 'bdb_entry', key: k, rank: r[0], m, route: r[1], folded_into: into });
      if (typedBefore.get(k)?.has(r[0])) alreadyTyped++; else holeOf.push([r[0], m, { folded_into: [h[0], m] }]);
    }
    if (holeOf.length) (folds.keys[k] ??= []).push(...holeOf);
    for (const g of groups) { const at = g.row || mine.find(r => names.get(r).some(e => g.entries.includes(e))); (place.get(at) || place.set(at, []).get(at)).push(g.after); }
  }
  for (const r of rows) {
    if (r[3] === 'M5' || r[3] === 'M46') { next.push(...(place.get(r) || [])); continue; }
    const nr = [...r], m = r[3], was = r[10]; let f = was ? { ...was } : null;
    // rule 10
    if ((m === 'M9' || m === 'M14') && f?.n?.length > 1) { const rec = m === 'M9' ? strong : wiki, t = bare(r[1]); const held = f.n.filter(n => rec.get(n)?.units.some(u => bare(u) === t));
      if (held.length && held.length < f.n.length) { add(`${m} rows held to fewer numbers`); f.n = held; } else add(`${m} rows of several numbers, ${held.length ? 'held in all' : 'held in none, kept'}`); }
    // rule 11
    const w = CHANGED.has(m) ? whole.map.get(id(k, r[0], m, sha16(r[1]))) : null;
    if (w) { const es = m === 'M9' || m === 'M14' ? f?.n || [] : w.entries; const isName = es.length > 0 && es.every(nameEntry[m]);
      if (isName !== !!f?.name) { add(`${m} whole rows, name mark ${isName ? 'given' : 'taken off'}`); if (isName) f = { ...(f || {}), name: 1 }; else delete f.name; } }
    if (f) f = sorted(f); if (J(f) !== J(was ?? null) && (was || f)) { noteFacts(k, r, was, f, 'the numbers and name mark its own entries give'); while (nr.length < 11) nr.push(null); nr[10] = f; }
    next.push(trim(nr));
  }
  after += next.length; out.get(shard)[k] = next;
  const kept = new Set(next.map(r => r[0])); for (const r of rows) if (!kept.has(r[0])) holes.add(k + ' ' + r[0]);
  if (folds.keys[k]) folds.rows += folds.keys[k].length;
}
folds.keys_touched = Object.keys(folds.keys).length; must(before - folded + landed === after, 'rows before less folds plus landed is rows after', { before, folded, landed, after });
// ---- the shards: the ones whose rows changed are written again, with the gzip header the page lane's machine writes
const S = path.join(A.out, 'route-store', 'shards'); fs.mkdirSync(S, { recursive: true }); const hv = crypto.createHash('sha256'); let bytes = 0, rewritten = 0, largest = 0; const cuts = {}; let keys = 0;
for (const n of base.names) { const was = fs.readFileSync(path.join(A.base, 'shards', n)); const body = J(out.get(n)); let b = was;
  if (zlib.gunzipSync(was).toString('utf8') !== body) { b = zlib.gzipSync(Buffer.from(body, 'utf8'), { level: 9 }); b[9] = 3; rewritten++; }
  fs.writeFileSync(path.join(S, n), b); hv.update(b); bytes += b.length; largest = Math.max(largest, b.length);
  for (const rows of Object.values(out.get(n))) { keys++; for (const r of rows) { must(r.length <= 7 || r[r.length - 1] !== null, 'a row ends in an empty slot', r); if (r[5] === 1) cuts[r[3]] = (cuts[r[3]] || 0) + 1; } } }
const was = base.version, now = hv.digest('hex').slice(0, 12);
// ---- round 27, beside the record
const gz = f => JSON.parse(zlib.gunzipSync(fs.readFileSync(f)).toString('utf8')); const r26 = gz(A.round26); must(sha(fs.readFileSync(A.record)) === r26.record_sha256 && r26.round_number === 26, 'the record is the one round 26 follows');
const lines = taken.map(t => J({ name: [t.key, t.rank, t.m, sha16(t.route)], action: t.action, kind: t.kind, ...(t.folded_into ? { folded_into: t.folded_into } : t.to_text !== undefined ? { to_sha16: sha16(t.to_text) } : {}) })); const listBytes = Buffer.from(lines.join('\n') + '\n', 'utf8'), LIST = 'bdb-entries-whole-rows-v1.jsonl'; fs.writeFileSync(path.join(A.out, LIST), listBytes);
const byAction = { strike: 0, withhold: 0, re_key_landed: 0, re_key_folded: 0, rejoin_joins: 0, rejoin_rows_taken: 0, rejoin_folded: 0, headword: 0, retext: retexts, retext_folded: folded, restore: 0, restore_already_held: 0, land: landed, land_already_held: 0 };
const round = { rule_id: RULE_ID, ran_at: A.on, reason: REASON, list: { file: LIST, sha256: sha(listBytes), lines: lines.length, left_off: [] }, branch: null,
  counts: { routes_before: before, routes_struck: folded, routes_rekeyed: 0, routes_restored: 0, routes_landed: landed, ranks_already_typed: alreadyTyped, by_action: byAction, keys_before: base.keys.size, keys_touched: touched.size, keys_emptied: 0, keys_made: 0, per_source: perSource, cuts_taken: cutsTaken },
  store_version: { was, now }, rows: taken };
const c = r26.cumulative_with_this_round, ba = { ...c.by_action_since_version_2 }; for (const [x, v] of Object.entries(byAction)) ba[x] = (ba[x] || 0) + v;
const cumulative = { ...c, routes_struck: c.routes_struck + folded, routes_landed: c.routes_landed + landed, ranks_already_typed: c.ranks_already_typed + alreadyTyped, by_action_since_version_2: ba, keys_touched: c.keys_touched + touched.size, rounds: 27 };
const ROUND = 'row-strikes-round-27-v1.json.gz'; const zw = o => { const b = zlib.gzipSync(Buffer.from(J(o), 'utf8'), { level: 9 }); b[9] = 3; return b; };
fs.writeFileSync(path.join(A.out, ROUND), zw({ schema_version: 'ROW_STRIKES_ROUND_V1', what: 'one round of the row-strikes record, kept beside it in its own file as rounds 25 and 26 are (relay v236)', record: 'reader/data/row-strikes-v1.json', record_sha256: r26.record_sha256, record_rounds: r26.record_rounds,
  follows: { round: 26, file: 'reader/data/row-strikes-round-26-v1.json.gz', sha256: sha(fs.readFileSync(A.round26)) }, round_number: 27, round, cumulative_with_this_round: cumulative }));
// ---- the struck-ranks record, by the page lane's own hand
const RS = path.join(A.out, 'route-store'); fs.copyFileSync(path.join(A.base, STRUCK_RANKS_FILE), path.join(RS, STRUCK_RANKS_FILE));
const struck = recordStruckRanks(RS, folds, { how: 'written by relay v236 for BDB by its own entries, which folded these ranks', before_store_version: was, after_store_version: now, admission_rule: RULE_ID, rule_id: RULE_ID, reason: REASON, struck_m_ids: Object.keys(perSource).sort(), rows: folds.rows, keys: folds.keys_touched, on: A.on.slice(0, 10) });
// ---- the index: its counts what the shards hold; the lists' own blocks and the ledger divisions' counts are the list builders'
const idx = JSON.parse(fs.readFileSync(path.join(A.base, 'index.json'), 'utf8')); const cb = {}; for (const m of Object.keys(idx.counts.cuts_by_source || {})) cb[m] = cuts[m] || 0; for (const [m, n] of Object.entries(cuts)) cb[m] = n;
idx.counts = { ...idx.counts, keys, routes: after, shards: base.names.length, shard_bytes_total: bytes, cuts_by_source: cb, readings_that_are_a_cut_of_a_sibling_record: Object.values(cb).reduce((a, x) => a + x, 0) };
const h = idx.store_version_history; must(idx.store_version === '6aac5d19a7ee' && h.at(-1).now === '6aac5d19a7ee', 'the base index is v230.3\'s own');
idx.store_version_history = [...h, { was: '6aac5d19a7ee', now: was, why: 'made-spaces-v1 (the page lane\'s landing of relay v230.3: five BDB rows given their closes)', on: '2026-12-21T00:00:00.000Z' }, { was, now, why: RULE_ID, on: A.on }]; idx.store_version = now;
idx.row_strikes = { ...idx.row_strikes, cumulative, rounds_beside_the_record: [...idx.row_strikes.rounds_beside_the_record, { round: 27, file: 'reader/data/' + ROUND, why: 'relay v236: BDB, one row per key and entry, whole' }] };
fs.writeFileSync(path.join(RS, 'index.json'), JSON.stringify(idx, null, 1));
const jl = (f, a) => fs.writeFileSync(path.join(A.out, f), a.map(x => J(x)).join('\n') + (a.length ? '\n' : ''));
jl('facts-changed-v236.jsonl', facts); jl('bdb-openings-v1.jsonl', openings); jl('bdb-pieces-not-in-their-entry-v1.jsonl', notFound);
const left = {}; for (const m of ['M5', 'M46']) for (const e of entriesUsed[m]) for (const q of ['empty_pointers', 'entry_ids_as_text', 'letters_named_only', 'placeholders', 'checking', 'removed_refs']) if (BDB[m].rec.get(e)[q]) { const x = left[`${m} ${q}`] ??= { entries: 0, times: 0 }; x.entries++; x.times += BDB[m].rec.get(e)[q]; }
const fig = { was, now, rows_before: before, rows_after: after, keys, bdb: { entries_used: { M5: entriesUsed.M5.size, M46: entriesUsed.M46.size }, entries_in_the_files: { M5: m5.size, M46: m46.size }, retexts, folded, landed, unchanged: same, rows_after: { M5: 0, M46: 0 } }, folds_at_a_rank_already_typed: alreadyTyped, folds_that_repeat_a_name: duplicates, ranks_left_with_no_row: holes.size, keys_touched: touched.size, per_source_folds: perSource, cuts_taken: cutsTaken, cuts_by_source: cb, counts: Object.fromEntries(Object.entries(count).sort()), facts_changed: facts.length, pieces_not_found_in_their_entry: notFound.length, left_in_the_text_by_the_source: left, shard_bytes_total: bytes, shard_bytes_before: base.bytes, largest_shard: largest, shards_written_again: rewritten, struck_ranks_after: struck.counts };
for (const s of out.values()) for (const rows of Object.values(s)) for (const r of rows) if (r[3] in fig.bdb.rows_after) fig.bdb.rows_after[r[3]]++;
fs.writeFileSync(path.join(A.out, 'figures-v236.json'), JSON.stringify(fig, null, 1) + '\n'); console.log(JSON.stringify(fig, null, 1));
