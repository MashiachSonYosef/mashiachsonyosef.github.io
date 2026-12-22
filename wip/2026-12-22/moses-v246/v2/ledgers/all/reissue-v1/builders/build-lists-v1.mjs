// build-lists-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). The lists over the reissued store of relay v246: row entries v1.4, name rows v4, the pointer map v1.6's changed lines.
// Rules: list-rules/, one for each folder, written first. usage: see run-lists.sh
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { must, arg, sha, sha16, id, readStore, readM46, kindM46, readStrong } from '../moses-week-2026-12-20/v236/read-v236.mjs'; import { jl, letters, fold } from './shelf.mjs'; import { parts } from './step-places.mjs';
const A = Object.fromEntries(['run', 'base', 'lists', 'builds', 'cache', 'rules', 'out'].map(n => { must(arg(n), 'argument --' + n); return [n, arg(n)]; }));
const J = JSON.stringify, B = f => path.join(A.builds, f), C = f => path.join(A.cache, f), RUN = f => path.join(A.run, f), WAS = f => path.join(A.lists, f);
const X = readStore(RUN('route-store')), base = readStore(A.base), idx = JSON.parse(fs.readFileSync(RUN('route-store/index.json'), 'utf8'));
must(X.version === '3f355ab8a0d0' && base.version === '376ef288c0d3', 'the two stores are those of the rules', [X.version, base.version]);
const FIFTEEN = new Set(['M4', 'M3', 'M17', 'M18', 'M9', 'M5', 'M7', 'M14', 'M23', 'M46', 'M45', 'M19', 'M33', 'M97', 'M184']), fig = {};
const rows = [], stood = new Map(), push = (m, k, v) => (m.get(k) || m.set(k, []).get(k)).push(v);
for (const [k, { rows: R }] of X.keys) for (const r of R) rows.push([k, r, id(k, r[0], r[3], sha16(r[1]))]);
for (const [k, { rows: R }] of base.keys) for (const r of R) push(stood, id(k, r[0], r[3], sha16(r[1])), r);
const byId = new Map(rows.map(x => [x[2], x[1]]));
// the row ledger, read both ways: what became of a row, and the rows a row was made from
const into = new Map(), from = new Map(), landed = new Set();
for (const o of jl(RUN('row-ledger-v1.jsonl.gz'))) {
  const now = o.now.map(n => id(o.k, ...n)); if (!o.was) { now.forEach(n => landed.add(n)); continue; }
  const was = id(o.k, ...o.was); into.set(was, [...(into.get(was) || []), ...now]); if (o.what !== 'kept') for (const n of now) push(from, n, was); }
const size = f => { const b = fs.readFileSync(f); return { bytes: b.length, sha256: sha(b) }; };
const put = (dir, file, text) => { fs.mkdirSync(path.join(A.out, dir), { recursive: true }); fs.writeFileSync(path.join(A.out, dir, file), text); return { file, ...size(path.join(A.out, dir, file)) }; };
const rule = dir => put(dir, 'RULE.md', fs.readFileSync(path.join(A.rules, dir + '.md'))), HERE = path.dirname(fileURLToPath(import.meta.url));
const HEAD = (name, r, inputs) => ({ name: `${name}, on the store of relay v246, store_version ${X.version}`, written: '22 December 2026 AD', lane: 'corpus lane (Moses)', relay: 'v246', rule: r, builder: { file: 'build-lists-v1.mjs', ...size(path.join(HERE, 'build-lists-v1.mjs')) },
  inputs: { route_store: { named_as: 'the route store of relay v246 (index.json and shards/)', store_version: X.version, shards: X.names.length, rows: rows.length }, row_ledger: size(RUN('row-ledger-v1.jsonl.gz')), ...inputs } });
const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; }, uniq = l => { const s = new Set(); return l.filter(x => { const q = J(x); return s.has(q) ? false : s.add(q); }); };
const says = (a, b) => ['n', 't', 'b'].map(q => { const x = a[q] || [], y = b[q] || [], g = y.filter(v => !x.includes(v)), l = x.filter(v => !y.includes(v)); return [g.length ? `${q} gains ${g.join(', ')}` : '', l.length ? `${q} loses ${l.join(', ')}` : '', !g.length && !l.length && J(x) !== J(y) ? `${q} in another order` : ''].filter(Boolean).join('; '); }).filter(Boolean).join('; ');
const slots = f => Object.fromEntries(['n', 't', 'b'].filter(q => f?.[q]).map(q => [q, f[q]]));
const bdb = new Map(jl(RUN('bdb-openings-v1.1.jsonl')).map(o => [id(o.k, o.rank, o.m, o.sha), [o.entry]])), old = new Map();
for (const o of jl(WAS('row-entries-v1.3/row-entries-v1.3.jsonl'))) for (const r of o.rows) push(old, id(o.k, r[0], r[1], r[2]), r);
// Davidson: the boxes v1.3 named for the old rows of an article go to every row of that article
const dav = JSON.parse(fs.readFileSync('davidson-senses-v1.json', 'utf8')), box = new Map(), sense = new Map();
for (const a of dav) {
  const g = a.senses ? a : dav.find(x => x.key === a.as && x.senses), e = [], mine = new Map(X.keys.get(a.key).rows.filter(r => r[3] === 'M97').map(r => [id(a.key, r[0], 'M97', sha16(r[1])), g.senses.filter(s => s.text === r[1])]).filter(x => x[1].length));
  for (const n of mine.keys()) for (const w of new Set([...(from.get(n) || []), n])) for (const r of old.get(w) || []) e.push(...r[4]);
  must(mine.size && e.length, 'an article with no row or no box', [a.article, a.key, mine.size]);
  for (const [n, s] of mine) { box.set(n, uniq([...(box.get(n) || []), ...e])); for (const x of s) push(sense, n, [x, g]); } }
const entriesOf = new Map();

// ---- row entries v1.4
{ const D = 'row-entries-v1.4', R = rule(D), by = {}, c = {}, out = [], moves = []; let k0 = null, line = null, n = 0;
  const macula = s => { const q = new Map(); for (const [tags, p] of s) for (const y of tags.split('|')) { const h = y.replace(/^H/u, '').replace(/\..*$/u, ''); q.set(h, (q.get(h) || 0) + p); } return [...q]; };
  const land = (m, f, i) => m === 'M97' ? box.get(i) : m === 'M19' ? f.senses : m === 'M4' ? (f.t || f.n || []).map(x => [x, null]) : m === 'M3' ? macula(f.senses) : m === 'M7' ? f.n.map(h => 'H' + h.slice(1).padStart(4, '0')) : f.n;
  for (const [k, r, i] of rows) {
    const m = r[3]; if (!FIFTEEN.has(m)) continue; const f = r[10] || {}, made = from.get(i), own = old.get(i), nums = m === 'M23' ? [] : f.n || []; let e, road;
    if (m === 'M18') { e = f.ubs.map(u => u[0]); road = 'meaning'; }
    else if (m === 'M46') { e = bdb.get(i); road = 'whole entry'; }
    else if (made) { road = 'carried'; e = m === 'M97' ? box.get(i) : uniq(made.flatMap(w => (old.get(w) || []).flatMap(o => o[4]))); must(!landed.has(i) || m === 'M97', 'a row both landed and folded into', [k, r[0], m]); if ((m === 'M14' || m === 'M7') && J(e.map(h => 'H' + parseInt(h.slice(1), 10)).sort()) !== J([...nums].sort())) inc(c, `${m} entries that are not its numbers`); }
    else if (landed.has(i)) { road = 'landing'; e = land(m, f, i); }
    else { must(own?.length && own.every(o => J(o) === J(own[0])), 'a row that stands has one line', [k, r[0], m]); road = own[0][3]; e = own[0][4]; if (J(own[0][5]) !== J(nums)) inc(c, `${m} numbers otherwise than v1.3's line`); }
    if (!e?.length) inc(c, `${m} with no entry`); must(nums.every(x => /^H[1-9]\d*$/u.test(x)), 'a number is a number', [k, r[0], m, nums]); entriesOf.set(i, e || []);
    const s = by[m] ??= { label: idx.m_sources[m]?.label ?? null, rows: 0, road: {}, class: {} }; s.rows++; inc(s.road, road); inc(s.class, nums.length > 1 ? 'several numbers' : nums.length ? 'one number' : 'no number'); n++;
    if (k !== k0) { if (line) out.push(J(line)); line = { k, rows: [] }; k0 = k; } line.rows.push([r[0], m, sha16(r[1]), road, e || [], nums]);
    // a row that stood: the same rank and source, with its own text or the text it had
    const w = stood.get(i)?.[0] || (made || []).map(x => stood.get(x)?.[0]).find(x => x?.[0] === r[0]); if (!w) continue; const a = slots(w[10]), b = slots(f); if (J(a) !== J(b)) moves.push([k, r[0], m, r[1], J(a), J(b), says(a, b), road].join('\t')); }
  out.push(J(line)); const L = put(D, 'row-entries-v1.4.jsonl', out.join('\n') + '\n'), M = put(D, 'facts-slot-v1.4.tsv', ['key', 'rank', 'm_id', 'route_text', 'facts_now', 'facts_under_v1.4', 'what_changes', 'the_row'].join('\t') + '\n' + moves.map(x => x + '\n').join(''));
  put(D, 'receipt-v1.4.json', JSON.stringify({ ...HEAD('row entries v1.4: v1.3\'s line where its row stands, the rest by the entries the reissue gives them', R, { row_entries_v1_3: { relay: 'v236', ...size(WAS('row-entries-v1.3/row-entries-v1.3.jsonl')) }, bdb_openings: size(RUN('bdb-openings-v1.1.jsonl')), davidson_senses: size('davidson-senses-v1.json') }),
    output: { ...L, lines: out.length, rows: n, line: '{"k": key, "rows": [row, ...]}, one per key of the store that holds a row of the fifteen sources, in the store\'s order', row_slots: ['rank', 'm_id', 'the first 16 hex of the sha256 of the route text\'s UTF-8 bytes', 'road: v1.3\'s own, or meaning, whole entry, carried, landing (RULE.md)', 'entries; for M4 and M3 each is [entry, places], places null on a landed row of M4', 'numbers'] },
    moves: { ...M, lines: moves.length }, by_source: by, counted: c }, null, 1) + '\n');
  fig[D] = { lines: out.length, rows: n, moves: moves.length, counted: c, roads: Object.fromEntries(Object.entries(by).map(([m, s]) => [m, J(s.road)])) }; }

// ---- name rows v4
{ const D = 'names-v4', R = rule(D), N2 = B('moses-names-gate-v1/names-v2/'), N213 = B('moses-names-gate-v1/names-landed-v1/name-rows-landed-v1.jsonl'), N219 = B('moses-names-gate-v1/places-at-bridge-v1/name-rows-tables-v1.jsonl'), V3 = WAS('names-v3/name-rows-v3.jsonl');
  const v3 = new Map(jl(V3).map(o => [id(o.k, o.rank, o.m, o.sha), o])), other = new Set([...jl(N213), ...jl(N219)].map(o => id(o.k, o.m, o.sha)));
  const heb = C('openscriptures-hebrewlexicon-2026-07-14/HebrewStrong.xml'), csv = C('unabridged-bdb-2026-07-14/unabridged-BDB-Hebrew-lexicon.csv'), tsv = C('macula-hebrew-2026-07-15/macula-hebrew.tsv'), pin = C('stepbible-data-5de0a47f-2026-11-27'), uhal = C('unfoldingword-uhal-2026-07-12/en_uhal/content'), ubs = B('moses-legends-v1/stage-v239/v2/ledgers/all/legends-v1/ubs/ubs-meanings-v0.9.2.jsonl.gz');
  const later = (k, r) => other.has(id(k, r[3], sha16(r[1]))), marked = rows.filter(([, r]) => r[10]?.name), stands = (m, i) => m !== 'M18' && v3.has(i);
  const want = m => new Map(marked.filter(([k, r, i]) => r[3] === m && !stands(m, i) && !later(k, r)).map(([k, r]) => [k + '\t' + fold(r[1]), { e: [], marks: [], ok: true }])), add = (o, e, mark, ok) => { if (e) o.e.push(e); o.marks.push(mark); o.ok &&= ok; };
  const W3 = want('M3'), W4 = want('M4'), four = new Set([...W4.keys()].map(q => q.split('\t')[0])), [h3, ...L3] = fs.readFileSync(tsv, 'utf8').split('\n').filter(Boolean).map(l => l.replace(/\r$/u, '').split('\t')), at = Object.fromEntries(h3.map((h, i) => [h, i]));
  for (const c of L3) { const o = W3.get(letters(c[at.text]) + '\t' + fold(c[at.english] || '')); if (o) add(o, c[at['xml:id']], `class ${c[at.class]} type ${c[at.type]}`, c[at.type] === 'proper'); }
  const files = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]);
  for (const f of files(pin).filter(f => /^TAHOT .*txt$/u.test(path.basename(f))).sort()) fs.readFileSync(f, 'utf8').split('\n').forEach((l, n) => {
    const c = l.replace(/\r$/u, '').split('\t'); if (!c[0].includes('#') || c[3] === undefined) return; const he = parts(c[1]).map(letters), en = c[3].split('/'), gr = (c[5] || '').replace(/^[HA]/u, '').split('/'); if (he.length !== en.length) return;
    for (let i = 0; i < he.length; i++) for (let j = i, q = ''; j < he.length; j++) { q += he[j]; const o = four.has(q) && W4.get(q + '\t' + fold(en.slice(i, j + 1).join('/'))); if (o) { const g = gr.slice(i, j + 1); add(o, `${path.basename(f).split(' - ')[0]} line ${n + 1} span ${i}-${j}`, 'grammar ' + g.join('/'), i === j && g.every(x => /^Np/u.test(x))); } } });
  const morph = new Map(); for (const f of files(path.join(pin, 'Lexicons')).filter(f => /^TBESH/u.test(path.basename(f))).sort()) for (const l of fs.readFileSync(f, 'utf8').split('\n')) { if (!/^H\d+[A-Za-z]?\t/u.test(l)) continue; const e = l.replace(/\r$/u, '').split('\t'); push(morph, e[1].match(/^(H\d+[A-Za-z]?) =/u)[1], [new Set(e[3].split(',').map(letters)), fold(e[6]), e[5].trim()]); }
  const strong = readStrong(heb), entry = readM46(csv), U = new Map(jl(ubs).flatMap(o => o.meanings.map(m => [m.id, m]))), part = new Map();
  const pos = h => { if (part.has(h)) return part.get(h); const L = fs.readFileSync(path.join(uhal, `H${h.slice(1).padStart(4, '0')}.md`), 'utf8').split('\n').map(l => l.trim()), i = L.findIndex(l => /^\* Part of Speech:/u.test(l)); let v = i < 0 ? '' : L[i].replace(/^\* Part of Speech:/u, '').trim(); for (let j = i + 1; i >= 0 && !v && j < L.length && !/^[*#]/u.test(L[j]); j++) v = L[j]; part.set(h, v); return v; };
  const PRINTED = new Set(['32 IV', '34 I', '34 III']), READ = {
    M18: (o, e) => add(o, null, 'PartsOfSpeech ' + U.get(e)?.part_of_speech, U.get(e)?.part_of_speech === 'name'),
    M14: (o, e) => add(o, null, strong.get(e)?.mark, strong.get(e)?.kind === 'name'),
    M46: (o, e) => add(o, null, 'pos ' + entry.get(e).pos.trim(), kindM46(entry.get(e).pos) === 'name'),
    M7: (o, e) => add(o, null, 'Part of Speech ' + pos(e), /^Noun Proper/u.test(pos(e))),
    M19: (o, e, k, r) => { for (const x of morph.get(e) || []) if (x[0].has(k) && x[1] === fold(r[1])) add(o, null, 'Morph ' + x[2], /^N:N-.*-[PL]$/u.test(x[2])); } };
  const out = [], road = {}, by = {}, bad = [], stay = new Set(); let others = 0;
  for (const [k, r, i] of marked) {
    const m = r[3], s = sha16(r[1]), q = k + '\t' + fold(r[1]); if (later(k, r)) { others++; continue; } inc(by, m); if (stands(m, i)) { stay.add(i); inc(road, 'as names v3'); out.push(J(v3.get(i))); continue; }
    let o = { e: [], marks: [], ok: true }; if (m === 'M3') o = W3.get(q); else if (m === 'M4') o = W4.get(q);
    else if (m === 'M97') { o.e = entriesOf.get(i); for (const [x, g] of sense.get(i)) add(o, null, PRINTED.has(g.article + ' ' + x.sense) ? 'printed pr. name' : 'printed (meaning of the name) and its bearer', x.name === 1); }
    else if (READ[m]) { o.e = entriesOf.get(i); for (const e of o.e) READ[m](o, e, k, r); }
    if (!o?.e.length || !o.marks.length || !o.ok) { bad.push([k, r[0], m, r[1].slice(0, 60), o?.e.slice(0, 5), [...new Set(o?.marks)]]); continue; } inc(road, stood.has(i) ? 'read again' : from.has(i) ? 'text changed' : 'landed'); out.push(J({ k, rank: r[0], m, sha: s, entries: uniq(o.e), marks: [...new Set(o.marks)] })); }
  if (bad.length) { console.error(bad.length, bad.slice(0, 25).map(x => J(x)).join('\n')); must(false, 'every marked row rests on names'); } must(others === 28, 'the two later lists stand whole', others); must(new Set(out).size === out.length, 'no line stands twice');
  const L = put(D, 'name-rows-v4.jsonl', out.join('\n') + '\n'), gone = {}; for (const [i, o] of v3) if (!stay.has(i) && o.m !== 'M18') inc(gone, o.m);
  put(D, 'receipt-v4.json', JSON.stringify({ ...HEAD('name rows v4: names v2\'s rule on the reissued rows', R, { name_rows_v3: { relay: 'v236', ...size(V3) }, name_rows_landed: { relay: 'v213', file: path.basename(N213), ...size(N213), lines: 22 }, name_rows_tables: { relay: 'v219', file: path.basename(N219), ...size(N219), lines: 6 }, hebrew_strong: size(heb), unabridged_bdb: size(csv), macula: size(tsv), ubs_meanings: { relay: 'v239', ...size(ubs) }, davidson_senses: size('davidson-senses-v1.json') }),
    lists: { name: { ...L, lines: out.length } }, m_ids_read: { ...JSON.parse(fs.readFileSync(N2 + 'receipt-v2.json', 'utf8')).m_ids_read, M97: 'davidson_1855_manual_source_image_reviewed_v1' }, m_ids_read_besides_names_v2: ['M97'], by_road: road, by_m: Object.fromEntries(Object.entries(by).map(([m, n]) => [m, { name: n }])), lines_of_v3_whose_row_was_folded_or_changed: gone, rows_marked_in_the_store: out.length + others, of_them_on_the_two_later_lists: others }, null, 1) + '\n');
  fig[D] = { lines: out.length, road, by, gone }; }

// ---- the pointer map v1.6
{ const D = 'pointer-map-v1.6', R = rule(D), P = 'moses-pointer-entries-v1/', files = [B(P + 'pointer-entries-v1/zone-pills-v1.3.jsonl'), B(P + 'pointer-map-v1.4/zone-pills-v1.4.changed.jsonl'), WAS('pointer-map-v1.5/zone-pills-v1.5.changed.jsonl')], map = jl(files[0]); for (const f of files.slice(1)) for (const { line, ...now } of jl(f)) map[line - 1] = now;
  const whole = () => Buffer.from(map.map(l => J(l)).join('\n') + '\n', 'utf8'), before = sha(whole()); must(before === '15fa42fca2362e25bdedd651cd7c0cd9e224feac084e0448ff8831138906dcfe', 'the map laid is v1.5', before);
  const rec = JSON.parse(fs.readFileSync(WAS('pointer-map-v1.5/receipt-v1.5.json'), 'utf8')), out = [], c = {}, left = [], home = []; let named = 0;
  const v13 = jl(files[0]), ubsFile = C('ubs-sdbh-hebrew-2026-07-15/UBSHebrewDic-v0.9.2-en.JSON'), ubsSha = '1686a25dd31dc9afb7b932927e160070667c73caedad11aa7e4482c21f800e8e'; must(size(ubsFile).sha256 === ubsSha, 'the UBS file map v1.4 read'); const UBS = JSON.parse(fs.readFileSync(ubsFile, 'utf8').replace(/^﻿/u, ''));
  const atHome = (l, r) => r && r.key === l.key && r.m === l.m_id && r.text === l.text; // a slot that names the row of its own line
  const printed = (l, i) => { const { form_of: f } = v13[i], n = f.not_served, e = UBS.find(x => x.MainId === n?.entry), s = e?.BaseForms[0].LEXMeanings[0], g = s?.LEXSenses.find(x => x.LanguageCode === 'en').Glosses[0]; must(l.class === 'FORM_OF' && f.resolved === null && f.resolved_why === 'NOT_SERVED' && !f.also.length && n.how === 'pointed' && n.sense === 1 && g === n.english && e.Lemma.normalize('NFC') === [...l.text].slice(...f.at).join('').normalize('NFC'), 'the English of a pointer that would name itself', [i + 1, f, g, e?.Lemma]);
    const at = [...new Set([f.key, l.key])]; for (const [k, q] of rows) if (at.includes(k)) must(q[3] !== 'M18' || q[1] !== g, 'no row serves the English', [i + 1, k]);
    return { key: f.key, relation: f.relation, kind: f.kind, at: f.at, resolved: null, also: [], resolved_why: f.resolved_why, resolved_in_v1_2: f.resolved_in_v1_2, not_served: n, ruled_print: { rule: 'pointer-map-v1.4', text: g, fills: 'resolved', m: l.m_id, source: 'ubs_sdbh_hebrew_v0_9_2', named_entry: { entry: e.MainId, headword: e.Lemma }, entry: e.MainId, headword: e.Lemma, sense: 1, how: n.how, followed: null, file: { file: path.basename(ubsFile), sha256: ubsSha, MainId: e.MainId, lemma: e.Lemma, base_form: 1, meaning: 1, LEXID: s.LEXID, gloss: 1 }, served: false, looked_at: at, also_in_the_source: [] } }; };
  map.forEach((l, i) => { const now = structuredClone(l), fo = now.form_of; let hit = false; if (!fo) return;
    for (const s of [fo, ...(Array.isArray(fo.also) ? fo.also : [])]) for (const r of [s.resolved, s.several_branch?.first_in_the_sources_order?.resolved]) {
      if (!r?.key) continue; named++; const w = id(r.key, r.rank, r.m, sha16(r.text)); if (byId.has(w)) { inc(c, 'stands'); continue; } const to = [...new Set(into.get(w) || [])];
      if (to.length !== 1) { inc(c, stood.has(w) ? 'left, its row went to several' : 'left as v1.5 left it'); left.push({ line: i + 1, key: r.key, m: r.m, rank: r.rank, text: r.text }); continue; }
      const q = byId.get(to[0]); if (atHome(l, { key: r.key, m: r.m, text: q[1] })) { must(s === fo && s.resolved === r, 'a plain slot', i + 1); now.form_of = printed(l, i); home.push({ line: i + 1, key: l.key, m: l.m_id, text: l.text, places: l.places, english: r.text, from: 'served', to: 'ruled_print' }); inc(c, `${r.m} in the pointer's own row now`); hit = true; continue; } inc(c, `${r.m} ${q[0] === r.rank ? 'text' : 'row'}`); r.rank = q[0]; r.text = q[1]; if ('sha16' in r) r.sha16 = sha16(q[1]); hit = true; }
    if (hit) { const { form_of: a, ...x } = l, { form_of: b, ...y } = now; must(J(x) === J(y) && J(a) !== J(b), 'only form_of changes', i + 1); out.push([i, now]); } });
  must(named === rec.hard_stop_rows.rows_named, 'the rows v1.5 named', [named, rec.hard_stop_rows]); const L = put(D, 'zone-pills-v1.6.changed.jsonl', out.map(([i, l]) => J({ line: i + 1, ...l }) + '\n').join('')); for (const [i, l] of out) map[i] = l; for (const [i, l] of map.entries()) for (const s of l.form_of ? [l.form_of, ...(Array.isArray(l.form_of.also) ? l.form_of.also : [])] : []) must(!atHome(l, s.resolved) && !atHome(l, s.several_branch?.first_in_the_sources_order?.resolved), 'no slot names its own row', i + 1);
  const was458 = rec.the_458.v1_4, tally = Object.fromEntries(['served', 'ruled_print', 'unresolved'].map(k => [k, { lines: was458[k].lines, places: was458[k].places }])); for (const x of home) for (const [k, n] of [[x.from, -1], [x.to, 1]]) { tally[k].lines += n; tally[k].places += n * x.places; }
  const laid = whole(), h = HEAD('pointer map v1.6: map v1.5 with the rows it names called as the reissue calls them', R, {}), store = h.inputs.route_store;
  h.inputs = { route_store: { ...rec.inputs.route_store }, map_v1_3: size(files[0]), changes_v1_4: { relay: 'v191', ...size(files[1]) }, changes_v1_5: { relay: 'v236', ...size(files[2]) } };
  put(D, 'receipt-v1.6.json', JSON.stringify({ ...h, spelled_from: store, hard_stop_rows: { rows_named: named - home.length, rows_v1_5_named: named, counted: c }, the_458: { ...rec.the_458, v1_6: tally }, in_their_own_row_now: home, left_as_they_are: left, outputs: { 'zone-pills-v1.6.changed.jsonl': { ...L, lines: out.length } }, assembled: { lines: map.length, bytes: laid.length, sha256: sha(laid) } }, null, 1) + '\n');
  fig[D] = { changed: out.length, named, counted: c, assembled: [laid.length, sha(laid)] }; }
const me = /Users[/\x5c]|[A-Z]:[/\x5c]/u; for (const d of fs.readdirSync(A.out)) for (const f of fs.readdirSync(path.join(A.out, d))) must(!me.test(fs.readFileSync(path.join(A.out, d, f), 'utf8')), 'no machine path in what is written', [d, f]);
console.log(JSON.stringify(fig, null, 1));
