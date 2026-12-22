// build-strongs-legend-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). Step 1 of the review «each dictionary by its own legend» for
// James Strong's Hebrew dictionary (1890), both served editions (M9 Open Scriptures, M14 Hebrew Wikisource). The front matter is quoted
// from read-from-the-page-v1.txt, read by eye from the drawn pages; the scan's own machine-read text is the second road: every word of the
// reading is looked for there and each one not found is listed. Each edition's own words on its format are quoted. Nothing is respelled.
// usage (cwd = this folder): node build-strongs-legend-v1.mjs <999 footsteps> <scan text layer, all pages>   writes legends/*.json and counts-v1.json
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const [FOOT, OCR] = process.argv.slice(2); must(FOOT && OCR && fs.existsSync(FOOT) && fs.existsSync(OCR), 'give the two paths');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const page = fs.readFileSync('read-from-the-page-v1.txt', 'utf8'), ocr = fs.readFileSync(OCR, 'utf8');
const CACHE = path.join(FOOT, 'ledgers/work/ldmprs/source-cache');
const xml = fs.readFileSync(path.join(CACHE, 'openscriptures-hebrewlexicon-2026-07-14/HebrewStrong.xml'), 'utf8');
const wikiFiles = [...Array(9).keys()].map(i => path.join(CACHE, `wikisource-strongs-2026-07-12/SRCEXP-0037-H${i}-strongs.wikitext.txt`));
const wiki = wikiFiles.map(f => fs.readFileSync(f, 'utf8')).join('\n');
// ---- the reading, by its sections
const sec = {}; const entries = []; let cur = null;
for (const l of page.split('\n')) { if (!l || l[0] === '#') continue;
  if (l[0] === '@') { const [k, a, b, ...rest] = l.slice(1).split(' '); if (k === 'entry' || k === 'part') { cur = { number: Number(a), pdf_page: Number(b), ...(k === 'part' ? { part: rest.join(' ') } : {}), as_read: '' }; entries.push(cur); } else { cur = sec[k] = { pdf_page: Number(a), lines: [] }; } continue; }
  if (cur.lines) cur.lines.push(l); else cur.as_read += l; }
must(['title', 'copyright', 'preface', 'plan', 'articulation', 'signs', 'abbreviations'].every(k => sec[k]?.lines.length) && sec.signs.lines.length === 6 && entries.length === 13, 'the sections of the reading');
const abbr = sec.abbreviations.lines.map(l => { const [a, note] = l.split(' | '); const i = a.indexOf(' = '); must(i > 0, 'an abbreviation line: ' + l); return { abbreviation: a.slice(0, i), meanings: a.slice(i + 3).split(', '), ...(note ? { note } : {}) }; });
// ---- the second road: each word of the reading looked for in the machine-read text of its page
const pages = ocr.split('\f'); const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/gu, '').replace(/æ/gu, 'ae').toLowerCase();
const words = s => plain(s).replace(/\*/gu, '').match(/[a-z]{2,}/gu) || [];
const joined = pages.map(p => { const t = plain(p); const s = new Set(t.match(/[a-z]{2,}/gu) || []); for (const m of t.matchAll(/([a-z]+)-\s+([a-z]+)/gu)) s.add(m[1] + m[2]); return s; });
const second = {}; for (const [k, s] of Object.entries(sec)) { const w = words(s.lines.map(l => l.split(' | ')[0]).join(' ')); const miss = [...new Set(w.filter(x => !joined[s.pdf_page - 1].has(x)))]; second[k] = { words: w.length, not_found_as_read_by_machine: miss.length, them: miss }; }
// ---- each abbreviation, counted as written: in the scan's text (a floor, since it is misread in places) and left unexpanded in each edition
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/gu, x => '\\' + x).replace(/ /gu, '\\s+');
const count = (t, a) => (t.match(new RegExp('(?<![A-Za-z.])' + esc(a) + '(?![A-Za-z])', 'gu')) || []).length;
const body = pages.slice(4).join('\n'), xt = xml.slice(xml.indexOf('<entry')).replace(/<[^>]+>/gu, ' ');
const wt = wiki.split(/^==\s*\d+\s*==\s*$/mu).slice(1).map(b => b.split('}}')[0]).join('\n');
for (const a of abbr) if (a.abbreviation !== 'te .') a.written_in = { the_scan_as_machine_read: count(body, a.abbreviation), M9: count(xt, a.abbreviation), M14: count(wt, a.abbreviation) };
const listed = new Set(abbr.map(a => a.abbreviation.toLowerCase())); const freq = t => { const o = {}; for (const m of t.matchAll(/(?<![A-Za-z.-])([a-z]{2,9}\.)(?=[;,)]|\s+[a-z(])/gu)) o[m[1]] = (o[m[1]] || 0) + 1; return o; };
const fo = freq(body), f9 = freq(xt), f14 = freq(wt); const notListed = Object.keys(fo).filter(k => fo[k] >= 5 && !listed.has(k)).sort((a, b) => fo[b] - fo[a] || (a < b ? -1 : 1)).map(k => ({ as_machine_read: k, the_scan: fo[k], M9: f9[k] || 0, M14: f14[k] || 0 }));
// ---- the editions' own words
const os = fs.readFileSync('../read/HebrewLexicon.pdf.text.txt', 'utf8').replace(/\r/gu, ''); const a0 = os.indexOf('Strong’s Hebrew Dictionary\nThe Hebrew Strong document'); must(a0 > 0, 'Open Scriptures\' Strong part');
const strongPart = os.slice(a0).split(/\nThe Lexical Index|\nLexical Index/u)[0].trim();
const scan = { file: 'M14-strongs-concise-dictionary-scan-named-by-wikisource.pdf', url: 'https://www.centralkentuckybiblestudents.org/STRONG-concise-dictionary-of-the-words-in-the-hebrew-Bible_text.pdf', bytes: 11963795, sha256: '84f7a660efa807f4fe89dd3f577f4d3026ab92b2d1168934bca34e5611e7b0f7', named_by: 'the Hebrew Wikisource edition\'s own index page', pdf_pages: 124, read: 'by eye from the drawn pages; the scan\'s machine-read text is the second road' };
const legend = (key, m, edition, credit) => ({ schema_version: 'SOURCE_LEGEND_V1', source_key: key, m_id: m, work: 'A Concise Dictionary of the Words in the Hebrew Bible, by James Strong (1890)',
  rule: 'each dictionary read by its own legend (the owner, 21 December 2026): every convention the dictionary states, quoted with where it says so',
  the_dictionary_itself: { source: scan, title_page: { ...sec.title, copyright: sec.copyright }, front_matter: { preface: sec.preface, plan_of_the_book: sec.plan, the_maqqeph: sec.articulation, signs: sec.signs, abbreviations: { pdf_page: sec.abbreviations.pdf_page, entries: abbr }, entries_read_by_eye: entries } }, the_edition: edition, credit });
const L9 = legend('openscriptures_strongs', 'M9', { who: 'Open Scriptures (David Troidl)', documentation: { file: 'HebrewLexicon.pdf', url: 'https://raw.githubusercontent.com/openscriptures/HebrewLexicon/21c9add13bc727d3a951361778e97e3ff7afd1ce/HebrewLexicon.pdf', sha256: '01be8237564515a372c2bb0a27726506bf9bc429706bce828aca18a6b59d6a7b', shipped_with: 'relay v235', its_strong_part_as_read: strongPart } },
  'Strong\'s Hebrew dictionary, as digitized by the Open Scriptures Hebrew Bible Project (github.com/openscriptures/HebrewLexicon, commit 21c9add), CC BY 4.0; the 1890 text is in the public domain');
const L14 = legend('wikisource_strongs_explicit_forms', 'M14', { who: 'Hebrew Wikisource', index_page: { url: 'https://he.wikisource.org/wiki/%D7%9E%D7%99%D7%9C%D7%95%D7%9F_%D7%94%D7%A7%D7%95%D7%A0%D7%A7%D7%95%D7%A8%D7%93%D7%A0%D7%A6%D7%99%D7%94_%D7%A9%D7%9C_%D7%A1%D7%98%D7%A8%D7%95%D7%A0%D7%92', says: 'במהדורה זאת שילבנו את הטקסט המקורי של המילון ביחד עם רשימה של כל הפסוקים בהם המילה מופיעה.', in_english: 'in this edition we joined the dictionary\'s original text with a list of all the verses in which the word occurs', of_its_signs: 'the index page states nothing about its signs' } },
  'Strong\'s Hebrew dictionary, as typed at Hebrew Wikisource, CC BY-SA; the 1890 text is in the public domain');
fs.mkdirSync('legends', { recursive: true }); for (const L of [L9, L14]) fs.writeFileSync(`legends/${L.source_key}.json`, JSON.stringify(L, null, 1) + '\n');
const counts = { reading: { abbreviations: abbr.length, signs: sec.signs.lines.length, plan_items: 6, entries_read_by_eye: entries.length }, second_road: second,
  listed_abbreviations_left_unexpanded: { M9: abbr.filter(a => a.written_in?.M9).map(a => [a.abbreviation, a.written_in.M9]), M14: abbr.filter(a => a.written_in?.M14).map(a => [a.abbreviation, a.written_in.M14]) },
  short_words_in_the_entries_that_the_list_does_not_hold: notListed };
fs.writeFileSync('counts-v1.json', JSON.stringify(counts, null, 1) + '\n'); console.log(JSON.stringify(counts));
