// build-picks-v2.mjs: 22 December 2026 AD. Corpus lane (Moses). The default picks over the reissued store. RULE.md was written first, RULE-v1.1.md before the second build.
// usage (cwd = this folder): node build-picks-v2.mjs <default picks folder> <word numbering folder> <STEP of 14 July> <STEP pinned> <macula-hebrew.tsv> <reissue run folder> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { readPlaces, letters, fold } from '../../step-places.mjs';
const [PICKS, NUM, OLDER, PIN, TSV, RUN, OUT] = process.argv.slice(2), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const h16 = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16), inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; }, cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const read = f => { const b = fs.readFileSync(f); return (/[.](?:gz|bin)$/u.test(f) ? zlib.gunzipSync(b) : b).toString('utf8'); }, jl = f => read(f).split('\n').filter(Boolean).map(l => JSON.parse(l));
fs.mkdirSync(path.join(OUT, 'default-picks-v2'), { recursive: true });
// ---- the store: rows by key, and rows by unit
const store = new Map(), byUbs = new Map(), byTbesh = new Map(), byEntry = new Map(), put = (m, u, r) => { m.has(u) || m.set(u, []); m.get(u).includes(r) || m.get(u).push(r); }, SH = path.join(RUN, 'route-store/shards'), all = crypto.createHash('sha256');
for (const f of fs.readdirSync(SH).filter(f => f.endsWith('.bin')).sort()) {
  all.update(fs.readFileSync(path.join(SH, f)));
  for (const [k, rows] of Object.entries(JSON.parse(read(path.join(SH, f))))) store.set(k, rows.map(r => {
    const o = { k, rank: r[0], t: fold(r[1]), m: r[3], h: h16(r[1]), x: r[10] || {} };
    if (o.m === 'M18') for (const [id] of o.x.ubs || []) put(byUbs, id, o);
    if (o.m === 'M19') for (const e of o.x.senses || []) put(byTbesh, e, o);
    for (const [m, s] of o.x.also || []) if (m === 'M19') for (const e of s) put(byTbesh, e, o);
    return o; }));
}
const VER = all.digest('hex').slice(0, 12), at = (k, rank, m, h) => (store.get(k) || []).find(r => r.rank === rank && r.m === m && r.h === h);
for (const o of jl(path.join(RUN, 'bdb-openings-v1.1.jsonl'))) if (o.m === 'M46') { const r = at(o.k, o.rank, o.m, o.sha); must(r, 'an opening without its row ' + o.entry); put(byEntry, o.entry, r); }
const NOKEY = new Set(jl(path.join(RUN, 'no-key-in-the-store-v1.jsonl')).map(o => o.m + ' ' + o.id));
const has = (r, m) => (r.x.also || []).some(a => a[0] === m), on = (ks, f) => { for (const k of ks) { const q = (store.get(k) || []).filter(f); if (q.length) return q; } return []; };
// ---- the picks of v1.2, STEP's own words, MACULA's senses
const V1 = path.join(PICKS, 'default-picks-v1'), old = [...jl(path.join(V1, 'rows-v1.jsonl')), ...['1.1', '1.2'].flatMap(v => jl(path.join(PICKS, `default-picks-v${v}/rows-added-v${v}.jsonl`)))], over = new Map();
for (const f of ['1.1/step-mend-v1.1', '1.2/step-mend-v1.2', '1.2/bdb-mend-v1.2']) for (const { book, p, ...o } of jl(path.join(PICKS, `default-picks-v${f}.jsonl`))) over.set(book + ' ' + p, { ...over.get(book + ' ' + p), ...o });
const stepKey = new Map(); for (const o of readPlaces({ picks: PICKS, numbering: NUM, older: OLDER, pin: PIN }).out) { const i = [o.book, o.p, o.n, fold(o.words)].join('|'); stepKey.has(i) || stepKey.set(i, new Set()); stepKey.get(i).add(o.key); }
const mac = new Map(), [head, ...tsv] = read(TSV).split(/\r?\n/u), col = Object.fromEntries(head.split('\t').map((n, i) => [n, i])), ID = 'xml:id' in col ? 'xml:id' : 'id';
for (const l of tsv) if (l) { const e = l.split('\t'), n = e[col.strongnumberx] ?? '', s = e[col.sensenumber] ?? ''; mac.set(e[col[ID]], { u: n ? 'H' + n + (s ? '.' + s : '') : '', k: letters(e[col.text]) }); }
// ---- the new lists
const no = [], idx = new Map(), rowsOut = [], S = { step_r: {}, step_v: {}, step_a: {}, macula: {}, ubs: {}, bdb: {} }, roads = {}, road = (s, n) => inc(roads[s] ??= {}, n), F = { store: VER, places: 0, picks: 0 };
const list = (s, src, rows, where, n, unit, words, key) => {
  inc(S[s], 'picks'); F.picks++; inc(S[s], !rows.length ? 'no_row' : rows[0].m === src ? 'first_row_of_its_own_source' : 'first_row_of_another_source'); if (rows.length > 1) inc(S[s], 'with_several_rows');
  if (!rows.length) { const why = NOKEY.has(src + ' ' + unit) ? 'no key' : key === '' ? 'no letters' : words == null ? 'no words' : 'not met'; inc(S[s], 'no_row, ' + why); no.push([...where, s, n, unit, words ?? null, why]); }
  return rows.map(r => { const i = [r.k, r.rank, r.m, r.h].join('|'); if (!idx.has(i)) { idx.set(i, rowsOut.length); rowsOut.push([r.k, r.rank, r.m, r.h]); } return idx.get(i); });
};
for (const f of fs.readdirSync(V1).filter(f => f.endsWith('.jsonl') && f !== 'rows-v1.jsonl').sort()) {
  const book = f.slice(0, -6), lines = [], num = new Map(jl(path.join(NUM, f)).filter(o => o.address).map(o => [o.address.replace(/\.(?=[^.]*$)/u, ':'), letters(o.s)]));
  for (const g of jl(path.join(V1, f))) {
    const o = { ...g, ...over.get(book + ' ' + g.p) }, w = num.get(g.p), W = [book, g.p], near = k2 => (a, b) => (b.k === w) - (a.k === w) || (b.k === k2) - (a.k === k2) || cmp(a.k, b.k) || a.rank - b.rank; must(w !== undefined, book + ' ' + g.p + ': a word'); F.places++;
    if (o.step) o.step = o.step.map(s => {
      const [n, kind, entry, meaning, words, rows] = s, t = fold(words ?? '');
      if (kind === 'r') {
        const its = stepKey.get([book, g.p, entry, t].join('|')), ks = [...new Set([w, ...(its || rows.map(i => old[i][0]))])]; if (!its) road('step r', 'no tie to a line of STEP');
        let q = on(ks, r => r.m === 'M4' && r.t === t); if (!q.length) q = on(ks, r => r.t === t && has(r, 'M4')); if (q.length) road('step r', q[0].k === w ? 'the key of our word' : 'another key');
        return [n, kind, entry, meaning, words, list('step_r', 'M4', q, W, n, entry, words), ...s.slice(6)];
      }
      let u = byTbesh.get(entry) || []; if (!u.length && t) { u = [...new Set([...byTbesh].filter(([e]) => e.slice(0, -1) === entry && /[A-Z]$/u.test(e)).flatMap(([, q]) => q))].filter(r => r.t === t); if (u.length) road('step ' + kind, 'the entry has a letter in the lexicon'); }
      const own = u.filter(r => r.m === 'M19'), k1 = s[6] ? letters(s[6][1]) : null;
      return [n, kind, entry, meaning, words, list('step_' + kind, 'M19', (own.length ? own : u).slice().sort((a, b) => (b.k === k1) - (a.k === k1) || near(null)(a, b)), W, n, entry, words ?? meaning), ...s.slice(6)];
    });
    if (o.macula) o.macula = [o.macula[0], o.macula[1].map((p, i) => {
      const m = mac.get(p[0]), t = fold(p[2] ?? ''); must(m, p[0] + ': a MACULA word');
      let q = on([m.k], r => r.m === 'M3' && r.t === t && (r.x.senses || []).some(e => e[0] === m.u)); if (q.length) road('macula', 'its words and its sense'); else { q = on([m.k], r => r.m === 'M3' && r.t === t); if (q.length) road('macula', 'its words'); else q = on([m.k], r => r.t === t && has(r, 'M3')); }
      return [p[0], p[1], p[2], list('macula', 'M3', q, W, i + 1, p[0] + ' ' + m.u, p[2], m.k), ...p.slice(4)];
    }), ...o.macula.slice(2)];
    if (o.ubs) o.ubs = o.ubs.map(p => [p[0], p[1], p[2].map(x => [x[0], x[1], x[2], list('ubs', 'M18', (byUbs.get(x[1]) || []).slice().sort(near(letters(p[1]))), W, x[0], x[1], x[2]), ...x.slice(4)]), ...p.slice(3)]);
    if (o.bdb) o.bdb = o.bdb.map(x => [x[0], x[1], x[2], x[3], list('bdb', 'M46', byEntry.get(x[1]) || [], W, x[0], x[1], x[3] ?? x[2]), ...x.slice(5)]);
    lines.push(JSON.stringify(o));
  }
  fs.writeFileSync(path.join(OUT, 'default-picks-v2', f), lines.join('\n') + '\n');
}
F.by_source = S; F.roads = roads; F.rows = rowsOut.length; F.rows_by_source = {}; for (const r of rowsOut) inc(F.rows_by_source, r[2]);
fs.writeFileSync(path.join(OUT, 'default-picks-v2/rows-v2.jsonl'), rowsOut.map(r => JSON.stringify(r)).join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'picks-with-no-row-v2.jsonl'), no.map(r => JSON.stringify(r)).join('\n') + '\n');
fs.writeFileSync(path.join(OUT, 'figures-v2.json'), JSON.stringify(F, null, 1) + '\n'); console.log(JSON.stringify(F, null, 1));
