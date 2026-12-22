// the lexical index M33, biblicaltools M45, and Davidson M97: steps 10 and 11 of RULE.md
import fs from 'node:fs'; import { must } from '../../moses-week-2026-12-20/v236/read-v236.mjs'; import { lines, NOYEAR } from '../shelf.mjs';
export function lexical(S, { index, tools }) {
  for (const [m, file, wordsAt, shownAt] of [['M33', index, 3, 4], ['M45', tools, 5, 6]]) { const L = lines(file);
    for (const [k, w] of S.all(m)) {
      const x = L.get(S.name(k, w)); must(x, 'a row in no line of v242', [k, w.r]); const c = x[wordsAt], shown = x[shownAt] || null;
      const whose = [...(c.some(y => /^bdb/u.test(y)) ? ['BDB'] : []), ...(c.some(y => /^strong/u.test(y)) ? ['Strong'] : [])];
      if (!whose.length && m === 'M45') { if (x[4].some(y => /^step/u.test(y))) whose.push('STEP'); else if (x[4].includes('index')) whose.push('the lexical index'); }
      const twin = shown && S.rows(k).find(v => v !== w && v.r[1] === shown); if (shown) S.inc(`${m} shown`); if (twin) S.inc(`${m} repeats`); if (!whose.length) S.inc(`${m} whose words, not known`);
      S.set(w, 4, NOYEAR); S.facts(w, { ...(shown && shown !== w.r[1] ? { shown } : {}), ...(whose.length ? { whose } : {}), ...(twin ? { repeats: [twin.r[0], twin.r[3]] } : {}) }); S.why(w, `${m}: whose words, and no year that is not its own`); } }
}
const bare = s => s.normalize('NFD').replace(/[֑-ׇ]/gu, '').replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase(), WHY = 'Davidson: his printed senses, one row each';
export function davidson(S, { senses, rows }) {
  const A = JSON.parse(fs.readFileSync(senses, 'utf8')), L = lines(rows), own = A.filter(a => !a.as); S.look = []; // v242 numbers the articles without the two that point at another
  for (const a of A) {
    const g = a.senses ? a : A.find(x => x.key === a.as), old = S.of(a.key, 'M97').filter(w => w.base && L.get(S.name(a.key, w))[2] === own.indexOf(g)); must(g?.senses && S.has(a.key), 'an article with no senses or no key', a);
    const made = g.senses.map(s => {
      const facts = { sense: s.sense, stem: s.stem, head: s.head, phrase: s.phrase, after: s.after, name: s.name }, same = old.find(w => w.r[1] === s.text && !w.r[11]); if (!same) return [s, S.land(a.key, 'M97', { text: s.text, year: '1855', heads: [g.word], facts, why: WHY })];
      S.inc('M97 rows that are a printed sense already'); S.set(same, 4, '1855'); S.set(same, 6, [g.word]); S.set(same, 10, null); S.facts(same, facts); return [s, S.why(same, WHY)]; });
    for (const w of old) { if (made.some(x => x[1] === w)) continue; const t = bare(w.r[1]), hit = made.filter(([s]) => bare(s.text).includes(t)).slice(0, 1), many = hit.length ? hit : made.filter(([s]) => t.includes(bare(s.text.split('.')[0]))); must(many.length, 'an M97 row whose words no sense has', [a.key, w.r]); S.inc(hit.length ? 'M97 folded into the sense that has its words' : 'M97 folded into each sense it holds'); if (!hit.length) S.look.push([a.key, w.r[1], many.map(x => x[0].text)]); S.fold(a.key, w, many.map(x => x[1]), WHY); } }
  for (const [k, w] of S.all('M97')) must(w.why, 'an M97 row that no article took', [k, w.r]);
}
