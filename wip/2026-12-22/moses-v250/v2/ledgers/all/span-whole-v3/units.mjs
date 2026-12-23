// units.mjs: 22 December 2026 AD. Corpus lane (Moses). Every entry of the dictionaries that are made of entries, with its headword and its units, each unit with the text, label, year and facts that v246 gives a row.
import fs from 'node:fs'; import path from 'node:path';
import { must, readM5, readM46, kindM5, kindM46, readStrong } from '../../../moses-week-2026-12-20/v236/read-v236.mjs'; import { jl, fold, letters, numbers, byNum, NOYEAR } from '../../shelf.mjs'; import { TEXT, DEF, LIST, readWiki, splitWiki } from '../../wiki.mjs';
const WHOLE = 'the entry, whole', KJ = 'King James usage list (<usage>), not a definition', MEAN = 'meaning (<meaning>), whole', bare = s => s.replace(/\s+/gu, ''), uni = a => [...new Set(a)], AP = String.fromCharCode(39);
const BOOKS = 'Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Songs,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi'.split(',');
const place = c => `${BOOKS[+c.slice(0, 3) - 1]} ${+c.slice(3, 6)}:${+c.slice(6, 9)}`;
const ubsPlain = s => s.replace(/&lt;/gu, '<').replace(/&gt;/gu, '>').replace(/\{S:(\d+)\}/gu, (_, c) => place(c)).replace(/‎/gu, '').replace(/\{[LA]:([^<}]*)(?:<[^}]*)?\}/gu, '$1').replace(/\{N:[^}]*\}/gu, '').replace(/\s+/gu, ' ').trim();
const plain = s => fold(s.replace(/<[^>]*>/g, '')).replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, AP), inside = (t, tag) => [...t.matchAll(new RegExp(`<${tag}(?: [^>]*)?>([^]*?)</${tag}>`, 'g'))].map(m => plain(m[1])), attr = (t, a) => (t.match(new RegExp(` ${a}="([^"]*)"`)) || [])[1];
const say = s => s.own.join('; '), line = s => fold(s.glosses).replace(/;$/u, '').trim();

export const ORDER = ['M5', 'M7', 'M9', 'M14', 'M18', 'M19', 'M33', 'M45', 'M46'], YEAR = { M5: '1906', M9: '1890', M14: '1890', M18: '2023', M19: NOYEAR, M33: NOYEAR, M45: NOYEAR, M46: '1906' };
export function readEntries(SRC, LEG) {
  const ENT = Object.fromEntries(ORDER.map(m => [m, []])), O = path.join(SRC, 'openscriptures-hebrewlexicon-2026-07-14'), file = f => fs.readFileSync(f, 'utf8').normalize('NFC');
  const put = (m, id, word, units) => ENT[m].push({ id, word: (word || '').trim(), units: units.filter(u => u.text).map(u => ({ m, word: (word || '').trim(), label: null, year: YEAR[m], ...u })) });
  const strongXml = readStrong(path.join(O, 'HebrewStrong.xml')), N = JSON.parse(fs.readFileSync(path.join(LEG, 'stage-v238/v2/ledgers/all/legends-v1/strongs-notes/strongs-notes-v1.json'), 'utf8')).entries, isName = n => strongXml.get(n)?.kind === 'name';
  const defined = (n, m) => { const d = N[n]?.definition; return d?.for.includes(m) ? { ...(d.links ? { links: d.links } : {}), ...(d.part ? { part: d.part } : {}), quoted_from: d.quoted_from, text: d.strongs_definition } : undefined; };
  // Strong
  for (const m of file(path.join(O, 'HebrewStrong.xml')).matchAll(/<entry\b[^>]*\bid="(H\d+)"[^>]*>([\s\S]*?)<\/entry>/gu)) {
    const n = m[1], [, mean, list] = strongXml.get(n).units, p = N[n]?.plus, w = plain(m[2].match(/<w\b[^>]*>([\s\S]*?)<\/w>/u)?.[1] ?? '');
    put('M9', n, w, [{ u: n, text: mean, label: MEAN, name: isName(n), n: [n], def: defined(n, 'M9') }, { u: n + ' King James', text: list, label: KJ, name: isName(n), n: [n], ...(p?.for.includes('M9') && bare(list) === bare(p.open_scriptures_list) ? { plus: { plus_at: p.plus_at, quoted_from: p.quoted_from, strongs_list: p.strongs_list } } : {}) }]);
  }
  for (const [n, e] of readWiki(path.join(SRC, 'wikisource-strongs-2026-07-12'))) {
    if (!e.text) continue; const c = splitWiki(e.text), o = { whole: e.text, name: isName(n), n: [n] };
    put('M14', n, e.word, [{ u: n, text: c.def, label: c.list ? DEF : TEXT, ...o, def: defined(n, 'M14') }, { u: n + ' King James', text: c.list, label: LIST, ...o }]);
  }
  // BDB
  const index = file(path.join(O, 'LexicalIndex.xml')), joined = new Map(), idx = [], bdbName = new Map();
  for (const t of index.split('<entry id="').slice(1)) {
    const e = { id: t.slice(0, t.indexOf('"')), word: inside(t, 'w')[0] ?? '', def: inside(t, 'def')[0] ?? '', name: inside(t, 'pos')[0] === 'Np', n: attr(t, 'strong'), b: attr(t, 'bdb') }; idx.push(e);
    if (e.b && /^\d+/.test(e.n || '')) (joined.get(e.b) || joined.set(e.b, []).get(e.b)).push('H' + parseInt(e.n, 10));
  }
  const bfile = file(path.join(O, 'BrownDriverBriggs.xml')), m5 = readM5(path.join(O, 'BrownDriverBriggs.xml'));
  for (const m of bfile.matchAll(/<entry\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/entry>/gu)) {
    const e = m5.get(m[1]), h = m[2].match(/<w\b[^>]*>([^<]*)<\/w>/u); bdbName.set(m[1], kindM5(e.pos) === 'name');
    put('M5', m[1], h?.[1], [{ u: m[1], text: e.text, label: WHOLE, name: kindM5(e.pos) === 'name', people: kindM5(e.pos) === 'people', n: numbers(joined.get(m[1]) || []), b: [m[1]], opening: e.opening }]);
  }
  const csv = path.join(SRC, 'unabridged-bdb-2026-07-14/unabridged-BDB-Hebrew-lexicon.csv'), m46 = readM46(csv);
  for (const l of file(csv).split('\n')) {
    const id = l.slice(0, l.indexOf('\t')), e = m46.get(id), h = l.match(/<(bdbheb|bdbarc)>([^<]*)<[/]/u);
    if (e) put('M46', id, h?.[2], [{ u: id, text: e.text, label: WHOLE, name: kindM46(e.pos) === 'name', people: kindM46(e.pos) === 'people', n: [...e.numbers].sort(byNum), opening: e.opening }]);
  }
  // UBS
  for (const e of jl(path.join(LEG, 'stage-v239/v2/ledgers/all/legends-v1/ubs/ubs-meanings-v0.9.2.jsonl.gz')))
    put('M18', e.lemma + ' ' + (e.meanings[0]?.id ?? ''), e.lemma, e.meanings.map(m => ({ u: m.id, text: m.def ? ubsPlain(m.def).replace(/^= ?/u, '') : ubsPlain(m.gloss_line), name: m.part_of_speech === 'name', n: numbers(e.strong.filter(s => /^[HA]/u.test(s)).map(s => 'H' + parseInt(s.slice(1), 10))), ubs: [m.id, m.glosses] })));
  // unfoldingWord
  for (const e of jl(path.join(LEG, 'stage-v240/v2/ledgers/all/legends-v1/uhal/uhal-senses-v1.jsonl.gz')))
    put('M7', e.n, e.word, e.senses.map(s => ({ u: e.n + '.' + s.sense, text: say(s), year: e.bdb ? '1906' : NOYEAR, name: !!bdbName.get(e.bdb), n: [e.n], sense: s.sense, whose: e.bdb ? 'BDB' : 'unfoldingWord', stem: s.heading, glosses: line(s), bdb_word: e.another_word ? e.bdb_word : undefined })));
  // STEP's lexicon: the lines of the July file
  const lex = (d, f) => { const D = path.join(SRC, d, 'Lexicons'); for (const n of fs.readdirSync(D).filter(n => /^TBESH/u.test(n)).sort()) fs.readFileSync(path.join(D, n), 'utf8').split('\n').forEach((l, i) => { if (/^H\d+[A-Za-z]?\t/u.test(l)) f(l.replace(/\r$/u, '').split('\t'), i + 1); }); };
  const pin = new Set(), step = {}, dOf = e => e[1].match(/^(H\d+[A-Za-z]?) =/u)?.[1], id = e => [dOf(e), letters(e[3]), fold(e[6])].join('\t');
  lex('stepbible-data-5de0a47f-2026-11-27', e => { if (fold(e[6])) { pin.add(id(e)); (step[+e[0].match(/\d+/)[0]] ??= []).push(fold(e[6])); } });
  lex('stepbible-data-2026-07-14', (e, i) => { const d = dOf(e); put('M19', 'line:' + i, e[3], [{ u: 'line:' + i, text: fold(e[6]), name: /^N:N-.*-[PL]$/u.test(e[5].trim()), n: d ? ['H' + parseInt(d.slice(1), 10)] : [], t: /[A-Za-z]$/u.test(d || '') ? ['H' + d.slice(1).replace(/^0+/u, '')] : [], senses: d ? [d] : [], pinned: pin.has(id(e)) }]); });
  // the lexical index and biblicaltools
  const strong = {}, bdb = {}, byNumber = {}; for (const m of file(path.join(O, 'HebrewStrong.xml')).matchAll(/<entry id="H(\d+)">([^]*?)<\/entry>/g)) strong[m[1]] = { usage: inside(m[2], 'usage').join(' '), all: plain(m[2]) };
  for (const t of bfile.split(/<entry (?=[^>]*id=")/).slice(1)) bdb[t.match(/id="([^"]+)"/)[1]] = inside(t.split('</entry>')[0], 'def');
  const TAIL = /\.? *(?:Compare(?: also)?|See(?: also)?)$/, same = s => s.replace(/ /g, '');
  for (const e of idx) {
    const s = strong[e.n]; e.whose = [...((bdb[e.b] || []).includes(e.def) ? ['BDB'] : []), ...(e.def && s && ((s.usage.startsWith(e.def) && !/[a-z]/.test(s.usage[e.def.length] ?? '')) || s.all.includes(e.def)) ? ['Strong'] : [])];
    const cut = e.def.replace(TAIL, ''); if (cut !== e.def) e.shown = cut; if (e.n) (byNumber[e.n] ??= []).push(e);
    put('M33', e.id, e.word, [{ u: e.id, text: e.def, name: e.name, n: /^\d+/.test(e.n || '') ? ['H' + parseInt(e.n, 10)] : [], whose: e.whose, shown: e.shown }]);
  }
  for (const b of JSON.parse(fs.readFileSync(path.join(SRC, 'biblicaltools-2026-07-12-hebrew-word-of-day.json'), 'utf8')).lexicon) {
    const n = b.strongs.slice(1), li = byNumber[n] || [], G = step[+n] || [];
    put('M45', b.strongs, b.original, [b.meaning, ...(b.alternate_meanings || [])].map((t, i) => {
      const m = plain(t || ''), e = m && (li.find(e => e.def === m) || li.find(e => e.shown === m)), st = G.some(g => same(g) === same(m) || g.split(/[:,;/]/).some(x => same(x) === same(m)));
      return { u: b.strongs + (i ? ' alternate ' + i : ''), text: m, name: b.pos === 'Proper Noun', n: ['H' + parseInt(n, 10)], whose: e?.whose.length ? e.whose : st ? ['STEP'] : e ? ['the lexical index'] : [], shown: e && m === e.def ? e.shown : undefined };
    }));
  }
  for (const m of ORDER) { const seen = new Set(); for (const e of ENT[m]) for (const u of e.units) { must(!seen.has(u.u), 'a unit named twice ' + m + ' ' + u.u); seen.add(u.u); } }
  return ENT;
}

// the facts of a record made of these units, as v246 writes them
const WORK = { M5: 'BDB', M46: 'BDB', M9: 'Strong', M14: 'Strong', M18: 'UBS', M19: 'STEP' };
export function factsOf(m, us, readAt) {
  const f = { work: WORK[m], n: numbers(us.flatMap(u => u.n)), name: us.every(u => u.name) ? 1 : undefined };
  if (m === 'M5') f.b = uni(us.flatMap(u => u.b)).sort();
  if (m === 'M9' || m === 'M14') { f.strongs_definition = us.findLast(u => u.def)?.def; f.plus = us.findLast(u => u.plus)?.plus; }
  if (m === 'M18') { f.ubs = us.map(u => u.ubs).sort((a, b) => a[0] < b[0] ? -1 : 1); f.read_at = readAt; }
  if (m === 'M19') { f.senses = uni(us.flatMap(u => u.senses)); const t = numbers(us.flatMap(u => u.t)); if (t.length) f.t = t; }
  if (m === 'M7') {
    f.sense = us.map(u => u.sense); f.whose = uni(us.map(u => u.whose)); f.bdb_word = us.find(u => u.bdb_word)?.bdb_word; const st = uni(us.map(u => u.stem).filter(Boolean)); if (st.length) f.stem = st.join('; ');
    if (us.some(u => u.glosses !== u.text)) f.glosses = us.map(u => u.glosses);
  }
  if (m === 'M33' || m === 'M45') { const w = ['BDB', 'Strong', 'STEP', 'the lexical index'].filter(x => us.some(u => u.whose.includes(x))); if (w.length) f.whose = w; f.shown = us.find(u => u.shown)?.shown; }
  return Object.fromEntries(Object.keys(f).filter(k => f[k] !== undefined && f[k] !== null && !(k === 'n' && !f[k].length)).sort().map(k => [k, f[k]]));
}
