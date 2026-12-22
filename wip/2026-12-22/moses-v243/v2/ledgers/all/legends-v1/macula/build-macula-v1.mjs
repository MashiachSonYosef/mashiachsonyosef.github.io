// build-macula-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). Macula Hebrew's English column read by its own legend (RULE.md), laid beside the served M3 rows.
// usage (cwd = this folder): node --max-old-space-size=6000 build-macula-v1.mjs <macula-hebrew folder> <v236 route-store dir> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [D, STORE, OUT] = process.argv.slice(2), c = { table: {}, rows: {}, keys: {}, not_served: {} }, { table: T, rows: R, keys: K, not_served: N } = c;
const letters = s => [...s.normalize('NFD')].filter(c => c >= 'א' && c <= 'ת').join(''), fold = s => s.replace(/\s+/gu, ' ').trim(), h16 = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

// the table: key -> english -> { senses, places }
const [head, ...lines] = fs.readFileSync(path.join(D, 'macula-hebrew.tsv'), 'utf8').split('\n').map(l => l.replace(/\r$/, '')), col = Object.fromEntries(head.split('\t').map((n, i) => [n, i]));
const at = (e, n) => { if (!(n in col)) throw Error('no column ' + n); return e[col[n]] ?? ''; };
const met = new Map(), perNumber = {};
for (const l of lines) {
  if (!l) continue;
  const e = l.split('\t'), k = letters(at(e, 'text')), en = fold(at(e, 'english')), g = fold(at(e, 'gloss')), n = at(e, 'strongnumberx'), s = at(e, 'sensenumber'), sense = n ? 'H' + n + (s ? '.' + s : '') : '';
  inc(T, 'rows'); inc(T, en ? 'with_english' : 'without_english'); if (g) inc(T, 'with_gloss'); if (s) { inc(T, 'with_a_sense_number'); (perNumber[n] ??= new Set()).add(s); }
  if (en) inc(T, g.replace(/\[[^\]]*\]/g, '').replace(/\./g, ' ').trim() === en ? 'the_two_say_the_same_words' : 'the_two_differ'); if (en.includes('~')) inc(T, 'english_with_a_tilde');
  if (!en || !k) continue;
  met.has(k) || met.set(k, new Map()); const q = met.get(k); q.has(en) || q.set(en, { senses: new Map(), places: 0, first: at(e, 'ref'), kind: at(e, 'class') + (at(e, 'type') ? '/' + at(e, 'type') : '') });
  const o = q.get(en); o.places++; o.senses.set(sense, (o.senses.get(sense) || 0) + 1);
}
T.numbers_with_a_sense_number = Object.keys(perNumber).length; T.of_them_with_one_sense_only = Object.values(perNumber).filter(s => s.size === 1).length; T.senses = Object.values(perNumber).reduce((a, s) => a + s.size, 0);
T.pairs_of_key_and_english = [...met.values()].reduce((a, q) => a + q.size, 0);

// the served rows
const rows = new Map(), texts = new Map();
for (const f of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort()) for (const [k, rs] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', f)))))) {
  const q = rs.filter(r => r[3] === 'M3'); if (q.length) rows.set(k, q); if (met.has(k)) texts.set(k, new Map(rs.map(r => [fold(r[1]).toLowerCase(), r[3]])));
}
const SIGN = { tilde: /~/, round_brackets: /\(/, only_a_sum_of_numbers: /^(?=.*\d)[^ a-zA-Z]*(\d+[a-z]?|[=+()])+$/, a_letter_X: /\bX\b/, slash: /\//, opens_with_a_dot: /^\./, question_or_cry: /[?!]/ };
fs.mkdirSync(OUT, { recursive: true });
const put = (f, s) => fs.writeFileSync(path.join(OUT, f), s), order = m => [...m].sort((a, b) => a[0] < b[0] ? -1 : 1), top = o => [...o.senses].sort((a, b) => b[1] - a[1]);
put('macula-rows-v1.jsonl', order(rows).map(([k, q]) => {
  const list = q.map(r => {
    const o = met.get(k)?.get(fold(r[1])); inc(R, 'rows'); inc(R, 'rows_year ' + r[4]);
    for (const [n, re] of Object.entries(SIGN)) if (re.test(r[1])) { inc(R, 'rows_with ' + n); if (n !== 'tilde' && n !== 'question_or_cry') (R['list ' + n] ??= []).push([k, r[1]]); }
    if (!o) { inc(R, 'rows_not_met'); (R.not_met ??= []).push([k, r[0], r[1]]); return [r[0], h16(r[1]), []]; }
    const s = top(o); if (s.length > 1) inc(R, 'rows_under_several_senses'); if (o.places === 1) inc(R, 'rows_of_one_place'); if (s.some(x => x[0].includes('.'))) inc(R, 'rows_with_a_sense_number');
    return [r[0], h16(r[1]), s];
  });
  inc(K, 'keys'); const S = new Set(list.map(x => x[2][0]?.[0] ?? '')), W = new Set([...S].map(s => s.split('.')[0]));
  if (list.length > 1) { inc(K, 'with_several_rows'); inc(K, 'rows_on_them', list.length); inc(K, 'lines_if_grouped', S.size); inc(K, W.size === 1 ? 'of_one_number' : 'of_several_numbers'); if (S.size === 1) inc(K, 'of_one_sense'); }
  if (list.length > (K.most_rows_on_a_key || 0)) K.most_rows_on_a_key = list.length;
  return JSON.stringify({ k, rows: list }) + '\n';
}).join(''));
const all = [];
put('macula-not-served-v1.jsonl', order(met).map(([k, q]) => {
  const have = new Set((rows.get(k) || []).map(r => fold(r[1]))), low = new Set([...have].map(s => s.toLowerCase()));
  const miss = [...q].filter(([en]) => !have.has(en)).sort((a, b) => b[1].places - a[1].places).map(([en, o]) => {
    const by = low.has(en.toLowerCase()) ? 'M3' : texts.get(k)?.get(en.toLowerCase()) ?? null; inc(N, 'pairs'); inc(N, 'places', o.places);
    inc(N, by === 'M3' ? 'M3_has_it_with_other_capitals' : by ? 'another_source_has_it' : 'no_row_has_it'); if (by && by !== 'M3') inc(N, 'held_by ' + by);
    if (!by) { inc(N, 'places_of_those_no_row_has', o.places); inc(N, 'no_row ' + o.kind); inc(N, !texts.has(k) ? 'no_row_the_key_is_not_in_the_store' : rows.has(k) ? 'no_row_M3_has_others_on_the_key' : 'no_row_only_other_sources_on_the_key'); all.push([o.places, k, en, o.first]); }
    return [en, top(o), by];
  });
  return miss.length ? JSON.stringify({ k, not_served: miss }) + '\n' : '';
}).join(''));
N.most_frequent = all.sort((a, b) => b[0] - a[0]).slice(0, 40); put('counts-v1.json', JSON.stringify(c, null, 1) + '\n');
