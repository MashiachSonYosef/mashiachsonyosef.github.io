// UBS, M18 and M17: steps 5 to 8 of RULE.md
import { must } from '../../moses-week-2026-12-20/v236/read-v236.mjs'; import { jl, lines, letters, numbers, twoWords } from '../shelf.mjs';
const BOOKS = 'Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Songs,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi'.split(',');
const place = c => `${BOOKS[+c.slice(0, 3) - 1]} ${+c.slice(3, 6)}:${+c.slice(6, 9)}`;
const plain = s => s.replace(/&lt;/gu, '<').replace(/&gt;/gu, '>').replace(/\{S:(\d+)\}/gu, (_, c) => place(c)).replace(/\u200e/gu, '').replace(/\{[LA]:([^<}]*)(?:<[^}]*)?\}/gu, '$1').replace(/\{N:[^}]*\}/gu, '').replace(/\s+/gu, ' ').trim();
const uni = a => [...new Set(a)], PUT = 'UBS: one row for each key and definition, its glosses on it';
export function ubs(S, { meanings, rowMeanings, hiperbiblia, notServed }) {
  const U = new Map(); for (const e of jl(meanings)) for (const m of e.meanings) U.set(m.id, { e, m });
  const L18 = lines(rowMeanings), L17 = lines(hiperbiblia), NS = new Map(); for (const o of jl(notServed)) NS.set(o.k, new Set(o.not_served.flatMap(x => x[2])));
  const textOf = id => { const { m } = U.get(id); return m.def ? plain(m.def).replace(/^= ?/u, '') : plain(m.gloss_line); };
  const numbersOf = l => numbers(l.flatMap(id => U.get(id).e.strong.filter(s => s[0] === 'H').map(s => 'H' + parseInt(s.slice(1), 10))));
  // a name where UBS's own part of speech says so of every meaning on the row, and by nothing else
  const names = l => l.every(id => U.get(id).m.part_of_speech === 'name') ? 1 : null, home = new Set();
  for (const k of [...S.cells.keys()]) {
    const a = S.of(k, 'M18'), b = S.of(k, 'M17'); if (!a.length && !b.length) continue;
    const groups = [], of = new Map(), ids = new Map(), join = (g, id) => { g.ids.push(id); of.set(id, g); };
    for (const w of a) { const x = L18.get(S.name(k, w)); must(x, 'an M18 row in no line of v239', [k, w.r]); ids.set(w, x[3]); w.kind = x[2]; }
    for (const w of b) { const x = L17.get(S.name(k, w)); must(x, 'an M17 row in no line of v244', [k, w.r]); ids.set(w, x[3]); }
    for (const w of a) if (w.kind === 'definition' || w.kind === 'both') { const g = { w, ids: [], from: [] }; groups.push(g); for (const id of ids.get(w)) if (of.has(id)) S.inc('UBS a meaning on two definition rows'); else join(g, id); }
    for (const w of [...a.filter(w => w.kind === 'gloss'), ...b]) for (const id of ids.get(w)) if (!of.has(id)) {
      const t = textOf(id), g = groups.find(g => (g.w ? g.w.r[1] : g.text) === t);
      if (g) { join(g, id); S.inc('UBS a meaning joined to a row of the same words'); } else { const n = { text: t, ids: [], from: [], seed: w }; groups.push(n); join(n, id); } }
    for (const id of NS.get(k) || []) if (of.has(id)) of.get(id).hb = true;
    for (const g of groups) if (!g.w) {
      if (g.seed.r[3] === 'M18') { g.w = g.seed; S.retext(g.w, g.text, g.text, 'UBS: a meaning with no definition, its gloss line'); S.inc('M18 a gloss row now its meaning\'s'); }
      else { g.w = S.land(k, 'M18', { text: g.text, year: '2023', heads: g.seed.r[6], facts: { n: numbersOf(g.ids), name: names(g.ids) ?? undefined }, rank: g.seed.r[0], why: PUT }); S.inc('M18 a row in the place of M17 rows'); } }
    const homes = new Set(groups.map(g => g.w));
    for (const w of [...a, ...b]) { if (homes.has(w)) continue;
      const gs = uni(ids.get(w).map(id => of.get(id))); if (!gs.length) { must(w.r[3] === 'M17', 'an M18 row with no meaning', [k, w.r]); S.inc('M17 a row with no meaning, stays'); continue; }
      if (w.r[3] === 'M17') for (const g of gs) g.hb = true; if (gs.length > 1) S.inc(`${w.r[3]} folded into several`);
      for (const g of gs) g.from.push(w); S.fold(k, w, gs.map(g => g.w), PUT); S.inc(`${w.r[3]} folded`); }
    for (const g of groups) {
      const f = g.w.r[10] || {}, x = { ubs: [...g.ids].sort().map(id => [id, U.get(id).m.glosses]), read_at: g.hb ? ['M18', 'M17'] : ['M18'] }; for (const id of g.ids) home.add(id);
      if ((f.name ?? null) !== names(g.ids)) { x.name = names(g.ids); S.inc(x.name ? 'M18 a name by every meaning' : 'M18 a name joined by a word'); }
      if (!f.n) { x.n = numbersOf(g.ids); S.inc('M18 a row given its numbers'); }
      // what a gloss row alone carried goes with it only where it had one home
      for (const q of ['collocations', 'picked_at']) { const v = uni([...(f[q] || []), ...g.from.filter(w => ids.get(w).length && uni(ids.get(w).map(id => of.get(id))).length === 1).flatMap(w => w.r[10]?.[q] || [])]); if (v.length) x[q] = v; }
      if (!g.w.base) S.set(g.w, 6, uni([...g.w.r[6], ...g.from.flatMap(w => w.r[6])]));
      if (g.ids.some(id => /\{S:/u.test(U.get(id).m.def || ''))) { const t = textOf(g.ids[0]); if (t !== g.w.r[1]) { S.retext(g.w, t, t, 'UBS: a definition that points to a verse, the place opened'); S.inc('M18 a place opened'); } }
      S.facts(g.w, x); S.why(g.w, PUT); } }
  for (const [id, { e, m }] of U) { if (home.has(id)) continue;
    S.inc('UBS meanings with no row'); const k = letters(e.lemma), text = textOf(id), n = numbersOf([id]);
    if (!S.has(k)) { const why = twoWords(e.lemma) ? 'two words and no key' : 'one word and no key'; S.inc('UBS home, ' + why); S.notHome.push({ m: 'M18', id, word: e.lemma, n, text, why }); continue; }
    S.inc('UBS home, its headword'); S.land(k, 'M18', { text, year: '2023', heads: [e.lemma], facts: { n, name: names([id]) ?? undefined, ubs: [[id, m.glosses]], read_at: ['M18'] }, why: 'UBS: a meaning that had no row' }); }
  for (const m of ['M18', 'M17']) for (const [, w] of S.all(m)) { if (w.r[4] !== '2023') S.why(w, `${m}: the year`); S.set(w, 4, '2023'); S.facts(w, { work: 'UBS', ...(m === 'M17' ? { read_at: ['M17'] } : {}) }); }
}
