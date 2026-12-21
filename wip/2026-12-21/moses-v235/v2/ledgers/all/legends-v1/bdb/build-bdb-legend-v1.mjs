// build-bdb-legend-v1.mjs — 21 December 2026 AD. Corpus lane (Moses). Step 1 of the review «each dictionary by its own legend» for
// Brown-Driver-Briggs (1906), both served editions (M5 Open Scriptures, M46 unabridged): BDB's own front matter (title page, preface,
// abbreviations, signs, note), quoted line by line as the archive.org machine-read text has it, each with its line there; each
// edition's own description of its format, quoted. Every abbreviation is counted in both editions' texts, so a machine misreading
// shows (an abbreviation as read that neither edition ever writes); nothing is respelled.
// usage (cwd = this folder): node build-bdb-legend-v1.mjs <999 footsteps>   writes legends/*.json and counts-v1.json
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const FOOT = process.argv[2]; must(FOOT && fs.existsSync(FOOT), 'give the 999 footsteps folder');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const SRC = '../sources', DJVU = path.join(SRC, 'archive-org-hebrewenglishlex00browuoft/hebrewenglishlex00browuoft_djvu.txt');
const OSDOC = '../read/HebrewLexicon.pdf.text.txt';
const CACHE = path.join(FOOT, 'ledgers/work/ldmprs/source-cache');
const M5X = path.join(CACHE, 'openscriptures-hebrewlexicon-2026-07-14/BrownDriverBriggs.xml'), M46C = path.join(CACHE, 'unabridged-bdb-2026-07-14/unabridged-BDB-Hebrew-lexicon.csv'), M46R = path.join(CACHE, 'unabridged-bdb-2026-07-14/README.md');
const djvuB = fs.readFileSync(DJVU); must(sha(djvuB) === '4e401da3433760813a6538cb1408ccae39d3fbd83fa6a2d19846cecd22656b95', 'the archive.org text is the one acquired');
const L = djvuB.toString('utf8').split('\n'); const at = i => L[i - 1];
const find = (re, from = 1) => { for (let i = from; i <= L.length; i++) if (re.test(at(i))) return i; return 0; };
// ---- the bounds, each found by the text's own words
const titleFrom = find(/^HEBREW {2}AND {2}ENGLISH {2}LEXICON/u), prefFrom = find(/^P.EFACE\s*$/u, titleFrom), prefTo = find(/^March, {2}1906\./u, prefFrom);
const abbrFrom = find(/^ABBREVIATIONS\s*$/u, prefTo), signsFrom = find(/^< {2}over {2}a {2}letter/u, abbrFrom), noteFrom = find(/^Note\. {2}Scripture/u, signsFrom);
let noteTo = noteFrom; while (at(noteTo + 1) && at(noteTo + 1).trim()) noteTo++;
must(titleFrom && prefFrom && prefTo && abbrFrom && signsFrom && noteFrom && titleFrom < prefFrom && prefTo < abbrFrom && abbrFrom < signsFrom && signsFrom < noteFrom, 'the front matter bounds');
const lines = (a, b) => { const o = []; for (let i = a; i <= b; i++) o.push({ line: i, text: at(i) }); return o; };
// ---- blocks: one entry of the list per run of non-blank lines; page heads (ABBREVIATIONS, a page numeral) are named apart
const PAGEHEAD = /^(ABBREVIATIONS|[xvilz]{1,5}|[xvilz]{1,5} +ABBREVIATIONS|ABBREVIATIONS +[xvilz]{1,5})\s*$/iu;
const blocks = (a, b) => { const out = []; let cur = null;
  for (let i = a; i <= b; i++) { const t = at(i);
    if (!t.trim()) { if (cur) { out.push(cur); cur = null; } continue; }
    if (PAGEHEAD.test(t.trim())) { if (cur) { out.push(cur); cur = null; } out.push({ page_head: true, lines: [i, i], as_read: t }); continue; }
    if (!cur) cur = { lines: [i, i], as_read: t }; else { cur.lines[1] = i; cur.as_read += '\n' + t; } }
  if (cur) out.push(cur); return out; };
const SEP = /^(.+?)\s+(=|—|--|-|■|m|"-)\s*(.+)$|^(.+?)(=|—)(.+)$|^(\S+?)-([A-Z].+)$/su;
const parse = b => { const flat = b.as_read.replace(/\s+/gu, ' ').trim(); const m = flat.match(SEP);
  if (!m) return { abbreviation: null, meaning: null, separator_as_read: null };
  const [abbr, sep, mean] = m[1] ? [m[1], m[2], m[3]] : m[4] ? [m[4], m[5], m[6]] : [m[7], '-', m[8]];
  return { abbreviation: abbr.trim(), meaning: mean.trim(), separator_as_read: sep }; };
// ---- the editions' texts, to count each abbreviation in
const m5 = fs.readFileSync(M5X, 'utf8').replace(/<[^>]+>/gu, ' '), m46 = fs.readFileSync(M46C, 'utf8').replace(/<[^>]+>/gu, ' ');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/gu, x => '\\' + x);
const count = (txt, a) => { if (!a || a.length > 40) return null; const re = new RegExp('(^|[\\s(\\[;,])' + esc(a) + '(?=$|[\\s)\\];,.:])', 'gu'); return (txt.match(re) || []).length; };
const abbr = blocks(abbrFrom, signsFrom - 1).map(b => b.page_head ? b : { ...b, ...parse(b) }).map(b => b.page_head ? b : { ...b, found_in: { M5: count(m5, b.abbreviation), M46: count(m46, b.abbreviation) } });
const entries = abbr.filter(b => !b.page_head);
const doubt = entries.filter(b => b.found_in.M5 === 0 && b.found_in.M46 === 0);
const signs = blocks(signsFrom, noteFrom - 1);
// ---- the editions' own words on their format
const os = fs.readFileSync(OSDOC, 'utf8').split('\n'); const osAt = re => os.findIndex(l => re.test(l));
const osBdbFrom = osAt(/^Section\s*$/u), osBdbTo = osAt(/^The following table contai/u);
must(osBdbFrom > 0 && osBdbTo > osBdbFrom, 'the Open Scriptures documentation\'s BDB part');
const osQuote = os.slice(osBdbFrom, osBdbTo + 1).join('\n');
const readme = fs.readFileSync(M46R, 'utf8');
const work = { title_page_as_read: lines(titleFrom, prefFrom - 1).filter(x => x.text.trim()),
  says: 'the archive.org text of the University of Toronto copy (item hebrewenglishlex00browuoft): its title page reads, as machine-read, «IMPRESSION OP 1939» and «FIBST EDITION 1906»: the 1939 impression of the first edition, 1906 (Oxford, Clarendon Press)' };
const front = { preface: { lines: [prefFrom, prefTo], as_read: lines(prefFrom, prefTo) }, abbreviations: { lines: [abbrFrom, signsFrom - 1], entries: abbr }, signs: { lines: [signsFrom, noteFrom - 1], entries: signs }, note: { lines: [noteFrom, noteTo], as_read: lines(noteFrom, noteTo).map(x => x.text).join('\n') } };
const source = { file: 'hebrewenglishlex00browuoft_djvu.txt', url: 'https://archive.org/download/hebrewenglishlex00browuoft/hebrewenglishlex00browuoft_djvu.txt', bytes: djvuB.length, sha256: sha(djvuB), read: 'machine-read text (OCR) of page images; not proofread; quoted as read, never respelled' };
const legend = (key, m, edition) => ({ schema_version: 'SOURCE_LEGEND_V1', source_key: key, m_id: m, work: 'A Hebrew and English Lexicon of the Old Testament, by Francis Brown, with S. R. Driver and Charles A. Briggs (Oxford, 1906)',
  rule: 'each dictionary read by its own legend (the owner, 21 December 2026): every convention the dictionary states, quoted with where it says so', the_dictionary_itself: { source, title_page: work, front_matter: front }, the_edition: edition,
  credit: m === 'M5' ? 'Brown-Driver-Briggs Hebrew Lexicon, as digitized by Open Scriptures (github.com/openscriptures/HebrewLexicon, commit 21c9add), CC BY 4.0; the 1906 text is in the public domain' : 'The Brown-Driver-Briggs Hebrew and English Lexicon, unabridged, formatted by Eliran Wong (github.com/eliranwong/unabridged-BDB-Hebrew-lexicon, commit 6e8326c); a public domain document' });
const M5L = legend('openscriptures_bdb_1906', 'M5', { who: 'Open Scriptures (David Troidl)', documentation: { file: 'HebrewLexicon.pdf', url: 'https://raw.githubusercontent.com/openscriptures/HebrewLexicon/21c9add13bc727d3a951361778e97e3ff7afd1ce/HebrewLexicon.pdf', sha256: '01be8237564515a372c2bb0a27726506bf9bc429706bce828aca18a6b59d6a7b', read: 'its text decoded through its fonts\' own ToUnicode maps (read/pdf-text-v1.py)', the_bdb_part_as_read: osQuote },
  schema: { file: 'BdbSchema.xsd', sha256: '1ab135774b937572c7216b65404669dd0b7ec2cc465e7f2fc6da8e8593e56a7d', says: 'the element names and their nesting only; it states no meaning' } });
const rd = readme.split('\n'); const M46L = legend('unabridged_bdb_1906', 'M46', { who: 'Eliran Wong', readme: { file: 'README.md', sha256: sha(Buffer.from(readme)), as_read: rd.filter(l => /License|css used|maintains|original orders|Known issues|book abbreviations/u.test(l)).join('\n') } });
fs.mkdirSync('legends', { recursive: true });
for (const [n, o] of [['openscriptures_bdb_1906.json', M5L], ['unabridged_bdb_1906.json', M46L]]) fs.writeFileSync(path.join('legends', n), JSON.stringify(o, null, 1) + '\n');
const counts = { bounds: { title_from: titleFrom, preface: [prefFrom, prefTo], abbreviations: [abbrFrom, signsFrom - 1], signs: [signsFrom, noteFrom - 1], note: [noteFrom, noteTo] },
  abbreviation_entries: entries.length, page_heads: abbr.length - entries.length, unparsed: entries.filter(b => !b.abbreviation).length, signs: signs.filter(b => !b.page_head).length,
  as_read_but_written_by_neither_edition: doubt.length, of_them_first_20: doubt.slice(0, 20).map(b => b.abbreviation) };
fs.writeFileSync('counts-v1.json', JSON.stringify(counts, null, 1) + '\n'); console.log(JSON.stringify(counts));
