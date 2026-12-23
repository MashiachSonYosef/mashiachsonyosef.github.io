// read-list-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). Rule 1 to 6: the seven typed pages, line by line of the printed list.
import fs from 'node:fs'; import path from 'node:path';
export const must = (ok, why, d) => { if (!ok) { console.error('stop: ' + why + (d !== undefined ? ' ' + JSON.stringify(d).slice(0, 600) : '')); process.exit(2); } };
const PAGES = { 17: 'xiii', 18: 'xiv', 19: 'xv', 20: 'xvi', 21: 'xvii', 22: 'xviii', 23: 'xix' };
const SHY = String.fromCharCode(0xad);
// the wiki's marks to our own: a raised part is ^{...}, black letter is the letter of that style, italics are dropped
const BLACK = { G: '𝔊', H: 'ℌ', L: '𝔏', S: '𝔖', T: '𝔗', V: '𝔙' };
const clean = t => { let s = t.replace(/<noinclude>[\s\S]*?<\/noinclude>/gu, '').replaceAll(SHY, '').replace(/\{\{=\}\}/gu, '=').replace(/\{\{blackletter\|(.)\}\}/gu, (_, x) => { must(BLACK[x], 'a black letter not known', x); return BLACK[x]; })
  .replace(/\{\{SIC\|([^|}]*)\|[^}]*\}\}/gu, '$1').replace(/\{\{(?:c|sc|larger|he)\|([^{}]*)\}\}/gu, '$1').replace(/\{\{nop\}\}/gu, '').replace(/\{\{c\|ABBREVIATIONS\}\}/gu, '').replace(/<\/?(?:small|big)>/gu, '').replace(/<sup>([\s\S]*?)<\/sup>/gu, '^{$1}').replace(/\x27{2,3}/gu, '');
  s = s.replace(/\{\{hanging indent\|([\s\S]*?)\}\}(?=\s*(?:\n|$))/gu, '$1'); return s; };
// a form's optional letters, in round brackets, with and without; ^{...} stays whole
export const expand = f => { const m = f.match(/^(.*?)\(([^()]*)\)(.*)$/su); if (!m) return [f]; return [...expand(m[1] + m[3]), ...expand(m[1] + m[2] + m[3])]; };
export function readList(dir) {
  const paras = []; const pages = {};
  for (const [p, printed] of Object.entries(PAGES)) { const o = JSON.parse(fs.readFileSync(path.join(dir, `page-${p}.json`), 'utf8')); const r = o.query.pages[0].revisions[0]; pages[p] = { printed, revid: r.revid, timestamp: r.timestamp };
    for (const x of clean(r.slots.main.content).split(/\n\s*\n/u)) { const t = x.replace(/\s+/gu, ' ').trim(); if (t && t !== 'ABBREVIATIONS') paras.push([printed, t]); } }
  return { paras, pages };
}
// rule 3: a paragraph holds one line of the list, or several. A new line begins, behind a stop, at a word that opens as the paragraph's own form
// does (two letters of it, marks set aside), or at a bare raised form, where the next sign «=» or «Id.,» follows with no sentence between
const bareOf = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export function split(t) {
  const base = (t.match(/^[^\s=^(,.]+/u) || [''])[0]; if (!/^[\p{L}\d]/u.test(base) || !/=.*(?:=| Id\.)/su.test(t)) return [t];
  const two = bareOf(base).slice(0, 2); const cut = [0];
  for (let i = t.indexOf('=') + 1; i < t.length; i++) {
    if (t[i - 1] !== ' ') continue; const before = t.slice(cut.at(-1), i), rest = t.slice(i); const word = bareOf(rest.match(/^[^\s=;^]*/u)[0]); const n = bareOf(base).length;
    if (!/(?:[;,?)]|[^ ]{2}\.|=[^=]*Targum) $/u.test(before) || !/=| Id\.,/u.test(before) || /\s\p{Lu}\. $/u.test(before)) continue;
    if (!(rest.startsWith('Id.^{') || (rest.startsWith('^{') && before.endsWith('; ')) || rest.startsWith('Inscr. of ') || (word.startsWith(two) && word.length <= n + 8 && (word.length >= n - 1 || n > 6)))) continue;
    const flat = rest.replace(/\^\{[^}]*\}/gu, x => '#'.repeat(x.length)).replace(/\([^()]*\)/gu, x => '#'.repeat(x.length)); const e = flat.search(/ =| Id\.(?:,| (?!=))/u); if (e < 0) continue;
    if (!rest.startsWith('Inscr. of ') && /[;=?]|\p{Ll}{3,}\. | \p{Lu}\. /u.test(flat.slice(0, e))) continue;
    cut.push(i); }
  return cut.map((c, i) => t.slice(c, cut[i + 1] ?? t.length).trim());
}
// rule 4: the forms of a line. The heads below are read by hand, each once; every other head is read by the rule
const HAND = { 'Hpt, or ^{Hpt} (Che^{Hpt}, &c.) usu.': [['Hpt', null], ['', 'Hpt']], '^{Kau} (So^{Kau}, etc.)': [['', 'Kau']], 'Marquart Id., ^{Fundamente}': [['Marquart', 'Fundamente']], 'OP also (in Che^{OP})': [['', 'OP']],
  'Ecclus, Oxford ed.,': [['Ecclus', null]], 'D (in BAram. Appendix)': [['D', null]], 't. (following a number)': [['t.', null]], 'f, or ff': [['f', null], ['ff', null]], 'Id.^{Bed. Leben}': [['Jacob', 'Bed. Leben']], '(v.)Leng': [['Leng', null], ['v.Leng', null]],
  'WMM^{As. u. Eur(op.), or Asien}': [['WMM', 'As. u. Eur'], ['WMM', 'As. u. Europ.'], ['WMM', 'Asien']], 'DHM^{Epigr. Denkm. (Ar., or aus Abess.)}': [['DHM', 'Epigr. Denkm.'], ['DHM', 'Epigr. Denkm. Ar.'], ['DHM', 'Epigr. Denkm. aus Abess.']],
  'Kit^{Gesch. (or Hist.)}': [['Kit', 'Gesch.'], ['Kit', 'Hist.']], 'We^{Heid. (or, Arab. Heidenthum)}': [['We', 'Heid.'], ['We', 'Arab. Heidenthum']], 'MV^{11 (10,9,8)}': [['MV', '11'], ['MV', '10'], ['MV', '9'], ['MV', '8']], 'RP^{2(1)}': [['RP', '2'], ['RP', '1']],
  'Bö^{§}, or Bö^{i, il}': [['Bö', '§'], ['Bö', 'i'], ['Bö', 'ii']], 'Bo^{Ä, or NÄ}': [['Bö', 'Ä'], ['Bö', 'NÄ']], 'Pietschm': [['Pietschm', null], ['Pietschm', 'Phön'], ['Pietschm', 'Phöniz.'], ['Pietschm', 'Gesch. Ph.']], 'Kohut-Memorial': [['Kohut-Memorial', null]],
  'Bloch^{(Gl.)}': [['Bloch', null], ['Bloch', 'Gl.']], 'Gerber^{(Verb. Denom.)}': [['Gerber', null], ['Gerber', 'Verb. Denom.']], 'Perles^{(Anal.)}': [['Perles', 'Anal.']], 'Kau^{Aram(aismen)(im AT)}': [['Kau', 'Aram'], ['Kau', 'Aramaismen'], ['Kau', 'Aramaismen im AT']],
  'BarHeb(r)': [['BarHeb', null], ['BarHebr', null]], 'We.^{Bl.Einl.}': [['We', 'Bl.Einl.']], 'Hal.': [['Hal', null], ['Hal.', null]], 'Fr.': [['Fr', null], ['Fr.', null]], 'GACooke': [['GACooke', null], ['GACooke', 'Inscr.']], 'Loft': [['Loft', null]] };
export function forms(head) {
  if (HAND[head]) return HAND[head]; const out = []; let base = null; const toks = [];
  for (const x of head.replace(/(?<! or|,) \^\{/gu, m => '\u0001').split(/(?:,? or |, )(?![^{}]*\})/u)) toks.push(x.replaceAll('\u0001', ' ^{').trim());
  for (const x of toks) { const m = x.match(/^([^^]*?) ?(?:\^\{([^}]*)\})?$/u); must(m, 'a form of the list is not read', head); if (m[1]) base = m[1]; must(base, 'a raised form with nothing before it', head);
    const sups = m[2] === undefined ? [null] : /^i, ii, iii$/u.test(m[2]) ? ['i', 'ii', 'iii'] : expand(m[2]); for (const b of expand(base)) for (const s of sups) if (!out.some(o => o[0] === b.trim() && o[1] === s)) out.push([b.trim(), s === null ? null : s.trim()]); }
  return out;
}
export const headOf = line => { const i = line.search(/ ?= ?| Id\., (?!\^)| - (?=Levy)/u); if (i < 0) return null; const m = line.slice(i).match(/^(?: ?= ?| - |\s)/u); return { head: line.slice(0, i).trim(), meaning: line.slice(i + m[0].length).trim(), sign: line.slice(i).trim()[0] === '=' ? '=' : line.slice(i).startsWith(' - ') ? '-' : null }; };
