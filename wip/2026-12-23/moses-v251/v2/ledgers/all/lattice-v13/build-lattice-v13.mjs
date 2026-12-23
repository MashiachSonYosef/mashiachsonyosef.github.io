// build-lattice-v13.mjs: 23 December 2026 AD. Corpus lane (Moses). The lattice over the rows of the reissued store. The rule is RULE.md beside this file, with RULE-v1.1.md for its line 12 and RULE-v1.2.md and RULE-v1.3.md for its line 16.
// usage: node --max-old-space-size=8000 build-lattice-v13.mjs <lattice v12 candidate folder> <reissue run folder> <word numbering folder> <source cache> <read words' lost tags> <source-corpus json> <out folder>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
import { licenceClass, classify, sortStack, alternatives, prepPhrase, wordsOf } from './from-v12.mjs';
import { readings } from './readings.mjs';
import { vowelForm, textForm, isPointed } from './pointing.mjs';
const [V12, RUN, NUM, SRC, LOST, CORPUS, OUT] = process.argv.slice(2); fs.mkdirSync(OUT, { recursive: true });
const STORE = '3f355ab8a0d0', NL = String.fromCharCode(10), TAB = String.fromCharCode(9);
const BOOKS = 'genesis exodus leviticus numbers deuteronomy joshua judges i-samuel ii-samuel i-kings ii-kings isaiah jeremiah ezekiel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi psalms proverbs job song-of-songs ruth lamentations ecclesiastes esther daniel ezra nehemiah i-chronicles ii-chronicles'.split(' ');
const sha = (b) => crypto.createHash('sha256').update(b).digest('hex'), cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const must = (ok, why, d) => { if (!ok) throw new Error(why + (d === undefined ? '' : ' ' + JSON.stringify(d).slice(0, 600))); };
const files = {}, C = {}, inc = (k, n = 1) => { C[k] = (C[k] || 0) + n; };
const write = (name, lines) => { const raw = Buffer.from(lines.join(NL) + NL), gz = zlib.gzipSync(raw, { level: 9 }); fs.writeFileSync(path.join(OUT, name), gz); files[name] = { lines: lines.length, bytes: gz.length, sha256: sha(gz), uncompressed_bytes: raw.length, uncompressed_sha256: sha(raw) }; };

// ---- the store and its cards (2)
const index = JSON.parse(fs.readFileSync(RUN + '/route-store/index.json', 'utf8')), D = RUN + '/route-store/shards/', store = new Map(), sources = new Set();
must(index.store_version === STORE, 'another store', index.store_version);
for (const f of fs.readdirSync(D).sort()) for (const [k, q] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(D + f))))) { store.set(k, q); for (const r of q) sources.add(r[3]); }
const cards = new Map(); // each key the text names -> its cards, or null
const cardsOf = (key) => { if (cards.has(key)) return cards.get(key); const q = store.get(key); if (!q) { cards.set(key, null); return null; }
  const c = { rows: q, v: q.map((r) => (r[6] || []).filter(isPointed).map(vowelForm)), says: new Map() };
  q.forEach((r, i) => { const who = [r[3], ...(r[10]?.also || []).map((a) => a[0])].filter((m) => m === 'M4' || m === 'M3'); if (who.length) c.says.set(r[1], [...(c.says.get(r[1]) || []), [i, who]]); });
  cards.set(key, c); return c; };
const n = (key) => cardsOf(key)?.rows.length || 0;

// ---- the readings that name the verse (4)
const read = readings(NUM, SRC, BOOKS, inc);
const asked = new Set(); // each key and verse where a word or a span asks
const names = (key, verse) => { asked.add(verse + TAB + key); const c = cardsOf(key), a = read.get(verse)?.get(key), out = new Set(); if (c && a) for (const [text, by] of a) for (const [i, who] of c.says.get(text) || []) if (who.some((m) => by.has(m))) out.add(i); return [...out].sort((x, y) => x - y); };

// ---- the grades (3)
const grades = new Map();
const grade = (key, surface) => { const id = key + TAB + surface, c = cardsOf(key); if (!c || grades.has(id)) return; const s = [vowelForm(surface), textForm(surface)];
  const g = c.v.map((v) => !v.length ? 'n' : v.some((x) => s.includes(x)) ? 'm' : 'x').join(''); grades.set(id, g); };

// ---- the lemma's orders (5)
const sorts = new Map(), stacks = new Map();
const sortOf = (L) => { const id = JSON.stringify([L.key, L.macula, L.witnesses.macula, L.witnesses.tahot]); let s = sorts.get(id); if (s) return s;
  if (!stacks.has(L.key)) { const c = cardsOf(L.key); stacks.set(L.key, c.rows.map((r, i) => ({ v: c.v[i], alts: alternatives(r[1]), words: wordsOf(r[1]) }))); }
  const w = (a) => a && a.map(prepPhrase), { order, tier, score } = sortStack(stacks.get(L.key), vowelForm(L.macula), w(L.witnesses.macula), w(L.witnesses.tahot));
  s = { n: sorts.size, line: JSON.stringify({ key: L.key, lemma: L.macula, witnesses: L.witnesses, order, tier: tier.join(''), score: score.join('') }) }; inc('orders whose first card has score ' + score[order[0]]); sorts.set(id, s); return s; };
const lemma = (L) => { const o = {}; for (const k of Object.keys(L)) if (!['sorted_route_index', 'score_of_index', 'tier_of_index', 'top_score', 'in_routes'].includes(k)) { if (k === 'key_cards_in_book') { o.key_cards = n(L.key); o.in_routes = !L.same_as_form && o.key_cards > 0; } else o[k] = L[k]; }
  inc('lemmas'); if (o.in_routes) { o.sort = sortOf(L).n; inc('lemmas with an order'); } else if (!L.same_as_form) inc('lemmas of another key with no card'); return o; };

// ---- every word (1), (6)
const lost = fs.readFileSync(LOST, 'utf8').trim().split(NL).map((l) => JSON.parse(l)); let mended = 0; const books = {};
for (const book of BOOKS) {
  const buf = fs.readFileSync(V12 + '/positions-' + book + '-v12.jsonl.gz'), was = JSON.parse(fs.readFileSync(V12 + '/lattice-' + book + '-v12.json', 'utf8')).files.positions, lines = []; must(sha(buf) === was.sha256, 'the v12 words of ' + book + ' are not the bytes its summary names');
  for (const l of zlib.gunzipSync(buf).toString('utf8').split(NL)) { if (!l) continue; const p = JSON.parse(l), verse = book + '|' + p.ref; inc('positions'); if (p.c0 === 'ON') inc('words');
    for (const x of lost) if (x.book === book && x.lattice_v12.i === p.i && x.lattice_v12.j === p.j) { const t = p.pieces[x.piece.index]; must(t && !t.tag && !t.english_tahot, 'the lost tag is not lost'); for (const k of ['english_tahot', 'tag', 'source']) t[k] = x.set[k]; mended++; }
    p.megacompspan = p.megacompspan.map((m) => { const e = {}; inc('entries'); grade(m.key, m.surface);
      for (const k of Object.keys(m)) if (k === 'route_grades') { e.names_this_verse = names(m.key, verse); if (e.names_this_verse.length) inc('entries with a card that names the verse'); } else if (k === 'whole_route_count') { e[k] = n(m.key); if (e[k]) inc('entries with cards'); } else if (k === 'components') e[k] = m[k].map((c) => ({ ...c, route_count: n(c.surface) })); else if (k === 'lemma') e[k] = m[k] && lemma(m[k]); else e[k] = m[k];
      must('names_this_verse' in e, 'an entry with no route_grades', [verse, m.key]);
      e.gaps = m.gaps.filter((g) => g !== 'NO_ROUTE_ANYWHERE'); if (!e.whole_route_count && !e.components.some((c) => c.route_count)) { e.gaps.push('NO_ROUTE_ANYWHERE'); inc('entries with no card anywhere'); }
      return e; });
    if (p.lemma) { p.lemma = lemma(p.lemma); inc('lemmas on the word itself'); }
    if (p.span_megacompspans) p.span_megacompspans = p.span_megacompspans.map((s) => { inc('spans'); const o = { ...s };
      o.cards_by_key = [...new Set(Object.values(s.keys))].filter((k) => n(k)).map((key) => { grade(key, s.source_token); const v = names(key, verse); if (v.length) inc('span keys with a card that names the verse'); return { key, route_count: n(key), names_this_verse: v }; });
      o.combined_route_count = o.cards_by_key.reduce((a, c) => a + c.route_count, 0); if (o.combined_route_count) inc('spans with cards');
      o.gaps = o.combined_route_count ? [] : !s.is_scribal_spelling ? ['NO_CARD_AT_THIS_SPELLING'] : s.compound_corpus_occurrences >= 10 ? ['NO_COMPOUND_SOURCE'] : ['NOT_LEXICALISED_NO_COMPOUND_EXPECTED']; return o; });
    lines.push(JSON.stringify(p)); }
  must(lines.length === was.lines, 'the lines of ' + book, [lines.length, was]); write('positions-' + book + '-v13.jsonl.gz', lines); books[book] = lines.length;
}
must(mended === lost.length && mended === 1, 'the lost tag was not put back');

// ---- every reading of a whole word has a card at its key (rule 12, amended)
{ const bad = []; for (const [verse, a] of read) for (const [key, t] of a) { if (!asked.has(verse + TAB + key)) { for (const by of t.values()) inc('readings of a part, which no word or span of the verse asks', by.size); continue; }
    for (const [text, by] of t) for (const m of by) if ((cards.get(key)?.says.get(text) || []).some(([, who]) => who.includes(m))) inc('readings with a card'); else bad.push([verse, key, text, m]); }
  const whole = bad.filter((b) => b[3] !== 'M4' || read.whole.has(b.slice(0, 3).join(TAB))); must(!whole.length, 'rule 12: ' + whole.length + ' readings of a whole word with no card', whole.slice(0, 8));
  C['parts of a word with no card at a key the verse asks'] = bad.length; fs.writeFileSync(path.join(OUT, 'parts-with-no-card-v13.jsonl'), bad.map(([v, key, english]) => JSON.stringify({ book: v.split('|')[0], ref: v.split('|')[1], key, english })).join(NL) + NL); const b = fs.readFileSync(path.join(OUT, 'parts-with-no-card-v13.jsonl')); files['parts-with-no-card-v13.jsonl'] = { lines: bad.length, bytes: b.length, sha256: sha(b) }; }

// ---- the shared files
write('cards-v13.jsonl.gz', [...cards].filter(([, c]) => c).sort((a, b) => cmp(a[0], b[0])).map(([key, c]) => { const t = c.rows.flatMap((r, i) => classify({ text: r[1], headwords: r[6] || [] }).flagged ? [i] : []); inc('cards', c.rows.length); inc('cards that are the Hebrew in English letters', t.length); return JSON.stringify({ key, rows: c.rows.map((r) => [r[0], r[3], sha(r[1]).slice(0, 16)]), ...(t.length ? { translit: t } : {}) }); }));
C['keys the text names'] = cards.size; C['keys with cards'] = files['cards-v13.jsonl.gz'].lines;
write('grades-v13.jsonl.gz', [...grades].sort((a, b) => cmp(a[0], b[0])).map(([id, g]) => { for (const x of g) inc('grades ' + x); const [key, surface] = id.split(TAB); return JSON.stringify({ key, surface, grades: g }); }));
write('lemma-sorts-v13.jsonl.gz', [...sorts.values()].map((s) => s.line));
const declared = new Map(JSON.parse(fs.readFileSync(CORPUS, 'utf8')).sources.map((s) => [s.source, s.declared_corpus])), src = {};
for (const m of [...sources].sort((a, b) => a.slice(1) - b.slice(1))) { const s = index.m_sources[m]; must(s, 'a source with no record', m); src[m] = { label: s.label, licence: s.licensePosture, licence_class: licenceClass(s.licensePosture), declared_corpus: declared.get(s.label) ?? 'UNDECLARED' }; }
{ const b = Buffer.from(JSON.stringify({ store_version: STORE, sources: src }, null, 1) + NL); fs.writeFileSync(path.join(OUT, 'sources-v13.json'), b); files['sources-v13.json'] = { bytes: b.length, sha256: sha(b) }; }
fs.writeFileSync(path.join(OUT, 'lattice-v13.json'), JSON.stringify({ name: 'lattice v13', written: '23 December 2026 AD', lane: 'corpus lane (Moses)', store_version: STORE, rule: Object.fromEntries(['RULE.md', 'RULE-v1.1.md', 'RULE-v1.2.md', 'RULE-v1.3.md'].map((f) => [f, sha(fs.readFileSync(new URL('./' + f, import.meta.url)))])),
  replaces: ['lattice v12', 'the lattice delta of v208', 'the lost tag of the read words v1.1'], grades: { m: 'the pointing agrees', x: 'the pointing does not agree', n: 'the source does not point the word' }, tiers: { 0: 'the lemma as pointed', 1: 'the source does not point it', 2: 'pointed otherwise' }, scores: { 3: 'the same phrase', 2: 'the same first word', 1: 'a word shared', 0: 'none' },
  counts: Object.fromEntries(Object.entries(C).sort((a, b) => cmp(a[0], b[0]))), lines_of_each_book: books, files }, null, 1) + NL);
console.log(C); console.log('bytes', Object.values(files).reduce((a, f) => a + f.bytes, 0));
