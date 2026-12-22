// build-reissue-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). The reissue of the store, part A: the rows themselves, by RULE.md. It writes the route store, round 28, the struck ranks, the row ledger and what found no key.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
import { must, arg, sha, sha16, readStore, readStrong } from '../moses-week-2026-12-20/v236/read-v236.mjs'; import { shelf, TWELVE } from './shelf.mjs';
import { strong } from './sections/strong.mjs'; import { ubs } from './sections/ubs.mjs'; import { uhal } from './sections/uhal.mjs'; import { lexical, davidson } from './sections/lexical.mjs'; import { bdb } from './sections/bdb.mjs'; import { macula } from './sections/macula.mjs'; import { step } from './sections/step.mjs';
const A = Object.fromEntries(['base', 'out', 'src', 'legends', 'lane', 'round27', 'openings', 'record', 'tools', 'on'].map(n => [n, arg(n)])), J = JSON.stringify; for (const [n, v] of Object.entries(A)) must(v, 'an argument is missing', n);
const RULE_ID = 'REISSUE_ROWS_V1', REASON = 'relay v246: the rows of the twelve dictionaries, each by its own legend';
const { recordStruckRanks, readStruckRanks, STRUCK_RANKS_FILE } = await import(pathToFileURL(path.join(A.tools, 'emit-struck-ranks-v1.mjs')).href);
const L = (v, ...f) => path.join(A.legends, 'stage-' + v, 'v2/ledgers/all/legends-v1', ...f), C = (...f) => path.join(A.src, ...f), M = (...f) => path.join(A.lane, ...f);
const base = readStore(A.base), typed = readStruckRanks(A.base).keys, only = process.env.ONLY?.split(','), say = {};
function bench(willBe) {
  const S = shelf(base, typed, willBe), run = (name, f) => { if (only && !only.includes(name)) return; const b = { ...S.counts }; f(); say[name] = Object.fromEntries(Object.entries(S.counts).filter(([k, v]) => b[k] !== v).map(([k, v]) => [k, v - (b[k] || 0)])); };
  run('strong', () => strong(S, { wiki: C('wikisource-strongs-2026-07-12'), strongXml: readStrong(C('openscriptures-hebrewlexicon-2026-07-14/HebrewStrong.xml')), notes: L('v238', 'strongs-notes/strongs-notes-v1.json') }));
  run('ubs', () => ubs(S, { meanings: L('v239', 'ubs/ubs-meanings-v0.9.2.jsonl.gz'), rowMeanings: L('v239', 'ubs/ubs-row-meanings-v1.jsonl.gz'), hiperbiblia: L('v244', 'hiperbiblia/hiperbiblia-rows-v1.jsonl.gz'), notServed: L('v244', 'hiperbiblia/hiperbiblia-not-served-v1.jsonl') }));
  run('uhal', () => uhal(S, { senses: L('v240', 'uhal/uhal-senses-v1.jsonl.gz'), rowSenses: L('v240', 'uhal/uhal-row-senses-v1.jsonl') }));
  run('davidson', () => davidson(S, { senses: 'davidson-senses-v1.json', rows: L('v242', 'lexical/davidson-rows-v1.jsonl') }));
  run('bdb', () => bdb(S, { places: L('v245', 'closing/place-units-v1.jsonl.gz'), csv: C('unabridged-bdb-2026-07-14/unabridged-BDB-Hebrew-lexicon.csv') }));
  run('macula', () => macula(S, { tsv: C('macula-hebrew-2026-07-15/macula-hebrew.tsv'), rowSenses: L('v243', 'macula/macula-rows-v1.jsonl.gz'), notServed: L('v243', 'macula/macula-not-served-v1.jsonl') }));
  run('step', () => step(S, { tahotRows: L('v241', 'step/tahot-rows-v1.jsonl.gz'), tbeshRows: L('v241', 'step/tbesh-rows-v1.jsonl'), picks: M('moses-default-picks-v1'), numbering: M('moses-word-numbering-v1/build-v1.1/numbering-v1.1'), older: C('stepbible-data-2026-07-14'), pin: C('stepbible-data-5de0a47f-2026-11-27') }));
  run('lexical', () => lexical(S, { index: L('v242', 'lexical/lexical-index-rows-v1.jsonl'), tools: L('v242', 'lexical/biblicaltools-rows-v1.jsonl') }));
  return S; }
// twice: the first pass learns which keys the sections make, the second lands every entry with those keys in sight
const madeBy = S => new Set([...S.cells].filter(([, c]) => c.made).map(([k]) => k)), first = madeBy(bench(new Set())), S = bench(first), second = madeBy(S); must(first.size === second.size && [...first].every(k => second.has(k)), 'the two passes make the same keys', [first.size, second.size]);

// ---- the end pass: what became of every row, read off the bench
const name = r => [r[0], r[3], sha16(r[1])], ends = w => w.into ? w.into.flatMap(ends) : [w], ledger = [], taken = [], folds = { keys: {}, rows: 0, keys_touched: 0 }, touched = new Set(), perSource = {}, n = { kept: 0, retexted: 0, folded: 0, gone: 0, landed: 0 }, tally = {}, cutsTaken = {}; let before = 0, after = 0, emptied = 0, typedAlready = 0, holes = 0;
for (const [k, c] of S.cells) {
  const list = c.list, stands = new Set(list.map(w => w.r[0])), here = [...list, ...c.gone].map(w => [w, w.base ? w.base[0] : w.r[0]]).sort((a, b) => a[1] - b[1]), seen = new Set(); let last = -1, hole = [];
  for (const { r } of list) { must(r[0] >= last, 'the rows are in the order of their ranks', [k, r]); last = r[0]; const id = J([r[0], r[3], r[1]]); must(!seen.has(id), 'a row stands twice', [k, r]); seen.add(id); must(r.length <= 7 || r.at(-1) !== null, 'a row ends in an empty slot', r); must(r[1].trim(), 'a row with no text', [k, r]); }
  after += list.length;
  for (const [w] of here) {
    const b = w.base, r = w.r, m = r[3], t = n => { tally[m] ??= {}; tally[m][n] = (tally[m][n] || 0) + 1; }; if (b) before++;
    if (b && !w.into && b[5] === 1 && b[1] !== r[1]) S.set(w, 5, null); if (b && !w.into && J(b) === J(w.r)) continue;
    must(TWELVE.has(m), 'a row of another source has changed', [k, r]); touched.add(k); const why = [...(w.why || [])];
    if (b && (w.into || b[1] !== r[1]) && b[5] === 1) cutsTaken[m] = (cutsTaken[m] || 0) + 1;
    if (w.into) { const to = [...new Set(w.into.flatMap(ends))], what = to.length ? 'folded' : 'gone'; for (const v of to) must(list.includes(v), 'a fold to a row that does not stand', [k, b]); n[what]++; t(what); perSource[m] = (perSource[m] || 0) + 1;
      ledger.push({ k, was: name(b), what, ...(to.length ? { now: to.map(v => name(v.r)) } : {}), why });
      taken.push({ action: to.length ? 'retext' : 'strike', why: 'list', kind: 'reissue', key: k, rank: b[0], m, route: b[1], row: b, ...(to.length ? { folded_into: to.map(v => ({ rank: v.r[0], m: v.r[3], sha16: sha16(v.r[1]) })) } : {}) });
      if (!stands.has(b[0])) { if ((typed[k] || []).some(x => x[0] === b[0])) typedAlready++; else hole.push([b[0], m, to.length ? { folded_into: [to[0].r[0], to[0].r[3]] } : {}]); } continue; }
    const fa = b?.[10] || {}, fb = w.r[10] || {}, fields = [...new Set([...Object.keys(fa), ...Object.keys(fb)])].filter(x => J(fa[x]) !== J(fb[x])).sort(), what = !b ? 'landed' : b[1] === w.r[1] ? 'kept' : 'retexted'; n[what]++; t(what); if (!why.length && fields.includes('work')) why.push('whose work the row is'); must(why.length, 'a change with no reason', [k, b, w.r]);
    ledger.push({ k, ...(b ? { was: name(b) } : {}), what, now: [name(w.r)], why, ...(fields.length ? { fields } : {}), ...(!b || b[4] !== w.r[4] ? { year: [b ? b[4] : null, w.r[4]] } : {}), ...((b?.[11] ?? null) !== (w.r[11] ?? null) ? { label: [b?.[11] ?? null, w.r[11] ?? null] } : {}) });
    if (what === 'landed') taken.push({ action: 'land', why: 'list', kind: 'reissue', key: k, rank: w.r[0], m, route: w.r[1], row: w.r, land: { rank: w.r[0], route: w.r[1], definition: w.r[2], headwords: w.r[6], year: w.r[4], from: why[0], field: w.r[11] ?? null } });
    if (what === 'retexted') taken.push({ action: 'retext', why: 'list', kind: 'reissue', key: k, rank: b[0], m, route: b[1], row: b, to_text: w.r[1], from_slot: 'reissue', field: w.r[11] ?? null }); }
  // a rank with several rows folded is one hole
  hole = hole.filter((h, i) => hole.findIndex(x => x[0] === h[0]) === i); if (hole.length) { folds.keys[k] = hole; folds.rows += hole.length; holes += hole.length; } if (!list.length) emptied++; }
folds.keys_touched = Object.keys(folds.keys).length; must(before - n.folded - n.gone + n.landed === after && emptied === 0, 'rows before, less folded, less gone, plus landed, is rows after', { before, ...n, after, emptied });

// ---- the shards
const RS = path.join(A.out, 'route-store'), SH = path.join(RS, 'shards'); fs.mkdirSync(SH, { recursive: true }); const jl = (f, a) => fs.writeFileSync(path.join(A.out, f), a.map(x => J(x)).join('\n') + (a.length ? '\n' : '')), z = t => { const b = zlib.gzipSync(Buffer.from(t, 'utf8'), { level: 9 }); b[9] = 3; return b; }, gz = f => JSON.parse(zlib.gunzipSync(fs.readFileSync(f)).toString('utf8'));
const shards = new Map(base.names.map(x => [x, {}])), made = []; let keys = 0; for (const [k, c] of S.cells) { keys++; if (c.made) made.push(k); else shards.get(c.shard)[k] = c.list.map(w => w.r); } for (const k of made.sort()) { must(shards.has(S.cells.get(k).shard), 'a new key with no shard', k); shards.get(S.cells.get(k).shard)[k] = S.cells.get(k).list.map(w => w.r); }
const hv = crypto.createHash('sha256'), cuts = {}; let bytes = 0, rewritten = 0, largest = 0;
for (const x of base.names) { const was = fs.readFileSync(path.join(A.base, 'shards', x)), body = J(shards.get(x)); let b = was; if (zlib.gunzipSync(was).toString('utf8') !== body) { b = z(body); rewritten++; } fs.writeFileSync(path.join(SH, x), b); hv.update(b); bytes += b.length; largest = Math.max(largest, b.length); for (const rows of Object.values(shards.get(x))) for (const r of rows) if (r[5] === 1) cuts[r[3]] = (cuts[r[3]] || 0) + 1; }
const was = base.version, now = hv.digest('hex').slice(0, 12);

// ---- the ledger, the openings of BDB, what found no key
fs.writeFileSync(path.join(A.out, 'row-ledger-v1.jsonl.gz'), z(ledger.map(x => J(x)).join('\n') + '\n')); jl('no-key-in-the-store-v1.jsonl', S.notHome);
if (S.openings) { const old = fs.readFileSync(A.openings, 'utf8').trim().split('\n').map(l => JSON.parse(l)); jl('bdb-openings-v1.1.jsonl', [...old, ...S.openings.map(({ k, w, e, o }) => ({ k, rank: w.r[0], m: 'M46', sha: sha16(w.r[1]), entry: e, opening: o.opening, ...(o.kept ? { kept_whole: o.kept } : {}) }))]); }

// ---- round 28, beside the record
const r27 = gz(A.round27); must(sha(fs.readFileSync(A.record)) === r27.record_sha256 && r27.round_number === 27, 'the record is the one round 27 follows');
const LIST = 'reissue-rows-v1.jsonl.gz', ls = taken.map(t => J({ name: [t.key, t.rank, t.m, sha16(t.route)], action: t.action, kind: t.kind, ...(t.folded_into ? { folded_into: t.folded_into } : t.to_text !== undefined ? { to_sha16: sha16(t.to_text) } : {}) })), lb = z(ls.join('\n') + '\n'); fs.writeFileSync(path.join(A.out, LIST), lb);
const byAction = { strike: n.gone, withhold: 0, re_key_landed: 0, re_key_folded: 0, rejoin_joins: 0, rejoin_rows_taken: 0, rejoin_folded: 0, headword: 0, retext: n.retexted, retext_folded: n.folded, restore: 0, restore_already_held: 0, land: n.landed, land_already_held: 0 };
const round = { rule_id: RULE_ID, ran_at: A.on, reason: REASON, list: { file: LIST, sha256: sha(lb), lines: ls.length, left_off: [] }, branch: null, counts: { routes_before: before, routes_struck: n.folded + n.gone, routes_rekeyed: 0, routes_restored: 0, routes_landed: n.landed, ranks_already_typed: typedAlready, by_action: byAction, keys_before: base.keys.size, keys_touched: touched.size, keys_emptied: 0, keys_made: made.length, per_source: perSource, cuts_taken: cutsTaken }, store_version: { was, now }, rows: taken };
const c = r27.cumulative_with_this_round, ba = { ...c.by_action_since_version_2 }; for (const [x, v] of Object.entries(byAction)) ba[x] = (ba[x] || 0) + v;
const cumulative = { ...c, routes_struck: c.routes_struck + n.folded + n.gone, routes_landed: c.routes_landed + n.landed, ranks_already_typed: c.ranks_already_typed + typedAlready, by_action_since_version_2: ba, keys_touched: c.keys_touched + touched.size, rounds: 28 }, ROUND = 'row-strikes-round-28-v1.json.gz';
fs.writeFileSync(path.join(A.out, ROUND), z(J({ schema_version: 'ROW_STRIKES_ROUND_V1', what: 'one round of the row-strikes record, kept beside it in its own file as rounds 25 to 27 are', record: 'reader/data/row-strikes-v1.json', record_sha256: r27.record_sha256, record_rounds: r27.record_rounds, follows: { round: 27, file: 'reader/data/row-strikes-round-27-v1.json.gz', sha256: sha(fs.readFileSync(A.round27)) }, round_number: 28, round, cumulative_with_this_round: cumulative })));

// ---- the struck ranks, by the page lane's own hand, and the index
fs.copyFileSync(path.join(A.base, STRUCK_RANKS_FILE), path.join(RS, STRUCK_RANKS_FILE));
const struck = recordStruckRanks(RS, folds, { how: 'written by the reissue of the rows, which folded these ranks', before_store_version: was, after_store_version: now, admission_rule: RULE_ID, rule_id: RULE_ID, reason: REASON, struck_m_ids: [...new Set(Object.values(folds.keys).flat().map(x => x[1]))].sort(), rows: folds.rows, keys: folds.keys_touched, on: A.on.slice(0, 10) });
const idx = JSON.parse(fs.readFileSync(path.join(A.base, 'index.json'), 'utf8')), cb = {}; must(idx.store_version === was, 'the index is of the base'); for (const m of Object.keys(idx.counts.cuts_by_source || {})) cb[m] = cuts[m] || 0; for (const [m, x] of Object.entries(cuts)) cb[m] = x;
idx.counts = { ...idx.counts, keys, routes: after, shards: base.names.length, shard_bytes_total: bytes, cuts_by_source: cb, readings_that_are_a_cut_of_a_sibling_record: Object.values(cb).reduce((a, x) => a + x, 0) };
for (const [w, ms] of [['Strong', ['M9', 'M14']], ['BDB', ['M5', 'M46']], ['UBS', ['M18', 'M17']], ['STEP', ['M4', 'M19']]]) for (const m of ms) idx.m_sources[m].work = w;
idx.store_version_history = [...idx.store_version_history, { was, now, why: RULE_ID, on: A.on }]; idx.store_version = now;
idx.row_strikes = { ...idx.row_strikes, cumulative, rounds_beside_the_record: [...idx.row_strikes.rounds_beside_the_record, { round: 28, file: 'reader/data/' + ROUND, why: 'the reissue: the rows of the twelve dictionaries by their own legends' }] }; fs.writeFileSync(path.join(RS, 'index.json'), JSON.stringify(idx, null, 1));
const rowsOf = {}; for (const [, c] of S.cells) for (const w of c.list) if (TWELVE.has(w.r[3])) rowsOf[w.r[3]] = (rowsOf[w.r[3]] || 0) + 1;
const fig = { was, now, rows_before: before, rows_after: after, ...n, keys_before: base.keys.size, keys, keys_made: made.length, keys_touched: touched.size, by_source: tally, rows_after_by_source: rowsOf, by_section: say, no_key: S.notHome.length, untied: S.untied, uneven: S.uneven, davidson_to_several_senses: S.look, ranks_left_with_no_row: holes, ranks_already_typed: typedAlready, cuts_taken: cutsTaken, cuts_by_source: cb, shard_bytes_before: base.bytes, shard_bytes: bytes, largest_shard: largest, shards_written_again: rewritten, struck_ranks_after: struck?.counts };
fs.writeFileSync(path.join(A.out, 'figures-v1.json'), JSON.stringify(fig, null, 1) + '\n'); console.log(JSON.stringify(fig, null, 1));
