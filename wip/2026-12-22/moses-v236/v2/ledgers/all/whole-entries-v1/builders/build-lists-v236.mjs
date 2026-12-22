// build-lists-v236.mjs — 22 December 2026 AD. Corpus lane (Moses). The lists over relay v236's store: row entries v1.3, the Classical Hebrew
// Words and Hebrew Wiktionary list v1.2, name rows v3, the pointer map v1.5's changed lines. Rules: list-rules/, one per folder, written first.
// usage: node build-lists-v236.mjs --run <v236 run dir> --base <store c975f4411701> --pre <the store before v230> --units <v230.1 rows-v1.jsonl.gz>
//          --builds <corpus-lane-builds dir> --hebrewlexicon <dir> --bdbcsv <file> --rules <list-rules dir> --out <dir>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
import { must, arg, sha, sha16, WS, id, readStore, readM5, readM46, kindM5, kindM46, readStrong, readLedger, carry } from './read-v236.mjs';
const A = Object.fromEntries(['run', 'base', 'pre', 'units', 'builds', 'hebrewlexicon', 'bdbcsv', 'rules', 'out'].map(n => { must(arg(n), 'argument --' + n); return [n, arg(n)]; }));
const J = JSON.stringify, SEP = String.fromCharCode(1), X = readStore(path.join(A.run, 'route-store')), base = readStore(A.base), pre = readStore(A.pre);
must(X.version === '376ef288c0d3', 'the store is relay v236\'s', X.version);
const B = f => path.join(A.builds, f), jl = f => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const tsv = f => { const [h, ...b] = fs.readFileSync(f, 'utf8').replace(/\n$/u, '').split('\n'); return { head: h, col: h.split('\t'), lines: b }; };
const V12 = B('moses-row-entries-v1/row-entries-v1.2/row-entries-v1.2.jsonl'), LIST11 = B('moses-entry-ledger-v1/lists-v1.1/facts-slot-v1.1.tsv'), WK = B('moses-entry-ledger-v1/lists-v1.1/facts-slot-wiktionary-v1.1.tsv');
const NAMES2 = B('moses-names-gate-v1/names-v2/name-rows-v2.jsonl'), N213 = B('moses-names-gate-v1/names-landed-v1/name-rows-landed-v1.jsonl'), N219 = B('moses-names-gate-v1/places-at-bridge-v1/name-rows-tables-v1.jsonl');
const MAP13 = B('moses-pointer-entries-v1/pointer-entries-v1/zone-pills-v1.3.jsonl'), MAP14 = B('moses-pointer-entries-v1/pointer-map-v1.4/zone-pills-v1.4.changed.jsonl'), REC14 = B('moses-pointer-entries-v1/pointer-map-v1.4/receipt-v1.4.json');
const idx = JSON.parse(fs.readFileSync(path.join(A.run, 'route-store', 'index.json'), 'utf8'));
const FIFTEEN = new Set(['M4', 'M3', 'M17', 'M18', 'M9', 'M5', 'M7', 'M14', 'M23', 'M46', 'M45', 'M19', 'M33', 'M97', 'M184']);
const rows = [], at = new Map(), twin = new Set();
for (const [k, { rows: R }] of X.keys) for (const r of R) { const n = id(k, r[0], r[3], sha16(r[1])); rows.push([k, r, n]); if (at.has(n)) twin.add(n); else at.set(n, r); }
const led = readLedger(V12), whole = carry(pre, base, led, A.units).map;
const bdb = new Map(); for (const o of jl(path.join(A.run, 'bdb-openings-v1.jsonl'))) { const n = id(o.k, o.rank, o.m, o.sha); (bdb.get(n) || bdb.set(n, []).get(n)).push(o.entry); }
const size = f => { const b = fs.readFileSync(f); return { bytes: b.length, sha256: sha(b) }; };
const put = (dir, file, text) => { fs.mkdirSync(path.join(A.out, dir), { recursive: true }); fs.writeFileSync(path.join(A.out, dir, file), text); return { file, ...size(path.join(A.out, dir, file)) }; };
const rule = dir => put(dir, 'RULE.md', fs.readFileSync(path.join(A.rules, dir + '.md')));
const HERE = path.dirname(fileURLToPath(import.meta.url)), builder = { file: 'build-lists-v236.mjs', ...size(path.join(HERE, 'build-lists-v236.mjs')) };
const store = { named_as: 'the route store of relay v236 (index.json and shards/)', store_version: X.version, shards: X.names.length, rows: rows.length };
const HEAD = (name, r, inputs) => ({ name, written: '22 December 2026 AD', lane: 'corpus lane (Moses)', relay: 'v236', rule: r, builder, inputs: { route_store: store, ...inputs } });
const tally = () => { const o = {}; return { o, add: (k, n = 1) => { o[k] = (o[k] || 0) + n; } }; }, fig = {};
const pick = (f, qs) => { const o = {}; for (const q of qs) if (f?.[q]) o[q] = f[q]; return o; };
const says = (a, b, qs) => qs.map(q => { const x = a[q] || [], y = b[q] || [], g = y.filter(v => !x.includes(v)), l = x.filter(v => !y.includes(v));
  return [g.length ? `${q} gains ${g.join(', ')}` : '', l.length ? `${q} loses ${l.join(', ')}` : '', !g.length && !l.length && J(x) !== J(y) ? `${q} in another order` : ''].filter(Boolean).join('; '); }).filter(Boolean).join('; ');
const bare = t => WS(t).replace(/[.,;:]+$/u, '');

// ---- row entries v1.3
{ const D = 'row-entries-v1.3', R = rule(D), by = {}, c = tally(), out = [], told = []; let k0 = null, line = null, n = 0;
  for (const [k, r, i] of rows) { const m = r[3]; if (!FIFTEEN.has(m)) continue; const f = r[10] || {}; let e, road; const own = led.get(i);
    if (m === 'M5' || m === 'M46') { e = m === 'M5' ? f.b : bdb.get(i); must(e?.length, 'a BDB row names its entry', [k, r[0], m]); road = 'whole entry'; }
    else if (own) { [e, , road] = own; if (m === 'M9' && f.n && J(own[1]) !== J(f.n)) { const h = e.filter(x => f.n.includes(String(x))); must(h.length && f.n.every(x => own[1].includes(x)), 'a narrowed row keeps an entry', [k, r[0], e, f.n]); e = h; c.add('M9 rows of v1.2 narrowed with their numbers'); } }
    else if (whole.has(i)) { e = whole.get(i).entries; road = 'whole'; if (!whole.get(i).pieces && (m === 'M9' || m === 'M14')) { e = f.n || []; c.add(`${m} whole rows that hold no earlier row`); }
      if ((m === 'M9' || m === 'M14') && f.n) { const h = e.filter(x => f.n.includes(String(x))); must(h.length, 'a whole row keeps an entry', [k, r[0], m, e, f.n]); if (h.length < e.length) c.add(`${m} entries narrowed with its numbers`); e = h; }
      must(e.length, 'a whole row carries an entry', [k, r[0], m]); }
    else { road = 'landing'; e = m === 'M4' ? (f.t || f.n || []).map(x => [x, null]) : m === 'M3' ? (f.n || []).map(x => [x, null]) : f.b || f.n || []; if (!e.length) c.add(`${m} landing with no entry in its facts`); }
    const nums = m === 'M23' ? [] : f.n || []; must(nums.every(x => /^H[1-9]\d*$/u.test(x)), 'a number is a number', [k, r[0], m, nums]);
    if (own && m !== 'M5' && m !== 'M46' && m !== 'M9' && J(own[1]) !== J(nums)) { c.add(`${m} numbers otherwise than v1.2's line`); if (told.length < 12) told.push([k, r[0], m, r[1].slice(0, 40), own, f]); }
    const cl = nums.length > 1 ? 'several numbers' : nums.length ? 'one number' : 'no number', s = by[m] ??= { label: idx.m_sources[m]?.label ?? null, rows: 0, road: {}, class: {} };
    s.rows++; s.road[road] = (s.road[road] || 0) + 1; s.class[cl] = (s.class[cl] || 0) + 1; n++;
    if (k !== k0) { if (line) out.push(J(line)); line = { k, rows: [] }; k0 = k; } line.rows.push([r[0], m, sha16(r[1]), road, e, nums]); }
  out.push(J(line)); const L = put(D, 'row-entries-v1.3.jsonl', out.join('\n') + '\n');
  const moves = []; for (const o of jl(path.join(A.run, 'facts-changed-v236.jsonl'))) { if (!FIFTEEN.has(o.m)) continue; const q = ['n', 't', 'b'], a = pick(o.was, q), b = pick(o.now, q), i = id(o.k, o.rank, o.m, o.sha); if (J(a) === J(b)) continue;
    const r = at.get(i); must(r && J(pick(r[10], q)) === J(b), 'a moved row stands and carries what the move gives', o); if (twin.has(i)) c.add('moves that name a twin');
    moves.push([o.k, o.rank, o.m, r[1], J(a), J(b), says(a, b, q), o.m === 'M5' || o.m === 'M46' ? 'whole entry' : 'whole'].join('\t')); }
  must(new Set(moves).size === moves.length, 'no move stands twice');
  const M = put(D, 'facts-slot-v1.3.tsv', ['key', 'rank', 'm_id', 'route_text', 'facts_now', 'facts_under_v1.3', 'what_changes', 'the_row'].join('\t') + '\n' + moves.map(x => x + '\n').join(''));
  put(D, 'receipt-v1.3.json', JSON.stringify({ ...HEAD(`row entries v1.3: v1.2's line where its row stands, the whole rows by the entries they carry, on the store of relay v236, store_version ${X.version}`, R, { row_entries_v1_2: { relay: 'v197', file: path.basename(V12), ...size(V12) } }),
    output: { ...L, lines: out.length, rows: n, line: '{"k": key, "rows": [row, ...]}, one per key of the store that holds a row of the fifteen sources, in the store\'s order', row_slots: ['rank', 'm_id', 'the first 16 hex of the sha256 of the route text\'s UTF-8 bytes', 'road: v1.2\'s own, or whole entry, whole, landing (RULE.md)', 'entries; for M4 and M3 each is [entry, places], places null on a landed row', 'numbers'] },
    moves: { ...M, lines: moves.length }, by_source: by, counted: c.o }, null, 1) + '\n');
  fig[D] = { lines: out.length, rows: n, moves: moves.length, counted: c.o, told, roads: Object.fromEntries(Object.entries(by).map(([m, s]) => [m, J(s.road)])) }; }

// ---- the Classical Hebrew Words and Hebrew Wiktionary list v1.2
{ const D = 'lists-v1.2', R = rule(D), t = tsv(LIST11), rt = t.col.indexOf('route_text'), fn = t.col.indexOf('facts_now'), fu = t.col.findIndex(c => c.startsWith('facts_under')), Q = ['n', 'b'], ch = [], gone = new Map(), named = new Set(), ms = new Set(), slot = []; let kept = 0;
  t.lines.forEach((l, i) => { const x = l.split('\t'), n = id(x[0], +x[1], x[2], sha16(x[rt])), r = at.get(n); ms.add(x[2]); if (!r) return void gone.set(i, x);
    must(J(pick(JSON.parse(x[fu]), Q)) === J(pick(r[10], Q)), 'a kept line gives what the row carries', x); named.add(n); slot.push([i, l]); kept++; });
  const used = new Set(), sorted = o => J(Object.entries(o).map(([q, v]) => [q, [...v].sort()]));
  for (const [k, r, n] of rows) { if (!ms.has(r[3]) || named.has(n) || !(r[10]?.n || r[10]?.b)) continue; const mine = [...gone].filter(([, x]) => x[0] === k && x[2] === r[3] && whole.get(n)?.pieces && WS(r[1]).includes(bare(x[rt]))); must(mine.length, 'a row with facts and no line was made from lines', [k, r]);
    const w = {}, was = {}; for (const [i, x] of mine) { used.add(i); for (const [to, from] of [[w, fu], [was, fn]]) for (const q of Q) for (const v of JSON.parse(x[from])[q] || []) if (!(to[q] ??= []).includes(v)) to[q].push(v); }
    const g = pick(r[10], Q), a = pick(was, Q); must(sorted(g) === sorted(pick(w, Q)), 'the whole row\'s line gives what the store carries', [k, r, w]);
    slot.push([mine[0][0], [k, r[0], r[3], r[1], J(a), J(g), says(a, g, Q), 'WHOLE_ROW'].join('\t')]); ch.push({ k, rank: r[0], m: r[3], sha: sha16(r[1]), facts: g, in_place_of: mine.map(([i, x]) => ({ line: i + 2, rank: +x[1], route: x[rt] })) }); }
  const left = [...gone.keys()].filter(i => !used.has(i)); slot.sort((a, b) => a[0] - b[0]);
  const L = put(D, 'facts-slot-v1.2.tsv', t.head + '\n' + slot.map(s => s[1] + '\n').join('')), C = put(D, 'changes-v1.2.jsonl', ch.map(x => J(x) + '\n').join(''));
  const w = tsv(WK), wr = w.col.indexOf('route_text'); const std = w.lines.filter(l => { const x = l.split('\t'); return at.has(id(x[0], +x[1], x[2], sha16(x[wr]))); }).length; must(std === w.lines.length, 'every line of English Wiktionary\'s list stands', std);
  put(D, 'receipt-v1.2.json', JSON.stringify({ ...HEAD(`the Classical Hebrew Words and Hebrew Wiktionary list v1.2, on the store of relay v236, store_version ${X.version}`, R, { list_v1_1: { relay: 'v218', file: path.basename(LIST11), ...size(LIST11) } }), store_version_read: X.version, outputs: { 'facts-slot-v1.2.tsv': { ...L, lines: slot.length }, 'changes-v1.2.jsonl': { ...C, lines: ch.length } },
    lines: { v1_1: t.lines.length, kept, gone: gone.size, whole_rows: ch.length, gone_with_no_whole_row_that_carries_facts: left.map(i => gone.get(i).slice(0, 4)) }, english_wiktionary_v1_1: { file: path.basename(WK), ...size(WK), lines: w.lines.length, lines_that_stand: std, reissued: false } }, null, 1) + '\n');
  fig[D] = { lines: slot.length, kept, gone: gone.size, whole: ch.length, left: left.length, ms: [...ms] }; }

// ---- name rows v3
{ const D = 'names-v3', R = rule(D), v2 = new Map(), mark = new Map(); for (const o of jl(NAMES2)) { v2.set(id(o.k, o.rank, o.m, o.sha), o); if (o.entries.length === 1) mark.set(o.m + ' ' + o.entries[0], o.marks); }
  const other = new Set([...jl(N213).map(o => id(o.k, o.rank, o.m, o.sha)), ...jl(N219).map(o => o.k + SEP + o.m + SEP + o.sha)]), strong = readStrong(path.join(A.hebrewlexicon, 'HebrewStrong.xml')), files = { M5: readM5(path.join(A.hebrewlexicon, 'BrownDriverBriggs.xml')), M46: readM46(A.bdbcsv) }, kinds = { M5: kindM5, M46: kindM46 };
  const out = [], c = tally(), by = {}, stay = new Set(), nolist = []; let others = 0;
  for (const [k, r, i] of rows) { if (!r[10]?.name) continue; const m = r[3], s = sha16(r[1]); if (other.has(i) || other.has(k + SEP + m + SEP + s)) { others++; continue; } let e, marks;
    if (files[m]) { e = m === 'M5' ? r[10].b : bdb.get(i); must(e.every(x => kinds[m](files[m].get(x).pos) === 'name'), 'a name row rests on names', [k, r[0], m, e]); marks = e.map(x => 'pos ' + files[m].get(x).pos.trim()); c.add('BDB by its entry'); }
    else if (v2.has(i)) { stay.add(i); out.push(J(v2.get(i))); by[m] = (by[m] || 0) + 1; c.add('as names v2'); continue; }
    else if (whole.has(i)) { const st = m === 'M9' || m === 'M14'; e = st ? r[10].n : whole.get(i).entries; marks = e.flatMap(x => { if (st) return [strong.get(x).mark]; must(mark.has(m + ' ' + x), 'names v2 marks the entry', [k, m, x]); return mark.get(m + ' ' + x); }); c.add('whole rows'); }
    else { nolist.push([k, r[0], m, r[1].slice(0, 60)]); continue; }
    out.push(J({ k, rank: r[0], m, sha: s, entries: e, marks: [...new Set(marks)] })); by[m] = (by[m] || 0) + 1; }
  must(!nolist.length, 'every marked row is on a list', [nolist.length, nolist.slice(0, 10)]); must(others === 28, 'the two later lists stand whole', others); must(new Set(out).size === out.length, 'no line stands twice', out.length - new Set(out).size);
  const L = put(D, 'name-rows-v3.jsonl', out.join('\n') + '\n'), gone = {}; for (const [i, o] of v2) if (!stay.has(i)) gone[o.m] = (gone[o.m] || 0) + 1;
  put(D, 'receipt-v3.json', JSON.stringify({ ...HEAD(`name rows v3: names v2's rule on the whole rows, on the store of relay v236, store_version ${X.version}`, R, { name_rows_v2: { relay: 'v198', file: path.basename(NAMES2), ...size(NAMES2) }, name_rows_landed: { relay: 'v213', file: path.basename(N213), ...size(N213), lines: 22 }, name_rows_tables: { relay: 'v219', file: path.basename(N219), ...size(N219), lines: 6 }, hebrew_strong: size(path.join(A.hebrewlexicon, 'HebrewStrong.xml')), brown_driver_briggs: size(path.join(A.hebrewlexicon, 'BrownDriverBriggs.xml')), unabridged_bdb: size(A.bdbcsv) }),
    lists: { name: { ...L, lines: out.length } }, m_ids_read: JSON.parse(fs.readFileSync(path.join(path.dirname(NAMES2), 'receipt-v2.json'), 'utf8')).m_ids_read, by_road: c.o, by_m: Object.fromEntries(Object.entries(by).map(([m, n]) => [m, { name: n }])), lines_of_names_v2_whose_row_is_served_as_a_whole_row_now: gone, rows_marked_in_the_store: out.length + others, of_them_on_the_two_later_lists: others }, null, 1) + '\n');
  fig[D] = { lines: out.length, by_road: c.o, by, gone }; }

// ---- the pointer map v1.5
{ const D = 'pointer-map-v1.5', R = rule(D), map = jl(MAP13); for (const { line, ...now } of jl(MAP14)) map[line - 1] = now;
  const rec14 = JSON.parse(fs.readFileSync(REC14, 'utf8')), out = [], c = tally(), left = [], two = []; let named = 0;
  map.forEach((l, i) => { const now = structuredClone(l), fo = now.form_of; let hit = false; if (!fo) return;
    for (const s of [fo, ...(Array.isArray(fo.also) ? fo.also : [])]) for (const r of [s.resolved, s.several_branch?.first_in_the_sources_order?.resolved]) { if (!r?.key) continue; named++; const all = X.keys.get(r.key)?.rows || [];
      if (all.some(q => q[0] === r.rank && q[3] === r.m && q[1] === r.text)) { c.add('stands'); continue; }
      let h = all.filter(q => q[0] === r.rank && q[3] === r.m && WS(q[1]).includes(WS(r.text))); if (h.length > 1) { h = h.filter(q => q[1].split(/[,;]/u).some(p => bare(p) === bare(r.text))); two.push({ line: i + 1, key: r.key, rank: r.rank, text: r.text, taken: h.map(q => q[1]) }); }
      if (h.length !== 1) { c.add(h.length ? 'left, two rows hold it' : 'left, no row at its rank holds it'); left.push({ line: i + 1, key: r.key, m: r.m, rank: r.rank, text: r.text }); continue; }
      r.text = h[0][1]; if ('sha16' in r) r.sha16 = sha16(r.text); c.add('respelled ' + r.m); hit = true; }
    if (hit) { const { form_of: a, ...x } = l, { form_of: b, ...y } = now; must(J(x) === J(y) && J(a) !== J(b), 'only form_of changes', i + 1); out.push([i, now]); } });
  const L = put(D, 'zone-pills-v1.5.changed.jsonl', out.map(([i, l]) => J({ line: i + 1, ...l }) + '\n').join('')); for (const [i, l] of out) map[i] = l; const laid = Buffer.from(map.map(l => J(l)).join('\n') + '\n', 'utf8');
  must(named === rec14.hard_stop_rows.rows_named, 'the rows v1.4 named', named);
  const h = HEAD('pointer map v1.5: map v1.4 with the rows it names spelled as the store of relay v236 serves them', R, {}); h.inputs = { route_store: { ...rec14.inputs.route_store, what: 'the store map v1.4 was resolved on; v1.5 resolves nothing again' }, map_v1_3: size(MAP13), changes_v1_4: { relay: 'v191', ...size(MAP14) } };
  put(D, 'receipt-v1.5.json', JSON.stringify({ ...h, spelled_from: store, hard_stop_rows: { rows_named: named, counted: c.o }, the_458: { v1_4: rec14.the_458.v1_4, what: 'v1.4\'s own, unchanged' }, left_as_they_are: left, two_rows_at_the_rank: two, outputs: { 'zone-pills-v1.5.changed.jsonl': { ...L, lines: out.length } }, assembled: { lines: map.length, bytes: laid.length, sha256: sha(laid) } }, null, 1) + '\n');
  fig[D] = { changed: out.length, named, counted: c.o, two, assembled: [laid.length, sha(laid)] }; }
const me = /Users[/\x5c]|[A-Z]:[/\x5c]/u; for (const d of fs.readdirSync(A.out)) for (const f of fs.readdirSync(path.join(A.out, d))) must(!me.test(fs.readFileSync(path.join(A.out, d, f), 'utf8')), 'no machine path in what is written', [d, f]);
console.log(JSON.stringify(fig, null, 1));
