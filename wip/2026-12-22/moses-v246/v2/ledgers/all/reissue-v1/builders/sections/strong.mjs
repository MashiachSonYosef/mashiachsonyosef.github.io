// Strong, M9 and M14: steps 1 to 4 of RULE.md
import fs from 'node:fs';
import { TEXT, DEF, LIST, readWiki, splitWiki } from '../wiki.mjs'; import { byNum } from '../shelf.mjs';
const KJ = 'King James usage list (<usage>), not a definition', MEAN = 'meaning (<meaning>), whole', bare = s => s.replace(/\s+/gu, '');
export function strong(S, { wiki, strongXml, notes }) {
  const W = readWiki(wiki), N = JSON.parse(fs.readFileSync(notes, 'utf8')).entries, have = new Set();
  const isName = n => strongXml.get(n)?.kind === 'name' ? 1 : undefined;
  const define = (w, d, m) => { S.facts(w, { strongs_definition: { ...(d.links ? { links: d.links } : {}), ...(d.part ? { part: d.part } : {}), quoted_from: d.quoted_from, text: d.strongs_definition } }); S.why(w, `${m}: Strong's own definition beside it`); S.inc(`${m} strongs_definition`); };
  for (const [k, w] of S.all('M14')) {
    for (const n of w.r[10].n) have.add(n); if (w.r[11] !== TEXT) continue;
    const c = splitWiki(w.r[1]); S.inc('M14 run-on, ' + c.how); if (!c.list) continue;
    const whole = w.r[2], f = w.r[10], rank = w.r[0];
    S.retext(w, c.def, whole, 'M14: cut where the King James list begins'); S.set(w, 11, DEF);
    S.land(k, 'M14', { text: c.list, def: whole, year: '1890', heads: w.r[6], facts: { ...f }, label: LIST, rank, why: 'M14: the King James list of a run-on row' }); }
  for (const [, w] of S.all('M9')) {
    if (w.r[11] === 'unplaced') { S.set(w, 11, KJ); S.why(w, 'M9: a King James list, now called one'); S.inc('M9 relabelled'); }
    for (const n of w.r[10]?.n || []) { const p = N[n]?.plus, d = N[n]?.definition;
      if (p?.for.includes('M9') && bare(w.r[1]) === bare(p.open_scriptures_list)) { S.facts(w, { plus: { plus_at: p.plus_at, quoted_from: p.quoted_from, strongs_list: p.strongs_list } }); S.why(w, 'M9: the list with its +, as Strong has it'); S.inc('M9 plus'); }
      if (d?.for.includes('M9') && w.r[11] === MEAN) define(w, d, 'M9'); } }
  for (const [, w] of S.all('M14')) if (w.r[11] === DEF) for (const n of w.r[10].n) if (N[n]?.definition?.for.includes('M14')) define(w, N[n].definition, 'M14');
  for (const [n, e] of [...W].sort((a, b) => byNum(a[0], b[0]))) {
    if (have.has(n)) continue; if (!e.text) { S.inc('M14 entry with no text'); continue; }
    S.inc('M14 entries without a row'); const [k, how] = S.home(e.word, [n]); S.inc('M14 home, ' + how); const c = splitWiki(e.text);
    if (!k) { S.notHome.push({ m: 'M14', id: n, word: e.word, n: [n], text: e.text, why: how }); continue; }
    const o = { year: '1890', heads: [e.word], facts: { n: [n], name: isName(n) }, why: 'M14: an entry that had no row' }, w = S.land(k, 'M14', { ...o, text: c.def, def: e.text, label: c.list ? DEF : TEXT });
    if (c.list) S.land(k, 'M14', { ...o, text: c.list, def: e.text, label: LIST, rank: w.r[0] }); }
  for (const m of ['M9', 'M14']) for (const [, w] of S.all(m)) S.facts(w, { work: 'Strong' });
}
