// build-witnessed-v1.3.mjs: 22 December 2026 AD. Corpus lane (Moses). The witnessed orders over the reissued store. RULE.md was written first, RULE-v1.1.md before the first whole build, RULE-v1.2.md before the second.
// usage: node build-witnessed-v1.3.mjs <witnessed orders v1.2> <route-store of v236> <reissue run folder> <declarations-v1.json> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [ORD, WAS, RUN, DECL, OUT] = process.argv.slice(2), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const sha = s => crypto.createHash('sha256').update(s).digest('hex'), h16 = s => sha(s).slice(0, 16), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; }, gun = f => zlib.gunzipSync(fs.readFileSync(f)).toString('utf8');
const gz = s => { const b = zlib.gzipSync(Buffer.from(s), { level: 9 }); b[9] = 3; return b; };
const RULE = 'witnessed-whole-rule-v1.3-every-entry-names-its-row-and-counts-by-work', M_RULE = 'witnessed-whole-rule-v1.3: every reading is the whole text of the row it names in the reissued store; its credit is the credit of that row; by is every source that says these words at the key, works is by counted by work; alt leads when by is off, alt_by_work when the works are off';
const open = d => { const m = new Map(), v = crypto.createHash('sha256'); for (const f of fs.readdirSync(path.join(d, 'shards')).filter(f => f.endsWith('.bin')).sort()) { const b = fs.readFileSync(path.join(d, 'shards', f)); v.update(b); for (const [k, q] of Object.entries(JSON.parse(zlib.gunzipSync(b).toString('utf8')))) m.set(k, q); } return [m, v.digest('hex').slice(0, 12)]; };
const [was, V0] = open(WAS), [now, V1] = open(path.join(RUN, 'route-store')); must(V0 === '376ef288c0d3' && V1 === '3f355ab8a0d0', 'the stores are ' + V0 + ' and ' + V1);
const SRC = JSON.parse(fs.readFileSync(path.join(RUN, 'route-store/index.json'), 'utf8')).m_sources, LIC = JSON.parse(fs.readFileSync(DECL, 'utf8')).export_postures, work = m => SRC[m].work || m;
const went = new Map(); for (const l of gun(path.join(RUN, 'row-ledger-v1.jsonl.gz')).split('\n')) if (l) { const o = JSON.parse(l); if (o.was) went.set([o.k, ...o.was].join('|'), o); }
// ---- finding the row that was chosen
const flat = t => t.replace(/\s+/gu, ''), edge = t => t.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''), word = c => /[\p{L}\p{N}]/u.test(c || '');
const inside = (row, want) => { const f = flat(row), w = flat(want); for (let i = w ? f.indexOf(w) : -1; i >= 0; i = f.indexOf(w, i + 1)) if (!word(f[i - 1]) && !word(f[i + w.length])) return true; return false; };
const ROADS = [['its text exactly', (r, t) => r === t], ['spaces aside', (r, t) => flat(r) === flat(t)], ['the marks at its edges aside', (r, t) => edge(r) === edge(t)], ['whole words inside it', inside]];
// ---- the credit
const same = t => t.trim().replace(/\s+/gu, ' ').toLowerCase().replace(/\.$/u, ''), SIGN = /^(?:(?:X|×|\+) |\(\s*(?:X|×|\+)\s*\))/u, year = r => { const y = Number.parseInt(r[4], 10); return Number.isInteger(y) ? y : Infinity; };
const uniq = a => [...new Set(a)].sort();
const credit = (rows, r) => {
  const s = SRC[r[3]], y = year(r), t = same(r[1]), by = uniq(rows.filter(x => same(x[1]) === t).flatMap(x => [x[3], ...((x[10] || {}).also || []).map(a => a[0])]));
  return { lic: LIC[s.licensePosture].name, m: s.label, y: s.sourceYear, ...(y < Infinity ? { wy: String(y) } : {}), row: [r[0], r[3], h16(r[1])], by, works: uniq(by.map(work)) };
};
const lead = (rows, off) => {
  const q = rows.map((r, i) => ({ r, i, y: year(r) })).filter(x => !off.has(x.r[3]) && !(x.r[10] || {}).nothing_shown && !(x.r[10] || {}).repeats);
  q.sort((a, b) => SIGN.test(a.r[1]) - SIGN.test(b.r[1]) || (a.y > 1940) - (b.y > 1940) || (a.y === b.y ? 0 : a.y - b.y) || a.r[0] - b.r[0] || a.i - b.i); return q.length ? q[0].r : null;
};
const second = (rows, off) => { const r = lead(rows, off); return r ? { text: r[1], ...credit(rows, r) } : null; };
// ---- the books
fs.mkdirSync(path.join(OUT, 'witnessed-orders-v1.3'), { recursive: true });
const from = fs.readFileSync(path.join(ORD, 'index.json')), index = JSON.parse(from), changes = [], dropped = [], F = { store_was: V0, store: V1, entries: 0, by_column: {}, found_by: {}, went: {}, credited_to: {} };
for (const f of fs.readdirSync(ORD).filter(f => f.endsWith('.bin')).sort()) {
  const book = f.slice(0, -4), z = JSON.parse(gun(path.join(ORD, f))); z.rule = RULE; z.taken_from = 'part B of the reissue, from ' + z.taken_from; z.reissued_on = '2026-12-22';
  for (const [col, c] of Object.entries(z.columns)) {
    const C = F.by_column[col] ??= { entries: 0, the_same_value: 0, another_value: 0, dropped: 0 }, E = {}, ME = {};
    for (const [k, text] of Object.entries(c.entries)) {
      const M = c.m_entries[k], src = Object.keys(SRC).filter(m => SRC[m].label === M.m && M.by.includes(m)); must(src.length < 2, book + ' ' + k + ': ' + M.m); C.entries++; F.entries++; if (!src.length) inc(F, 'credited_to_a_source_that_is_gone');
      const old = was.get(k) || [], own = old.filter(r => r[3] === src[0]), other = old.filter(r => r[3] !== src[0] && M.by.includes(r[3])); let r, how;
      for (const [q, n, g] of [...ROADS.slice(0, 3).map(x => [own, ...x]), ...ROADS.slice(0, 3).map(([n, g]) => [other, 'another source in by: ' + n, g]), [own, ...ROADS[3]], [src.length ? [] : other, ...ROADS[3]]]) { r = q.find(x => g(x[1], text)); if (r) { how = n; break; } }
      const id = r && [r[0], r[3], h16(r[1])], o = r && went.get([k, ...id].join('|')), to = o ? o.now[0] : id, rows = now.get(k) || [], n = to && rows.find(x => x[0] === to[0] && x[3] === to[1] && h16(x[1]) === to[2]);
      if (!n) { must(!r || (o && !o.now.length), book + ' ' + col + ' ' + k + ': the ledger names a row that does not stand'); C.dropped++; dropped.push({ book, column: col, key: k, text, credit: M, why: r ? 'the row is gone' : 'no row of the source credited holds the value' }); continue; }
      inc(F.found_by, how); inc(F.went, o ? o.what + (o.now.length > 1 ? ' into several' : '') : 'not listed, unchanged'); inc(F.credited_to, n[3]);
      const m = credit(rows, n), alt = second(rows, new Set(m.by)), off = new Set(Object.keys(SRC).filter(x => m.works.includes(work(x)))), aw = second(rows, off);
      const words = n[3] === 'M18' && r[1] !== n[1] ? { words: r[1] } : {}, e = { ...m, ...words, ...(alt ? { alt } : {}), ...(JSON.stringify(aw) === JSON.stringify(alt) ? {} : { alt_by_work: aw }), built_from_row: true };
      E[k] = n[1]; ME[k] = e;
      const x = { value: n[1] !== text, credit: ['lic', 'm', 'y', 'wy'].some(a => M[a] !== e[a]), by: M.by.join() !== e.by.join(), alt: (M.alt || {}).text !== (e.alt || {}).text }, what = Object.keys(x).filter(a => x[a]);
      C[x.value ? 'another_value' : 'the_same_value']++; for (const a of what) if (a !== 'value') inc(C, 'another_' + a);
      if (e.alt_by_work !== undefined) inc(C, 'with_alt_by_work'); if (!alt) inc(C, 'no_second_reading'); if (e.by.length > 1) inc(C, 'more_than_one_source'); if (e.works.length > 1) inc(C, 'more_than_one_work');
      if (what.length) changes.push({ book, column: col, key: k, what, row_was: id, row: e.row, ...(x.value ? { was: text } : {}), ...(x.credit ? { credit_was: [M.m, M.wy ?? null] } : {}), ...(x.by ? { by_was: M.by } : {}), ...(x.alt ? { alt_was: M.alt ? [M.alt.text, M.alt.by] : null } : {}) });
    }
    c.entries = E; c.m_entries = ME; c.order_sha256 = sha(JSON.stringify(E)); c.m_sha256 = sha(JSON.stringify(ME)); for (const n of ['order_file', 'm_file']) { must(c[n].includes('-whole-v1.2-'), c[n]); c[n] = c[n].replace('-whole-v1.2-', '-whole-v1.3-'); }
    c.version = 'whole-v1.3'; c.build = 'moses-witnessed-whole-v1.3'; c.store_version_rows_and_years = V1; c.values_are = 'served row text, whole, verbatim bytes; nothing joined, trimmed or typed'; c.m_rule = M_RULE;
    Object.assign(index.books[book].columns[col], { order_sha256: c.order_sha256, m_sha256: c.m_sha256, reissued: Object.keys(E).length });
  }
  const b = gz(JSON.stringify(z)); fs.writeFileSync(path.join(OUT, 'witnessed-orders-v1.3', f), b); index.books[book].sha256 = sha(b);
}
F.changed = changes.length; F.dropped = dropped.length; Object.assign(index, { rule: RULE, version: 'whole-v1.3' });
index.carried = { relay: 'v249', from: { relay: 'v236', index_sha256: sha(from), carried: index.carried }, stores: { was: V0, now: V1 }, counts: F.by_column, chosen_row_found_by: F.found_by, dropped: dropped.length };
fs.writeFileSync(path.join(OUT, 'witnessed-orders-v1.3/index.json'), JSON.stringify(index, null, 1) + '\n');
fs.writeFileSync(path.join(OUT, 'changes-v1.3.jsonl.gz'), gz(changes.map(x => JSON.stringify(x) + '\n').join(''))); fs.writeFileSync(path.join(OUT, 'dropped-v1.3.jsonl'), dropped.map(x => JSON.stringify(x) + '\n').join(''));
fs.writeFileSync(path.join(OUT, 'figures-v1.3.json'), JSON.stringify(F, null, 1) + '\n'); console.log(JSON.stringify(F, null, 1));
