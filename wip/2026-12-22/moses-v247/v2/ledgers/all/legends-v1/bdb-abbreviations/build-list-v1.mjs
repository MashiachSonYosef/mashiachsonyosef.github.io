// build-list-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). Rule 1 to 10: the list, its proofreading, the keys of the unabridged edition.
// node build-list-v1.mjs <folder of the seven pages> <machine reading of the print> <the edition's csv> <out>
import fs from 'node:fs'; import path from 'node:path'; import { readList, split, forms, headOf, must } from './read-list-v1.mjs';
const [PAGES, DJVU, CSV, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const T = JSON.parse(fs.readFileSync(new URL('./tables-v1.json', import.meta.url), 'utf8'));
const { paras, pages } = readList(PAGES); const revid = Object.fromEntries(Object.values(pages).map(p => [p.printed, p.revid]));
const nums = s => new Set(s.split(' ').flatMap(x => { const [a, b] = x.split('-').map(Number); return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; }));
const K = Object.fromEntries(Object.entries(T.kind).map(([k, s]) => [k, nums(s)])); const reading = new Map(T.reading.map(r => [r[0], r]));
const L = [];
for (const [printed, t] of paras) { const first = L.length + 1; for (const line of split(t)) {
  const n = L.length + 1; const o = { n, page: printed, revid: revid[printed], line }; const kinds = Object.keys(K).filter(k => K[k].has(n)); must(kinds.length < 2, 'two kinds', n); o.kind = kinds[0] || 'name';
  if (o.kind === 'sign') { const m = line.match(/^(\[ \]|Note\.|וגו׳|[א-ת]?׳|\S)\s*/u); must(m, 'a sign is not read', line); o.forms = [[m[1], null]]; o.meaning = line.slice(m[0].length).replace(/^= /u, ''); }
  else { const h = headOf(line); if (h) { o.forms = forms(h.head); o.meaning = h.meaning; } else { const head = T.no_sign[n]; must(head && line.startsWith(head), 'a line without a sign', [n, line]); o.forms = forms(head); o.meaning = line.slice(head.length).trim(); }
    o.meaning = o.meaning.replace(/[;,]$/u, ''); }
  if (n !== first) o.under = first;
  if (reading.has(n)) { const [, a, b, why] = reading.get(n); must(line.split(a).length === 2, 'our reading does not meet the line', [n, a, line]); o.reading = line.replace(a, () => b); o.why = why; reading.delete(n); }
  if (T.forms_read[n]) o.forms_read = T.forms_read[n];
  L.push(o); } }
must(L.length === 892 && !reading.size, 'the list has 892 lines', [L.length, [...reading.keys()]]);
// rule 6
const person = m => m.replace(/^\(usu\.\)\s*/u, '').replace(/^\(in BAram[^)]*\)\s*/u, '').split(/[,;(]| esp\.| Id\./u)[0].trim();
for (const o of L) { if (o.kind === 'sign' || !/^[Ii]d\.|\bId\./u.test(o.meaning)) continue; const at = o.meaning.search(/[Ii]d\./u);
  if (T.id_unclear.includes(o.n)) { o.id_is = null; continue; } if (T.id_by_hand[o.n]) { o.id_is = T.id_by_hand[o.n]; continue; }
  if (at > 0) o.id_is = person(o.meaning.slice(0, at)); else { must(o.under, 'an Id. with no line above it', [o.n, o.line]); o.id_is = person(L[o.under - 1].meaning); } must(o.id_is, 'an Id. not resolved', [o.n, o.line]); }
fs.writeFileSync(path.join(OUT, 'bdb-abbreviations-v1.json'), JSON.stringify({ what: 'The list of abbreviations of A Hebrew and English Lexicon of the Old Testament, Brown, Driver and Briggs, 1906, printed pages xiii to xix, line by line.', credit: 'Typed text: English Wikisource, CC BY-SA 4.0, the page revisions named in `pages`. The print of 1906 is in the public domain.', fields: 'A raised part is ^{…}. `forms` is [base, raised part or null]. `under` is the first line of the same paragraph. `reading`, `forms_read`, `id_is` and `kind` are ours.', pages, lines: 'LINES' }, null, 1).replace('"LINES"', () => '[\n' + L.map(o => JSON.stringify(o)).join(',\n') + '\n]') + '\n');
// rule 9
const raw = fs.readFileSync(DJVU, 'utf8').split(/\r?\n/).slice(527, 2677).join('\n'); const map = [], ch = []; const fold = c => c.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}&§+]/gu, '');
{ let i = 0; for (const c of raw) { for (const f of fold(c)) { ch.push(f); map.push(i); } i += c.length; } }
const M = ch.length;
const find = (q, from, to) => { let prev = new Int32Array(to - from + 1), st = new Int32Array(to - from + 1).map((_, j) => j);
  for (let a = 1; a <= q.length; a++) { const cur = new Int32Array(prev.length), s2 = new Int32Array(prev.length); cur[0] = a;
    for (let j = 1; j < cur.length; j++) { const d = prev[j - 1] + (q[a - 1] === ch[from + j - 1] ? 0 : 1), u = prev[j] + 1, l = cur[j - 1] + 1; if (d <= u && d <= l) { cur[j] = d; s2[j] = st[j - 1]; } else if (u <= l) { cur[j] = u; s2[j] = st[j]; } else { cur[j] = l; s2[j] = s2[j - 1]; } }
    prev = cur; st = s2; }
  let b = 1e9, e = 0; for (let j = 1; j < prev.length; j++) if (prev[j] < b) { b = prev[j]; e = j; } return [b, from + st[e], from + e]; };
let pos = 0, same = 0; const P = [];
for (const o of L) { const q = [...o.line].flatMap(c => [...fold(c)]); let d = 0, a = pos, b = pos; if (q.length) { [d, a, b] = find(q, Math.max(0, pos - 150), Math.min(M, pos + q.length + 500)); if (d > q.length * .35) { const g = find(q, 0, M); if (g[0] < d - 1) [d, a, b] = g; } pos = b; }
  if (!d) same++; P.push({ n: o.n, typed: o.line, machine: b > a ? raw.slice(map[a], map[b - 1] + 1).replace(/\s+/gu, ' ') : '', letters: q.length, distance: d, ...(d > q.length * .35 ? { met: false } : {}) }); }
fs.writeFileSync(path.join(OUT, 'proof-v1.jsonl'), P.map(x => JSON.stringify(x)).join('\n') + '\n');
// rule 10
const n = new Map(); for (const m of fs.readFileSync(CSV, 'utf8').matchAll(/<lookup[^>]*bdbabb[(]'([^']*)'[)]/gu)) { const k = m[1].replaceAll('&amp;', '&'); n.set(k, (n.get(k) || 0) + 1); }
const byBase = b => L.filter(o => o.kind !== 'sign' && (o.forms_read || o.forms).some(f => f[0] === b)); const keys = {};
for (const [k, c] of [...n].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))) {
  if (k in T.keys_without_a_line) { keys[k] = { line: null, why: T.keys_without_a_line[k], marks: c }; continue; } if (k in T.keys) { keys[k] = { line: T.keys[k], marks: c }; continue; }
  const c2 = byBase(k); must(c2.length, 'a key without a line', k); const bare = c2.find(o => (o.forms_read || o.forms).some(f => f[0] === k && f[1] === null)); keys[k] = { line: (bare || c2[0]).n, marks: c }; }
must(n.size === 337, 'the edition has 337 keys', n.size);
fs.writeFileSync(path.join(OUT, 'keys-of-the-unabridged-edition-v1.json'), JSON.stringify({ what: 'The keys by which the unabridged edition (M46) marks an abbreviation, each with its line of the list. `marks` is how often the edition’s file has it.', signs: Object.fromEntries(Object.entries(T.signs_of_the_edition).map(([s, [key, line]]) => [s, { key, line }])), books: T.books_of_the_edition, keys: 'KEYS' }, null, 1).replace('"KEYS"', () => '{\n' + Object.entries(keys).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}') + '\n');
const kc = {}; for (const o of L) kc[o.kind] = (kc[o.kind] || 0) + 1; console.log({ lines: L.length, kinds: kc, id: L.filter(o => 'id_is' in o).length, readings: L.filter(o => o.reading).length, same, not_met: P.filter(x => x.met === false).length, keys: n.size, marks: [...n.values()].reduce((a, b) => a + b) });
