// build-berean-v1.mjs: 28 December 2026 AD. Corpus lane (Moses). A row for each Hebrew word of the Berean tables, by RULE.md.
// usage: node build-berean-v1.mjs <bsb_tables.tsv> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [TAB, OUT] = process.argv.slice(2), sha = s => crypto.createHash('sha256').update(s).digest('hex'), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const SLUG = { Genesis: 'genesis', Exodus: 'exodus', Leviticus: 'leviticus', Numbers: 'numbers', Deuteronomy: 'deuteronomy', Joshua: 'joshua', Judges: 'judges', Ruth: 'ruth', '1 Samuel': 'i-samuel', '2 Samuel': 'ii-samuel', '1 Kings': 'i-kings', '2 Kings': 'ii-kings', '1 Chronicles': 'i-chronicles', '2 Chronicles': 'ii-chronicles', Ezra: 'ezra', Nehemiah: 'nehemiah', Esther: 'esther', Job: 'job', Psalm: 'psalms', Proverbs: 'proverbs', Ecclesiastes: 'ecclesiastes', 'Song of Solomon': 'song-of-songs', Isaiah: 'isaiah', Jeremiah: 'jeremiah', Lamentations: 'lamentations', Ezekiel: 'ezekiel', Daniel: 'daniel', Hosea: 'hosea', Joel: 'joel', Amos: 'amos', Obadiah: 'obadiah', Jonah: 'jonah', Micah: 'micah', Nahum: 'nahum', Habakkuk: 'habakkuk', Zephaniah: 'zephaniah', Haggai: 'haggai', Zechariah: 'zechariah', Malachi: 'malachi' };
let t = fs.readFileSync(TAB, 'utf8'); if (t[0] === '﻿') t = t.slice(1); const L = t.split('\r\n'); must(L.at(-1) === '', 'the last line'); L.pop();
const H = L.shift().split('\t'); must(H.length === 23 && H[0] === 'Heb Sort' && H[2] === 'BSB Sort' && H[3] === 'Verse' && H[4] === 'Language' && H[10] === 'Str Heb' && H[12] === 'VerseId' && H[18] === ' BSB version ', 'the head');
const kind = e => e === '' ? 'empty' : e.trim() === '-' ? 'dash' : e.trim() === 'vvv' ? 'vvv' : 'text';
const rows = [], other = [], C = {}, B = {}; let ref = null;
for (const l of L) {
  const r = l.split('\t'); must(r.length === 23, 'a row of ' + r.length); if (r[12]) ref = r[12];
  if (r[4] !== 'Hebrew' && r[4] !== 'Aramaic') { C['rows not hebrew: ' + r[4]] = (C['rows not hebrew: ' + r[4]] ?? 0) + 1; continue; }
  const m = /^(.+) (\d+):(\d+)$/.exec(ref); must(m && SLUG[m[1]], 'a verse ' + ref); const b = (B[SLUG[m[1]]] ??= { words: 0, verses: new Set(), slots: 0, english: {} });
  if (!r[5]) { if (r.some((x, i) => i > 4 && x)) other.push([SLUG[m[1]], `${m[2]}:${m[3]}`, ...r]); else b.slots++; continue; }
  for (const x of r) must(!/[\r\n]/.test(x), 'a line end');
  const k = kind(r[18]); b.words++; b.verses.add(ref); b.english[k] = (b.english[k] ?? 0) + 1;
  rows.push([SLUG[m[1]], `${m[2]}:${m[3]}`, r[3], r[0], r[2], r[4], r[5], r[10], r[17], r[18], r[19], r[20], sha(r[18]), k]);
}
must(Object.keys(B).length === 39, 'books ' + Object.keys(B).length);
fs.mkdirSync(OUT, { recursive: true }); const put = (f, s) => fs.writeFileSync(path.join(OUT, f), s), tsv = (h, R) => [h, ...R].map(r => r.join('\t') + '\n').join('');
put('words-v1.tsv', tsv(['book', 'verse', 'verse_id', 'heb_sort', 'bsb_sort', 'language', 'hebrew', 'strong', 'begq', 'english', 'pnc', 'endq', 'english_sha256', 'english_kind'], rows));
put('rows-without-hebrew-v1.tsv', tsv(['book', 'verse', ...H], other));
const books = Object.fromEntries(Object.entries(B).map(([k, v]) => [k, { words: v.words, verses_with_words: v.verses.size, empty_slots: v.slots, english: v.english }]));
const sum = k => Object.values(books).reduce((a, b) => a + b[k], 0), F = { words: rows.length, verses_with_words: sum('verses_with_words'), empty_slots: sum('empty_slots'), rows_without_hebrew: other.length, english: {}, ...C, books };
for (const b of Object.values(books)) for (const [k, n] of Object.entries(b.english)) F.english[k] = (F.english[k] ?? 0) + n;
F.files = ['words-v1.tsv', 'rows-without-hebrew-v1.tsv'].map(f => { const x = fs.readFileSync(path.join(OUT, f)); return { file: f, bytes: x.length, sha256: sha(x) }; });
put('figures-v1.json', JSON.stringify(F, null, 1) + '\n'); console.log({ ...F, books: Object.keys(books).length });
