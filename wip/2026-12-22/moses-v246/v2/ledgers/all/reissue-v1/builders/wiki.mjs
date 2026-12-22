// wiki.mjs: 22 December 2026 AD. Corpus lane (Moses). Strong's as Hebrew Wikisource typed it (M14), entry by entry: its headword, its text, and where his King James list begins.
import fs from 'node:fs'; import path from 'node:path'; import { unref } from '../moses-week-2026-12-20/v236/read-v236.mjs';
const Q = String.fromCharCode(39).repeat(3);
export const TEXT = 'entry text (no «:» before a King James list)', DEF = 'definition with its derivation (Strong\'s text before «:»)', LIST = 'King James usage list (after «:», PLAN OF THE BOOK item 6)';
export function readWiki(dir) { const W = new Map();
  for (let i = 0; i < 9; i++) { const p = fs.readFileSync(path.join(dir, `SRCEXP-0037-H${i}-strongs.wikitext.txt`), 'utf8').normalize('NFC').split(/^==\s*(\d+)\s*==\s*$/mu);
    for (let k = 1; k < p.length; k += 2) { const b = p[k + 1], s = b.indexOf('{{ltr|1='); if (s < 0) { W.set('H' + p[k], { word: '', text: '' }); continue; }
      const at = b.indexOf('\n\n', s), stop = at < 0 ? b.length : at, e = b.lastIndexOf('}}', stop), t = b.slice(s + 8, e > s ? e : stop).trim(), h = t.indexOf(Q, 3);
      const text = unref((h < 0 ? t : t.slice(h + 3).replace(/^\s*:\s*/u, '')).replace(/\[\[[^\]|]*\|([^\]]*)\]\]/gu, '$1').replace(/\[\[([^\]]*)\]\]/gu, '$1').replaceAll(Q, '').replaceAll(Q.slice(1), '')).replace(/\s+/gu, ' ').trim();
      W.set('H' + p[k], { word: (t.slice(0, h < 0 ? 0 : h).match(/^\x27\x27\x27([\s\S]*?)\(/u)?.[1] ?? '').trim(), text }); } }
  return W; }
// the sign of the list, in this order: the last «: » outside brackets (v230.1's rule, as served); the last typed dash «:--», «; --», «:-», «; -»; a dash with a blank after it; the last «: » where the brackets before it do not balance
export function splitWiki(D) {
  let depth = 0, last = -1; for (let i = 0; i < D.length; i++) { const c = D[i]; if ('(['.includes(c)) depth++; else if (')]'.includes(c)) depth = Math.max(0, depth - 1); else if (c === ':' && !depth && D[i + 1] === ' ') last = i; }
  if (last >= 0) return { def: D.slice(0, last), list: D.slice(last + 2), how: 'the colon' };
  const cut = (re, how) => { const m = [...D.matchAll(re)].at(-1); return m && m.index > 0 && m.index + m[0].length < D.length ? { def: D.slice(0, m.index).trimEnd(), list: D.slice(m.index + m[0].length), how } : null; };
  return cut(/ ?[:;] ?--? ?(?=[^ -])/gu, 'a typed dash') || cut(/ -- ?(?=[^ -])/gu, 'a dash alone') || cut(/: (?=\S)/gu, 'a colon after an unbalanced bracket') || cut(/(?<=[)]):(?=[(])/gu, 'a colon with no blank') || { def: D, list: null, how: 'none' };
}
