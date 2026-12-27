// build-step-reader-v1.mjs: 27 December 2026 AD. Corpus lane (Moses). What STEP's reader shows, as rows, by RULE.md.
// usage: node build-step-reader-v1.mjs <chapter pages> <plain pages> <tags of the entry store, one a line> <TIPNR> <TBESH> <THOT.conf> <THOT.json> <out dir>. The program must be running on this computer, port 8989.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [PAGES, PLAIN, TAGS, TIPNR, TBESH, CONF, COPY, OUT] = process.argv.slice(2), sha = b => crypto.createHash('sha256').update(b).digest('hex');
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const SLUG = { Gen: 'genesis', Exod: 'exodus', Lev: 'leviticus', Num: 'numbers', Deut: 'deuteronomy', Josh: 'joshua', Judg: 'judges', '1Sam': 'i-samuel', '2Sam': 'ii-samuel', '1Kgs': 'i-kings', '2Kgs': 'ii-kings', Isa: 'isaiah', Jer: 'jeremiah', Ezek: 'ezekiel', Hos: 'hosea', Joel: 'joel', Amos: 'amos', Obad: 'obadiah', Jonah: 'jonah', Mic: 'micah', Nah: 'nahum', Hab: 'habakkuk', Zeph: 'zephaniah', Hag: 'haggai', Zech: 'zechariah', Mal: 'malachi', Ps: 'psalms', Prov: 'proverbs', Job: 'job', Song: 'song-of-songs', Ruth: 'ruth', Lam: 'lamentations', Eccl: 'ecclesiastes', Esth: 'esther', Dan: 'daniel', Ezra: 'ezra', Neh: 'nehemiah', '1Chr': 'i-chronicles', '2Chr': 'ii-chronicles' };
const tsv = (head, rows) => { for (const r of rows) for (const x of r) must(!/[\t\r\n]/.test(x), 'a tab or a line end in ' + JSON.stringify(r)); return [head, ...rows].map(r => r.join('\t') + '\n').join(''); };
fs.mkdirSync(path.join(OUT, 'words'), { recursive: true }); const put = (f, s) => fs.writeFileSync(path.join(OUT, f), s), F = { program: '26.9.3', books: {}, pieces: 0, verses: 0 };
// the words
const books = {}, used = new Map(); let shown = 0;
for (const f of fs.readdirSync(PAGES)) { const m = /^(\w+?)(?:\.(\d+))?\.html$/.exec(f); must(m && SLUG[m[1]], f); (books[m[1]] ??= []).push([+(m[2] ?? 1), f]); }
must(Object.keys(books).length === 39, 'books');
const PIECE = /^<span var='' morph='[^']*' strong='([^']*)' class='w '><span lang='hbo' class='text'>([^<]*)<\/span><span class='hbFont ancientVocab'>([^<]*)<\/span><span lang='en' class='strongs'>([^<]*)<\/span><\/span>/;
for (const [b, list] of Object.entries(books)) {
  const rows = []; let vs = 0;
  for (const [c, f] of list.sort((a, b) => a[0] - b[0])) {
    let h = fs.readFileSync(path.join(PAGES, f), 'utf8'); must(!/&[#a-zA-Z0-9]+;/.test(h), f + ': an entity');
    h = h.replace("<div tabindex='-1' class='passageContentHolder'>", '').replace(/<\/div>$/, '');
    for (const v of h.split("<span class='interlinear rtl'>").slice(1)) {
      const m = /^<span class='w verseStart'><a class='verseLink' name='([^']*)'><span class='text'><span class='smallHeaders interVerseNumbers verseNumber'>THOT (\w+) (\d+:\d+)<\/span><\/span><\/a><span class='text'><span class='smallHeaders strongs'>Orig Vocab<\/span><\/span><span class='text'><span class='smallHeaders strongs'>Eng Vocab<\/span><\/span><\/span>/.exec(v);
      must(m && m[1] === `${b}.${m[3].replace(':', '.')}` && m[2] === b && +m[3].split(':')[0] === c, f + ': ' + v.slice(0, 200)); let s = v.slice(m[0].length), n = 0; vs++;
      for (let w; (w = PIECE.exec(s)); s = s.slice(w[0].length)) { rows.push([SLUG[b], m[3], String(++n), w[1], w[2], w[3], w[4]]); used.set(w[1], (used.get(w[1]) ?? 0) + 1); if (w[4].startsWith('strong:')) shown++; }
      must(s.trim() === '</span>' && n, f + ' ' + m[3] + ': left over ' + s.slice(0, 200));
    }
  }
  put(`words/${SLUG[b]}.tsv`, tsv(['book', 'verse', 'n', 'strong', 'hebrew', 'vocab_hebrew', 'vocab_english'], rows)); F.books[SLUG[b]] = { verses: vs, pieces: rows.length }; F.pieces += rows.length; F.verses += vs;
}
// the notes of the plain page: the English verse number where it is another one, and Ketiv with Qere
const notes = []; let refs = 0;
for (const [b, list] of Object.entries(books)) for (const [c, f] of list) {
  const h = fs.readFileSync(path.join(PLAIN, f), 'utf8'), all = (h.match(/class='inlineNote'/g) ?? []).length; let k = 0; const at = {};
  for (const m of h.matchAll(/<a ref='([^']*)' xref='([^']*)' noteType='[^']*'>[^<]*<\/a><span class='inlineNote'><div><a class='sideNote' name='[^']*'><strong>[^<]*<\/strong><\/a>([^<]*)<\/div><\/span>/g)) {
    const [bk, ch, vs] = m[1].split('.'); must(bk === b && +ch === c && m[2].startsWith(m[1] + '!'), f + ' ' + m[2]); k++; const kind = /^English Ref=/.test(m[3]) ? 'english_ref' : /^For Ketiv /.test(m[3]) ? 'ketiv_qere' : ''; must(kind, f + ': ' + m[3]); if (kind === 'english_ref') refs++;
    at[vs] = (at[vs] ?? 0) + 1; notes.push([SLUG[b], `${ch}:${vs}`, String(at[vs]), kind, m[3]]);
  }
  must(k === all, `${f}: ${all} notes, ${k} read`);
}
put('notes-v1.tsv', tsv(['book', 'verse', 'n', 'kind', 'text'], notes)); Object.assign(F, { notes: notes.length, notes_english_ref: refs, notes_ketiv_qere: notes.length - refs });
// STEP's names file: the letters and digits of each record, under every number it holds
const bare = s => s.replace(/<[^>]*>/g, '').replace(/[^\p{L}\p{N}]+/gu, '').toLowerCase(), REC = new Map();
for (const r of fs.readFileSync(TIPNR, 'utf8').split('\n$')) { const t = bare(r); for (const s of new Set(r.match(/[HG]\d{4}[A-Za-z]?/g) ?? [])) REC.set(s, (REC.get(s) ?? '') + '|' + t); }
// the entries, as the program gives them
const tags = fs.readFileSync(TAGS, 'utf8').trim().split('\n').sort(), got = new Map(), OUTWORD = 'ONLINE_BIBLE_PERMISSION', UNFOUND = 'NOT_IN_STEPS_NAMES_FILE'; let at = 0;
await Promise.all(Array.from({ length: 8 }, async () => { while (at < tags.length) { const s = tags[at++], r = await fetch(`http://localhost:8989/rest/module/getInfo/THOT/Gen.1.1/${s}//en`), j = await r.json(); must(j.vocabInfos?.length === 1 && j.vocabInfos[0].strongNumber === s, s + ': ' + JSON.stringify(j).slice(0, 80)); got.set(s, j.vocabInfos[0]); } }));
const rows = [], rel = [], C = { entries: tags.length, whole_meaning_left_out: 0, no_meaning: 0, names: 0, name_paragraphs_kept: 0, name_paragraphs_left_out: 0, of_them_after_the_sign: 0, of_them_not_in_steps_names_file: 0, names_with_nothing_left_out: 0, short: 0, brief: 0, types: {} }, open = [];
for (const s of tags) {
  const v = got.get(s); let n = 0, out = 0, kept = 0; const add = (part, text, left = '') => rows.push([s, String(++n), part, text, left]);
  for (const [k, f] of [['hebrew', 'accentedUnicode'], ['transliteration', 'stepTransliteration'], ['gloss', 'stepGloss'], ['short', 'shortDef']]) if (v[f]) { add(k, v[f]); if (k === 'short') C.short++; }
  const type = v._step_Type, med = v.mediumDef ?? ''; C.types[type] = (C.types[type] ?? 0) + 1;
  if (!med.trim()) C.no_meaning++;
  else if (type === 'word' || type === 'verb') { add('meaning', '', OUTWORD); out++; C.whole_meaning_left_out++; }
  else { C.names++; for (const p of med.split(/<br>|(?=§)/i)) { const t = bare(p); if (!t) continue; if (!p.startsWith('§') && REC.get(s)?.includes(t)) { add('meaning', p.replace(/[\t\r\n]+$/, '')); kept++; C.name_paragraphs_kept++; } else { const own = p.startsWith('§'); add('meaning', '', own ? OUTWORD : UNFOUND); out++; C.name_paragraphs_left_out++; C[own ? 'of_them_after_the_sign' : 'of_them_not_in_steps_names_file']++; } } if (!out) C.names_with_nothing_left_out++; }
  if (v.briefDef) { add('brief', v.briefDef); C.brief++; } add('type', type);
  if (out) open.push([s, String(used.get(s) ?? 0), String(out), String(kept), v.shortDef ? 'yes' : 'no']);
  let k = 0; for (const r of v.relatedNos ?? []) rel.push([s, String(++k), 'related', r.strongNumber, r.gloss ?? '', r.stepTransliteration ?? '', r.matchingForm ?? '']);
  for (const d of JSON.parse(v._stepDetailLexicalTag || '[]')) rel.push([s, String(++k), 'table: ' + d[0], d[1], d[2] ?? '', d[5] ?? '', d[4] ?? '']);
}
put('entries-v1.tsv', tsv(['strong', 'n', 'part', 'text', 'left_out'], rows)); put('related-v1.tsv', tsv(['strong', 'n', 'list', 'to', 'gloss', 'transliteration', 'hebrew'], rel));
put('left-out-v1.tsv', tsv(['strong', 'times_in_the_39_books', 'paragraphs_left_out', 'paragraphs_kept', 'has_short'], open));
// what STEP says of its own text and entries
const legend = [], say = (source, lines) => { let n = 0; for (const l of lines) { const t = l.replace(/[\t\r]+$/, '').replace(/\t/g, ' '); if (t.trim()) legend.push([source, String(++n), t]); } };
say('THOT.conf in the program', new TextDecoder('windows-1252').decode(fs.readFileSync(CONF)).split('\n')); say('html/copyrights/THOT.json in the program', JSON.parse(fs.readFileSync(COPY, 'utf8').replace(/^﻿/, '')).toString().split('\n'));
say('the entry panel in the program, step.sidebar-26.9.3.js', ['based on abridged Brown-Driver-Briggs']);
const TB = fs.readFileSync(TBESH, 'utf8').replace(/^﻿/, '').split('\n'), tb = TB.findIndex(l => /^eStrong#\tdStrong\t/.test(l)), TI = fs.readFileSync(TIPNR, 'utf8').replace(/^﻿/, '').split('\n'), ti = TI.findIndex(l => /^\$=+PERSON/.test(l)); must(tb > 20 && ti > 20, 'the heads');
say('TBESH, its head, STEPBible-Data 5de0a47f', TB.slice(0, tb)); say('TIPNR, its head, STEPBible-Data 5de0a47f', TI.slice(0, ti)); put('legend-v1.tsv', tsv(['source', 'n', 'text'], legend));
const none = [...used.keys()].filter(t => !got.has(t)).sort();
Object.assign(F, { tags_in_the_text: used.size, tags_with_no_entry_of_their_own: Object.fromEntries(none.map(t => [t, used.get(t)])), english_line_is_a_bare_tag: shown, ...C, entry_rows: rows.length, related_rows: rel.length, legend_rows: legend.length, pieces_whose_entry_has_a_left_out_part: open.reduce((a, r) => a + +r[1], 0) });
const files = []; for (const d of ['', 'words/']) for (const f of fs.readdirSync(path.join(OUT, d)).sort()) if (f.endsWith('.tsv')) { const b = fs.readFileSync(path.join(OUT, d, f)); files.push({ file: d + f, bytes: b.length, sha256: sha(b) }); }
put('figures-v1.json', JSON.stringify({ ...F, files }, null, 1) + '\n'); console.log({ ...F, books: 39 });
