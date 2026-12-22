// STEP, M4 and M19: steps 15 to 18 of RULE.md
import fs from 'node:fs'; import path from 'node:path'; import { must } from '../../moses-week-2026-12-20/v236/read-v236.mjs'; import { lines, letters, fold, numbers, NOYEAR } from '../shelf.mjs'; import { parts, readPlaces } from '../step-places.mjs'; import { holder } from './macula.mjs';
const cut = t => t.split('/').map(p => fold(p.replace(/(?<=[A-Za-z])<[^<>]*>/gu, '').replace(/<[^<>]*>/gu, ' '))).filter(Boolean).join('/ ') || null;
const WHY = 'STEP: its senses, and the text without its bracketed words', LAND = 'STEP: a reading that had no row of its own';
const marks = t => { if (!/<[^<>]*>/u.test(t)) return {}; const s = cut(t); return s === null ? { nothing_shown: 1 } : { ...(s !== t ? { shown: s } : {}), ...(/i<es>/u.test(t) ? { respelled: cut(t.replace(/i<es>/gu, 'y')) } : {}) }; };
export function step(S, { tahotRows, tbeshRows, picks, numbering, older, pin }) {
  const R = lines(tahotRows);
  for (const [k, w] of S.all('M4')) {
    const x = R.get(S.name(k, w)), v = x?.[6]; must(x, 'an M4 row in no line of v241', [k, w.r]); if (!x[3].length) S.inc('M4 rows with no sense in STEP now');
    S.facts(w, { senses: x[3].length ? x[3] : undefined, ...(v === 'moved' ? { moved: 1 } : v ? { witness: v } : {}), ...marks(w.r[1]) }); if (w.r[4] !== NOYEAR) S.why(w, 'M4: a year that is not its own'); S.set(w, 4, NOYEAR); S.why(w, WHY); }
  // the readings that the picks hold and that have no row of STEP's
  const { out, untied, tahot } = readPlaces({ picks, numbering, older, pin }), want = new Map(); S.untied = untied.map(u => [u[0], u[1], u[2][4]]);
  const M4 = new Map(); for (const [k, w] of S.all('M4')) (M4.get(k) || M4.set(k, new Set()).get(k)).add(fold(w.r[1]));
  for (const o of out) {
    const t = fold(o.words); if (!t) { S.inc('M4 places with no words'); continue; } if (M4.get(o.key)?.has(t)) { S.inc('M4 places with a row'); continue; }
    S.inc('M4 places without a row'); const q = o.key + '\t' + t; if (!want.has(q)) want.set(q, { key: o.key, text: t, word: o.word, met: {}, n: [], t: [], name: true, places: 0 }); }
  // counted over all of STEP's text, as v241 counted the rows that stand: a run of a word's parts
  const keys = new Set([...want.values()].map(o => o.key));
  for (const c of tahot.values()) {
    const he = parts(c[1]).map(letters), en = c[3].split('/'), tg = parts(c[4] || '').map(t => t.trim()), gr = (c[5] || '').split('/'); if (he.length !== en.length || he.length !== tg.length) continue;
    for (let i = 0; i < he.length; i++) for (let j = i, q = ''; j < he.length; j++) {
      q += he[j]; if (!keys.has(q)) continue; const o = want.get(q + '\t' + fold(en.slice(i, j + 1).join('/'))); if (!o) continue;
      const run = tg.slice(i, j + 1), root = run.filter(t => t.startsWith('{')), tag = (root.length ? root : run).map(t => t.replace(/[{}]/gu, '').trim()).join('/'); o.met[tag] = (o.met[tag] || 0) + 1; o.places++;
      for (const t of run) for (const m of t.matchAll(/H(\d+)([A-Za-z]?)/gu)) { o.n.push('H' + parseInt(m[1], 10)); if (m[2]) o.t.push('H' + parseInt(m[1], 10) + m[2]); }
      if (j > i || !/^[HA]?Np/u.test(gr[i] || '')) o.name = false; } }
  for (const o of want.values()) {
    if (!o.places) { S.inc('M4 readings of uneven parts'); (S.uneven ??= []).push([o.key, o.text]); continue; }
    const senses = Object.entries(o.met).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)), h = holder(S, o.key, 'M4', o.text);
    if (h) { S.also(h, 'M4', senses, 'STEP reads the same words'); S.inc('M4 also on ' + h.r[3]); continue; }
    if (!S.has(o.key)) S.inc('M4 rows on a new key'); S.inc(S.rows(o.key).some(w => w.r[1] === o.text) ? 'M4 words only a source outside the twelve has' : 'M4 words that no row has');
    S.land(o.key, 'M4', { text: o.text, year: NOYEAR, heads: [o.word], facts: { n: numbers(o.n), t: o.t.length ? numbers(o.t) : undefined, name: o.name ? 1 : undefined, senses, ...marks(o.text) }, why: LAND }); }
  // a row that shows the words another row of STEP's shows
  for (const k of S.cells.keys()) { const mine = S.of(k, 'M4'); for (const w of mine) { const s = w.r[10]?.shown; if (!s) continue; const v = mine.find(v => v.r[1] === s) || mine.find(v => v.r[10]?.shown === s); if (v !== w) { S.facts(w, { repeats: [v.r[0], 'M4'] }); S.inc('M4 repeats'); } } }
  // the lexicon
  const L = lines(tbeshRows), by = new Map(), dir = path.join(pin, 'Lexicons');
  for (const f of fs.readdirSync(dir).filter(f => /^TBESH/u.test(f)).sort()) for (const l of fs.readFileSync(path.join(dir, f), 'utf8').split('\n')) {
    if (!/^H\d+[A-Za-z]?\t/u.test(l)) continue; const e = l.replace(/\r$/u, '').split('\t'), d = e[1].match(/^(H\d+[A-Za-z]?) =/u)[1], g = fold(e[6]); if (!g) { S.inc('M19 entries with no gloss'); continue; }
    for (const q of new Set(e[3].split(',').map(letters))) { if (!q) continue; const id = q + '\t' + g, o = by.get(id) || by.set(id, { d: [], word: fold(e[3]), name: true }).get(id); o.d.push(d); o.name &&= /^N:N-.*-[PL]$/u.test(e[5].trim()); } }
  for (const [k, w] of S.all('M19')) { const x = L.get(S.name(k, w)); must(x?.[2].length, 'an M19 row in no line of v241', [k, w.r]); S.facts(w, { senses: x[2] }); if (w.r[4] !== NOYEAR) S.why(w, 'M19: a year that is not its own'); S.set(w, 4, NOYEAR); S.why(w, 'STEP: the numbers of its lexicon'); }
  for (const [id, o] of [...by].sort((a, b) => a[0] < b[0] ? -1 : 1)) {
    const [k, g] = id.split('\t'); if (!S.has(k)) { S.inc('M19 glosses at a word with no key'); continue; } if (S.of(k, 'M19').some(w => fold(w.r[1]) === g)) continue; S.inc('M19 glosses without a row');
    const h = holder(S, k, 'M19', g); if (h) { S.also(h, 'M19', o.d, 'the lexicon of STEP has the same words'); S.inc('M19 also on ' + h.r[3]); continue; }
    const t = o.d.filter(d => /[A-Za-z]$/u.test(d)).map(d => 'H' + d.slice(1).replace(/^0+/u, ''));
    S.land(k, 'M19', { text: g, year: NOYEAR, heads: [o.word], facts: { n: numbers(o.d.map(d => 'H' + parseInt(d.slice(1), 10))), t: t.length ? numbers(t) : undefined, name: o.name ? 1 : undefined, senses: o.d }, why: 'STEP: a gloss of its lexicon that had no row' }); }
  for (const m of ['M4', 'M19']) for (const [, w] of S.all(m)) S.facts(w, { work: 'STEP' });
}
