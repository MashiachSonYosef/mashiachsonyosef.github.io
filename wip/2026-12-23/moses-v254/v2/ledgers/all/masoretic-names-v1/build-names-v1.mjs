// build-names-v1.mjs: 23 December 2026 AD. Corpus lane (Moses). The marks by name from GKC, beside Unicode's names, by RULE.md and AMENDMENT-1.md.
// usage: node build-names-v1.mjs <sources> <marks-v1.2 folder> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const [SRC, MARKS, OUT] = process.argv.slice(2), HERE = path.dirname(process.argv[1]);
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } }, read = f => fs.readFileSync(f, 'utf8'), sha = b => crypto.createHash('sha256').update(b).digest('hex');
const cps = s => [...s].map(c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')), mark = c => /^U\+05(9[1-9A-F]|[AB][0-9A-F]|C[0-7])$/.test(c);
const UP = { e: 'ᵉ', a: 'ᵃ', o: 'ᵒ', i: 'ᶦ' }, LIT = { 'a-ring-macr': 'å̄', 'a-ring-brev': 'å̆', 'a-dier-macr': 'ǟ', 'a-dier-brev': 'ä̆', 'a-macr-acut': 'ā́' };
LIT['a-ring-circ'] = 'å' + String.fromCharCode(0x302); LIT['a-di-ma-ac'] = 'ǟ' + String.fromCharCode(0x301);
const [OPEN, SHUT, JOIN] = [1, 2, 3].map(n => String.fromCharCode(n));
// the wiki's codes, inmost first; a margin letter leaves a sign that is taken out once the places are known
const code = body => {
  const [name, ...rest] = body.split('|'), n = name.trim(), named = {}, pos = [];
  for (const r of rest) { const m = /^\s*([a-z]+)\s*=([\s\S]*)$/.exec(r); if (m) named[m[1]] = m[2]; else pos.push(r); }
  if (n === 'GHGheb') return [named.text, named.pron, named.translate].filter(Boolean).join(' ');
  if (n === 'GHGbible-ref') return `${named.book} ${[named.chapter, named.verse].filter(Boolean).join(':')}`;
  if (n === 'GHGmargin-letter') return `${OPEN}${pos[0]} ${pos[1]}${SHUT}`;
  if (n === 'GHGpar-heading') return `${OPEN}${pos[0]}${SHUT}\n\n`;
  if (n === 'GHGpar') return named.nonumber ? pos[1] : `${named.nosign ? '' : named.doublesign ? '§§ ' : '§ '}${pos.join(' ')}`;
  if (n === 'GHGcite') return named.title;
  if (n === 'GHGtranslit') { must(LIT[pos[0]], 'letter ' + pos[0]); return LIT[pos[0]]; }
  if (n === 'lang') return pos[1];
  if (n === 'Hyphenated word start') return pos[0] + JOIN;
  if (['Hyphenated word end', 'GHGterm', 'GHGpron', 'GHGtranslate', 'abbr', 'polytonic', 'nowrap', 'center', 'smaller', 'GHGpage'].includes(n)) return pos[0] ?? '';
  return '';
};
const clean = t => {
  t = t.replace(/<noinclude>[\s\S]*?<\/noinclude>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<ref group="critic">[\s\S]*?<\/ref>/g, '');
  t = t.replace(/<sup>([\s\S]*?)<\/sup>/g, (_, x) => { const y = x.replace(/''/g, ''); return UP[y] ?? y; });
  for (let b; b !== t;) { b = t; t = t.replace(/\{\{([^{}]*)\}\}/g, (_, x) => code(x)); }
  return t.replace(/'''?/g, '').replace(/<(?!\/?ref)[^>]*>/g, '');
};
const PG = new Map(); for (const d of ['gkc-55', 'gkc']) for (const p of JSON.parse(read(path.join(SRC, d, 'pages.json'))).query.pages) PG.set(+p.title.split('/').pop(), p);
const pages = [...PG].sort((a, b) => a[0] - b[0]);
let text = '', prev = 0; const from = [], notes = [];
for (const [n, p] of pages) {
  const t = clean(p.revisions[0].slots.main.content).replace(/<ref[^>]*\/>/g, '').trim();
  if (text.endsWith(JOIN)) text = text.slice(0, -1); else if (text) text += prev !== n - 1 || /^(\[?\d+( [ab])?\. \(|[#*:])/.test(t) || t.startsWith(OPEN) ? '\n\n' : ' ';
  // footnotes go to their own list, with the place they hang at
  const at = text.length; let body = '', i = 0;
  for (const m of t.matchAll(/<ref[^>]*>([\s\S]*?)<\/ref>/g)) { body += t.slice(i, m.index); notes.push({ at: at + body.length, page: n, text: m[1] }); i = m.index + m[0].length; }
  body += t.slice(i); must(!body.includes('ref>'), 'a note is open on ' + n); text += body; from.push([at, n]); prev = n;
}
const page = i => from.findLast(([a]) => a <= i)[1], sec = i => { const j = text.lastIndexOf(OPEN, i); return j < 0 || page(i) < 60 ? '5 n' : text.slice(j + 1, text.indexOf(SHUT, j)).trim(); };
// one string with single spaces, and the place each of its characters came from
const flat = (s, base = 0) => { let o = ''; const w = []; for (let i = 0; i < s.length; i++) { if (s[i] === OPEN) { i = s.indexOf(SHUT, i); continue; } const c = /\s/.test(s[i]) ? ' ' : s[i]; if (c === ' ' && (!o || o.endsWith(' '))) continue; o += c; w.push(base + i); } return { o, w }; };
const body = flat(text), foot = notes.map(n => ({ o: flat(n.text).o, at: n.at, page: n.page }));
// the entries of the two lists in section 15
const LIST = { '15 f': ['I', 'A'], '15 g': ['I', 'B'], '15 h': ['II', 'A'], '15 i': ['II', 'B'] }, E = {};
for (const m of text.matchAll(/(?<=^|\n)(\[?)(\d+)(?: ([ab]))?\. \( *(.+?) *\) /g)) {
  const l = LIST[sec(m.index)]; if (!l) continue; let e = text.indexOf('\n\n', m.index); if (e < 0) e = text.length;
  E[`${l[0]}.${m[2]}${m[3] ?? ''}`] = { system: l[0], list: l[1], number: +m[2], typed: m[4], a: m.index, e, bracket: m[1] === '[' };
}
const hits = q => { const r = []; for (let i = body.o.indexOf(q); i >= 0; i = body.o.indexOf(q, i + 1)) r.push({ scan: page(body.w[i]), section: sec(body.w[i]), i: body.w[i] }); for (const f of foot) if (f.o.includes(q)) r.push({ scan: f.page, section: sec(f.at), note: true, i: f.at }); return r; };
const said = (q, p, e) => {
  const h = hits(q); must(h.length, `${p.id}: not in the source: ${q}`); const at = []; for (const x of (p.at ?? '').split(', ')) at.push(/^\d/.test(x) ? x : at.at(-1)?.split(' ')[0] + ' ' + x);
  const g = h.find(x => e && x.i >= e.a && x.i <= e.e) ?? h.find(x => at.includes(x.section)) ?? h[0]; must(!p.at || at.includes(g.section), `${p.id}: «${q}» stands in ${h.map(x => x.section)}`);
  return { text: q, section: '§ ' + g.section, scan: g.scan, ...(g.note && { note: true }) };
};
const tell = JSON.parse(read(path.join(HERE, 'tell-v1.json'))), ents = [];
for (const p of read(path.join(HERE, 'pairing-v1.jsonl')).trim().split('\n').map(l => JSON.parse(l))) {
  const e = E[p.id]; must(e || p.at, p.id + ': no entry');
  const u = E[p.under], own = [e, u].filter(Boolean).flatMap(e => [flat(text.slice(e.a, e.e)).o, ...notes.filter(n => n.at >= e.a && n.at <= e.e).map(n => flat(n.text).o)]).join(' ');
  for (const n of [...p.names, ...(p.means ? [p.means] : [])]) must(e ? own.includes(n) : hits(n).length, `${p.id}: ${n} is not there`);
  const typed = e ? cps(e.typed).filter(c => !['U+05BE', 'U+0020'].includes(c)) : [], signs = [...p.marks, ...(p.stroke ? ['U+05C0'] : [])];
  if (e) must((typed.join() === signs.join()) === !p.lane, `${p.id}: typed ${typed}, paired ${signs}`);
  const A = e?.list === 'A', B = e?.list === 'B' && p.id !== 'II.20', stands = /[, ](prepositive|postpositive)/.exec(u ? '' : own)?.[1] ?? null;
  ents.push({ id: p.id, marks: p.marks, ...(p.stroke && { stroke: 'U+05C0' }), ...(p.class && { ledger_class: p.class }), system: e?.system ?? null, names: p.names, name_means: p.means ?? null, joins_or_divides: A ? 'divides' : B ? 'joins' : null, number: e?.number ?? null, rank: A && e.system === 'I' ? e.number : null, ...(p.rank_words && { rank_words: said(p.rank_words, p, e) }), stands, does: p.does.length ? p.does.map(q => said(q, p, u ?? e)) : null, ...(p.see && { see: p.see }), ...(u && { under: p.under }), ...(e && { entry: { section: '§ ' + sec(e.a), scan: page(e.a), in_brackets: e.bracket, text: flat(text.slice(e.a, e.e)).o.trim() }, sign_typed: typed }), paired_by: p.lane ? 'lane' : 'source', ...(p.lane && { paired_why_lane: p.lane }), ...(tell[p.id] && { tell_lane: tell[p.id] }) });
}
const ids = new Set(ents.map(e => e.id)); for (const id of [...Object.keys(E), ...Object.keys(tell), ...ents.map(e => e.see).filter(Boolean)]) must(ids.has(id), id + ' is not in the table');
// the counts, by system and class
const N = {}, dir = path.join(MARKS, 'marks-v1.2'), two = new Set(); let books = 0;
const inII = (b, c, v) => /^(ps|prov)/i.test(b) || (/^job/i.test(b) && (c > 3 || (c === 3 && v >= 2)) && (c < 42 || (c === 42 && v <= 6)));
for (const f of fs.readdirSync(dir).sort()) {
  const b = f.slice(0, -6); books++;
  for (const l of read(path.join(dir, f)).trim().split('\n')) { const o = JSON.parse(l); if (o.header) continue; const [c, v] = o.ref.split(':').map(Number), s = inII(b, c, v) ? 'II' : 'I'; if (s === 'II') two.add(b); const add = (cp, k) => { const n = ((N[cp] ??= {})[s] ??= { all: 0 }); n[k] = (n[k] ?? 0) + 1; }; for (const cp of cps(o.s)) if (mark(cp)) add(cp, 'all'); for (const x of o.x) if (['U+05BC', 'U+05BD'].includes(x.cp)) add(x.cp, x.class); }
}
must(books === 39 && two.size === 3, books + ' books, system II: ' + [...two]);
// Unicode, as its files have it
const data = new Map(read(path.join(SRC, 'unicode/UnicodeData.txt')).split(/\r?\n/).map(l => l.split(';')).map(a => ['U+' + a[0], a])), NL = {}; let cur = null;
for (const l of read(path.join(SRC, 'unicode/NamesList.txt')).split(/\r?\n/)) {
  const m = /^([0-9A-F]{4,6})\t(.+)/.exec(l); if (m) { cur = NL['U+' + m[1]] = { listed: m[2], '=': [], '*': [], x: [] }; continue; }
  if (!l.startsWith('\t')) cur = null; else if (cur?.[l[1]] && l[2] === ' ') cur[l[1]].push(l.slice(3));
}
const lines = [...data.keys()].filter(mark).map(c => {
  const d = data.get(c), u = NL[c], r = ents.filter(e => e.marks.includes(c) || e.stroke === c); must(u.listed === d[1], c);
  return { cp: c, unicode: { name: d[1], aliases: u['='], notes: u['*'], see: u.x, category: d[2], combining_class: +d[3] }, readings: r.map(e => e.id), ...(!r.length && { readings_null: 'No entry of GKC names this mark.' }), count: N[c] ?? null, ...(!N[c] && { count_null: 'It does not stand in the words of the lane ledger.' }) };
});
const cls = (id, ...qs) => ({ id, said: qs.map(q => said(q, { id }, null)) });
const classes = [
  cls('divides', 'which separate (Distinctivi or Domini)', 'every verse is regarded as a period which closes with Sillûq, or in the figurative language of the grammarians, as a province (ditio) which is governed by the great distinctive at the end. According as the verse is long or short, i.e. the province great or small, there are several subordinate Domini of different grades, as governors of greater and smaller divisions.', 'When two or more equivalent accents (Zâqēph, Rᵉbhiᵃʿ) occur consecutively, the accent which precedes marks a greater division than the one which follows'),
  cls('joins', 'which connect (Conjunctivi or Servi)', 'In general a conjunctive (Servus) unites only such words as are closely connected in sense'),
  cls('rank', 'The order of the accents in respect to their disjunctive power is shown in general by the above classification, following Wickes.'),
  cls('prepositive', 'stand to the right over or under the initial consonant of the word'), cls('postpositive', 'to the left over or under the last consonant')];
const used = new Set([...ents.flatMap(e => [e.entry, e.rank_words, ...(e.does ?? [])]), ...classes.flatMap(c => c.said)].filter(Boolean).map(s => s.scan));
const src = {
  gkc: { title: "Gesenius' Hebrew Grammar", editor: 'E. Kautzsch', translator: 'A. E. Cowley', edition: 'second English edition, Oxford 1910', book_licence: 'public domain', text: 'English Wikisource', text_licence: 'CC BY-SA 4.0', pages: pages.filter(([n]) => used.has(n)).map(([n, p]) => ({ scan: n, title: p.title, revid: p.revisions[0].revid, timestamp: p.revisions[0].timestamp, proofread_level: p.proofread.quality })) },
  unicode: { version: '17.0.0', licence: 'Unicode License V3', files: ['UnicodeData.txt', 'NamesList.txt', 'license.txt'].map(f => ({ file: f, sha256: sha(fs.readFileSync(path.join(SRC, 'unicode', f))) })) } };
fs.mkdirSync(OUT, { recursive: true }); const put = (f, s) => fs.writeFileSync(path.join(OUT, f), s), J = l => l.map(x => JSON.stringify(x) + '\n').join('');
put('readings-v1.jsonl', J(ents)); put('marks-v1.jsonl', J(lines)); put('classes-v1.json', JSON.stringify(classes, null, 1) + '\n'); put('sources-v1.json', JSON.stringify(src, null, 1) + '\n');
const F = { readings: ents.length, in_lists: ents.filter(e => e.entry).length, divides: ents.filter(e => e.joins_or_divides === 'divides').length, joins: ents.filter(e => e.joins_or_divides === 'joins').length, ranked: ents.filter(e => e.rank).length, does_null: ents.filter(e => !e.does).map(e => e.id), paired_by_lane: ents.filter(e => e.paired_by === 'lane').map(e => e.id), marks: lines.length, marks_without_reading: lines.filter(l => !l.readings.length).map(l => l.cp), system_I_only: lines.filter(l => l.count?.I && !l.count.II).map(l => l.cp), system_II_only: lines.filter(l => l.count?.II && !l.count.I).map(l => l.cp) };
put('figures-v1.json', JSON.stringify(F, null, 1) + '\n'); console.log(F);
