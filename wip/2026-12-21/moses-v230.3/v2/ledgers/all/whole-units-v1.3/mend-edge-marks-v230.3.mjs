// mend-edge-marks-v230.3.mjs — 21 December 2026 AD. Corpus lane (Moses). v230.3 part A (RULE.md beside this file, amendment): the 7
// unabridged BDB rows whose route text v230 respelled with a mark at a stretch's edge are given back the store's own bytes, which their
// definition text still holds. Writes the store after (all 256 shards, the ones touched written again), round 26 of the row-strikes
// record beside it, and the index, in the shapes of v230.2.
// usage: node mend-edge-marks-v230.3.mjs --v2301 <v230.1 run-1 dir> --v2302 <v230.2 run-1 dir> --before <store before v230 dir>
//          --record <row-strikes-v1.json> --on <ISO moment> --out <dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const must = (ok, why, d) => { if (!ok) { console.error('stop: ' + why + (d ? ' ' + JSON.stringify(d).slice(0, 400) : '')); process.exit(2); } };
const arg = n => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : null; };
const V1 = arg('v2301'), V2 = arg('v2302'), BEFORE = arg('before'), RECORD = arg('record'), ON = arg('on'), OUT = arg('out');
must(V1 && V2 && BEFORE && RECORD && ON && OUT, 'arguments');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const RULE_ID = 'whole-units-rule-v1-amendment-2-a-mark-at-a-stretchs-edge-the-store-left-off-is-the-same-words';
const LABEL = 'marked gloss (<highlight>/<highlightword>), its closing mark left off';
const EDGE = /^[\s:;,.\-–—]+|[\s:;,.\-–—]+$/gu;
const SH = path.join(V1, 'route-store', 'shards'); const names = fs.readdirSync(SH).filter(f => /^[0-9a-f]{2}\.bin$/u.test(f)).sort();
const idx = JSON.parse(fs.readFileSync(path.join(V2, 'route-store', 'index.json'), 'utf8'));
const was = idx.store_version; must(was === '1623969b89ae', 'the store is v230.2\'s');
const hv = crypto.createHash('sha256'); for (const n of names) hv.update(fs.readFileSync(path.join(SH, n))); must(hv.digest('hex').slice(0, 12) === was, 'the shards are v230.1\'s');
const beforeRows = new Map();
for (const n of fs.readdirSync(path.join(BEFORE, 'shards')).filter(f => f.endsWith('.bin'))) for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(BEFORE, 'shards', n)))))) for (const r of rows) if (String(r[3]) === 'M46') beforeRows.set(k + '\u0001' + r[0], r);
fs.mkdirSync(path.join(OUT, 'route-store', 'shards'), { recursive: true });
const taken = []; let bytes = 0; const h2 = crypto.createHash('sha256');
for (const n of names) {
  const buf = fs.readFileSync(path.join(SH, n)); const body = JSON.parse(zlib.gunzipSync(buf)); let touched = false;
  for (const [k, rows] of Object.entries(body)) for (let i = 0; i < rows.length; i++) {
    const r = rows[i]; if (String(r[3]) !== 'M46' || r[1] === r[2]) continue;
    const b = beforeRows.get(k + '\u0001' + r[0]);
    must(b && b[1] === r[2] && b[2] === r[2], 'the definition text is the store\'s own words before v230', { k, rank: r[0] });
    must(r[1].replace(EDGE, '') === r[2].replace(EDGE, '') && r[1] !== r[2], 'the route text differs from the store\'s words only by a mark at an edge', { k, r1: r[1], r2: r[2] });
    must(!rows.some((x, j) => j !== i && String(x[3]) === 'M46' && x[1] === r[2]), 'another row of the source under the key holds those words', { k });
    const nr = [...r]; nr[1] = r[2]; while (nr.length < 12) nr.push(null); nr[11] = LABEL;
    taken.push({ action: 'retext', why: 'list', kind: 'edge_mark', key: k, rank: r[0], m: 'M46', route: r[1], row: r, to_text: r[2], from_slot: 'definition', field: LABEL });
    rows[i] = nr; touched = true;
  }
  const out = touched ? zlib.gzipSync(Buffer.from(JSON.stringify(body), 'utf8'), { level: 9 }) : buf;
  fs.writeFileSync(path.join(OUT, 'route-store', 'shards', n), out); h2.update(out); bytes += out.length;
}
must(taken.length === 7, `7 rows, as the rule names (found ${taken.length})`);
const now = h2.digest('hex').slice(0, 12);
// round 26, beside the record, as round 25
const r25 = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(V2, 'row-strikes-round-25-v1.json.gz'))).toString('utf8'));
const recordBuf = fs.readFileSync(RECORD); must(sha(recordBuf) === r25.record_sha256, 'the record is the one round 25 follows');
const keys = new Set(taken.map(t => t.key));
const byAction = { strike: 0, withhold: 0, re_key_landed: 0, re_key_folded: 0, rejoin_joins: 0, rejoin_rows_taken: 0, rejoin_folded: 0, headword: 0, retext: taken.length, retext_folded: 0, restore: 0, restore_already_held: 0, land: 0, land_already_held: 0 };
const listLines = taken.map(t => JSON.stringify({ name: [t.key, t.rank, t.m, sha(Buffer.from(t.route, 'utf8')).slice(0, 16)], action: t.action, kind: t.kind, to_text: t.to_text }));
const listBytes = Buffer.from(listLines.join('\n') + '\n', 'utf8'); const LIST = 'whole-units-edge-marks-v1.jsonl';
const REASON = 'whole-units-rule-v1, amended a second time (relay v230.3): a mark at either edge of a marked stretch that the store left off is the same words, and the row keeps the store\'s own bytes. v230 had respelled these 7 unabridged BDB rows with such a mark and left their definition text as the store\'s words.';
const routes = idx.counts.routes;
const round = { rule_id: RULE_ID, ran_at: ON, reason: REASON, list: { file: LIST, sha256: sha(listBytes), lines: listLines.length, left_off: [] }, branch: null,
  counts: { routes_before: routes, routes_struck: 0, routes_rekeyed: 0, routes_restored: 0, routes_landed: 0, ranks_already_typed: 0, by_action: byAction, keys_before: idx.counts.keys, keys_touched: keys.size, keys_emptied: 0, keys_made: 0, per_source: {}, cuts_taken: {} },
  store_version: { was, now }, rows: taken };
const c25 = r25.cumulative_with_this_round; const add = (o, k, v) => ({ ...o, [k]: (o[k] || 0) + v });
const cumulative = { ...c25, by_action_since_version_2: add(c25.by_action_since_version_2, 'retext', taken.length), keys_touched: c25.keys_touched + keys.size, rounds: c25.rounds + 1 };
const roundDoc = { schema_version: 'ROW_STRIKES_ROUND_V1', what: 'one round of the row-strikes record, kept beside it in its own file as round 25 is (relay v230.3)',
  record: 'reader/data/row-strikes-v1.json', record_sha256: r25.record_sha256, record_rounds: r25.record_rounds, follows: { round: 25, file: 'reader/data/row-strikes-round-25-v1.json.gz', sha256: sha(fs.readFileSync(path.join(V2, 'row-strikes-round-25-v1.json.gz'))) }, round_number: 26, round, cumulative_with_this_round: cumulative };
fs.writeFileSync(path.join(OUT, 'row-strikes-round-26-v1.json.gz'), zlib.gzipSync(Buffer.from(JSON.stringify(roundDoc), 'utf8'), { level: 9 }));
fs.writeFileSync(path.join(OUT, LIST), listBytes);
// the index
const ni = structuredClone(idx); ni.counts = { ...ni.counts, shard_bytes_total: bytes }; ni.store_version = now;
ni.store_version_history = [...ni.store_version_history, { was, now, why: RULE_ID, on: ON }];
ni.row_strikes = { ...ni.row_strikes, cumulative, rounds_beside_the_record: [...(ni.row_strikes.rounds_beside_the_record || []), { round: 26, file: 'reader/data/row-strikes-round-26-v1.json.gz', why: 'relay v230.3, part A: 7 rows given back the store\'s own bytes' }] };
fs.writeFileSync(path.join(OUT, 'route-store', 'index.json'), JSON.stringify(ni, null, 1));
const fig = { was, now, rows: taken.map(t => [t.key, t.rank, t.route, t.to_text]), shard_bytes_total: bytes, shards_written_again: new Set(taken.map(t => sha(Buffer.from(t.key, 'utf8')).slice(0, 2))).size };
fs.writeFileSync(path.join(OUT, 'figures-part-a.json'), JSON.stringify(fig, null, 1) + '\n'); console.log(JSON.stringify(fig));
