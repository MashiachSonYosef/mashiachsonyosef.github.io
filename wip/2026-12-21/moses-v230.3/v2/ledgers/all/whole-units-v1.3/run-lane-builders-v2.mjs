// run-lane-builders-v2.mjs — the made-spaces lists over the whole rows (store 6aac5d19a7ee, after part A). Corpus lane (Moses), 21 December 2026 AD.
// The rule is RULE.md beside this file, written before it. Built from relay v188.1's runner (moses-fold-strike-landing-v1/made-spaces-v1/
// run-lane-builders-v1.mjs): the store is laid in a scratch folder, the lane's own builders and verifiers of v168 and v178 run there
// unchanged, and beside this file are written the lists after, the builders' receipts, the changes line by line and this run's receipt.
// usage: node --max-old-space-size=3072 run-lane-builders-v2.mjs <the Tabernacle folder> <999 footsteps folder>
//          <the page lane's reader/data folder (route store before v230, span store, made-spaces pin)> <scratch folder>
// Nothing is written beside this file unless every check holds. No path of this machine and no clock time is written.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import zlib from 'node:zlib';
import os from 'node:os'; import { spawnSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const WRITTEN = '21 December 2026 AD';
const NL = String.fromCharCode(10); const BS = String.fromCharCode(92);
const [TAB, FOOT, DATA, SCRATCH] = process.argv.slice(2);
const stop = (why, detail) => { console.error('STOP: ' + why + (detail === undefined ? '' : NL + '  ' + JSON.stringify(detail).slice(0, 1500))); process.exit(1); };
const must = (ok, why, detail) => { if (!ok) stop(why, detail); };
must(SCRATCH, 'usage: <the Tabernacle> <999 footsteps> <page reader/data> <scratch>');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const cmp = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const read = p => fs.readFileSync(p);
const fact = (label, buf) => ({ file: label, bytes: buf.length, sha256: sha(buf) });
const jsonLines = buf => buf.toString('utf8').split(NL).filter(Boolean);
const HOME = path.basename(os.homedir());
const PATHY = new RegExp('[A-Za-z]:[' + BS + BS + '/]+Users');
const guard = (name, body) => { const s = Buffer.isBuffer(body) ? body.toString('utf8') : String(body);
  must(!PATHY.test(s), 'a body to be written holds a path of this machine', name); must(!s.toLowerCase().includes(HOME.toLowerCase()), 'a body to be written holds the name of the home folder', name); };
const T = (...p) => path.join(TAB, 'corpus-lane-builds', ...p);
const F = (...p) => path.join(FOOT, ...p);
const CHECKS = []; const check = (text, ok, detail) => { must(ok, text, detail); CHECKS.push(text); };
const W = (...p) => T('moses-week-2026-12-20', ...p);
// ---- the inputs, each by its bytes
const inputs = {};
const pinBuf = read(path.join(DATA, 'made-spaces', 'PIN.json')); const pin = JSON.parse(pinBuf.toString('utf8'));
inputs.page_pin = fact('<page reader/data>/made-spaces/PIN.json', pinBuf);
const pinned = new Map(); for (const r of pin.relays) for (const l of [...(r.lists || []), ...(r.never_closed || [])]) pinned.set(l.file, l.sha256);
const NOW = [
  { m: 'M9', file: 'openscriptures_strongs.made-spaces-v1.jsonl', current: ['moses-fold-strike-landing-v1/made-spaces-v1', 'openscriptures_strongs.made-spaces-v1.1.jsonl'], after: 'openscriptures_strongs.made-spaces-v1.2.jsonl' },
  { m: 'M5', file: 'openscriptures_bdb_1906.made-spaces-v1.jsonl', current: ['moses-fold-strike-landing-v1/made-spaces-v1', 'openscriptures_bdb_1906.made-spaces-v1.1.jsonl'], after: 'openscriptures_bdb_1906.made-spaces-v1.2.jsonl' },
  { m: 'M46', file: 'unabridged_bdb_1906.made-spaces-v2.jsonl', current: ['moses-made-spaces-v2/made-spaces-v2', 'unabridged_bdb_1906.made-spaces-v2.jsonl'], after: 'unabridged_bdb_1906.made-spaces-v2.2.jsonl' },
  { m: 'M46', file: 'unabridged_bdb_1906.words-taken-out-v2.jsonl', current: ['moses-made-spaces-v2/made-spaces-v2', 'unabridged_bdb_1906.words-taken-out-v2.jsonl'], after: 'unabridged_bdb_1906.words-taken-out-v2.2.jsonl' },
];
for (const n of NOW) { n.buf = read(T(...n.current[0].split('/'), n.current[1]));
  check('each current list is the bytes the page pins: ' + n.current[1], pinned.get(n.current[1]) === sha(n.buf));
  n.fact = { ...fact('<the Tabernacle>/corpus-lane-builds/' + n.current.join('/'), n.buf), lines: jsonLines(n.buf).length }; }
inputs.current_lists = NOW.map(n => n.fact);
// ---- the store after v230.2, laid in the scratch folder: v230.1's shards, v230.2's index
const RUN = path.join(SCRATCH, 'ms-run-v2'); must(!fs.existsSync(RUN), 'the scratch run folder is there already; take it away first');
const STORE = path.join(RUN, 'store-after-v230'); fs.mkdirSync(path.join(STORE, 'shards'), { recursive: true });
const SH = path.join(HERE, 'partA-1', 'route-store', 'shards'); const shardFiles = fs.readdirSync(SH).filter(f => /^[0-9a-f]{2}\.bin$/u.test(f)).sort(cmp);
const hv = crypto.createHash('sha256'); let shardLines = '';
for (const f of shardFiles) { const b = read(path.join(SH, f)); hv.update(b); shardLines += f + ' ' + sha(b) + NL; fs.writeFileSync(path.join(STORE, 'shards', f), b); }
const idxBuf = read(path.join(HERE, 'partA-1', 'route-store', 'index.json')); const idx = JSON.parse(idxBuf.toString('utf8'));
check('the store is part A\'s, 6aac5d19a7ee, by its index and by its shards', idx.store_version === '6aac5d19a7ee' && hv.digest('hex').slice(0, 12) === '6aac5d19a7ee' && shardFiles.length === 256);
fs.writeFileSync(path.join(STORE, 'index.json'), idxBuf);
inputs.route_store = { what: 'the store after v230.3 part A: v230.1\'s shards with 7 rows given back the store\'s own bytes, and its index (relays v230.1, v230.2, v230.3)', store_version: idx.store_version, index: fact('index.json', idxBuf), shards_sha256: sha(Buffer.from(shardLines, 'utf8')) };
const SPAN = path.join(DATA, 'span-store'); const spanIdxBuf = read(path.join(SPAN, 'index.json'));
const spanBooks = fs.readdirSync(SPAN).filter(f => f.endsWith('.json') && f !== 'index.json').sort(cmp);
inputs.span_store = { what: '<page reader/data>/span-store: the span store the page serves, read 21 December 2026 AD (its index and 39 books the bytes fireandhail.com serves that day)', index: fact('index.json', spanIdxBuf), books: spanBooks.length, books_sha256: sha(Buffer.from(spanBooks.map(f => f + ' ' + sha(read(path.join(SPAN, f))) + NL).join(''), 'utf8')) };
check('the span store holds 39 books', spanBooks.length === 39);
// ---- the lane's builders, copied unchanged into a tree of their own shape
const TREE = path.join(RUN, 'tree', 'corpus-lane-builds');
const copyIn = (rel, expectSha) => { const buf = read(T(...rel.split('/'))); if (expectSha) must(sha(buf) === expectSha, 'a file the lane\'s builder reads is not the bytes its receipt names', rel);
  const dst = path.join(TREE, ...rel.split('/')); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.writeFileSync(dst, buf); return fact('corpus-lane-builds/' + rel, buf); };
const r168 = JSON.parse(read(T('moses-made-spaces-v1', 'made-spaces-v1', 'receipt-v1.json')).toString('utf8'));
const r178 = JSON.parse(read(T('moses-made-spaces-v2', 'made-spaces-v2', 'receipt-v2.json')).toString('utf8'));
const LANES = [
  { relay: 'v168', dir: 'moses-made-spaces-v1/made-spaces-v1', receipt: r168, builder: 'build-made-spaces-v1.mjs', verifier: 'verify-made-spaces-v1.mjs', rFile: 'receipt-v1.json', vFile: 'verify-receipt-v1.json', rAfter: 'receipt-v1.2.json', vAfter: 'lane-verify-receipt-v1.2.json',
    also: r168.sources.map(s => [s.ledger_comparison.declaration.file.replace(/^corpus-lane-builds\//u, ''), s.ledger_comparison.declaration.sha256]),
    bArgs: [F('ledgers', 'work', 'ldmprs', 'source-cache', 'openscriptures-hebrewlexicon-2026-07-14'), STORE, SPAN, F('definition-poc', 'scripts')],
    bArgsSaid: ['<999 footsteps>/ledgers/work/ldmprs/source-cache/openscriptures-hebrewlexicon-2026-07-14', '<scratch> the store after v230.3 part A', '<page reader/data>/span-store', '<999 footsteps>/definition-poc/scripts'], vN: 3 },
  { relay: 'v178', dir: 'moses-made-spaces-v2/made-spaces-v2', receipt: r178, builder: 'build-made-spaces-v2.mjs', verifier: 'verify-made-spaces-v2.mjs', rFile: 'receipt-v2.json', vFile: 'verify-receipt-v2.json', rAfter: 'receipt-v2.2.json', vAfter: 'lane-verify-receipt-v2.2.json',
    also: [['moses-pieces-not-readings-v1/pieces-v1/numbered-sense-openings-v1.jsonl', r178.sources[0].words_taken_out.the_openings_that_print_as_a_note.sha256]],
    bArgs: [F('ledgers', 'work', 'ldmprs', 'source-cache'), STORE, SPAN, F('definition-poc', 'scripts')],
    bArgsSaid: ['<999 footsteps>/ledgers/work/ldmprs/source-cache', '<scratch> the store after v230.3 part A', '<page reader/data>/span-store', '<999 footsteps>/definition-poc/scripts'], vN: 4 },
];
const runNode = (dir, script, args) => { const r = spawnSync(process.execPath, ['--max-old-space-size=3072', path.join(dir, script), ...args], { cwd: dir, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  must(r.status === 0, 'a script of the lane did not end well: ' + script, (r.stderr || '').slice(-3000)); return r.stdout.split(NL).filter(Boolean); };
const laneRuns = [];
for (const n of LANES) {
  const files = [copyIn(n.dir + '/' + n.builder, n.receipt.builder.sha256), copyIn(n.dir + '/RULE.md', n.receipt.rule.sha256), copyIn(n.dir + '/' + n.verifier, null), ...n.also.map(([rel, s]) => copyIn(rel, s))];
  const dir = path.join(TREE, ...n.dir.split('/'));
  const bOut = runNode(dir, n.builder, n.bArgs); const vOut = runNode(dir, n.verifier, n.bArgs.slice(0, n.vN));
  const rBuf = read(path.join(dir, n.rFile)); const rec = JSON.parse(rBuf.toString('utf8')); const vBuf = read(path.join(dir, n.vFile)); const ver = JSON.parse(vBuf.toString('utf8'));
  check('the builder of ' + n.relay + ' ran with its own bytes and its own rule', rec.builder.sha256 === n.receipt.builder.sha256 && rec.rule.sha256 === n.receipt.rule.sha256);
  check('the lane\'s verifier of ' + n.relay + ' says AGREE on the store after v230.3 part A', ver.verdict === 'AGREE');
  check('the builder of ' + n.relay + ' read the store after v230.3 part A', rec.inputs.route_store.store_version === '6aac5d19a7ee' && rec.inputs.route_store.index.sha256 === sha(idxBuf));
  for (const line of [...bOut, ...vOut]) guard('the lane\'s console', line);
  n.rBuf = rBuf; n.rec = rec; n.vBuf = vBuf; n.dirAbs = dir;
  laneRuns.push({ relay: n.relay, files_copied_unchanged: files, builder_args: n.bArgsSaid, verifier_args: n.bArgsSaid.slice(0, n.vN), builder_said: bOut, verifier_said: vOut, receipt_written_as: n.rFile + ', kept here as ' + n.rAfter, verify_receipt_kept_as: n.vAfter });
}
// ---- what round 25 touched: per source, the keys it names, and every route and definition text there, before and after
const readStore = dir => { const m = new Map(); for (const f of fs.readdirSync(path.join(dir, 'shards')).filter(f => f.endsWith('.bin'))) for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(read(path.join(dir, 'shards', f)))))) m.set(k, rows); return m; };
const roundBuf = read(W('v230.2', 'run-1', 'row-strikes-round-25-v1.json.gz')); const round = JSON.parse(zlib.gunzipSync(roundBuf).toString('utf8')).round;
inputs.round_25 = fact('whole-units-v1.2/run-1/row-strikes-round-25-v1.json.gz', roundBuf);
const r26Buf = read(path.join(HERE, 'partA-1', 'row-strikes-round-26-v1.json.gz')); inputs.round_26 = fact('partA-1/row-strikes-round-26-v1.json.gz', r26Buf);
round.rows.push(...JSON.parse(zlib.gunzipSync(r26Buf).toString('utf8')).round.rows);
const touched = new Map(); for (const x of round.rows) { const m = String(x.m); (touched.get(m) || touched.set(m, new Set()).get(m)).add(x.key); }
const before = readStore(path.join(DATA, 'route-store')); const beforeIdx = JSON.parse(read(path.join(DATA, 'route-store', 'index.json')).toString('utf8'));
check('the store before is v230\'s input (2882324f8ff3)', beforeIdx.store_version === '2882324f8ff3');
const after = readStore(STORE);
// a change is v230's where its text stands in any slot of a row of its source that differs between the store before v230
// (2882324f8ff3) and the store after part A: v230 changed rows in their words and in their print slots (7, 8, 9) alike
const explains = new Map(); // m -> Set of every string in a changed row, before or after
const strings = (x, s) => { if (typeof x === 'string') s.add(x); else if (Array.isArray(x)) for (const y of x) strings(y, s); else if (x && typeof x === 'object') for (const y of Object.values(x)) strings(y, s); };
let rowsThatDiffer = 0;
for (const k of new Set([...before.keys(), ...after.keys()])) {
  const b = before.get(k) || [], a = after.get(k) || []; const aj = new Set(a.map(r => JSON.stringify(r))), bj = new Set(b.map(r => JSON.stringify(r)));
  for (const [rows, other] of [[b, aj], [a, bj]]) for (const r of rows) { if (other.has(JSON.stringify(r))) continue; rowsThatDiffer++; const m = String(r[3]); strings(r, explains.get(m) || explains.set(m, new Set()).get(m)); }
}
inputs.rows_that_differ_between_2882324f8ff3_and_after_part_a = rowsThatDiffer;
// ---- the lists after, and the changes line by line
const COUNTS = ['rows_field_1', 'rows_field_2', 'span_rows_field_1', 'span_rows_field_2'];
const countsOf = o => Object.fromEntries(COUNTS.map(k => [k, o[k] ?? 0]));
const strip = o => { const c = { ...o }; for (const k of COUNTS) delete c[k]; return JSON.stringify(c); };
const changes = []; const listFacts = []; const written = [];
for (const n of NOW) {
  const lane = n.m === 'M46' ? LANES[1] : LANES[0];
  const outFact = (lane.rec.outputs || []).find(o => o.file === n.file); must(outFact, 'the builder wrote no list where the current one stands', n.file);
  const afterBuf = read(path.join(lane.dirAbs, n.file)); must(sha(afterBuf) === outFact.sha256, 'a list is not the bytes its builder\'s receipt names', n.file);
  const nowLines = jsonLines(n.buf), afterLines = jsonLines(afterBuf);
  const nowBy = new Map(nowLines.map(s => { const o = JSON.parse(s); return [o.text, { s, o }]; })); const afterBy = new Map(afterLines.map(s => { const o = JSON.parse(s); return [o.text, { s, o }]; }));
  // rule 5 as corrected: each change labelled by where it comes from; the lane's verifier (AGREE, above) holds the counts to the store
  const ex = explains.get(n.m) || new Set(); const t = { same: 0, counts: 0, span_counts_only: 0, new: 0, gone: 0, by_v230: 0, by_a_move_since_14_november: 0 };
  const by = text => { const v = ex.has(text) ? 'v230' : 'a move of the store since 14 November'; if (v === 'v230') t.by_v230++; else t.by_a_move_since_14_november++; return v; };
  for (const [text, a] of afterBy) { const w = nowBy.get(text);
    if (w && w.s === a.s) { t.same++; continue; }
    if (w) { must(strip(w.o) === strip(a.o), 'a line differs in more than its counts', { list: n.file, text: text.slice(0, 120) });
      const rowsMoved = a.o.rows_field_1 !== w.o.rows_field_1 || a.o.rows_field_2 !== w.o.rows_field_2;
      if (rowsMoved) t.counts++; else t.span_counts_only++;
      changes.push({ m: n.m, list: n.after, change: rowsMoved ? 'counts' : 'span counts only', by: rowsMoved ? by(text) : 'the span store as served now', text, counts_now: countsOf(w.o), counts_after: countsOf(a.o) }); continue; }
    t.new++; changes.push({ m: n.m, list: n.after, change: 'new', by: by(text), text, counts_after: countsOf(a.o) }); }
  for (const [text, w] of nowBy) if (!afterBy.has(text)) { t.gone++; changes.push({ m: n.m, list: n.after, change: 'gone', by: by(text), text, counts_now: countsOf(w.o) }); }
  check('every line of ' + n.file + ' is same, counts, span counts only, new or gone, each change labelled', t.same + t.counts + t.span_counts_only + t.new === afterLines.length && t.same + t.counts + t.span_counts_only + t.gone === nowLines.length);
  guard(n.after, afterBuf); written.push([n.after, afterBuf]);
  listFacts.push({ m: n.m, now: n.fact, after: { ...fact(n.after, afterBuf), lines: afterLines.length }, written_by_the_builder_as: n.file, lines: t });
}
for (const n of LANES) for (const o of n.rec.outputs || []) must(NOW.some(x => x.file === o.file), 'the builder wrote a list for a source that had none', o.file);
const changesBody = changes.map(c => JSON.stringify(c)).join(NL) + (changes.length ? NL : '');
written.push(['changes-after-v230-v1.jsonl', Buffer.from(changesBody, 'utf8')]);
for (const n of LANES) { written.push([n.rAfter, n.rBuf]); written.push([n.vAfter, n.vBuf]); }
for (const [name, buf] of written) guard(name, buf);
const receipt = { name: 'made spaces after v230: the lane\'s made-spaces lists over the whole rows (store 6aac5d19a7ee, after part A)', written: WRITTEN, lane: 'corpus lane (Moses)',
  rule: fact('RULE.md', read(path.join(HERE, 'RULE.md'))), runner: fact('run-lane-builders-v2.mjs', read(fileURLToPath(import.meta.url))),
  inputs, round_25_touches: Object.fromEntries([...touched].map(([m, s]) => [m, s.size])), lane_runs: laneRuns, lists: listFacts,
  changes: { file: 'changes-after-v230-v1.jsonl', lines: changes.length, by_kind: changes.reduce((a, c) => (a[c.change] = (a[c.change] || 0) + 1, a), {}), by_cause: changes.reduce((a, c) => (a[c.by] = (a[c.by] || 0) + 1, a), {}) },
  checks: CHECKS.map(c => ({ check: c, failures: 0 })), outputs: written.map(([name, buf]) => fact(name, buf)) };
const receiptBuf = Buffer.from(JSON.stringify(receipt, null, 1) + NL, 'utf8'); guard('run-receipt-v2.json', receiptBuf);
const OUT = path.join(HERE, 'run-1'); fs.mkdirSync(OUT, { recursive: true });
for (const [name, buf] of written) fs.writeFileSync(path.join(OUT, name), buf);
fs.writeFileSync(path.join(OUT, 'run-receipt-v2.json'), receiptBuf);
fs.rmSync(RUN, { recursive: true, force: true }); must(!fs.existsSync(RUN), 'the scratch run folder could not be taken away');
for (const l of listFacts) console.log(`${l.m} ${l.after.file}: ${l.after.lines} lines (now ${l.now.lines}); ${JSON.stringify(l.lines)}`);
console.log('changes ' + changes.length + ' ' + JSON.stringify(receipt.changes.by_kind) + '; run-receipt-v2.json sha256 ' + sha(receiptBuf));
