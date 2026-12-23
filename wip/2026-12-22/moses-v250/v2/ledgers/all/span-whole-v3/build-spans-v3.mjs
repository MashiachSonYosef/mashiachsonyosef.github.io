// build-spans-v3.mjs: 22 December 2026 AD. Corpus lane (Moses). The span store over the reissued store. RULE.md and RULE-v1.1.md were written first; the steps named here are theirs.
// usage: node build-spans-v3.mjs <the span store as served> <span-units-v1.jsonl> <word numbering folder> <source cache> <legends folder> <reissue run folder> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { readEntries, factsOf, ORDER } from './units.mjs'; import { jl } from '../../shelf.mjs';
const [OLD, UNITS, NUM, SRC, LEG, RUN, OUT] = process.argv.slice(2), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } }, inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const sha = s => crypto.createHash('sha256').update(s).digest('hex'), h16 = s => sha(s).slice(0, 16), cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0, uni = a => [...new Set(a)], same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const flat = s => s.replace(/\s+/gu, '');
const letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, ''), wordsOf = h => h.split(/[\s־]+/u).map(letters).filter(Boolean), runOf = h => wordsOf(h).join(' '), MQ = '־', F = { places: {}, records: {}, how: {}, by_source: {}, no_place: {} };
// ---- every run of two to six words that the text has (step 11)
const text = new Map();
for (const f of fs.readdirSync(NUM).filter(f => f.endsWith('.jsonl')).sort()) {
  const V = new Map(); for (const o of jl(path.join(NUM, f))) (V.get(o.ref) || V.set(o.ref, []).get(o.ref)).push(o);
  for (const [ref, q] of V) for (let i = 0; i < q.length; i++) for (let n = 0, run = '', key = ''; n < 6 && i + n < q.length && !q[i + n].kq_sides; n++) {
    const w = q[i + n]; run += (n ? ' ' : '') + letters(w.s); key += (n ? (q[i + n - 1].s.endsWith(MQ) ? MQ : ' ') : '') + letters(w.s);
    if (n) (text.get(run) || text.set(run, []).get(run)).push({ book: f.slice(0, -6), key, ref, first: q[i].word_number, last: w.word_number });
  }
}
// ---- the store that stands
const books = fs.readdirSync(OLD).filter(f => f.endsWith('.json') && f !== 'index.json').sort().map(f => JSON.parse(fs.readFileSync(path.join(OLD, f), 'utf8')));
const idxBuf = fs.readFileSync(path.join(OLD, 'index.json')), idx = JSON.parse(idxBuf), runs = new Map();
for (const b of books) for (const [k, q] of Object.entries(b.keys)) { const run = k.replaceAll(MQ, ' '), had = runs.get(run); if (had) must(same(had.map(r => r.row_id), q.map(r => r.row_id)), k + ': another list'); else runs.set(run, q.map(r => ({ ...r, was: r.slots[1] }))); }
// ---- the sources' entries and their units
const ENT = readEntries(SRC, LEG), unit = Object.fromEntries(ORDER.map(m => [m, new Map()])), entry = new Map(); for (const m of ORDER) for (const e of ENT[m]) for (const u of e.units) { unit[m].set(u.u, u); entry.set(u, e); }
const old = new Map(jl(UNITS).map(o => [o[0], o])), M = m => m === 'M17' ? 'M18' : m, both = new Set(), leftOut = [];
const find = (m, id, whole, said) => {
  if (m === 'M14') { const n = 'H' + id.match(/^section:(\d+)/u)[1]; return [n, n + ' King James'].map(x => unit.M14.get(x)).find(x => x && flat(x.text).includes(flat(said))); }
  const u = unit[m].get(id); return m === 'M45' && u ? entry.get(u).units.find(x => x.text === whole) : u;
};
// ---- the rows of the reissued store that hold a unit, for `read_at` and for the list of what has no place
const inStore = new Map(), D0 = path.join(RUN, 'route-store/shards');
for (const f of fs.readdirSync(D0)) for (const q of Object.values(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(D0, f)))))) for (const r of q) if (unit[r[3]]) {
  const x = r[10] || {}; for (const i of r[3] === 'M18' ? (x.ubs || []).map(u => u[0]) : [r[1]]) { const at = r[3] + '|' + i; (inStore.get(at) || inStore.set(at, []).get(at)).push(r); }
}
const rowsOf = u => inStore.get(u.m + '|' + (u.m === 'M18' ? u.u : u.text)) || [];
for (const u of unit.M18.values()) for (const r of rowsOf(u)) if ((r[10].read_at || []).includes('M17')) both.add(u.u);
// ---- the records of the twelve (steps 4 to 7, 9)
const GAP = h => { const g = h.trim().match(/[\s־]+/gu) || []; return g.every(x => x.includes(MQ)) ? 'MAQAF' : g.every(x => !x.includes(MQ)) ? 'SPACE' : 'MIXED'; }, at = u => [u.m, u.text, u.label ?? ''].join('\t');
const put = (list, u, how) => { // a unit goes to the record of the same source, text and label, or becomes one
  const r = list.find(r => r.units?.some(x => at(x) === at(u)));
  if (r) { if (!r.units.includes(u)) { r.units.push(u); inc(F.how, how + ', the text has a record'); } return r; }
  const n = { row_id: h16(u.m + '|' + u.u), heads: [], gap: GAP(u.word), order_kind: u.name || u.people ? 'NAME' : 'PHRASE', kind: 'SPAN', isNew: how, units: [u], m: u.m, folded: [] }; list.push(n); inc(F.how, how); return n;
};
for (const [run, list] of runs) {
  const from = [...list]; list.length = 0;
  for (const r of from) {
    const o = old.get(r.row_id); if (!o) { list.push(r); continue; }
    must(M(o[1]) === M(r.slots[3]) && o[2] === r.slots[1], r.row_id + ': another record in the list of units'); const m = M(o[1]), us = o[4].map(([id, whole]) => { const u = find(m, id, whole, o[2]); must(u, r.row_id + ': no unit ' + id); if (o[1] === 'M17') both.add(id); return u; });
    r.heads = [...r.slots[6]]; const home = list.find(x => x.units?.some(y => at(y) === at(us[0])));
    if (home) { home.folded.push(r.row_id); home.heads = uni([...home.heads, ...r.heads]); if (r.order_kind !== 'NAME') home.order_kind = r.order_kind; if (!home.units.includes(us[0])) home.units.push(us[0]); }
    else { r.units = [us[0]]; r.m = m; r.folded = []; list.push(r); }
    for (const u of us.slice(1)) put(list, u, 'another text of a record that stands');
  }
  for (const m of ['M9', 'M7']) for (const e of uni(list.flatMap(r => r.units || []).filter(u => u.m === m).map(u => entry.get(u)))) if (runOf(e.word) === run) for (const u of e.units) put(list, u, 'the rest of an entry that stands');
}
// ---- the entries of two words or more (step 8)
const oldRuns = new Set(runs.keys()), noPlace = [], prefixed = new Map(); for (const k of text.keys()) { const i = k.indexOf(' '); for (let n = 1; n < Math.min(4, i); n++) if (/^[משהוכלב]+$/u.test(k.slice(0, n))) { const r = k.slice(n); (prefixed.get(r) || prefixed.set(r, []).get(r)).push(k); } }
for (const m of ORDER) for (const e of ENT[m]) {
  const h = e.word, n = wordsOf(h).length, run = runOf(h); if (n < 2) continue; if (!e.units.length) { inc(F.no_place, m + ', no words of its own'); continue; }
  if (/[(),;/]/u.test(h)) { leftOut.push({ m, entry: e.id, word: h, why: 'two headwords in one' }); inc(F.no_place, m + ', two headwords in one'); continue; }
  if (text.has(run)) { if (!runs.has(run)) runs.set(run, []); for (const u of e.units) put(runs.get(run), u, 'came in'); continue; }
  const on = [...runs].filter(([, l]) => l.some(r => r.units?.some(u => entry.get(u) === e))).map(([k]) => k), pre = (prefixed.get(run) || []).flatMap(k => text.get(k).map(x => [x.book, x.ref, x.first, x.last]));
  noPlace.push({ m, entry: e.id, word: h, units: e.units.map(u => u.u), in_the_store: e.units.every(u => rowsOf(u).length > 0), ...(on.length ? { stands_at: on } : {}), ...(pre.length ? { with_a_prefix: pre } : {}) }); inc(F.no_place, m); if (pre.length) inc(F.no_place, m + ', stands with a prefix');
}
for (const o of jl(path.join(RUN, 'no-key-in-the-store-v1.jsonl'))) if (o.why === 'one word and no key') { noPlace.push({ m: o.m, entry: o.id, word: o.word, units: [o.id], in_the_store: false, why: 'one word, and no key in the store' }); inc(F.no_place, o.m + ', one word'); }
// ---- headwords, facts, order (steps 10, 14, 15)
const openings = [], ledger = [], unpinned = [], mended = [], mend = h => { const c = h.replace(/[\u0000-\u001F\u007F-\u009F]/gu, '').replace(/(^|[\s־])\p{M}+/gu, '$1'); if (c !== h) mended.push([h, c]); return c; };
for (const [run, list] of runs) {
  for (const r of list) if (r.units) {
    if (r.isNew) { for (const u of r.units) if (runOf(u.word) === run && !r.heads.includes(mend(u.word))) r.heads.push(mend(u.word)); r.order_kind = r.units.every(u => u.name || u.people) ? 'NAME' : 'PHRASE'; }
    if (!r.heads.length) { const s = list.find(x => x !== r && x.heads?.length && x.units?.some(u => r.units.some(v => entry.get(u) === entry.get(v)))) || list.find(x => x !== r && x.heads?.length && x.m === r.m); must(s, run + ' ' + r.units[0].u + ': no headword'); r.heads = [...s.heads]; r.gap = s.gap; r.order_kind = s.order_kind; inc(F.how, 'headword of the record beside it'); }
  }
  const rank = r => r.isNew ? 1 + ORDER.indexOf(r.m) : 0, i = new Map(list.map((r, n) => [r, n])); list.sort((a, b) => (a.order_kind !== 'NAME') - (b.order_kind !== 'NAME') || rank(a) - rank(b) || i.get(a) - i.get(b));
  must(new Set(list.map(r => r.row_id)).size === list.length, run + ': a row_id twice');
  list.forEach((r, n) => {
    if (!r.units) { r.slots = [n + 1, ...r.slots.slice(1)]; return; }
    const us = r.units, u = us[0]; must(us.every(x => x.year === u.year), run + ' ' + u.u + ': two years');
    r.facts = factsOf(r.m, us, us.some(x => both.has(x.u)) ? ['M18', 'M17'] : ['M18']);
    for (const x of us) { if (x.opening) openings.push({ row_id: r.row_id, m: r.m, entry: x.u, opening: x.opening }); if (x.pinned === false) unpinned.push([run, r.row_id, x.u]); }
  });
  for (const r of list) if (r.units) {
    const t = r.facts.shown && list.find(x => x !== r && (x.units ? x.units[0].text : x.slots[1]) === r.facts.shown); if (t) { r.facts = Object.fromEntries(Object.entries({ ...r.facts, repeats: [list.indexOf(t) + 1, t.m || t.slots[3]] }).sort((a, b) => cmp(a[0], b[0]))); inc(F.how, 'says what another record says'); }
    const u = r.units[0]; r.slots = [list.indexOf(r) + 1, u.text, u.whole ?? u.text, r.m, u.year, 0, r.heads, null, null, null, Object.keys(r.facts).length ? r.facts : null, u.label ?? null]; while (r.slots.length > 7 && r.slots.at(-1) === null) r.slots.pop();
  }
  for (const r of list) {
    inc(F.records, 'records'); if (!r.units) { inc(F.records, 'of other sources'); continue; }
    const what = r.isNew || (r.slots[1] === r.was ? 'stands, the same text' : 'stands, its whole text'); inc(F.records, what); inc(F.by_source[r.m] ??= {}, what); if (r.folded.length) { inc(F.records, 'folded into another', r.folded.length); inc(F.by_source[r.m], 'folded into another', r.folded.length); }
    ledger.push({ run, row_id: r.row_id, m: r.m, what, units: r.units.map(u => u.u), ...(r.folded.length ? { folded: r.folded } : {}), ...(!r.isNew && r.slots[1] !== r.was ? { was: r.was } : {}) });
  }
}
// ---- the places and the books (steps 11 and 12)
const cv = p => p.ref.split(':').map(Number), byPlace = (a, b) => cv(a)[0] - cv(b)[0] || cv(a)[1] - cv(b)[1] || a.first - b.first || a.last - b.last;
const relate = list => {
  const V = new Map(); for (const p of list) (V.get(p.ref) || V.set(p.ref, []).get(p.ref)).push(p); const has = (a, b) => a.first <= b.first && a.last >= b.last;
  for (const p of list) { const o = V.get(p.ref).filter(q => q !== p); p.inside_of = o.filter(q => has(q, p)).sort((a, b) => (b.last - b.first) - (a.last - a.first))[0]?.key ?? null; p.contains = o.filter(q => has(p, q)).map(q => q.key); p.overlaps = o.filter(q => !has(p, q) && !has(q, p) && q.first <= p.last && q.last >= p.first).map(q => q.key); } return list;
};
const placesOf = (book, set) => relate([...set].flatMap(run => (text.get(run) || []).filter(p => p.book === book).map(p => ({ key: p.key, ref: p.ref, first: p.first, last: p.last }))).sort(byPlace));
const D = path.join(OUT, 'span-store-v3'); fs.mkdirSync(D, { recursive: true }); let bytes = 0; const keys = new Set(), bk = {};
for (const b of books) {
  const was = placesOf(b.book, oldRuns), key = p => [p.ref, p.first, p.last, p.key].join('|'), W = new Map(was.map(p => [key(p), p])); must(was.length === b.placesList.length, b.book + ': ' + was.length + ' places of the old runs, not ' + b.placesList.length);
  b.placesList.forEach((p, i) => { const w = W.get(key(p)); must(w, b.book + ' ' + key(p) + ': no such place'); if (was[i] !== w) inc(F.places, 'an old place in another order'); for (const f of ['inside_of', 'contains', 'overlaps']) if (!same(p[f], w[f])) { inc(F.places, 'old ' + f + ' worked out otherwise'); if (process.env.SHOW) console.log(b.book, key(p), f, JSON.stringify(p[f]), JSON.stringify(w[f])); } });
  const list = placesOf(b.book, runs.keys()), N = new Map(list.map(p => [key(p), p])), K = {}; for (const p of was) { const q = N.get(key(p)); if (!same([p.inside_of, p.contains, p.overlaps], [q.inside_of, q.contains, q.overlaps])) inc(F.places, 'an old place with a new neighbour'); }
  for (const p of list) {
    const run = p.key.replaceAll(MQ, ' '), rows = runs.get(run); keys.add(p.key); inc(F.places, 'places'); if (!oldRuns.has(run)) inc(F.places, 'of runs that came in');
    K[p.key] ??= rows.map(r => ({ row_id: r.row_id, keys: [p.key], slots: r.slots, gap: r.gap, order_kind: r.order_kind, kind: r.kind, ...(r.form_of ? { form_of: r.form_of } : {}), ...(r.units ? { units: r.units.map(u => u.u) } : {}), ...(r.folded?.length ? { folded: r.folded } : {}) }));
    p.row_ids = rows.map(r => r.row_id);
  }
  const s = JSON.stringify({ schema_version: b.schema_version, from: 'span-store-v3 (Moses, FOR-ELIJAH-v250.md, 22 December 2026 AD)', book: b.book, places: list.length, places_axis: 'places', rule: 'RULE.md, RULE-v1.1.md', keys_axis: 'ink keys', keys: K, placesList: list.map(({ key, ref, first, last, row_ids, inside_of, contains, overlaps }) => ({ key, ref, first, last, row_ids, inside_of, contains, overlaps })) });
  bytes += Buffer.byteLength(s); fs.writeFileSync(path.join(D, b.book + '.json'), s); bk[b.book] = { places: list.length, keys: Object.keys(K).length, bytes: Buffer.byteLength(s), sha256: sha(s) };
}
Object.assign(F, { runs: runs.size, runs_before: oldRuns.size, runs_that_came_in: [...runs.keys()].filter(r => !oldRuns.has(r)), keys: keys.size, bytes, openings: openings.length, entries_with_no_place: noPlace.length, left_out: leftOut.length, headwords_mended: mended, step_lines_not_pinned: unpinned });
const ix = { schema_version: idx.schema_version, from: 'span-store-v3', relay: 'FOR-ELIJAH-v250.md', date: '22 December 2026 AD', rule: ['RULE.md', 'RULE-v1.1.md'].map(f => ({ file: f, sha256: sha(fs.readFileSync(f)) })), store_version: '3f355ab8a0d0', made_from: { from: idx.from, relay: idx.relay, index_sha256: sha(idxBuf) }, was_index: Object.keys(idx),
  ink_key: 'the letters of the words, with a space or a maqaf between them as the ink has it', slots: ['number at this key', 'text', 'the entry whole', 'M', 'year', 'is a piece', 'headwords', 'marks', 'texts printed', null, 'facts, as in the reissue', 'label'], units: 'the names of the units of the source that say this text', folded: 'the row_ids of span-store-v2.1 that this record stands for now',
  counts: { places: F.places.places, keys: keys.size, runs: runs.size, records: F.records.records }, books: bk, m_sources: idx.m_sources };
fs.writeFileSync(path.join(D, 'index.json'), JSON.stringify(ix, null, 1) + '\n'); const L = (f, q) => fs.writeFileSync(path.join(OUT, f), q.map(x => JSON.stringify(x) + '\n').join(''));
L('record-ledger-v3.jsonl', ledger); L('span-openings-v3.jsonl', openings); L('entries-with-no-place-v3.jsonl', [...noPlace, ...leftOut]); fs.writeFileSync(path.join(OUT, 'figures-v3.json'), JSON.stringify(F, null, 1) + '\n'); console.log(JSON.stringify(F, null, 1));
