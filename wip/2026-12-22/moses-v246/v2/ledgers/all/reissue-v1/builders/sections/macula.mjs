// MACULA, M3: steps 13 and 14 of RULE.md
import fs from 'node:fs'; import { must } from '../../moses-week-2026-12-20/v236/read-v236.mjs'; import { jl, lines, letters, fold, numbers, TWELVE } from '../shelf.mjs';
// where one of the twelve, other than the source that asks, has a row with the same words, letter for letter: the first by rank
export const holder = (S, k, m, text) => S.rows(k).find(w => w.r[3] !== m && TWELVE.has(w.r[3]) && w.r[1] === text);
export function macula(S, { tsv, rowSenses, notServed }) {
  const [head, ...L] = fs.readFileSync(tsv, 'utf8').split('\n').filter(Boolean).map(l => l.replace(/\r$/u, '').split('\t')), at = Object.fromEntries(head.map((h, i) => [h, i])), T = new Map();
  for (const c of L) { const t = fold(c[at.english] || ''); if (!t) continue; const id = letters(c[at.text]) + '\t' + t, o = T.get(id) || T.set(id, { word: c[at.text], n: [], proper: true }).get(id);
    for (const p of (c[at.strongnumberx] || '').split('|')) { const d = p.match(/^\d+/u); if (d) o.n.push('H' + parseInt(d[0], 10)); } o.proper &&= c[at.type] === 'proper'; }
  const R = lines(rowSenses);
  for (const [k, w] of S.all('M3')) { const x = R.get(S.name(k, w)); must(x?.[2].length, 'an M3 row in no line of v243', [k, w.r]); S.facts(w, { senses: x[2] }); if (w.r[4] !== '2022') S.why(w, 'M3: the year'); S.set(w, 4, '2022'); S.why(w, 'MACULA: its senses'); }
  for (const o of jl(notServed)) for (const [text, senses] of o.not_served) {
    S.inc('M3 renderings without a row'); const t = T.get(o.k + '\t' + text); must(t, 'a rendering that is not in the file', [o.k, text]); must(!S.of(o.k, 'M3').some(w => w.r[1] === text), 'a rendering that has a row', [o.k, text]);
    const h = holder(S, o.k, 'M3', text); if (h) { S.also(h, 'M3', senses, 'MACULA reads the same words'); S.inc('M3 also on ' + h.r[3]); continue; }
    S.inc(S.rows(o.k).some(w => w.r[1] === text) ? 'M3 words only a source outside the twelve has' : 'M3 words that no row has');
    S.land(o.k, 'M3', { text, year: '2022', heads: [t.word], facts: { n: t.n.length ? numbers(t.n) : undefined, name: t.proper ? 1 : undefined, senses }, why: 'MACULA: a rendering that had no row of its own' }); }
}
