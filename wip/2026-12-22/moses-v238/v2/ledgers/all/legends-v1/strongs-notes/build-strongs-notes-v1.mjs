// build-strongs-notes-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). The rule is RULE.md. Reads the two editions' files, writes strongs-notes-v1.json.
// usage (cwd = this folder): node build-strongs-notes-v1.mjs <999 footsteps> <scan text layer, all pages>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [FOOT, OCR] = process.argv.slice(2); const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const CACHE = path.join(FOOT, 'ledgers/work/ldmprs/source-cache'); const n = (t, re) => (t.match(re) || []).length;
const legend = JSON.parse(fs.readFileSync('../strongs/legends/openscriptures_strongs.json', 'utf8')).the_dictionary_itself.front_matter.signs;
const sign = legend.lines.find(l => l.startsWith('+ ')); must(sign, "Strong's words for +");
const xml = fs.readFileSync(path.join(CACHE, 'openscriptures-hebrewlexicon-2026-07-14/HebrewStrong.xml'), 'utf8'); const A = new Map();
for (const m of xml.matchAll(/<entry id="(H\d+)">([\s\S]*?)<\/entry>/gu)) { const u = m[2].match(/<usage>([\s\S]*?)<\/usage>/u); A.set(m[1], u ? u[1].replace(/<[^>]+>/gu, '').replace(/&amp;/gu, '&') : ''); }
const W = new Map();
for (let i = 0; i < 9; i++) { const p = fs.readFileSync(path.join(CACHE, `wikisource-strongs-2026-07-12/SRCEXP-0037-H${i}-strongs.wikitext.txt`), 'utf8').split(/^==\s*(\d+)\s*==\s*$/mu);
  for (let k = 1; k < p.length; k += 2) { const b = p[k + 1], s = b.indexOf('{{ltr|1='); if (s < 0) { W.set('H' + p[k], ''); continue; }
    const stop = b.indexOf('\n\n', s) < 0 ? b.length : b.indexOf('\n\n', s), e = b.lastIndexOf('}}', stop), t = b.slice(s + 8, e > s ? e : stop).trim(), h = t.indexOf("'''", 3);
    W.set('H' + p[k], (h < 0 ? t : t.slice(h + 3)).replace(/^\s*:\s*/u, '')); } }
must(A.size === 8674 && W.size === 8674, 'both files hold 8,674 entries');
const LINK = /\[\[[^\]|]*#(\d+)\|([^\]]*)\]\]/gu; const seen = t => t.replace(LINK, '$2'), links = t => [...t.matchAll(LINK)].map(m => ({ word: m[2], number: 'H' + m[1] }));
const listOf = t => { const j = t.lastIndexOf(': '); if (j >= 0) return t.slice(j + 2); const d = [...t.matchAll(/[:;] ?--?(?=[^ -])/gu)].pop(); return d ? t.slice(d.index + d[0].length) : ''; };
// letters only, so that the two editions' spaces, brackets and signs do not matter; × is X in M14
const letters = s => s.replace(/(?<=^|[\s(,;:])[X×](?=\s)/gu, ' ').toLowerCase().replace(/[^a-z]/gu, '');
const place = (list9, before) => { const want = letters(before); let k = 0; if (!letters(list9).startsWith(want)) return null;
  for (let i = 0; i < list9.length; i++) { if (letters(list9.slice(0, i)).length === want.length && /[a-z]/iu.test(list9[i]) && letters(list9.slice(0, i + 1)).length === want.length + 1) { k = i; break; } if (i === list9.length - 1) return null; }
  return k; };
const out = {}; let signs = 0, placed = 0, partly = 0; const unplaced = [], byGap = [];
for (const id of A.keys()) { const l = listOf(W.get(id)), u = A.get(id), a = n(l, /\+/gu), b = n(u, /\+/gu); if (!a || a <= b || !u) continue; signs += a; if (b) partly++;
  const at = []; let why = null; for (const m of l.matchAll(/\+/gu)) { const x = place(u, l.slice(0, m.index).replace(LINK, ' ')); if (x === null) { why = 'the letters before a + differ between the two editions'; break; } at.push(x); }
  // where a spelling differs: M9 left a wide space for every sign, as many as M14 has, and the word after each opens alike
  if (why) { const gaps = [...u.matchAll(/ {2,}(?=[a-z])/giu)].map(m => m.index + m[0].length), next = [...l.matchAll(/\+\s*([a-z]{2,3})/giu)].map(m => m[1]);
    const alike = i => next[i] && u.startsWith(next[i], gaps[i]);
    if (gaps.length === a && gaps.every((g, i) => alike(i))) { at.length = 0; at.push(...gaps); why = null; byGap.push(id); } }
  if (why) unplaced.push(id); else placed += at.length;
  const li = links(l); out[id] = { plus: { for: ['M9'], open_scriptures_list: u, strongs_list: seen(l), quoted_from: 'Hebrew Wikisource (M14)', ...(li.length ? { links: li } : {}), plus_at: why ? null : at, ...(why ? { why_no_places: why } : {}), ...(b ? { plus_signs_open_scriptures_kept: b } : {}) } }; }
// the three definitions
for (const id of ['H1942', 'H6465']) { const t = W.get(id), d = t.slice(0, t.lastIndexOf(': ')); (out[id] ||= {}).definition = { for: ['M9'], strongs_definition: seen(d), quoted_from: 'Hebrew Wikisource (M14)', links: links(d) }; }
const scan = fs.readFileSync(OCR, 'utf8').replace(/\s+/gu, ' '), q = 'bondsman (by handclasping)'; must(n(scan, /bondsman \(by handclasping\)/gu) === 1, 'the print at H8628');
(out.H8628 ||= {}).definition = { for: ['M9', 'M14'], strongs_definition: q, part: 'the end of the definition; both editions lack the opening bracket', quoted_from: "the print's scan, as machine-read" };
const entries = Object.fromEntries(Object.keys(out).sort((a, b) => a.slice(1) - b.slice(1)).map(k => [k, out[k]]));
const doc = { schema_version: 'STRONGS_NOTES_V1', rule: 'RULE.md', key: "Strong's number, H and the number, no zeros in front", what_the_sign_means: { strong_says: sign, page_of_the_scan: legend.pdf_page }, note: "Each edition's own bytes stay as published; these are quotations to stand beside them.",
  counts: { entries: Object.keys(entries).length, with_plus: Object.values(entries).filter(e => e.plus).length, of_them_open_scriptures_kept_some: partly, plus_signs: signs, places_given: placed, places_found_by_the_wide_spaces: byGap, no_places: unplaced, with_definition: Object.keys(entries).filter(k => entries[k].definition) }, entries };
const s = JSON.stringify(doc, null, 1) + '\n'; fs.writeFileSync('strongs-notes-v1.json', s); console.log(JSON.stringify(doc.counts), crypto.createHash('sha256').update(s).digest('hex'));
