// build-ubs-v1.mjs — 22 December 2026 AD. Corpus lane (Moses). The UBS dictionary by its own legend: its meanings with their parts named by UBS's
// own labels, the served M18 rows met to those meanings, and the counts of the comparison. RULE.md was written first. It changes nothing served.
// usage (cwd = this folder): node build-ubs-v1.mjs <v0.9.2 json> <v0.9.4 json> <v236 route-store dir> <row-entries-v1.3.jsonl> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [V2, V4, STORE, ROWS, OUT] = process.argv.slice(2); const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const sha = b => crypto.createHash('sha256').update(b).digest('hex'), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };
const load = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^﻿/u, ''));
const LABEL = { '=': 'Description', '►': 'Function', '◄': 'Source', '≈': 'Association' }, PEOPLE = { ...LABEL, '►': 'Social role/status', '◄': 'Lineage/ancestry' };
const BOOKS = 'Genesis,Exodus,Leviticus,Numbers,Deuteronomy,Joshua,Judges,Ruth,1 Samuel,2 Samuel,1 Kings,2 Kings,1 Chronicles,2 Chronicles,Ezra,Nehemiah,Esther,Job,Psalms,Proverbs,Ecclesiastes,Song of Songs,Isaiah,Jeremiah,Lamentations,Ezekiel,Daniel,Hosea,Joel,Amos,Obadiah,Jonah,Micah,Nahum,Habakkuk,Zephaniah,Haggai,Zechariah,Malachi'.split(',');
const place = c => `${BOOKS[+c.slice(0, 3) - 1]} ${+c.slice(3, 6)}:${+c.slice(6, 9)}`;
const plain = s => s.replace(/&lt;/gu, '<').replace(/&gt;/gu, '>').replace(/\{S:(\d+)\}/gu, (_, c) => place(c)).replace(/\u200e/gu, '').replace(/\{[LA]:([^<}]*)(?:<[^}]*)?\}/gu, '$1').replace(/\{N:[^}]*\}/gu, '').replace(/\s+/gu, ' ').trim();
const tight = s => s.replace(/\{S:[^}]*\}/gu, '').replace(/[\s\p{Cf}]+/gu, ''), served = s => tight(plain(s.replace(/\{S:[^}]*\}/gu, ''))).replace(/^=/u, ''); // the store's rows leave the places out
const trim = s => plain(s).replace(/[;\s]+$/u, '');
const domains = m => (m.LEXDomains || []).map(d => (typeof d === 'string' ? d : d.Domain));
// ---- the meanings, one line an entry
const meaningsOf = J => J.map(e => ({ id: e.MainId, lemma: e.Lemma, strong: e.StrongCodes.filter(x => /\d/u.test(x)), meanings: e.BaseForms.flatMap(b => (b.LEXMeanings || []).map(m => {
  must(m.LEXSenses.length === 1, `${m.LEXID}: one definition a meaning`); const s = m.LEXSenses[0], t = s.DefinitionShort, d = domains(m), names = d.length === 1 && d[0].includes('Names of People') ? PEOPLE : LABEL;
  const cut = t.split(/([=►◄≈])/u), parts = []; for (let i = 1; i < cut.length; i += 2) if (trim(cut[i + 1])) parts.push([names[cut[i]], trim(cut[i + 1])]);
  const o = { id: m.LEXID, def: t }; if (trim(cut[0])) o.before = trim(cut[0]); o.parts = parts; o.glosses = s.Glosses; o.gloss_line = s.Glosses.map(plain).join(', '); o.domains = d;
  if (m.LEXCollocations?.length) o.collocations = m.LEXCollocations; if (m.LEXIndent) o.indent = m.LEXIndent; if (b.PartsOfSpeech?.length) o.part_of_speech = b.PartsOfSpeech.join(', '); return o; })) }));
const count = E => { const c = { entries: E.length, meanings: 0, entries_with_more_than_one_meaning: 0, glosses: 0, meanings_by_number_of_glosses: {}, signs: { '=': 0, '►': 0, '◄': 0, '≈': 0 }, meanings_with_a_sign: 0, meanings_with_words_before_the_first_sign: 0, of_them_literally: 0, of_them_exact_meaning: 0, of_them_meaning_unsure: 0, meanings_with_no_sign: 0, meanings_under_the_people_labels: 0, no_data_yet: 0 };
  for (const e of E) { if (e.meanings.length > 1) c.entries_with_more_than_one_meaning++;
    for (const m of e.meanings) { c.meanings++; c.glosses += m.glosses.length; inc(c.meanings_by_number_of_glosses, m.glosses.length); const q = m.def.match(/[=►◄≈]/gu) || []; q.forEach(x => c.signs[x]++);
      if (!q.length) c.meanings_with_no_sign++; else { c.meanings_with_a_sign++; if (m.before) { c.meanings_with_words_before_the_first_sign++; if (/^literally/u.test(m.before)) c.of_them_literally++; if (/^exact meaning/u.test(m.before)) c.of_them_exact_meaning++; if (/^meaning (unsure|unknown)/u.test(m.before)) c.of_them_meaning_unsure++; } }
      if (m.domains.length === 1 && m.domains[0].includes('Names of People')) c.meanings_under_the_people_labels++; if (/NO DATA YET/u.test(m.def + m.glosses.join())) c.no_data_yet++; } } return c; };
const E2 = meaningsOf(load(V2)), E4 = meaningsOf(load(V4)); const by = new Map(E2.map(e => [e.id, e])); must(by.size === E2.length, 'one line an entry'); const mean = new Map(E2.flatMap(e => e.meanings.map(m => [m.id, m])));
fs.mkdirSync(OUT, { recursive: true }); const put = (f, s) => { fs.writeFileSync(path.join(OUT, f), s); return [f, Buffer.byteLength(s), sha(s)]; };
const jl = a => a.map(x => JSON.stringify(x)).join('\n') + '\n'; const wrote = [put('ubs-meanings-v0.9.2.jsonl', jl(E2)), put('ubs-meanings-v0.9.4.jsonl', jl(E4))];
// ---- the served rows
const ent = new Map(); for (const l of fs.readFileSync(ROWS, 'utf8').split('\n')) if (l) { const o = JSON.parse(l), a = o.rows.filter(r => r[1] === 'M18'); if (a.length) ent.set(o.k, new Map(a.map(r => [r[0] + ' ' + r[2], r[4]]))); }
const R = { rows: 0, keys: 0, a_whole_definition: 0, one_gloss: 0, both: 0, not_found: [], rows_that_meet_more_than_one_meaning: 0 };
const P = { pairs_of_key_and_meaning: 0, by_number_of_rows: {}, with_a_definition_row_only: 0, with_gloss_rows_only: 0, with_both: 0, further_rows_of_a_meaning_already_shown: 0 };
const K = { keys: 0, rows: 0, meanings_their_rows_stand_for: 0 }, before = { rows: 0, literally: 0, unsure: 0 }; const seen = new Set(), glossSeen = new Set(), lines = [], many = [], keys = [], other = new Map(); const G = { glosses_of_the_meanings_shown_under_a_key: 0, a_row_of_M18: 0, else_a_row_of_M17: 0, else_a_row_of_another_source: 0, no_row_of_the_key: 0, meanings_shown_with_no_gloss_of_theirs_in_M18: 0 };
for (const n of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort()) for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', n)))))) { const a = rows.filter(r => r[3] === 'M18'); if (a.length) { keys.push([k, a]); const o = {}; for (const r of rows) (o[r[3]] ||= new Set()).add(tight(r[1])); other.set(k, o); } }
keys.sort((a, b) => (a[0] < b[0] ? -1 : 1));
for (const [k, rows] of keys) { const line = [], per = new Map();
  for (const r of rows) { R.rows++; const h = sha(r[1]).slice(0, 16), es = ent.get(k)?.get(r[0] + ' ' + h); must(es, `${k} ${r[0]}: row-entries names it`);
    const t = tight(r[1]), M = es.flatMap(x => by.get(x)?.meanings || []), d = M.filter(m => served(m.def) === t), g = M.filter(m => m.glosses.some(x => tight(plain(x)) === t)), all = [...new Set([...d, ...g])], what = d.length && g.length ? 'both' : d.length ? 'definition' : g.length ? 'gloss' : 'not found';
    if (what === 'not found') R.not_found.push([k, r[0], r[1], es]); else R[{ both: 'both', definition: 'a_whole_definition', gloss: 'one_gloss' }[what]]++; if (all.length > 1) R.rows_that_meet_more_than_one_meaning++;
    if (d.length && d[0].before && d[0].parts.length) { before.rows++; if (/^literally/u.test(d[0].before)) before.literally++; if (/^meaning (unsure|unknown)/u.test(d[0].before)) before.unsure++; }
    for (const m of all) { seen.add(m.id); if (!per.has(m.id)) per.set(m.id, { d: 0, g: 0 }); const p = per.get(m.id); if (d.includes(m)) p.d++; else p.g++; } for (const m of g) glossSeen.add(m.id + ' ' + r[1]);
    line.push([r[0], h, what, all.map(m => m.id)]); }
  lines.push({ k, rows: line }); R.keys++;
  for (const p of per.values()) { P.pairs_of_key_and_meaning++; inc(P.by_number_of_rows, p.d + p.g); if (p.d && p.g) P.with_both++; else if (p.d) P.with_a_definition_row_only++; else P.with_gloss_rows_only++; P.further_rows_of_a_meaning_already_shown += p.d + p.g - 1; }
  for (const id of per.keys()) { const m = mean.get(id); let own = 0; for (const x of m.glosses) { const t = tight(plain(x)), o = other.get(k); G.glosses_of_the_meanings_shown_under_a_key++; if (o.M18.has(t)) { G.a_row_of_M18++; own++; } else if (o.M17?.has(t)) G.else_a_row_of_M17++; else if (Object.values(o).some(v => v.has(t))) G.else_a_row_of_another_source++; else G.no_row_of_the_key++; } if (!own) G.meanings_shown_with_no_gloss_of_theirs_in_M18++; }
  if (per.size && rows.length > per.size) { K.keys++; K.rows += rows.length; K.meanings_their_rows_stand_for += per.size; many.push([k, rows.length, per.size]); } }
wrote.push(put('ubs-row-meanings-v1.jsonl', jl(lines)));
const lack = E2.flatMap(e => e.meanings.filter(m => !seen.has(m.id)).map(m => [e, m])), all2 = E2.flatMap(e => e.meanings);
many.sort((a, b) => (b[1] - b[2]) - (a[1] - a[2]) || (a[0] < b[0] ? -1 : 1));
const out = { store_version: JSON.parse(fs.readFileSync(path.join(STORE, 'index.json'), 'utf8')).store_version, the_file: { 'v0.9.2': count(E2), 'v0.9.4': count(E4) }, served_rows: R, one_meaning_and_its_rows_under_a_key: P, keys_with_more_rows_than_meanings: { ...K, the_widest: many.slice(0, 12) },
  glosses_by_key: G, definition_rows_with_words_before_the_first_sign: before, of_ubs_v092: { meanings: all2.length, meanings_with_a_row: seen.size, meanings_with_no_row: lack.length, of_them_in_an_entry_no_row_names: lack.filter(([e]) => !e.meanings.some(m => seen.has(m.id))).length, glosses: all2.reduce((n, m) => n + m.glosses.length, 0), glosses_that_are_a_row: glossSeen.size, first_with_no_row: lack.slice(0, 8).map(([e, m]) => [e.id, e.lemma, m.def.slice(0, 90), m.gloss_line]) } };
wrote.push(put('compare-v1.json', JSON.stringify(out, null, 1) + '\n')); console.log(JSON.stringify({ ...out, served_rows: { ...R, not_found: [R.not_found.length, ...R.not_found.slice(0, 5)] } }, null, 1)); console.log(wrote.map(x => x.join(' ')).join('\n'));
