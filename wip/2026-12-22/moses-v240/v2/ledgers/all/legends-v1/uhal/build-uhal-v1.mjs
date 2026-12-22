// build-uhal-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). The unfoldingWord Hebrew lexicon by its own legend: its senses laid beside the BDB
// entries it names, the served M7 rows met to those senses, and the counts of the comparison. RULE.md was written first. It changes nothing served.
// usage (cwd = this folder): node build-uhal-v1.mjs <en_uhal/content> <BrownDriverBriggs.xml> <v236 route-store dir> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [D, X, STORE, OUT] = process.argv.slice(2); const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const sha = b => crypto.createHash('sha256').update(b).digest('hex'), fold = s => s.replace(/\s+/gu, ' ').trim(), letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, ''), items = g => g.split(';').map(fold).filter(Boolean);
const ent = s => s.replace(/&lt;/gu, '<').replace(/&gt;/gu, '>').replace(/&quot;/gu, '"').replace(/&apos;/gu, "'").replace(/&#(\d+);/gu, (_, n) => String.fromCodePoint(+n)).replace(/&amp;/gu, '&');
// ---- BDB: a small reader of the file's own tags
const B = new Map(); { const x = fs.readFileSync(X, 'utf8'), st = []; let e = null, def = null, w = null, stem = null, at = 0;
  for (const m of x.matchAll(/<!--[\s\S]*?-->|<(\/?)([\w:]+)([^>]*?)(\/?)>/gu)) { const t = ent(x.slice(at, m.index)); at = m.index + m[0].length; for (const b of [def, w, stem]) if (b) b.t += t; if (e && st.length && !stem && t.trim()) st.at(-1).begun = true;
    if (!m[2]) continue; const [, close, tag, a, self] = m, attr = k => a.match(new RegExp(`\\b${k}="([^"]*)"`, 'u'))?.[1];
    if (tag === 'entry') { if (close) e = null; else { e = { id: attr('id'), words: [], senses: [], own: [] }; must(!B.has(e.id), 'one BDB entry an id'); B.set(e.id, e); if (self) e = null; } }
    else if (!e || (self && tag !== 'sense')) continue;
    else if (tag === 'sense') { if (close) st.pop(); else { const s = { n: attr('n') || '', stem: '', up: st.at(-1) || null, all: [], own: [] }; e.senses.push(s); if (!self) st.push(s); } }
    else if (tag === 'w') { if (!close) w = { t: '' }; else if (w) { e.words.push(fold(w.t)); w = null; } }
    else if (tag === 'stem') { if (!close) stem = { t: '', first: st.length > 0 && !st.at(-1).begun && !st.at(-1).stem }; else { if (stem?.first) st.at(-1).stem = fold(stem.t); stem = null; } }
    else if (tag === 'def') { if (!close) def = { t: '' }; else { const d = fold(def.t); def = null; if (st.length) { st.at(-1).own.push(d); st.forEach(s => s.all.push(d)); } else e.own.push(d); } } } }
// ---- unfoldingWord
const U = [], C = { entries: 0, senses: 0, entries_with_more_than_one_sense: 0, definitions_filled: 0, explanations_filled: 0, citations_filled: 0, places: 0, glosses_lines_filled: 0, glosses_lines_empty: 0, entries_with_no_gloss_at_all: 0, marked_needs_edits: 0, lexica_used_for_edits_filled: 0, lines_with_one_item: 0, lines_with_more_items: 0, items: 0, lines_that_repeat_an_item: 0, the_same_as_the_BDB_entry_named: 0, different_from_it: [], name_no_BDB_reference: [], senses_that_gather_others: 0, of_them_with_no_words_of_their_own: 0, items_repeated_by_gathering: 0, senses_with_words_of_their_own: 0, entries_that_leave_BDB_words_out: 0, words_left_out: 0, entries_whose_BDB_entry_opens_with_another_word: 0 };
for (const f of fs.readdirSync(D).sort()) { const t = fs.readFileSync(path.join(D, f), 'utf8').replace(/\r/gu, ''), n = 'H' + +f.slice(1, 5); must(/^H\d{4}\.md$/u.test(f), f); C.entries++;
  const o = { n, word: t.match(/^# (.*)$/mu)[1].trim() }; if (/Status: S2="NeedsEdits"/u.test(t)) C.marked_needs_edits++; if (/Lexica used for edits:[ \t]*[^\s-]/u.test(t)) C.lexica_used_for_edits_filled++;
  const r = t.match(/^\* BDB Reference: \[.*?\]\(rc:\/\/en\/bdb\/dict\/([^)]*)\)/mu)?.[1], b = r && B.get(r); must(!r || b, `${f}: the BDB entry ${r}`);
  if (r) { o.bdb = r; o.bdb_word = b.words[0] || ''; if (letters(o.bdb_word) !== letters(o.word)) { o.another_word = 1; C.entries_whose_BDB_entry_opens_with_another_word++; } } else C.name_no_BDB_reference.push(n);
  const cut = t.split(/^### Sense ([\d.]+):[ \t]*(.*)$/mu), S = []; must(cut.length > 1 && (cut.length - 1) % 3 === 0, `${f}: its senses`);
  for (let i = 1; i < cut.length; i += 3) { const q = {}, p = cut[i + 2].split(/^#### (Definition|Glosses|Explanation|Citations):[ \t]*$/mu); must(p.length === 9, `${f} ${cut[i]}: four fields`);
    for (let j = 1; j < 9; j += 2) q[p[j]] = p[j + 1].replace(/^\s*\n|\n\s*$/gu, '').replace(/^\n+|\n+$/gu, ''); must(!q.Glosses.includes('\n'), `${f} ${cut[i]}: one line`); C.senses++;
    for (const [k, c] of [['Definition', 'definitions_filled'], ['Explanation', 'explanations_filled'], ['Citations', 'citations_filled'], ['Glosses', 'glosses_lines_filled']]) if (q[k].trim()) C[c]++;
    const s = { sense: cut[i] }, it = items(q.Glosses); if (cut[i + 1].trim()) s.heading = cut[i + 1].trim(); s.glosses = q.Glosses; const pl = [...q.Citations.matchAll(/[(]rc:[/]{2}he[/]uhb[/]book[/]([A-Za-z0-9]+)[/]([0-9]+)[/]([0-9]+)[)]/gu)].map(m => `${m[1].toLowerCase()} ${m[2]}:${m[3]}`); must(pl.length === q.Citations.split('](rc:').length - 1, `${f} ${cut[i]}: its places`); if (pl.length) s.places = pl; C.places += pl.length; s.it = it; C.items += it.length;
    if (!it.length) C.glosses_lines_empty++; else if (it.length === 1) C.lines_with_one_item++; else C.lines_with_more_items++; if (new Set(it).size < it.length) C.lines_that_repeat_an_item++; S.push(s); }
  if (S.length > 1) C.entries_with_more_than_one_sense++; if (!S.some(s => s.it.length)) C.entries_with_no_gloss_at_all++;
  if (b) { const T = b.senses.length ? b.senses : [{ n: '', stem: '', up: null, all: b.own, own: b.own }], same = T.length === S.length && T.every((x, i) => JSON.stringify(x.all) === JSON.stringify(S[i].it));
    if (!same) C.different_from_it.push(n); else { C.the_same_as_the_BDB_entry_named++;
      S.forEach((s, i) => { const x = T[i], g = S.filter((_, j) => { for (let u = T[j].up; u; u = u.up) if (u === x) return true; return false; }).map(z => z.sense), lab = []; for (let u = x; u; u = u.up) lab.unshift([u.n, u.stem].filter(Boolean).join(' ')); s.own = x.own; if (lab.some(Boolean)) s.bdb_label = lab;
        if (g.length) { s.gathers = g; C.senses_that_gather_others++; if (!x.own.length) C.of_them_with_no_words_of_their_own++; C.items_repeated_by_gathering += x.all.length - x.own.length; } });
      if (b.senses.length && b.own.length) { o.left_out = b.own; C.entries_that_leave_BDB_words_out++; C.words_left_out += b.own.length; } } }
  for (const s of S) { s.own ||= s.it; if (s.own.length) C.senses_with_words_of_their_own++; } o.senses = S; U.push(o); }
fs.mkdirSync(OUT, { recursive: true }); const put = (f, s) => { fs.writeFileSync(path.join(OUT, f), s); return [f, Buffer.byteLength(s), sha(s)]; }, jl = a => a.map(x => JSON.stringify(x)).join('\n') + '\n', by = new Map(U.map(o => [o.n, o]));
const wrote = [put('uhal-senses-v1.jsonl', jl(U.map(o => ({ ...o, senses: o.senses.map(({ it, ...s }) => s) }))))];
// ---- the served rows
const all = new Map(); for (const n of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort()) for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', n)))))) all.set(k, rows);
const R = { rows: 0, keys: 0, not_found: [], years: {}, rows_held_by_more_than_one_reading: 0, readings_they_belong_to: 0, keys_with_more_rows_than_readings: 0, rows_there: 0, readings_there: 0, rows_from_the_entries_that_are_BDBs_words: 0, rows_under_a_headword_whose_BDB_entry_opens_with_another_word: 0, rows_whose_words_another_source_also_has_there: 0 }, lines = [], wide = [];
for (const k of [...all.keys()].sort((a, b) => (a < b ? -1 : 1))) { const a = all.get(k).filter(r => r[3] === 'M7'); if (!a.length) continue; R.keys++; const line = [], per = new Set();
  for (const r of a) { R.rows++; R.years[r[4]] = (R.years[r[4]] || 0) + 1; const ns = r[10]?.n || []; must(ns.length === 1 && by.has(ns[0]), `${k} ${r[0]}: one entry`); const o = by.get(ns[0]), own = o.senses.filter(s => s.own.includes(r[1])).map(s => s.sense), rest = o.senses.filter(s => s.it.includes(r[1]) && !s.own.includes(r[1])).map(s => s.sense);
    if (!own.length) R.not_found.push([k, r[0], r[1], o.n]); if (own.length > 1) R.rows_held_by_more_than_one_reading++; own.forEach(s => per.add(o.n + ' ' + s)); if (o.bdb) R.rows_from_the_entries_that_are_BDBs_words++; if (o.another_word) R.rows_under_a_headword_whose_BDB_entry_opens_with_another_word++;
    if (all.get(k).some(x => x[3] !== 'M7' && fold(x[1]) === r[1])) R.rows_whose_words_another_source_also_has_there++; line.push([r[0], sha(r[1]).slice(0, 16), o.n, own, rest]); }
  lines.push({ k, rows: line }); R.readings_they_belong_to += per.size; if (a.length > per.size) { R.keys_with_more_rows_than_readings++; R.rows_there += a.length; R.readings_there += per.size; } wide.push([k, a.length, per.size]); }
wrote.push(put('uhal-row-senses-v1.jsonl', jl(lines)));
// ---- what of the dictionary stands on the card
const G = { entries_whose_headword_is_a_key: 0, of_them_with_an_M7_row: 0, glosses_different_from_one_another_in_an_entry: 0, an_M7_row: 0, only_a_row_of_another_source: 0, no_row: 0 };
for (const o of U) { const rows = all.get(letters(o.word)); if (!rows) continue; G.entries_whose_headword_is_a_key++; const m = new Set(rows.filter(r => r[3] === 'M7' && r[10]?.n?.[0] === o.n).map(r => fold(r[1]))), z = new Set(rows.map(r => fold(r[1]))); if (m.size) G.of_them_with_an_M7_row++;
  for (const g of new Set(o.senses.flatMap(s => s.it))) { G.glosses_different_from_one_another_in_an_entry++; if (m.has(g)) G.an_M7_row++; else if (z.has(g)) G.only_a_row_of_another_source++; else G.no_row++; } }
wide.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
const out = { store_version: JSON.parse(fs.readFileSync(path.join(STORE, 'index.json'), 'utf8')).store_version, the_dictionary: { ...C, first_entry: U[0].n, last_entry: U.at(-1).n }, served_rows: { ...R, the_widest_keys_rows_and_readings: wide.slice(0, 12) }, its_glosses_by_key: G };
wrote.push(put('compare-v1.json', JSON.stringify(out, null, 1) + '\n')); console.log(JSON.stringify(out, null, 1)); console.log(wrote.map(x => x.join(' ')).join('\n'));
