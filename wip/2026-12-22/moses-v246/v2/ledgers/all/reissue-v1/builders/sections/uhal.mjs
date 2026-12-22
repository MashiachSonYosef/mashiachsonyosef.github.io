// unfoldingWord, M7: step 9 of RULE.md
import { must } from '../../moses-week-2026-12-20/v236/read-v236.mjs'; import { jl, lines, NOYEAR, fold } from '../shelf.mjs';
const WHY = 'unfoldingWord: one row for each sense with words of its own', say = s => s.own.join('; '), line = s => fold(s.glosses).replace(/;$/u, '').trim();
export function uhal(S, { senses, rowSenses }) {
  const E = new Map(jl(senses).map(e => [e.n, e])), L = lines(rowSenses);
  const facts = (e, ss) => { const f = { n: [e.n], sense: ss.map(s => s.sense), whose: [e.bdb ? 'BDB' : 'unfoldingWord'] }, st = [...new Set(ss.map(s => s.heading).filter(Boolean))];
    if (st.length) f.stem = st.join('; '); if (ss.some(s => line(s) !== say(s))) f.glosses = ss.map(line); if (e.another_word) f.bdb_word = e.bdb_word; return f; };
  for (const k of [...S.cells.keys()]) {
    const mine = S.of(k, 'M7'); if (!mine.length) continue; const groups = [];
    for (const w of mine) { const x = L.get(S.name(k, w)); must(x?.[3].length, 'an M7 row that is no sense\'s own', [k, w.r]); w.e = E.get(x[2]); w.s = x[3]; }
    for (const e of new Set(mine.map(w => w.e))) {
      const here = []; for (const s of e.senses) if (s.own.length) { const g = here.find(g => say(g.ss[0]) === say(s)); g ? g.ss.push(s) : here.push({ e, ss: [s] }); }
      for (const w of mine) if (w.e === e) { w.to = here.filter(g => g.ss.some(s => w.s.includes(s.sense))); must(w.to.length, 'an M7 row with no sense', [k, w.r]); const free = w.to.find(g => !g.w); if (free) free.w = w; }
      groups.push(...here); }
    for (const g of groups) { const t = say(g.ss[0]), year = g.e.bdb ? '1906' : NOYEAR;
      if (g.w) { if (g.w.r[1] !== t) { S.retext(g.w, t, t, WHY); S.inc('M7 retexted'); } S.set(g.w, 4, year); S.facts(g.w, facts(g.e, g.ss)); S.why(g.w, WHY); }
      else g.w = S.land(k, 'M7', { text: t, year, heads: [g.e.word], facts: facts(g.e, g.ss), why: WHY }); }
    const homes = new Set(groups.map(g => g.w)); for (const w of mine) if (!homes.has(w)) { S.fold(k, w, [...new Set(w.to.map(g => g.w))], WHY); S.inc('M7 folded'); } }
}
