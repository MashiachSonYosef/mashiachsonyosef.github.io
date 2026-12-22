// build-lexical-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). The lexical index, biblicaltools and Davidson read by their own legends (RULE.md), laid beside the served rows.
// usage (cwd = this folder): node build-lexical-v1.mjs <source-cache> <v236 route-store dir> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [S, STORE, OUT] = process.argv.slice(2), O = path.join(S, 'openscriptures-hebrewlexicon-2026-07-14'), read = (...p) => fs.readFileSync(path.join(...p), 'utf8');
const letters = s => [...s.normalize('NFD')].filter(c => c >= 'א' && c <= 'ת').join(''), fold = s => s.replace(/\s+/gu, ' ').trim(), h16 = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const plain = s => fold(s.replace(/<[^>]*>/g, '')).replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'"), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; }, c = { index: {}, tools: {}, davidson: {} }, I = c.index, B = c.tools, D = c.davidson;
const inside = (t, tag) => [...t.matchAll(new RegExp(`<${tag}(?: [^>]*)?>([^]*?)</${tag}>`, 'g'))].map(m => plain(m[1])), attr = (t, a) => (t.match(new RegExp(` ${a}="([^"]*)"`)) || [])[1];

// the three books behind them
const strong = {}; for (const m of read(O, 'HebrewStrong.xml').matchAll(/<entry id="H(\d+)">([^]*?)<\/entry>/g)) strong[m[1]] = { usage: inside(m[2], 'usage').join(' '), all: plain(m[2]), raw: fold(m[2]) };
const bdb = {}; for (const t of read(O, 'BrownDriverBriggs.xml').split(/<entry (?=[^>]*id=")/).slice(1)) bdb[t.match(/id="([^"]+)"/)[1]] = inside(t.split('</entry>')[0], 'def');
const step = {}, L = path.join(S, 'stepbible-data-5de0a47f-2026-11-27', 'Lexicons');
for (const f of fs.readdirSync(L).filter(f => f.startsWith('TBESH'))) for (const l of read(L, f).split('\n')) { const e = l.split('\t'); if (/^H\d+/.test(e[0]) && e[6]) (step[+e[0].match(/\d+/)[0]] ??= []).push(fold(e[6])); }

// the lexical index
const TAIL = /\.? *(?:Compare(?: also)?|See(?: also)?)$/, entries = [], byNumber = {};
for (const t of read(O, 'LexicalIndex.xml').split('<entry id="').slice(1)) {
  const e = { id: t.slice(0, t.indexOf('"')), word: inside(t, 'w')[0] ?? '', def: inside(t, 'def')[0] ?? '', name: inside(t, 'pos')[0] === 'Np', n: attr(t, 'strong'), b: attr(t, 'bdb') };
  entries.push(e); if (e.n) (byNumber[e.n] ??= []).push(e);
  inc(I, 'entries'); if (!e.def) { inc(I, 'entries_without_a_def'); continue; }
  const d = bdb[e.b] || [], s = strong[e.n], w = [];
  if (d[0] === e.def) w.push('bdb1'); else if (d.includes(e.def)) w.push('bdb');
  if (s && s.usage.startsWith(e.def) && !/[a-z]/.test(s.usage[e.def.length] ?? '')) w.push('strong1'); else if (s?.all.includes(e.def)) w.push('strong');
  const cut = e.def.replace(TAIL, ''); if (cut !== e.def) { e.shown = cut; inc(I, 'defs_with_a_cut_tail'); if (s?.raw.replace(/<def>|<\/def>/g, '').includes(e.def + ' <')) inc(I, 'cut_where_Strong_has_a_tag'); else (I.cut_elsewhere ??= []).push([e.id, e.def]); }
  e.words = w; inc(I, `${e.name ? 'names' : 'words'} ${w.join('+') || 'neither'}`); inc(I, e.name ? 'names' : 'words'); if (!w.length) (I[e.name ? 'names_in_neither' : 'words_in_neither'] ??= []).push([e.id, e.def]);
}

// biblicaltools
const same = s => s.replace(/ /g, ''), tools = new Map();
for (const b of JSON.parse(read(S, 'biblicaltools-2026-07-12-hebrew-word-of-day.json')).lexicon) {
  const n = b.strongs.slice(1), G = step[+n] || [], li = byNumber[n] || []; inc(B, 'entries');
  [b.meaning, ...(b.alternate_meanings || [])].forEach((t, i) => {
    const m = plain(t), p = [], f = i ? 'alternate' : 'meaning', e = li.find(e => e.def === m) || li.find(e => e.shown === m);
    if (e) p.push('index');
    if (G.some(g => same(g) === same(m))) p.push('step'); else if (G.some(g => g.split(/[:,;/]/).some(x => same(x) === same(m)))) p.push('step-part');
    if (strong[n]?.all.includes(m)) p.push('strong');
    inc(B, f + 's'); inc(B, `${f} ${p.join('+') || 'nowhere'}`); if (e) inc(B, f + 's_in_the_index'); if (p.some(x => x.startsWith('step'))) inc(B, f + 's_in_STEP'); if (!p.length) (B[f + 's_nowhere'] ??= []).push([b.strongs, t]);
    const k = letters(b.original) + '\t' + fold(t); tools.has(k) || tools.set(k, []); tools.get(k).push({ s: b.strongs, f, p, shown: m === e?.def ? e.shown : undefined, words: e?.words });
  });
}

// the served rows
const rows = { M33: new Map(), M45: new Map(), M97: new Map() }, texts = new Map();
for (const f of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort()) for (const [k, rs] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', f)))))) for (const m of Object.keys(rows)) { const q = rs.filter(r => r[3] === m); if (q.length) { rows[m].set(k, q); texts.set(k, new Set(rs.map(r => fold(r[1])))); } }
fs.mkdirSync(OUT, { recursive: true });
const put = (f, s) => fs.writeFileSync(path.join(OUT, f), s), out = (f, m, one) => put(f, [...rows[m]].sort((a, b) => a[0] < b[0] ? -1 : 1).map(([k, q]) => JSON.stringify({ k, rows: q.map(r => one(k, r)) }) + '\n').join(''));
const count = (C, r) => { inc(C, 'rows'); inc(C, 'rows_year ' + r[4]); }, lost = (C, k, r) => { inc(C, 'rows_not_met'); (C.not_met ??= []).push([k, r[0], r[1]]); }, tail = (C, k, s) => { inc(C, 'rows_with_a_cut_tail'); if (texts.get(k).has(s)) inc(C, 'rows_that_then_read_like_another_row_of_the_key'); };

out('lexical-index-rows-v1.jsonl', 'M33', (k, r) => {
  count(I, r); const e = entries.filter(e => letters(e.word) === k && e.def === fold(r[1])); if (!e.length) { lost(I, k, r); return [r[0], h16(r[1]), [], []]; }
  const w = [...new Set(e.flatMap(e => e.words))].sort(), s = e[0].shown; if (e.length > 1) inc(I, 'rows_of_several_entries'); inc(I, 'rows ' + (w.join('+') || 'neither')); if (e.every(e => e.name)) inc(I, 'rows_of_names'); if (s) tail(I, k, s);
  return [r[0], h16(r[1]), e.map(e => [e.id, e.n ? 'H' + e.n : null, e.b ?? null]), w, ...(s ? [s] : [])]; });

out('biblicaltools-rows-v1.jsonl', 'M45', (k, r) => {
  count(B, r); const e = tools.get(k + '\t' + fold(r[1])) || []; if (!e.length) { lost(B, k, r); return [r[0], h16(r[1]), [], [], [], []]; }
  const p = [...new Set(e.flatMap(e => e.p))].sort(), f = [...new Set(e.map(e => e.f))].sort(), w = [...new Set(e.flatMap(e => e.words || []))].sort(), s = e.find(e => e.shown)?.shown;
  if (e.length > 1) inc(B, 'rows_of_several_entries'); inc(B, 'rows ' + f.join('+')); inc(B, `rows ${f.join('+')} ${p.join('+') || 'nowhere'}`); if (!p.length) (B.rows_nowhere ??= []).push([k, r[1]]); if (s) tail(B, k, s);
  if (p.includes('index')) { inc(B, 'rows_in_the_index'); inc(B, 'rows_whose_index_words_are ' + (w.join('+') || 'neither')); } if (p.some(x => x.startsWith('step'))) inc(B, 'rows_in_STEP');
  return [r[0], h16(r[1]), [...new Set(e.map(e => e.s))], f, p, w, ...(s ? [s] : [])]; });

const A = JSON.parse(fs.readFileSync('davidson-articles-by-hand-v1.json', 'utf8')), own = A.filter(a => !a.as), used = new Set();
out('davidson-rows-v1.jsonl', 'M97', (k, r) => {
  count(D, r); const t = fold(r[1]), hit = A.flatMap((a, i) => a.key !== k ? [] : Object.entries(a.rows).filter(([s]) => t.startsWith(s)).map(([s, o]) => [i, s, o])).sort((a, b) => b[1].length - a[1].length); if (!hit.length) { lost(D, k, r); return [r[0], h16(r[1]), null, null]; }
  const [i, s, o] = hit[0], a = own.indexOf(A[i].as ? own.find(x => x.key === A[i].as) : A[i]); if (used.has(i + s)) inc(D, 'articles_said_twice'); used.add(i + s);
  inc(D, o.name ? 'rows_that_explain_a_name' : o.phrase ? 'rows_of_a_phrase' : o.stem ? 'rows_of_a_stem' : 'rows_of_a_sense'); if (o.said_by) inc(D, 'rows_said_by_others');
  return [r[0], h16(r[1]), a, o]; });
D.articles = own.length; D.rows_named_but_not_served = A.flatMap((a, i) => Object.keys(a.rows).filter(s => !used.has(i + s)).map(s => [a.key, s])); I.keys = rows.M33.size; B.keys = rows.M45.size; D.keys = rows.M97.size;
put('davidson-articles-v1.json', '[\n' + own.map(({ rows, ...a }) => JSON.stringify(a)).join(',\n') + '\n]\n'); put('counts-v1.json', JSON.stringify(c, null, 1) + '\n');
