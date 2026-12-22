// build-step-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). STEP's two Hebrew files read by their own legends (RULE.md), laid beside the served rows.
// usage (cwd = this folder): node build-step-v1.mjs <stepbible-data folder> <v236 route-store dir> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [D, STORE, OUT] = process.argv.slice(2), BS = String.fromCharCode(92), read = f => fs.readFileSync(f, 'utf8').split('\n').map(l => l.endsWith('\r') ? l.slice(0, -1) : l);
const only = (d, re) => fs.readdirSync(path.join(D, d)).filter(f => re.test(f)).sort().map(f => path.join(D, d, f));
const letters = s => [...s.normalize('NFD')].filter(c => c >= 'א' && c <= 'ת').join(''), fold = s => s.replace(/\s+/gu, ' ').trim(), h16 = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const c = { tahot: {}, tbesh: {} }, T = c.tahot, B = c.tbesh;

// the lexicon
const senses = {}, byWord = new Map(), byNumber = {};
for (const l of only('Lexicons', /^TBESH/).flatMap(read)) {
  if (!/^H\d+[A-Za-z]?\t/.test(l)) continue;
  const e = l.split('\t'), m = e[1].match(/^(H\d+[A-Za-z]?) =\s*(.*)$/); if (!m) throw Error('dStrong: ' + e[1]);
  const g = fold(e[6]), o = { gloss: g }; if (m[2].trim()) o.is = m[2].trim(); if (e[2].trim() !== m[1]) o.of = fold(e[2]);
  if (senses[m[1]]) throw Error('twice: ' + m[1]); senses[m[1]] = o; inc(B, 'entries'); if (g.includes(': ')) inc(B, 'glosses_with_a_colon'); if (o.is) inc(B, 'entry_is ' + o.is);
  (byNumber[e[0]] ??= []).push(m[1]);
  for (const w of new Set(e[3].split(',').map(letters))) { if (!w) continue; const k = w + '\t' + g; byWord.has(k) || byWord.set(k, []); byWord.get(k).push(m[1]); }
}
const word = t => { const d = t.replace(/\+$/, ''); return senses[d]?.is === 'a Meaning of' ? senses[d].of : d; }; // the entry a sub-meaning belongs to, in STEP's own field
const front = g => g.split(': ')[0];
for (const ds of Object.values(byNumber)) { const G = ds.map(d => senses[d].gloss); if (!G.some(g => g.includes(': '))) continue; inc(B, 'numbers_with_a_colon'); inc(B, new Set(G.map(front)).size === 1 ? 'numbers_with_a_colon_and_one_opening' : 'numbers_with_a_colon_and_several_openings'); }

// the served rows
const rows = { M4: new Map(), M19: new Map() }, texts = new Map();
for (const f of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort()) for (const [k, rs] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', f)))))) {
  texts.set(k, new Set(rs.map(r => fold(r[1]))));
  for (const m of ['M4', 'M19']) { const q = rs.filter(r => r[3] === m); if (q.length) rows[m].set(k, q.map(r => ({ rank: r[0], text: r[1], year: r[4], met: {}, whole: 0, places: 0 }))); }
}
const want = new Map(); for (const [k, q] of rows.M4) want.set(k, new Map(q.map(r => [fold(r.text), r])));

// the tagged text
const shown = t => t.split('/').map(p => fold(p.replace(/i<es>/g, 'y').replace(/(?<=[A-Za-z])<[^<>]*>/g, '').replace(/<[^<>]*>/gu, ' '))).filter(Boolean).join('/ ') || null;
// the "Meaning variants" column: X= sounds (Hebrew) "English" (tags=grammar)
const expanded = {};
const VARIANT = /([A-Z][A-Za-z+]*)= ([^()]*?) ?\(([^()"]*)\) "([^"]*)" \(([^=()]*)=([^()]*)\)/gu;
const SPELLING = /([A-Z][A-Za-z+]*)= *([^ ¦;=]+)/gu; // the "Spelling variants" column: X= Hebrew, of the same English; its marks are written small here
const meet = (hebrew, english, tags, place, v) => {
  const he = hebrew.split('/').map(p => letters(p.split(BS)[0])), en = english.split('/'), tg = tags.split('/').map(t => t.split(BS)[0].trim());
  if (he.length !== en.length || he.length !== tg.length) { inc(T, (v ? 'variants' : 'words') + '_with_uneven_parts'); return; }
  for (let i = 0; i < he.length; i++) for (let j = i, w = ''; j < he.length; j++) {
    w += he[j]; const r = want.get(w)?.get(fold(en.slice(i, j + 1).join('/'))); if (!r) continue;
    const run = tg.slice(i, j + 1), root = v && v !== 'moved' ? run.filter(t => !/^H9\d{3}/.test(t)) : run.filter(t => t.startsWith('{')), tag = (root.length ? root : run).map(t => t.replace(/[{}]/g, '').trim()).join('/');
    const o = v ? (r.v ??= { met: {}, places: 0, whole: 0, marks: new Set() }) : r; if (v) o.marks.add(v);
    inc(o.met, tag); o.places++; o.first ??= place; if (!i && j === he.length - 1) o.whole = 1;
  }
};
for (const l of only('Translators Amalgamated OT+NT', /^TAHOT/).flatMap(read)) {
  if (!/^\S+#\d+=/.test(l)) continue;
  const e = l.split('\t'); inc(T, 'words');
  for (const x of (e[11] || '').matchAll(/(H\d+[A-Za-z]?)=[^=/{}]*=([^{}/\\]*)/g)) expanded[x[1]] ??= fold(x[2]);
  meet(e[1], e[3], e[4], e[0].split('=')[0], '');
  if (/\/H9010(?![0-9])[^/]*$/.test(e[4])) { // the Aramaic ending that means «the», with its English set before the word
    const en = e[3].split('/'), i = en.findIndex(p => p.trim() === '<the>'); inc(T, 'words_with_the_Aramaic_the'); if (i >= 0 && i < en.length - 1) { inc(T, 'of_them_with_the_English_set_before'); en.push(...en.splice(i, 1)); meet(e[1], en.join('/'), e[4], e[0].split('=')[0], 'moved'); } }
  for (const v of (e[6] || '').matchAll(VARIANT)) { inc(T, 'variants'); inc(T, 'variants ' + v[1]); meet(v[3], v[4], v[5], e[0].split('=')[0], v[1]); }
  for (const v of (e[7] || '').matchAll(SPELLING)) { inc(T, 'spellings'); meet(v[2], e[3], e[4].replace(/[{}]/g, ''), e[0].split('=')[0], v[1].toLowerCase()); }
  if (e[3].includes('/')) inc(T, 'words_with_a_slash'); if (/<[^<>]*>/.test(e[3])) inc(T, 'words_with_angle_brackets'); if (/\[[^\[\]]*\]/.test(e[3])) inc(T, 'words_with_square_brackets'); if (e[3].trim() && !shown(e[3])) inc(T, 'words_with_nothing_to_show');
}
const lacking = {}, o4 = [], o19 = [], put = (f, s) => fs.writeFileSync(path.join(OUT, f), s), order = m => [...m].sort((a, b) => a[0] < b[0] ? -1 : 1);
for (const [k, q] of order(rows.M4)) {
  inc(T, 'keys'); const groups = new Set(), said = new Set(), first = new Set(), first_words = new Set();
  o4.push({ k, rows: q.map(r => {
    let marks = null; if (!r.places && r.v) { marks = [...r.v.marks].sort().join(','); marks === 'moved' ? inc(T, 'rows_met_with_the_English_moved') : (inc(T, 'rows_only_in_a_variant'), inc(T, 'rows_only_in_a_variant ' + marks)); r = { ...r, ...r.v }; }
    inc(T, 'rows'); if (r.year !== 'S_NO_SOURCE_YEAR') inc(T, 'rows_with_a_year ' + r.year); if (!r.places) { inc(T, 'rows_not_met'); (T.not_met ??= []).push([k, r.rank, r.text]); }
    const s = shown(r.text), m = Object.entries(r.met).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)); if (m.length > 1) inc(T, 'rows_with_several_senses');
    if (s === null) inc(T, 'rows_with_nothing_to_show'); else { if (said.has(s)) inc(T, 'rows_that_read_like_an_earlier_row'); said.add(s); if (s !== fold(r.text)) inc(T, 'rows_that_change_when_read'); if (/[A-Za-z]<[^<>]*>/.test(r.text)) inc(T, 'rows_with_letters_in_angle_brackets'); if (/i<es>/.test(r.text)) inc(T, 'rows_with_i<es>'); }
    first.add(m[0][0]); first_words.add(m[0][0].split('/').map(word).join('/')); if (r.places && !r.whole) inc(T, 'rows_only_part_of_a_word'); m.forEach(x => groups.add(x[0]));
    for (const [t] of m) for (const x of t.split('/')) if (!senses[x.replace(/\+$/, '')]) { inc(T, 'tags_not_in_the_lexicon'); ((T.tags_missing ??= {})[x] ??= [k, r.rank]); if (expanded[x]) lacking[x] = { gloss: null, tahot: expanded[x] }; }
    return [r.rank, h16(r.text), s, m, r.whole, r.first ?? null, ...(marks ? [marks] : [])]; }) });
  inc(T, 'senses_over_keys', groups.size); if (q.length > 1) { inc(T, 'keys_with_several_rows'); inc(T, 'their_rows', q.length); inc(T, 'their_senses', groups.size); inc(T, 'their_senses_by_each_row_s_most_frequent', first.size); inc(T, 'their_words_by_each_row_s_most_frequent', first_words.size); if (first_words.size === 1) inc(T, 'keys_with_several_rows_and_one_word'); if (groups.size === 1) inc(T, 'keys_with_several_rows_and_one_sense'); }
}
for (const [k, q] of order(rows.M19)) {
  inc(B, 'keys'); o19.push({ k, rows: q.map(r => {
    inc(B, 'rows'); if (r.year !== 'S_NO_SOURCE_YEAR') inc(B, 'rows_with_a_year ' + r.year); const d = byWord.get(k + '\t' + fold(r.text)) || []; if (!d.length) { inc(B, 'rows_not_met'); (B.not_met ??= []).push([k, r.rank, r.text]); }
    if (d.length > 1) inc(B, 'rows_of_several_entries'); if (r.text.includes(': ')) inc(B, 'rows_with_a_colon'); return [r.rank, h16(r.text), d]; }) });
  const by = {}; for (const r of q) if (r.text.includes(': ')) inc(by, front(r.text)); for (const n of Object.values(by)) if (n > 1) { inc(B, 'openings_said_by_several_rows'); inc(B, 'rows_with_a_shared_opening', n); }
}
for (const [x] of byWord) { const [k, g] = x.split('\t'); inc(B, 'different_glosses'); inc(B, rows.M19.get(k)?.some(r => fold(r.text) === g) ? 'glosses_served_as_M19' : texts.get(k)?.has(g) ? 'glosses_only_under_another_source' : texts.has(k) ? 'glosses_nowhere_under_their_key' : 'glosses_whose_key_has_no_row'); }
fs.mkdirSync(OUT, { recursive: true });
put('tahot-rows-v1.jsonl', o4.map(o => JSON.stringify(o) + '\n').join('')); put('tbesh-rows-v1.jsonl', o19.map(o => JSON.stringify(o) + '\n').join('')); put('step-senses-v1.json', '{\n' + Object.entries({ ...senses, ...Object.fromEntries(order(Object.entries(lacking))) }).map(([d, o]) => JSON.stringify(d) + ':' + JSON.stringify(o)).join(',\n') + '\n}\n'); put('counts-v1.json', JSON.stringify(c, null, 1) + '\n');
