// compare-strongs-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). Step 3 of the review «each dictionary by its own legend» for Strong:
// what the served route store (v236's shards) serves from the two editions, M9 (Open Scriptures) and M14 (Hebrew Wikisource), and what the
// two editions' own files hold, against what Strong's front matter declares (legends/*.json). It counts; it changes nothing.
// A sign is lost where one edition writes it in an entry's King James list and the other does not. Entries are met by Strong's number.
// usage (cwd = this folder): node compare-strongs-v1.mjs <v236 route-store dir> <999 footsteps> <scan text layer>   writes compare-v1.json
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [STORE, FOOT, OCR] = process.argv.slice(2); const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const CACHE = path.join(FOOT, 'ledgers/work/ldmprs/source-cache'); const flat = s => s.replace(/<[^>]+>/gu, '').replace(/&amp;/gu, '&').replace(/\s+/gu, ' ').trim();
const num = (t, re) => (t.match(re) || []).length;
// ---- the two editions' files, by Strong's number
const xml = fs.readFileSync(path.join(CACHE, 'openscriptures-hebrewlexicon-2026-07-14/HebrewStrong.xml'), 'utf8'); const A = new Map();
for (const m of xml.matchAll(/<entry id="(H\d+)">([\s\S]*?)<\/entry>/gu)) {
  const g = t => { const x = m[2].match(new RegExp('<' + t + '(?: [^>]*)?>([\\s\\S]*?)</' + t + '>', 'u')); return x ? x[1] : null; };
  A.set(m[1], { word: (m[2].match(/<w [^>]*>([^<]*)<\/w>/u) || [])[1] || '', name: /<w [^>]*pos="n-pr/u.test(m[2]), source: g('source'), meaning: g('meaning'), usage: g('usage') }); }
const W = new Map();
for (let i = 0; i < 9; i++) { const p = fs.readFileSync(path.join(CACHE, `wikisource-strongs-2026-07-12/SRCEXP-0037-H${i}-strongs.wikitext.txt`), 'utf8').split(/^==\s*(\d+)\s*==\s*$/mu);
  for (let k = 1; k < p.length; k += 2) { const b = p[k + 1], s = b.indexOf('{{ltr|1='); if (s < 0) { W.set('H' + p[k], { text: '', list: null }); continue; }
    const stop = b.indexOf('\n\n', s) < 0 ? b.length : b.indexOf('\n\n', s); const e = b.lastIndexOf('}}', stop); const t = b.slice(s + 8, e > s ? e : stop).trim();
    const h = t.indexOf("'''", 3); const c = h < 0 ? t : t.slice(h + 3).replace(/^\s*:\s*/u, ''); const j = c.lastIndexOf(': '); W.set('H' + p[k], { text: c, list: j < 0 ? null : c.slice(j + 2) }); } }
must(A.size === 8674 && W.size === 8674, `both files hold 8,674 entries: ${A.size} ${W.size}`);
const bal = s => { let d = 0; for (const c of s) { if (c === '(') d++; if (c === ')' && --d < 0) return false; } return d === 0; };
const ids = [...A.keys()]; const pick = f => ids.filter(f);
const usageText = id => flat(A.get(id).usage || ''); const listW = id => W.get(id).list || ''; const TIMESW = /(?<=^|[\s(,;:])[X×](?=\s)/gu;
const key = s => s.toLowerCase().replace(/[^a-z]/gu, ''); const keyW = s => key(s.replace(TIMESW, ' ').replace(/\[\[[^\]]*\]\]/gu, ' '));
const plusW = pick(id => /\+/u.test(listW(id))), plus9 = pick(id => /\+/u.test(usageText(id))), plusLost = plusW.filter(id => !/\+/u.test(usageText(id)));
const wide = plusLost.filter(id => / {2,}\S/u.test((A.get(id).usage || '').replace(/<[^>]+>/gu, '').replace(/\n\s*/gu, ' ')));
const cut = pick(id => A.get(id).meaning && !bal(flat(A.get(id).meaning)));
const defInSource = pick(id => /<def/u.test(A.get(id).source || '')), noMeaning = pick(id => !A.get(id).meaning);
// where Wikisource typed a dash for the print's «:—» and no «: »
const dashOf = id => { const t = W.get(id).text; return listW(id) ? 0 : /--/u.test(t) ? 2 : /(?:[:;] ?| )-(?=[A-Za-z])/u.test(t) ? 1 : 0; }; const dashed = n => pick(id => dashOf(id) === n);
const lists = { both: 0, same: 0, differ: [] }; for (const id of ids) { const u = usageText(id), l = listW(id); if (!u || !l) continue; lists.both++; if (key(u) === keyW(l)) lists.same++; else lists.differ.push(id); }
const total = f => ids.reduce((n, id) => n + f(id), 0); const EUPH = /by euphemistically/u, ARAM = /\(Aramaic\)/u; const all9 = id => flat((A.get(id).source || '') + ' ' + (A.get(id).meaning || ''));
const F = {
  M9: { entries: A.size, no_meaning_field: noMeaning.length, times_sign: [total(id => num(usageText(id), /×/gu)), pick(id => /×/u.test(usageText(id))).length], plus_sign: [total(id => num(usageText(id), /\+/gu)), plus9.length],
    square_brackets_in_the_list: pick(id => /\[/u.test(usageText(id))).length, meaning_cut_inside_a_bracket: cut, a_meaning_marked_in_the_derivation_field: { entries: defInSource.length, names: defInSource.filter(id => A.get(id).name).length },
    by_euphemistically: pick(id => EUPH.test(all9(id))), aramaic: pick(id => ARAM.test(all9(id))).length },
  M14: { entries: W.size, no_list_after_a_colon: pick(id => !listW(id)).length, of_them_the_list_stands_after_a_dash: { ':-- or --': dashed(2).length, 'one - in place of :—': dashed(1).length, 'neither': pick(id => !listW(id) && !dashOf(id)).map(id => [id, W.get(id).text.slice(0, 120)]) }, of_them_M9_has_a_list: pick(id => !listW(id) && usageText(id)).length, times_sign: [total(id => num(listW(id), TIMESW)), pick(id => num(listW(id), TIMESW)).length], plus_sign: [total(id => num(listW(id), /\+/gu)), plusW.length],
    square_brackets_in_the_list: pick(id => /(?<!\[)\[(?!\[)/u.test(listW(id))).length, by_euphemistically: pick(id => EUPH.test(W.get(id).text)), aramaic: pick(id => ARAM.test(W.get(id).text)).length },
  plus_lost_in_M9: { entries: plusLost.length, a_wide_space_stands_in_the_list: wide.length },
  the_two_lists_compared_by_letters: { both_have_one: lists.both, same: lists.same, differ: lists.differ.length, them: lists.differ.map(id => ({ id, M9: usageText(id), M14: listW(id) })) } };
const scan = fs.readFileSync(OCR, 'utf8').split('\f').slice(4).join('\n');
F.the_scan_as_machine_read = { square_bracket_openings: num(scan, /\[/gu), of_them_before_a_word_part: num(scan, /\[-\s?[a-z]/gu) };
// ---- the store's rows
const S = { M9: { rows: 0, by_label: {}, numbers: new Set() }, M14: { rows: 0, by_label: {}, numbers: new Set() } };
const lostSet = new Set(plusLost), cutSet = new Set(cut), defSet = new Set(defInSource);
const R = { list_rows_that_lost_a_plus_sign_M9: 0, list_rows_with_a_times_sign: { M9: 0, M14: 0 }, list_rows_with_a_plus_sign: { M9: 0, M14: 0 }, meaning_rows_cut_inside_a_bracket_M9: 0, meaning_rows_whose_entry_marks_a_meaning_in_the_derivation_M9: { all: 0, names: 0 }, unplaced_M9: [], labels_that_say_piece: 0, rows_marked_as_having_no_list_M14: { the_list_stands_after_a_colon: 0, the_list_stands_after_a_dash: 0, no_list_found: 0, numbers: new Set() } };
const ex = { cut: [], lost: [] }; const keys = new Set(), bare = w => w.normalize('NFD').replace(/[\u0591-\u05bd\u05bf-\u05c7\u034f]/gu, '');
for (const n of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort())
  for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', n)))))) for (const r of rows) { keys.add(k);
    const m = r[3], s = S[m]; if (!s) continue; const N = r[10]?.n || [], L = String(r[11] ?? 'none'), text = String(r[1]); s.rows++; s.by_label[L] = (s.by_label[L] || 0) + 1; N.forEach(x => s.numbers.add(x));
    const list = /^King James/u.test(L); if (/piece/iu.test(L)) R.labels_that_say_piece++; if (/^unplaced/u.test(L)) R.unplaced_M9.push({ key: k, number: N.join(), row: text, is_the_entrys_usage_field: N.some(x => usageText(x) === text) });
    if (list && /\+/u.test(text)) R.list_rows_with_a_plus_sign[m]++; if (list && (m === 'M9' ? /×/u.test(text) : num(text, TIMESW))) R.list_rows_with_a_times_sign[m]++;
    if (m === 'M14' && /^entry text/u.test(L)) { const c = R.rows_marked_as_having_no_list_M14; c[N.some(x => listW(x)) ? 'the_list_stands_after_a_colon' : N.some(x => dashOf(x)) ? 'the_list_stands_after_a_dash' : 'no_list_found']++; N.forEach(x => c.numbers.add(+x.slice(1))); }
    if (m !== 'M9') continue;
    if (list && N.some(x => lostSet.has(x)) && !/\+/u.test(text)) { R.list_rows_that_lost_a_plus_sign_M9++; if (ex.lost.length < 4) ex.lost.push([k, N.join(), text.slice(0, 160)]); }
    if (!list && N.some(x => cutSet.has(x))) { R.meaning_rows_cut_inside_a_bracket_M9++; ex.cut.push([k, N.join(), text.slice(0, 160)]); }
    if (!list && N.some(x => defSet.has(x))) { const c = R.meaning_rows_whose_entry_marks_a_meaning_in_the_derivation_M9; c.all++; if (N.some(x => defSet.has(x) && A.get(x).name)) c.names++; } }
R.rows_marked_as_having_no_list_M14.numbers = [...R.rows_marked_as_having_no_list_M14.numbers].sort((a, b) => a - b).join(' ');
const lack = m => ids.filter(id => !S[m].numbers.has(id)), l14 = lack('M14'), l9 = lack('M9');
const out = { store: STORE.split(/[\\/]/u).slice(-4).join('/'), store_version: JSON.parse(fs.readFileSync(path.join(STORE, 'index.json'), 'utf8')).store_version, the_editions_files: F,
  served: Object.fromEntries(Object.entries(S).map(([m, s]) => [m, { rows: s.rows, by_label: s.by_label, numbers_named: s.numbers.size }])), served_against_the_legend: R, examples: ex,
  numbers_no_row_names: { M9: { entries: l9.length, a_headword_of_more_than_one_word: l9.filter(id => /[ \u05be]/u.test(A.get(id).word)).length, the_headword_is_no_key_of_the_store: l9.filter(id => !keys.has(bare(A.get(id).word))).length }, M14: { entries: l14.length, names: l14.filter(id => A.get(id).name).length, israel_H3478: l14.includes('H3478'), israel_H3479: l14.includes('H3479'), them: l14.map(x => +x.slice(1)).join(' ') } } };
const s = JSON.stringify(out, null, 1) + '\n'; fs.writeFileSync('compare-v1.json', s); out.numbers_no_row_names.M14.them = '(in the file)';
console.log(JSON.stringify(out, null, 1)); console.log(crypto.createHash('sha256').update(s).digest('hex'));
