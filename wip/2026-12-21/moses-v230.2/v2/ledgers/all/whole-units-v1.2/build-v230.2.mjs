// build-v230.2.mjs — 21 December 2026 AD. Corpus lane (Moses). v230.2: writes v230.1's change of the route store into the store's own
// records, in the shapes the page lane's row strike writes them (tools/strike-rows-v1.mjs): the version, one round of the row-strikes
// record, the typed holes in the struck-ranks record (by the page lane's own recordStruckRanks), and the index's counts. RULE.md beside
// this file, written first. The shards are v230.1's, unchanged.
// usage: node build-v230.2.mjs --pre <store before: dir with index.json, shards/, struck-ranks-v1.json.gz> --record <row-strikes-v1.json>
//          --post <v230.1 run-1 dir: route-store/, rows-v1.jsonl.gz> --tools <the page lane's reader/tools> --on <ISO moment> --out <dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const arg = n => { const i = process.argv.indexOf('--' + n); return i > -1 ? process.argv[i + 1] : null; };
const PRE = arg('pre'), RECORD = arg('record'), POST = arg('post'), TOOLS = arg('tools'), ON = arg('on'), OUT = arg('out');
must(PRE && RECORD && POST && TOOLS && ON && OUT, 'arguments'); must(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/u.test(ON), '--on as an ISO moment');
const { recordStruckRanks, STRUCK_RANKS_FILE } = await import(pathToFileURL(path.join(TOOLS, 'emit-struck-ranks-v1.mjs')).href);
const sha = b => crypto.createHash('sha256').update(b).digest('hex'), sha16 = t => sha(Buffer.from(String(t), 'utf8')).slice(0, 16);
const RULE_ID = 'whole-units-rule-v1-every-dictionary-by-its-own-units-never-smaller';
const REASON = 'the owner, 19 December 2026: «lets not force a definition to be smaller just for aesthetics»; «we want to parse every dictionary exactly by its own rules so if strong likes long winded run on sentences let him». Relay v230 replaced every row the build had cut smaller than its dictionary\'s own unit with that unit, whole; relay v230.1 read the unabridged BDB\'s records under their own headwords too. This round, written by relay v230.2, records that change row by row.';
const WS = t => String(t ?? '').replace(/\s+/gu, '');
const readStore = dir => { const names = fs.readdirSync(path.join(dir, 'shards')).filter(f => f.endsWith('.bin')).sort(); const m = new Map(); const h = crypto.createHash('sha256'); let bytes = 0;
  for (const n of names) { const b = fs.readFileSync(path.join(dir, 'shards', n)); h.update(b); bytes += b.length; for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(b)))) m.set(k, { shard: n, rows }); }
  return { names, keys: m, version: h.digest('hex').slice(0, 12), bytes }; };
// ---- the two stores
const preIndex = JSON.parse(fs.readFileSync(path.join(PRE, 'index.json'), 'utf8')); const pre = readStore(PRE);
must(preIndex.store_version === '2882324f8ff3' && pre.version === preIndex.store_version, `the store before is v230's input (index ${preIndex.store_version}, shards ${pre.version})`);
const postIndex = JSON.parse(fs.readFileSync(path.join(POST, 'route-store', 'index.json'), 'utf8')); const post = readStore(path.join(POST, 'route-store'));
must(postIndex.store_version === preIndex.store_version, 'v230.1\'s index still names the version before');
const was = preIndex.store_version, now = post.version;
// ---- v230.1's own row decisions, one line per row before, in the store's order (shards by name, keys and rows as stored)
const unitLines = zlib.gunzipSync(fs.readFileSync(path.join(POST, 'rows-v1.jsonl.gz'))).toString('utf8').split('\n').filter(Boolean);
let li = 0;
// ---- the round, row by row. The store before holds the build's pieces of one route as rows sharing a rank (the cut of a sibling):
// each row is named by its key, rank, source and the sha16 of its text, so each is followed on its own. A row goes to the row after
// that holds its unit (same key, same source, the unit's words): the first to reach a row at its own rank is that row (a retext when
// its words changed); every other is folded into it. A rank no row after holds is a hole, typed as a fold.
const taken = [], folds = { keys: {}, rows: 0, keys_touched: 0 }, perSource = {}, cutsTaken = {}, touched = new Set();
let retexts = 0, folded = 0, landed = 0, alreadyTyped = 0, duplicates = 0, routesBefore = 0, routesAfter = 0; const holeRanks = new Set();
const { readStruckRanks } = await import(pathToFileURL(path.join(TOOLS, 'emit-struck-ranks-v1.mjs')).href);
const typedBefore = new Map(Object.entries(readStruckRanks(PRE).keys).map(([k, l]) => [k, new Set(l.map(x => x[0]))]));
for (const name of pre.names) for (const [k, { shard, rows }] of pre.keys) {
  if (shard !== name) continue;
  routesBefore += rows.length;
  const after = post.keys.get(k)?.rows || []; const afterRanks = new Set(after.map(r => r[0]));
  for (const r of after) must(rows.some(p => p[0] === r[0] && String(p[3]) === String(r[3])), `${k}: rank ${r[0]} after was no rank of the same source before`);
  const claimed = new Set(), holeOf = new Map(), named = new Set(); const idOf = x => x[0] + '\u0001' + String(x[3]) + '\u0001' + x[1];
  // a row after whose words a row before already had, at the same rank and source, stands under that row's name: it is that row
  // (served, not retexted), so no other row before can take its name
  for (const h of after) if (rows.some(p => idOf(p) === idOf(h))) claimed.add(idOf(h));
  for (const r of rows) {
    const line = JSON.parse(unitLines[li++]); const m = String(r[3]);
    must(line[0] === k && String(line[1]) === m && line[2] === r[0], `rows-v1 line ${li} is not ${k} ${m} rank ${r[0]}`);
    // the unit a row goes to: its only one; where v230 wrote two (Strong's Wikisource edition: the text before «:» and the King James
    // list after it), the one that holds the row's own words, and where both or neither do, the first
    const us = line[6].map(x => x[0]); must(us.length === 1 || us.length === 2, `${k} ${m} rank ${r[0]}: v230.1 wrote ${us.length} units`);
    const holding = us.filter(x => WS(x).includes(WS(r[1])));
    // amendment 6: where both units hold the words, the one v230's own reason for the row names (its slot 4); then amendment 2
    const named2 = us.length === 2 ? (/King James list/u.test(line[4]) ? us[1] : /before «:»/u.test(line[4]) ? us[0] : null) : null;
    const u = us.length === 1 ? us[0] : holding.length === 1 ? holding[0] : (named2 ?? us.find(x => WS(x) === WS(r[1])) ?? us[0]);
    let holders = after.filter(x => String(x[3]) === m && WS(x[1]) === WS(u));
    if (holders.length > 1) holders = holders.filter(x => x[0] === r[0]);
    must(holders.length === 1, `${k} ${m} rank ${r[0]}: ${holders.length} rows after hold its unit`);
    const h = holders[0]; const wasCut = r.length > 5 && r[5] === 1;
    const repeat = named.has(idOf(r)); named.add(idOf(r));
    // the row before that stands as the row after, unchanged: served, and the first copy of its name only
    if (!repeat && idOf(h) === idOf(r)) { if (wasCut && !(h.length > 5 && h[5] === 1)) cutsTaken[m] = (cutsTaken[m] || 0) + 1; continue; }
    if (!repeat && h[0] === r[0] && !claimed.has(idOf(h))) {
      claimed.add(idOf(h));
      if (wasCut && !(h.length > 5 && h[5] === 1)) cutsTaken[m] = (cutsTaken[m] || 0) + 1;
      taken.push({ action: 'retext', why: 'list', kind: 'whole_unit', key: k, rank: r[0], m, route: r[1], row: r, to_text: h[1], from_slot: 'whole_unit', field: h[11] ?? null });
      retexts++; touched.add(k); continue;
    }
    // a row the store before held twice (same key, rank, source and words) is one name: the round names it once, by its first copy
    if (repeat) duplicates++;
    else taken.push({ action: 'retext', why: 'list', kind: 'whole_unit', key: k, rank: r[0], m, route: r[1], row: r, folded_into: [{ rank: h[0], m }], to_text: h[1], from_slot: 'whole_unit', field: h[11] ?? null });
    folded++; perSource[m] = (perSource[m] || 0) + 1; touched.add(k); if (wasCut) cutsTaken[m] = (cutsTaken[m] || 0) + 1;
    // every row a round takes is typed, one entry each, as the row strike types a rejoin's taken rows (typeRank); a rank the
    // record already typed before keeps its entry and the row is counted as taken at a rank already typed
    if (typedBefore.get(k)?.has(r[0])) alreadyTyped++; else (holeOf.get(r[0]) || holeOf.set(r[0], []).get(r[0])).push([r[0], m, { folded_into: [h[0], m] }]);
    if (!afterRanks.has(r[0])) holeRanks.add(k + '\u0001' + r[0]);
  }
  if (holeOf.size) { folds.keys[k] = [...holeOf.values()].flat(); folds.rows += folds.keys[k].length; }
  // a row after that no row before reaches at its own rank is a row v230 made (the text before «:» beside the King James list): landed
  for (const h of after) {
    if (claimed.has(idOf(h))) continue; claimed.add(idOf(h));
    taken.push({ action: 'land', why: 'list', kind: 'whole_unit', key: k, rank: h[0], m: String(h[3]), route: h[1], row: h,
      land: { rank: h[0], route: h[1], definition: h[2], headwords: h[6], year: h[4], from: 'whole_unit', field: h[11] ?? null } });
    landed++; touched.add(k);
  }
}
must(li === unitLines.length, `rows-v1 has ${unitLines.length} lines, ${li} read`);
for (const [k, { rows }] of post.keys) { routesAfter += rows.length; must(pre.keys.has(k), `${k}: a key after that was not before`); }
folds.keys_touched = Object.keys(folds.keys).length;
must(routesBefore - folded + landed === routesAfter, `rows before ${routesBefore} less folds ${folded} plus landed ${landed} is rows after ${routesAfter}`);
// ---- the list this round is made from: one line per row it names
// one line per row the round names: a fold by the row it went into, a retext with its new words, a landing by its name (its row is in the round)
const listLines = taken.map(t => JSON.stringify({ name: [t.key, t.rank, t.m, sha16(t.route)], action: t.action, kind: t.kind, ...(t.folded_into ? { folded_into: t.folded_into } : t.to_text !== undefined ? { to_text: t.to_text } : {}) }));
const listBytes = Buffer.from(listLines.join('\n') + '\n', 'utf8'); const LIST = 'whole-units-v230.1-rows-v1.jsonl';
// ---- out: a copy of the store's records, then the four writes
fs.mkdirSync(path.join(OUT, 'route-store'), { recursive: true });
fs.copyFileSync(path.join(PRE, STRUCK_RANKS_FILE), path.join(OUT, 'route-store', STRUCK_RANKS_FILE));
fs.writeFileSync(path.join(OUT, LIST), listBytes);
const dateOn = ON.slice(0, 10);
const struck = recordStruckRanks(path.join(OUT, 'route-store'), folds, { how: 'written by relay v230.2 for the whole-units rebuild (relays v230 and v230.1), which folded these ranks', before_store_version: was, after_store_version: now,
  admission_rule: RULE_ID, rule_id: RULE_ID, reason: REASON, struck_m_ids: Object.keys(perSource).sort(), rows: folds.rows, keys: folds.keys_touched, on: dateOn });
// the record: the rounds before, carried as they are, and this one
const prior = JSON.parse(fs.readFileSync(RECORD, 'utf8')); must(Array.isArray(prior.rounds) && prior.rounds.length === 24, 'the record holds the 24 rounds read');
const byAction = { strike: 0, withhold: 0, re_key_landed: 0, re_key_folded: 0, rejoin_joins: 0, rejoin_rows_taken: 0, rejoin_folded: 0, headword: 0, retext: retexts, retext_folded: folded, restore: 0, restore_already_held: 0, land: landed, land_already_held: 0 };
const round = { rule_id: RULE_ID, ran_at: ON, reason: REASON, list: { file: LIST, sha256: sha(listBytes), lines: listLines.length, left_off: [] }, branch: null,
  counts: { routes_before: routesBefore, routes_struck: folded, routes_rekeyed: 0, routes_restored: 0, routes_landed: landed, ranks_already_typed: alreadyTyped, by_action: byAction, keys_before: pre.keys.size, keys_touched: touched.size, keys_emptied: 0, keys_made: 0, per_source: perSource, cuts_taken: cutsTaken },
  store_version: { was, now },
  // a fold is written by its name and the row it went into (RULE.md, amendment 5); a retext and a landing keep their row whole
  rows: taken.map(t => t.folded_into ? { action: t.action, why: t.why, kind: t.kind, key: t.key, rank: t.rank, m: t.m, route: t.route, folded_into: t.folded_into }
    : { action: t.action, why: t.why, kind: t.kind, key: t.key, rank: t.rank, m: t.m, route: t.route, row: t.row, ...(t.to_text !== undefined ? { to_text: t.to_text, from_slot: t.from_slot, field: t.field } : {}), ...(t.land ? { land: t.land } : {}) }) };
const rounds = [...prior.rounds, round];
const sumBy = k => rounds.reduce((a, r) => { for (const [x, v] of Object.entries((r.counts && r.counts[k]) || {})) a[x] = (a[x] || 0) + v; return a; }, {});
const cumulative = { routes_struck: rounds.reduce((a, r) => a + r.counts.routes_struck, 0), routes_rekeyed: rounds.reduce((a, r) => a + r.counts.routes_rekeyed, 0),
  routes_restored: rounds.reduce((a, r) => a + (r.counts.routes_restored || 0), 0), routes_landed: rounds.reduce((a, r) => a + (r.counts.routes_landed || 0), 0),
  ranks_already_typed: rounds.reduce((a, r) => a + (r.counts.ranks_already_typed || 0), 0), by_action_since_version_2: sumBy('by_action'),
  keys_touched: rounds.reduce((a, r) => a + r.counts.keys_touched, 0), rounds: rounds.length };
const record = { ...prior, ran_at: ON, rounds, cumulative };
// amendment 7: the round ships beside the record, gzipped; the record is not changed. The whole record with the round inside it is
// written apart (not-shipped/), only so the page lane's checks can be run over it in a copy of its tree.
const ROUND_FILE = 'row-strikes-round-25-v1.json.gz';
const roundDoc = { schema_version: 'ROW_STRIKES_ROUND_V1', what: 'one round of the row-strikes record, kept beside it in its own file because the record with it inside would weigh 93 MB (relay v230.2, on the word the owner gave on 21 December 2026)',
  record: 'reader/data/row-strikes-v1.json', record_sha256: sha(fs.readFileSync(RECORD)), record_rounds: prior.rounds.length, round_number: rounds.length,
  round, cumulative_with_this_round: cumulative };
fs.writeFileSync(path.join(OUT, ROUND_FILE), zlib.gzipSync(Buffer.from(JSON.stringify(roundDoc), 'utf8'), { level: 9 }));
fs.mkdirSync(path.join(OUT, 'not-shipped'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'not-shipped', 'row-strikes-v1.json'), JSON.stringify(record, null, 1));
// the index: v230.1's, its counts what the shards hold, the version renamed with its reason
const cuts = {}; let keys = 0, routes = 0;
for (const [, { rows }] of post.keys) { keys++; for (const r of rows) { routes++; if (r.length > 5 && r[5] === 1) cuts[String(r[3])] = (cuts[String(r[3])] || 0) + 1; } }
const index = structuredClone(postIndex); const c = { ...(index.counts || {}), keys, routes, shards: post.names.length, shard_bytes_total: post.bytes };
if (c.cuts_by_source) { const cb = {}; for (const m of Object.keys(c.cuts_by_source)) cb[m] = cuts[m] || 0; for (const [m, n] of Object.entries(cuts)) cb[m] = n; c.cuts_by_source = cb;
  if (Number.isFinite(Number(c.readings_that_are_a_cut_of_a_sibling_record))) c.readings_that_are_a_cut_of_a_sibling_record = Object.values(cb).reduce((a, x) => a + x, 0); }
index.counts = c; index.store_version = now;
index.store_version_history = [...(index.store_version_history || []), { was, now, why: RULE_ID, on: ON }];
index.row_strikes = { ...(index.row_strikes || {}), cumulative, rounds_beside_the_record: [{ round: rounds.length, file: 'reader/data/' + ROUND_FILE, why: 'relay v230.2, amendment 7: the record with this round inside would weigh 93 MB' }] };
fs.writeFileSync(path.join(OUT, 'route-store', 'index.json'), JSON.stringify(index, null, 1));
const fig = { was, now, routes_before: routesBefore, routes_after: routesAfter, keys, retexts, folds: folded, landed, folds_at_a_rank_already_typed: alreadyTyped, folds_that_repeat_an_earlier_row_of_the_same_name: duplicates, ranks_left_with_no_row: holeRanks.size, keys_touched: touched.size, fold_keys: folds.keys_touched, per_source_folds: perSource, cuts_taken: cutsTaken, cuts_by_source: c.cuts_by_source, struck_ranks_after: struck.counts, list_lines: listLines.length };
fs.writeFileSync(path.join(OUT, 'figures-v230.2.json'), JSON.stringify(fig, null, 1) + '\n');
console.log(JSON.stringify(fig));
