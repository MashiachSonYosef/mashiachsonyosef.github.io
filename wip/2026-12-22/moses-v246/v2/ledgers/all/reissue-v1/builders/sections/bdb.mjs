// BDB, M46: step 12 of RULE.md, by the rule of v236 for a row
import fs from 'node:fs'; import { must, readM46, kindM46 } from '../../moses-week-2026-12-20/v236/read-v236.mjs'; import { jl, byNum } from '../shelf.mjs';
export function bdb(S, { places, csv }) {
  const m46 = readM46(csv), head = new Map(), want = new Set(); S.openings = [];
  for (const l of fs.readFileSync(csv, 'utf8').normalize('NFC').split('\n')) { const e = l.slice(0, l.indexOf('\t')), h = l.match(/<(bdbheb|bdbarc)>([^<]*)<[/]/u); if (h) head.set(e, h[2].trim()); }
  for (const o of jl(places)) for (const x of o[5]) if (x[2] === 0) want.add(x[0]);
  for (const e of [...want].sort((a, b) => parseInt(a.slice(3), 10) - parseInt(b.slice(3), 10))) {
    S.inc('BDB entries without a row'); const o = m46.get(e); must(o?.text, 'an entry that is not in the file', e);
    const word = head.get(e) || '', n = [...o.numbers].sort(byNum), [k, how] = S.home(word, n); S.inc('BDB home, ' + how);
    if (!k) { S.notHome.push({ m: 'M46', id: e, word, n, text: o.text, why: how }); continue; }
    const heads = word ? [word] : [...new Set(S.of(k, 'M9').flatMap(v => v.r[6]))].slice(0, 1);
    const w = S.land(k, 'M46', { text: o.text, year: '1906', heads, facts: { ...(n.length ? { n } : {}), ...(kindM46(o.pos) === 'name' ? { name: 1 } : {}) }, label: 'the entry, whole', why: 'BDB: an entry that a default pick names and that had no row' }); S.openings.push({ k, w, e, o }); }
  for (const m of ['M5', 'M46']) for (const [, w] of S.all(m)) S.facts(w, { work: 'BDB' });
}
