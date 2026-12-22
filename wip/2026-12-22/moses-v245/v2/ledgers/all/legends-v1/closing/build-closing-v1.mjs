// build-closing-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). The four stores over the route store, read against the units of the twelve legends. RULE.md was written first. It changes nothing served.
// usage (cwd = this folder): node build-closing-v1.mjs <v236 runs folder> <legend stages folder> <default picks folder> <macula-hebrew.tsv> <lattice v12 folder> <span-store folder> <dictionary-store records folder> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import readline from 'node:readline';
const [RUNS, STAGES, PICKS, TSV, LAT, SPAN, RECORDS, OUT] = process.argv.slice(2), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const h16 = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; }, fold = s => String(s).replace(/\s+/gu, ' ').trim(), low = s => fold(s).toLowerCase(), letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, ''), plain = k => k.replace(/־$/u, ''), said = s => ' ' + String(s ?? '').toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean).join(' ') + ' ', holds = (r, t) => (r.w ??= said(r.text)).includes(t), own = u => u.filter(x => !x.startsWith('row '));
const read = f => { const b = fs.readFileSync(f); return (f.endsWith('.gz') || f.endsWith('.bin') ? zlib.gunzipSync(b) : b).toString('utf8'); }, jl = f => read(f).split('\n').filter(Boolean).map(l => JSON.parse(l)), cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const TWELVE = ['M9', 'M14', 'M5', 'M46', 'M4', 'M19', 'M3', 'M18', 'M17', 'M97', 'M33', 'M7', 'M45'], IS = new Set(TWELVE), WORK = { M18: 'UBS', M17: 'UBS', M9: 'Strong', M14: 'Strong', M46: 'BDB', M5: 'BDB', M7: 'BDB', M4: 'STEP', M19: 'STEP' }, C = {}, EX = {}, ex = (n, x, max = 6) => { (EX[n] ??= []).length < max && EX[n].push(x); };
// ---- 1. the rows and their units
const store = new Map(), R = C.rows = {}, SH = path.join(RUNS, 'run-1/route-store/shards');
for (const f of fs.readdirSync(SH).filter(f => f.endsWith('.bin')).sort()) for (const [k, rows] of Object.entries(JSON.parse(read(path.join(SH, f))))) store.set(k, rows.map(r => ({ rank: r[0], text: r[1], m: r[3], h: h16(r[1]), u: null })));
const named = new Map(); for (const [k, rows] of store) for (const r of rows) if (IS.has(r.m)) named.set(k + '|' + r.rank + '|' + r.h + '|' + r.m, r);
const L = (v, f) => path.join(STAGES, 'stage-' + v, 'v2/ledgers/all/legends-v1', f), give = (m, k, rank, h, u) => { const r = named.get(k + '|' + rank + '|' + h + '|' + m); must(r, `${m} ${k} ${rank} ${h}: a row`); r.u = [...new Set([...(r.u || []), ...u])]; }, each = (f, m, u) => { for (const o of jl(f)) for (const r of o.rows) give(m, o.k, r[0], r[1], u(r)); };
each(L('v239', 'ubs/ubs-row-meanings-v1.jsonl.gz'), 'M18', r => r[3]); each(L('v240', 'uhal/uhal-row-senses-v1.jsonl'), 'M7', r => r[3].map(s => r[2] + '.' + s)); each(L('v241', 'step/tbesh-rows-v1.jsonl'), 'M19', r => r[2]);
each(L('v242', 'lexical/lexical-index-rows-v1.jsonl'), 'M33', r => r[2].map(e => e[0])); each(L('v242', 'lexical/biblicaltools-rows-v1.jsonl'), 'M45', r => r[2]); each(L('v242', 'lexical/davidson-rows-v1.jsonl'), 'M97', r => [r[2] + (r[3]?.sense ? ' ' + r[3].sense : '')]);
each(L('v243', 'macula/macula-rows-v1.jsonl.gz'), 'M3', r => r[2].map(s => s[0])); each(L('v244', 'hiperbiblia/hiperbiblia-rows-v1.jsonl.gz'), 'M17', r => r[3]);
const bdb = new Map(); for (const o of jl(path.join(RUNS, 'run-1/bdb-openings-v1.jsonl'))) { give(o.m, o.k, o.rank, o.sha, [o.entry]); bdb.set(o.entry, named.get(o.k + '|' + o.rank + '|' + o.sha + '|' + o.m)); }
for (const r of named.values()) { inc(R, r.m + ' rows'); if (['M9', 'M14', 'M4'].includes(r.m)) r.u = ['row ' + r.rank + ' ' + r.h]; if (!r.u?.length) { inc(R, r.m + ' rows with no unit'); r.u = ['row ' + r.rank + ' ' + r.h]; } }
const keysOf = new Map(); for (const [k, rows] of store) for (const r of rows) if (IS.has(r.m)) for (const u of r.u) { const n = r.m + ' ' + u; keysOf.has(n) || keysOf.set(n, new Set()); keysOf.get(n).add(k); }
const mine = (k, m) => (store.get(k) || []).filter(r => r.m === m).sort((a, b) => a.rank - b.rank || cmp(a.h, b.h));
// ---- 2. the default picks
const UBS = new Map(); for (const e of jl(L('v239', 'ubs/ubs-meanings-v0.9.2.jsonl.gz'))) for (const m of e.meanings) UBS.set(m.id, { ...m, lemma: e.lemma, strong: e.strong });
const mac = new Map(), [head, ...tsv] = read(TSV).split(/\r?\n/u), col = Object.fromEntries(head.split('\t').map((n, i) => [n, i])), ID = 'xml:id' in col ? 'xml:id' : 'id'; must(ID in col, 'an id column');
for (const l of tsv) if (l) { const e = l.split('\t'), n = e[col.strongnumberx] ?? '', s = e[col.sensenumber] ?? ''; mac.set(e[col[ID]], { u: n ? 'H' + n + (s ? '.' + s : '') : '', k: letters(e[col.text]), en: fold(e[col.english] ?? '') }); }
const V1 = path.join(PICKS, 'default-picks-v1'), table = [...jl(path.join(V1, 'rows-v1.jsonl')), ...jl(path.join(PICKS, 'default-picks-v1.1/rows-added-v1.1.jsonl')), ...jl(path.join(PICKS, 'default-picks-v1.2/rows-added-v1.2.jsonl'))], over = new Map();
for (const f of ['default-picks-v1.1/step-mend-v1.1.jsonl', 'default-picks-v1.2/step-mend-v1.2.jsonl', 'default-picks-v1.2/bdb-mend-v1.2.jsonl']) for (const { book, p, ...o } of jl(path.join(PICKS, f))) over.set(book + ' ' + p, { ...over.get(book + ' ' + p), ...o });
const P = C.picks = { places: 0, step: {}, macula: {}, ubs: {}, bdb: {} }, places = [], bare = new Set(), books = fs.readdirSync(V1).filter(f => f.endsWith('.jsonl') && f !== 'rows-v1.jsonl').map(f => f.slice(0, -6)).sort(); must(books.length === 39, '39 books of picks');
const first = (o, k, m, u) => { const q = mine(k, m), units = new Set(q.map(r => r.u.join(' '))); if (units.size < 2) return; inc(o, 'on_a_key_with_several_units'); inc(o, 'rows_on_those_keys', q.length); inc(o, 'rows_of_the_unit_there', q.filter(r => r.u.includes(u)).length); if (q[0].u.includes(u)) inc(o, 'the_lowest_rank_is_of_the_unit'); };
const inOrder = (r, w) => { let i = 0; const q = (holds(r, ' '), r.w).split(' '); return said(w).trim().split(' ').every(x => { while (i < q.length && q[i] !== x) i++; return i++ < q.length; }); }, stand = (S, rows) => { for (const i of rows || []) { const t = table[i]; must(t, 'a row of the table'); inc(S, 'rows_named'); const up = (store.get(t[0]) || []).some(r => r.h === t[3]); inc(S, up ? 'rows_named_that_stand' : 'rows_named_that_stand_no_longer'); if (!up) inc(S.no_longer_by_source ??= {}, t[2]); } };
for (const book of books) for (const g of jl(path.join(V1, book + '.jsonl'))) {
  const o = { ...g, ...over.get(book + ' ' + g.p) }, out = [book, g.p, [], [], [], []]; P.places++;
  for (const [, kind, entry, , words, rows] of o.step || []) {
    const S = P.step[kind] ??= {}, at = rows.map(i => table[i]); inc(S, 'picks'); stand(S, rows);
    if (kind === 'r') { const q = at.flatMap(t => (store.get(plain(t[0])) || []).filter(r => r.h === t[3])), own = q.some(r => r.m === 'M4'); inc(S, own ? 'its_own_row' : q.length ? 'printed_by_another_source' : at.length ? 'its_row_is_no_longer_served' : 'no_row'); if (!own && !q.length) ex('step ' + (at.length ? 'gone' : 'no row'), [book, g.p, entry, words]); }
    else inc(S, keysOf.has('M19 ' + entry) ? 'a_row_with_its_number' : 'no_row_with_its_number');
    out[2].push(kind === 'r' ? entry : [entry, kind]);
  }
  for (const [id, , english, rows] of o.macula?.[1] || []) {
    const w = mac.get(id), S = P.macula; must(w, id + ': a MACULA word'); const of = mine(w.k, 'M3').filter(r => r.u.includes(w.u)); inc(S, 'picks'); stand(S, rows); inc(S, w.u.includes('.') ? 'with_a_sense' : 'with_a_number_only');
    inc(S, of.some(r => fold(r.text) === fold(english ?? '')) ? 'its_words_and_unit_have_a_row' : of.length ? 'its_unit_has_a_row_but_not_its_words' : 'its_unit_has_no_row_on_the_key'); first(S, w.k, 'M3', w.u); out[3].push([w.k, w.u, of.length ? 1 : 0]);
  }
  for (const [, , list] of o.ubs || []) for (const [, id, words, rows] of list) {
    const S = P.ubs, m = UBS.get(id); inc(S, 'picks'); stand(S, rows); if (!m) { inc(S, 'a_meaning_not_in_the_list'); ex('ubs unknown', [book, g.p, id, words]); continue; }
    if (said(m.gloss_line) !== said(words) && said(m.def) !== said(words)) { inc(S, 'words_not_the_whole_line'); ex('ubs words', [book, g.p, id, words, m.gloss_line]); }
    const ks = [...(keysOf.get('M18 ' + id) || [])]; inc(S, ks.length ? 'its_meaning_has_a_row' : 'its_meaning_has_no_row'); if (!ks.length) ex('ubs no row', [book, g.p, id, m.lemma, words]);
    if (ks.length) first(S, ks.includes(letters(m.lemma)) ? letters(m.lemma) : ks[0], 'M18', id); out[4].push(ks.length ? id : [id, 0]);
  }
  for (const [, id, point, words, rows, marked] of o.bdb || []) {
    const S = P.bdb, r = bdb.get(id); inc(S, 'picks'); stand(S, rows); inc(S, point === 'the entry' ? 'of_an_entry_with_no_points' : 'of_a_point'); inc(S, r ? 'its_entry_has_a_row' : 'its_entry_has_no_row');
    if (r) { first(S, [...keysOf.get('M46 ' + id)][0], 'M46', id); const w = words, t = w && holds(r, said(w)), apart = w && inOrder(r, w); inc(S, !w ? 'it_names_no_words' : t ? 'its_words_stand_in_the_row' : apart ? 'its_words_stand_there_in_order' : 'its_words_are_not_there'); if (w && !t && !apart) ex('bdb words', [book, g.p, id, point, words]); } else (bare.add(id), ex('bdb no row', [book, g.p, id, point, words, marked]));
    out[5].push([id, point === 'the entry' ? null : point.replace(/^point/u, ''), r ? 1 : 0]);
  }
  places.push(out);
}
P.bdb.entries_with_no_row = bare.size;
// ---- 3. the witnessed orders
const W = C.witnessed = {}, wl = [], lost = [], label = JSON.parse(read(path.join(RUNS, 'run-1/route-store/index.json'))).m_sources, WD = path.join(RUNS, 'witnessed-1');
for (const f of fs.readdirSync(WD).filter(f => f.endsWith('.bin')).sort()) for (const [column, v] of Object.entries(JSON.parse(read(path.join(WD, f))).columns)) for (const [key, text] of Object.entries(v.entries)) for (const [place, t, by] of [['first', text, v.m_entries[key].by || []], ['second', v.m_entries[key].alt?.text, v.m_entries[key].alt?.by || []]]) {
  if (t == null) continue; const S = (W[column] ??= {})[place] ??= {}; inc(S, 'readings'); const src = by.filter(m => IS.has(m)); if (!src.length) { inc(S, 'of_no_source_of_the_twelve'); continue; } inc(S, 'of_the_twelve');
  const works = new Set(by.map(m => WORK[m] || m)); if (by.length > 1) inc(S, 'with_several_names'); if (works.size < by.length) { inc(S, 'with_fewer_works_than_names'); if (works.size === 1) inc(S, 'with_several_names_of_one_work'); ex('witnessed one work', [f, column, key, t.slice(0, 60), by]); }
  const q = store.get(plain(key)) || [], rows = q.filter(r => r.text === t && src.includes(r.m)), any = rows[0] || q.find(r => r.text === t); inc(S, rows.length ? 'met' : any ? 'met_under_another_source' : 'not_met'); if (!any) { const x = q.filter(r => src.includes(r.m) && holds(r, said(t))); inc(S, x.length ? 'its_words_are_inside_a_row_of_that_source' : 'its_words_are_in_no_row_of_that_source'); lost.push([f.slice(0, -4), column, place, key, t, by, x.map(r => [r.rank, r.h, r.m, own(r.u)])]); ex('witnessed not met', [f, column, key, t.slice(0, 80), by]); continue; } if (!IS.has(any.m)) continue;
  const group = q.filter(r => r.m === any.m && r.u.some(x => any.u.includes(x))); if (group.length > 1) { inc(S, 'one_of_several_rows_of_its_unit'); inc(S.by_source ??= {}, any.m); ex('witnessed grouped', [f, column, key, t.slice(0, 60), any.m, group.map(r => r.text)]); }
  wl.push([f.slice(0, -4), column, place, key, any.rank, any.h, any.m, own(any.u), group.length, [...works]]);
}
// ---- 4. the span store
const S4 = C.spans = {}, spans = new Map(); for (const f of fs.readdirSync(SPAN).filter(f => f.endsWith('.json') && f !== 'index.json').sort()) for (const [k, list] of Object.entries(JSON.parse(read(path.join(SPAN, f))).keys || {})) for (const x of list) if (IS.has(x.slots[3])) (spans.get(x.row_id) ?? spans.set(x.row_id, { m: x.slots[3], text: x.slots[1], keys: new Set() }).get(x.row_id)).keys.add(k);
const strip = s => fold(s.replace(/<[^>]*>/gu, ' ').replace(/&lt;/gu, '<').replace(/&gt;/gu, '>').replace(/&amp;/gu, '&')).replace(/\s+([,.;:)])/gu, '$1').replace(/\(\s+/gu, '('), tidy = s => low(s).replace(/^[\s,;:.()=]+|[\s,;:.()]+$/gu, ''), marks = (D, re) => [...D.matchAll(re)].map(x => strip(x[1]));
const byStrong = new Map(); for (const [id, m] of UBS) for (const s of m.strong) { const n = s.replace(/^([AH])0*/u, '$1'); byStrong.has(n) || byStrong.set(n, []); byStrong.get(n).push([id, m]); }
const rec = new Map(); for (const m of new Set([...spans.values()].map(s => s.m))) for (const l of read(path.join(RECORDS, m + '.jsonl')).split('\n')) { const id = l.match(/"rid":"([0-9a-f]{16})"/u)?.[1]; if (id && spans.has(id)) rec.set(id, JSON.parse(l)); }
const spanLines = [], ofUbs = list => list.map(([x, m]) => [x, m.gloss_line || m.def, m.glosses, m.def]);
const UNITS = {
  M18: D => ofUbs([...D.matchAll(/"LEXID":"(\d+)"/gu)].map(x => [x[1], UBS.get(x[1])]).filter(x => x[1])), M17: (D, loc) => ofUbs(byStrong.get(loc) || []),
  M7: D => { const n = 'H' + (D.match(/Strongs: [HA]?0*(\d+)/u)?.[1] || '?'); return [...D.matchAll(/### Sense ([\d.]+):([\s\S]*?)(?=### Sense|$)/gu)].map(x => { const g = fold(x[2].match(/#### Glosses:([\s\S]*?)####/u)?.[1] || '').replace(/;\s*$/u, ''); return [n + '.' + x[1], g, g.split(';')]; }).filter(x => x[1]); },
  M9: (D, loc) => { const g = D.match(/<meaning>([\s\S]*?)<\/meaning>/u)?.[1], kjv = D.match(/<usage>([\s\S]*?)<\/usage>/u)?.[1], o = []; if (g) o.push([loc, strip(g), marks(g, /<def>([\s\S]*?)<\/def>/gu)]); if (kjv) o.push([loc + ' King James', strip(kjv), strip(kjv).split(',')]); return o; },
  M46: D => { const n = D.match(/BDB\d+/u)?.[0]; return [[n, bdb.get(n)?.text ?? strip(D.replace(/^<h1>[\s\S]*?<\/h1>|<div class="navigation">[\s\S]*?<\/div>/gu, '')), marks(D, /<highlight(?:word)?>([\s\S]*?)<\/highlight(?:word)?>/gu)]]; },
  M5: (D, loc) => [[loc, bdb.get(loc)?.text ?? strip(D.replace(/<status[\s\S]*?<\/status>/gu, '')), marks(D, /<def>([\s\S]*?)<\/def>/gu)]], M33: (D, loc) => [[loc, marks(D, /<def>([\s\S]*?)<\/def>/gu).join('; '), marks(D, /<def>([\s\S]*?)<\/def>/gu)]] };
for (const [id, s] of [...spans].sort((a, b) => cmp(a[1].m, b[1].m) || cmp(a[0], b[0]))) {
  const r = rec.get(id); must(r, id + ': a record'); const loc = r.loc.replace(/^entry:|^id:/u, ''), units = UNITS[s.m] ? UNITS[s.m](r.D || '', loc) : [[loc.replace(/^.*#id:h/u, 'H'), r.R || strip(r.D || ''), []]];
  const t = tidy(s.text), whole = units.filter(u => tidy(u[1]) === t || (u[3] && tidy(u[3]) === t)), part = units.filter(u => u[2].some(x => tidy(x) === t)), hold = units.filter(u => tidy(u[1]).includes(t)), hit = whole.length ? whole : part.length ? part : hold, how = whole.length ? 'whole' : hit.length ? 'part' : 'not found';
  const c = S4[s.m] ??= { records: 0 }; c.records++; inc(c, how); if (how === 'not found') ex('span not found ' + s.m, [id, s.text, units.slice(0, 3)]); if (how === 'part') ex('span part ' + s.m, [s.text, hit[0][0], hit[0][1].slice(0, 120)], 3);
  spanLines.push([id, s.m, s.text, how, hit.map(u => [u[0], u[1]])]);
}
// ---- 5. the lattice
const T = C.lattice = { triples: 0, by_source: {} }, byLabel = new Map(TWELVE.map(m => [label[m].label, m])), cards = new Map(), latKeys = new Set(), lb = fs.readdirSync(LAT).filter(f => /^routes-.*-v12\.jsonl\.gz$/u.test(f)).sort(); must(byLabel.size === 13, 'thirteen labels'); must(lb.length === 39, '39 books of the lattice');
for (const f of lb) for await (const l of readline.createInterface({ input: fs.createReadStream(path.join(LAT, f)).pipe(zlib.createGunzip()), crlfDelay: Infinity })) { const o = JSON.parse(l); latKeys.add(o.key); for (const c of o.routes) for (const s of c.sources || []) { const m = byLabel.get(s); if (!m) continue; const n = o.key + '|' + m; cards.has(n) || cards.set(n, new Set()); cards.get(n).add(c.text); } }
const gone = []; for (const [n, texts] of [...cards].sort((a, b) => cmp(a[0], b[0]))) {
  const [key, m] = n.split('|'), S = T.by_source[m] ??= { cards: 0 }, q = store.get(key) || store.get(plain(key)) || [], by = new Map(q.filter(r => r.m === m).map(r => [r.text, r])), units = new Map(), left = [];
  for (const t of [...texts].sort(cmp)) {
    T.triples++; S.cards++; const r = by.get(t); if (r) { inc(S, 'met'); const u = r.u.join(' '); units.set(u, (units.get(u) || 0) + 1); continue; }
    const x = [...by.values()].filter(r => holds(r, said(t))), other = q.find(r => r.text === t); inc(S, x.length ? 'inside_a_row_of_the_source' : other ? 'a_row_of_another_source_reads_the_same' : 'in_no_row_of_the_source'); if (x.length) left.push([h16(t), x.map(r => [r.rank, r.h, own(r.u)])]); else if (!other) { left.push([h16(t), []]); ex('lattice gone ' + m, [key, t.slice(0, 70)], 3); }
  }
  for (const c of units.values()) { inc(S, 'units'); if (c > 1) { inc(S, 'units_with_several_cards'); inc(S, 'cards_on_them', c); } } if (left.length) gone.push([key, m, left]);
}
for (const [k, rows] of store) if (latKeys.has(k)) for (const r of rows) if (IS.has(r.m) && !cards.get(k + '|' + r.m)?.has(r.text)) inc(T.by_source[r.m] ??= { cards: 0 }, 'rows_with_no_card');
fs.mkdirSync(OUT, { recursive: true }); const put = (f, s) => { fs.writeFileSync(path.join(OUT, f), s); console.log(f, Buffer.byteLength(s), h16(s)); }, lines = a => a.map(x => JSON.stringify(x)).join('\n') + '\n';
put('place-units-v1.jsonl', lines(places)); put('witnessed-units-v1.jsonl', lines(wl)); put('witnessed-not-met-v1.jsonl', lines(lost)); put('span-units-v1.jsonl', lines(spanLines)); put('lattice-cards-now-inside-v1.jsonl', lines(gone)); put('counts-v1.json', JSON.stringify({ counts: C, examples: EX }, null, 1) + '\n');
