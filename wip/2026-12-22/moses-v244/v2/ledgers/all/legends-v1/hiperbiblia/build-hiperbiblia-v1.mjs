// build-hiperbiblia-v1.mjs: 22 December 2026 AD. Corpus lane (Moses). The Hiperbiblia SDBH by its own legend: its pages met to UBS's meanings, and the served M17 rows met to those meanings.
// RULE.md was written first. It changes nothing served. usage (cwd = this folder): node build-hiperbiblia-v1.mjs <hiperbiblia-sdbh.json> <ubs-meanings-v0.9.2.jsonl.gz> <v236 route-store dir> <ubs-row-meanings-v1.jsonl.gz> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [HB, UBS, STORE, UROWS, OUT] = process.argv.slice(2), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const sha = b => crypto.createHash('sha256').update(b).digest('hex'), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; }, letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, ''), tight = s => s.replace(/[\s\p{Cf}]+/gu, ''), low = s => s.replace(/\s+/gu, ' ').trim().toLowerCase();
const items = s => { const o = []; let d = 0, b = ''; for (const c of s) { if (c === '(') d++; if (c === ')') d--; if (c === ';' && d <= 0) { o.push(b.trim()); b = ''; } else b += c; } o.push(b.trim()); return o.filter(Boolean); };
// the site prints a link as the Hebrew word it points to; three ways, since UBS writes a few of its tags with escaped brackets
const words = s => s.replace(/&lt;/gu, '<').replace(/&gt;/gu, '>'), link = s => s.replace(/\{L:([^<}]*)(?:<([^}]*?)>?)?\}/gu, (_, w, x) => x?.replace(/^[\w-]+:/u, '') ?? w).replace(/\{\w:([^<}]*)(?:<[^}]*)?\}/gu, '$1'), shown = [s => link(words(s)), s => words(link(s))];
const J = JSON.parse(fs.readFileSync(HB, 'utf8')).records, U = zlib.gunzipSync(fs.readFileSync(UBS)).toString().trim().split('\n').map(l => JSON.parse(l)), of = {}; for (const e of U) for (const s of e.strong) (of[s.replace(/^([AH])0*/u, '$1')] ??= []).push(e);
const c = { pages: J.length, pages_with_no_entry: 0, entries: 0, entries_on_more_than_one_ubs_entry: 0, senses: 0, entries_with_more_than_one_sense: 0, pages_whole: 0, pages_not_whole: 0, summary_is_all: 0, summary_stops_at_eight: 0, summary_other: 0, most_items_in_a_summary: 0 }, odd = [], E = [];
for (const r of J) {
  if (/^No lexicon entry found/u.test(r.summary)) { c.pages_with_no_entry++; continue; }
  const u = of[r.id]; must(u, r.id + ': a UBS entry'); const M = u.flatMap(e => e.meanings); c.entries++; if (u.length > 1) c.entries_on_more_than_one_ubs_entry++; c.senses += M.length; if (M.length > 1) c.entries_with_more_than_one_sense++;
  let p = r.full_entry_text; p = tight(p.slice(p.indexOf(' PL EN ') + 7).replace(/\s*Verse counts in the source texts .*$|\s*UBS Dictionary of Biblical Hebrew ©.*$/su, '')); must(p.startsWith(tight(r.summary)), r.id + ': the summary stands first'); p = p.slice(tight(r.summary).length);
  const forms = m => shown.flatMap(f => ['', m.part_of_speech || '', r.part_of_speech].map(w => tight(m.domains.join('') + w + f(m.def) + m.glosses.filter(Boolean).map(f).join('·'))));
  let whole = true, q = p; for (const m of M) { const w = forms(m).find(x => q.startsWith(x)); if (!w) { whole = false; break; } q = q.slice(w.length); } if (q) whole = false; c[whole ? 'pages_whole' : 'pages_not_whole']++;
  if (!whole) { let rest = p, missing = 0; for (const m of M) { const w = forms(m).find(x => rest.includes(x)); if (w) rest = rest.replace(w, () => '¦'); else missing++; } odd.push([r.id, missing, rest.replace(/¦+/gu, '¦')]); }
  const seen = new Map(); for (const m of M) for (const g of m.glosses) if (g && !seen.has(low(words(g)))) seen.set(low(words(g)), words(g)); const g = [...seen.values()], S = low(r.summary); c.most_items_in_a_summary = Math.max(c.most_items_in_a_summary, items(r.summary).length);
  const all = low(g.join('; ')) === S, eight = low(g.slice(0, 8).join('; ')) === S; c[all ? 'summary_is_all' : eight ? 'summary_stops_at_eight' : 'summary_other']++; if (!all && !eight) odd.push([r.id, 'summary', r.summary, g.join('; ')]);
  E.push({ id: r.id, k: letters(r.headword), M, items: new Set(items(r.summary)) });
}
// ---- the served rows, and the meanings v239 found under each key's M18 rows
const under = new Map(zlib.gunzipSync(fs.readFileSync(UROWS)).toString().trim().split('\n').map(l => JSON.parse(l)).map(o => [o.k, new Set(o.rows.flatMap(r => r[3]))]));
const byKey = new Map(); for (const e of E) (byKey.get(e.k) ?? byKey.set(e.k, []).get(e.k)).push(e);
const keys = new Map(); for (const f of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort()) for (const [k, rows] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', f)))))) if (rows.some(r => r[3] === 'M17')) keys.set(k, rows);
const n = { rows: 0, keys: keys.size, rows_with_a_sense: 0, rows_with_no_sense: 0, rows_under_more_than_one_sense: 0, rows_that_say_no_data_yet: 0, year: {}, keys_with_more_than_one_row: 0, rows_on_them: 0, lines_on_them_when_grouped_by_sense: 0, rows_on_a_key_with_ubs_rows: 0, rows_that_read_the_same_as_a_ubs_row: 0, rows_with_a_sense_that_has_a_ubs_row_there: 0, most_rows: [] }, not = { renderings: 0, keys: 0, in_no_row_of_the_key: 0, past_the_eighth_on_the_page: 0, on_the_line_at_the_top: 0, by_other: {}, senses_with_no_row_of_m17: 0 }, A = [], B = [], none = [];
for (const [k, rows] of [...keys].sort((a, b) => a[0] < b[0] ? -1 : 1)) {
  const mine = rows.filter(r => r[3] === 'M17'), ents = byKey.get(k) || [], out = [], lines = new Set(), ubs = new Set(rows.filter(r => r[3] === 'M18').map(r => low(r[1]))), used = new Set();
  for (const r of mine) {
    n.rows++; inc(n.year, r[4]); const hit = ents.filter(e => e.items.has(r[1])); must(hit.length, `${k} ${r[1]}: an entry`); hit.forEach(e => used.add(e)); if (/NO DATA YET/u.test(r[1])) n.rows_that_say_no_data_yet++;
    const s = [...new Set(hit.flatMap(e => e.M.filter(m => m.glosses.some(g => low(words(g)) === low(r[1]))).map(m => m.id)))]; n[s.length ? 'rows_with_a_sense' : 'rows_with_no_sense']++; if (s.length > 1) n.rows_under_more_than_one_sense++; if (!s.length) none.push([k, r[0], r[1]]);
    if (s.some(x => under.get(k)?.has(x))) n.rows_with_a_sense_that_has_a_ubs_row_there++; lines.add(s[0] ?? r[1]); if (ubs.size) n.rows_on_a_key_with_ubs_rows++; if (ubs.has(low(r[1]))) n.rows_that_read_the_same_as_a_ubs_row++; out.push([r[0], sha(r[1]).slice(0, 16), hit.map(e => e.id), s]);
  }
  if (mine.length > 1) { n.keys_with_more_than_one_row++; n.rows_on_them += mine.length; n.lines_on_them_when_grouped_by_sense += lines.size; } n.most_rows.push([k, mine.length]); A.push({ k, rows: out });
  const have = new Set(mine.map(r => low(r[1]))), left = new Map(), bare = new Set();
  for (const e of used) for (const m of e.M) {
    if (!m.glosses.some(g => have.has(low(words(g))))) bare.add(m.id);
    for (const g of m.glosses) { const x = words(g).trim(), l = low(x); if (!x || have.has(l)) continue; const o = left.get(l) ?? left.set(l, { x, ids: new Set(), s: new Set(), top: false }).get(l); o.ids.add(e.id); o.s.add(m.id); if ([...e.items].some(i => low(i) === l)) o.top = true; }
  }
  not.senses_with_no_row_of_m17 += bare.size; const miss = [...left].map(([l, o]) => { const by = rows.find(r => r[3] !== 'M17' && low(r[1]) === l)?.[3] ?? null; not.renderings++; not[o.top ? 'on_the_line_at_the_top' : 'past_the_eighth_on_the_page']++; if (by) inc(not.by_other, by); else not.in_no_row_of_the_key++; return [o.x, [...o.ids], [...o.s], by]; });
  if (miss.length) { not.keys++; B.push({ k, not_served: miss }); }
}
n.most_rows = n.most_rows.sort((a, b) => b[1] - a[1]).slice(0, 6);
fs.mkdirSync(OUT, { recursive: true }); const jl = a => a.map(x => JSON.stringify(x)).join('\n') + '\n', put = (f, s) => { fs.writeFileSync(path.join(OUT, f), s); console.log(f, Buffer.byteLength(s), sha(s)); };
put('hiperbiblia-rows-v1.jsonl', jl(A)); put('hiperbiblia-not-served-v1.jsonl', jl(B)); put('counts-v1.json', JSON.stringify({ pages: c, served: n, not_served: not, rows_with_no_sense: none, odd_pages: odd }, null, 1) + '\n');
