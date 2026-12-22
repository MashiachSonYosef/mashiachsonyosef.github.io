// shelf.mjs: 22 December 2026 AD. Corpus lane (Moses). The store on the bench: every row in a wrapper that remembers the row it came from, so that the ledger is read off the bench and never written by hand.
import fs from 'node:fs'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
import { must, sha16 } from '../moses-week-2026-12-20/v236/read-v236.mjs';
export const TWELVE = new Set(['M3', 'M4', 'M5', 'M7', 'M9', 'M14', 'M17', 'M18', 'M19', 'M33', 'M45', 'M46', 'M97']), NOYEAR = 'S_NO_SOURCE_YEAR';
const J = JSON.stringify;
export const letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, ''), fold = s => s.replace(/\s+/gu, ' ').trim();
export const numOf = h => 'H' + parseInt(h.match(/\d+/u)[0], 10);
export const byNum = (a, b) => (parseInt(a.slice(1), 10) - parseInt(b.slice(1), 10)) || (a < b ? -1 : a > b ? 1 : 0);
export const numbers = l => [...new Set(l)].sort(byNum);
export const twoWords = w => /[\s־-]/u.test(w.trim());
export const jl = p => { const x = fs.readFileSync(p), t = (p.endsWith('.gz') ? zlib.gunzipSync(x) : x).toString('utf8').trim(); return t ? t.split('\n').map(l => JSON.parse(l)) : []; };
// a list of v237 to v245, by the name it calls a row
export const lines = p => { const m = new Map(); for (const o of jl(p)) for (const r of o.rows) m.set(o.k + ' ' + r[0] + ' ' + r[1], r); return m; };
const sorted = o => { const e = Object.keys(o).filter(k => o[k] !== undefined && o[k] !== null && !(k === 'n' && !o[k].length)).sort(); return e.length ? Object.fromEntries(e.map(k => [k, o[k]])) : null; };
const trim = r => { while (r.length > 7 && r[r.length - 1] === null) r.pop(); return r; };

// `willBe`: the keys that the sections make, known from a first pass, so that no section asks for a key before another has made it
export function shelf(store, struckKeys, willBe = new Set()) {
  const cells = new Map(), used = new Map(), m9 = new Map(), notHome = [], counts = {};
  const S = { cells, notHome, counts, inc: (k, n = 1) => { counts[k] = (counts[k] || 0) + n; } };
  for (const [k, { shard, rows }] of store.keys) {
    cells.set(k, { shard, list: rows.map(r => ({ r, base: r, into: null })), gone: [] }); let top = 0;
    for (const r of rows) { top = Math.max(top, r[0]); if (r[3] === 'M9') for (const n of r[10]?.n || []) (m9.get(n) || m9.set(n, new Set()).get(n)).add(k); }
    used.set(k, top); }
  for (const [k, l] of Object.entries(struckKeys)) used.set(k, Math.max(used.get(k) || 0, ...l.map(x => x[0])));
  S.has = k => cells.has(k) || willBe.has(k); S.rows = k => cells.get(k)?.list || []; S.of = (k, m) => S.rows(k).filter(w => w.r[3] === m);
  S.all = m => { const out = []; for (const [k, c] of cells) for (const w of c.list) if (w.r[3] === m) out.push([k, w]); return out; };
  S.name = (k, w) => k + ' ' + w.base[0] + ' ' + sha16(w.base[1]);
  S.set = (w, at, v) => { if (J(w.r[at] ?? null) === J(v)) return w; const r = [...w.r]; while (r.length <= at) r.push(null); r[at] = v; w.r = trim(r); return w; };
  S.facts = (w, o) => S.set(w, 10, sorted({ ...(w.r[10] || {}), ...o }));
  S.why = (w, x) => { (w.why ??= new Set()).add(x); return w; };
  S.retext = (w, text, def, why) => { must(text, 'a row with no text', w.r); S.set(w, 1, text); S.set(w, 2, def); return S.why(w, why); };
  S.fold = (k, w, into, why) => { const c = cells.get(k), i = c.list.indexOf(w); must(i >= 0 && w.base && into.length && !into.includes(w), 'a fold of a row that is not there', [k, w.r]); c.list.splice(i, 1); w.into = into; S.why(w, why); c.gone.push(w); };
  S.strike = (k, w, why) => { const c = cells.get(k), i = c.list.indexOf(w); must(i >= 0 && w.base, 'a strike of a row that is not there', [k, w.r]); c.list.splice(i, 1); w.into = []; S.why(w, why); c.gone.push(w); };
  // section 3 of the rule: the key of the headword's letters; else the key where M9 has its number; else a single word makes its own
  S.home = (word, nums) => {
    const h = letters(word); if (h && S.has(h)) return [h, 'its headword'];
    const at = [...new Set(nums.flatMap(n => [...(m9.get(n) || [])]))]; if (at.length) return [at[0], 'its Strong number'];
    return h && !twoWords(word) ? [h, 'a new key'] : [null, h ? 'two words and no key' : 'no headword']; };
  S.land = (k, m, { text, def = text, year, heads, facts = {}, label = null, rank, why }) => {
    must(text && /^[א-ת]+$/u.test(k), 'a landing with no text or no key', [k, m, text]);
    let c = cells.get(k); if (!c) { cells.set(k, c = { shard: crypto.createHash('sha256').update(k).digest('hex').slice(0, 2) + '.bin', list: [], gone: [], made: true }); S.inc('keys made'); }
    const twin = c.list.find(w => w.r[3] === m && w.r[1] === text && (w.r[11] ?? null) === label);
    if (twin) {
      const f = twin.r[10] || {}, u = {}; S.inc(`${m} landing met a row of its own`);
      for (const [x, v] of Object.entries(facts)) { if (v === undefined) continue; u[x] = x === 'n' || x === 't' ? numbers([...(f[x] || []), ...v]) : Array.isArray(v) ? [...(f[x] || []), ...v.filter(a => !(f[x] || []).some(b => J(a) === J(b)))] : f[x] ?? v; }
      // the name mark stands only while every entry on the row is a name
      if (f.name && !facts.name) { u.name = null; S.inc(`${m} a name joined by a word`); } if (!f.name && u.name) { u.name = null; S.inc(`${m} a word joined by a name`); }
      S.facts(twin, u); S.set(twin, 6, [...new Set([...twin.r[6], ...heads])]); return S.why(twin, why); }
    if (rank === undefined) { rank = (used.get(k) || 0) + 1; used.set(k, rank); }
    const w = { r: trim([rank, text, def, m, year, null, heads, null, null, null, sorted(facts), label]), base: null, into: null }; S.why(w, why);
    let i = c.list.length; while (i > 0 && c.list[i - 1].r[0] > rank) i--; c.list.splice(i, 0, w); S.inc(`${m} landed`); return w; };
  S.also = (w, m, senses, why) => { const a = (w.r[10]?.also || []).filter(x => x[0] !== m); a.push([m, senses]); a.sort((x, y) => x[0] < y[0] ? -1 : 1); S.facts(w, { also: a }); return S.why(w, why); };
  return S; }
