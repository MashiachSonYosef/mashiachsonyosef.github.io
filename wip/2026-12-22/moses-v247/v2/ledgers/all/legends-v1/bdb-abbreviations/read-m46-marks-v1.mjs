// read-m46-marks-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). The unabridged edition's own marks, carried onto the text of each row.
import fs from 'node:fs'; import { unref, must } from '../../moses-week-2026-12-20/v236/read-v236.mjs';
const OPEN = /^\s*(?:[IVX]+\.\s*)?([[(]?)<(bdbheb|bdbarc)>[^<]*<\/\2>([\])]?)(?:\s*<sub>[^<]*<\/sub>)?/u;
export const readBodies = csv => { const out = new Map();
  for (const l of fs.readFileSync(csv, 'utf8').normalize('NFC').split(/\r?\n/u)) { const c = l.split('\t'); if (!/^BDB\d+$/u.test(c[0])) continue;
    const m = c.slice(2).join('\t').match(/^\s*<h1>([\s\S]*?)<\/h1>\s*<div class="navigation">[\s\S]*?<\/div>([\s\S]*)$/u); must(m, 'a record does not open as the others do', c[0]);
    out.set(c[0], m[2].replace(/<\/?(?:p|div|hr|br|table|tr|td|ul|li)\b[^>]*>/gu, ' ').replace(/<sup>(?=[^<]*<ref\b)/gu, ' <sup>')); }
  return out; };
// the text as the row has it, with the places of the marks and of the raised parts
export const walk = html => { let t = '', sup = null, space = true; const marks = [], open = [], sups = [];
  for (const s of html.split(/(<[^>]*>)/u)) {
    if (s[0] === '<' && s.at(-1) === '>') { const k = s.match(/^<lookup[^>]*bdbabb[(]'([^']*)'[)]/u);
      if (k) open.push({ key: unref(k[1]), a: t.length }); else if (/^<lookup\b/u.test(s)) open.push(null);
      else if (/^<[/]lookup/u.test(s)) { const m = open.pop(); if (m) marks.push({ ...m, b: t.length }); }
      else if (/^<sup>/u.test(s)) sup = t.length; else if (/^<[/]sup>/u.test(s) && sup !== null) { sups.push({ a: sup, b: t.length }); sup = null; }
      continue; }
    for (const c of unref(s)) { if (/\s/u.test(c)) { if (!space) { t += ' '; space = true; } } else { t += c; space = false; } } }
  return { t: t.trimEnd(), marks, sups }; };
// a row is the whole body of its entry, or the body without the headword that opens it
export const align = (text, entries, bodies) => { for (const e of entries) { const b = bodies.get(e); if (!b) continue; const o = b.match(OPEN);
  for (const h of o ? [b, b.slice(o[0].length)] : [b]) { const w = walk(h); if (w.t === text) return w; } } return null; };
