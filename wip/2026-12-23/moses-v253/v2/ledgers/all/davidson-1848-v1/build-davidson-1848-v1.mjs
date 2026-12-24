// build-davidson-1848-v1.mjs: 23 December 2026 AD. Corpus lane (Moses). Davidson's rows at 1848, by RULE.md.
// usage: node build-davidson-1848-v1.mjs <shards of 3f355ab8a0d0> <witnessed-orders-v1.3> <out dir>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [SH, ORD, OUT] = process.argv.slice(2), sha = b => crypto.createHash('sha256').update(b).digest('hex'), must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const gun = f => zlib.gunzipSync(fs.readFileSync(f)).toString('utf8'), gz = s => { const b = zlib.gzipSync(Buffer.from(s, 'utf8'), { level: 9 }); b[9] = 3; return b; }, M = 'M97', WAS = '1855', NOW = '1848';
const year = r => { const y = Number.parseInt(r[4], 10); return Number.isInteger(y) ? y : Infinity; };
const first = l => l.map((r, i) => [r, i]).sort(([a, i], [b, j]) => (year(a) > 1940) - (year(b) > 1940) || (year(a) === year(b) ? 0 : year(a) - year(b)) || a[0] - b[0] || i - j).map(([, i]) => i).join();
fs.mkdirSync(path.join(OUT, 'shards'), { recursive: true }); fs.mkdirSync(path.join(OUT, 'witnessed-orders-v1.3'), { recursive: true });
const before = crypto.createHash('sha256'), after = crypto.createHash('sha256'), list = [], shards = {}, books = {}; let keys = 0, seconds = 0;
for (const f of fs.readdirSync(SH).filter(f => f.endsWith('.bin')).sort()) {
  const b = fs.readFileSync(path.join(SH, f)), o = JSON.parse(zlib.gunzipSync(b).toString('utf8')); before.update(b); let hit = false;
  for (const [k, l] of Object.entries(o)) {
    const own = l.filter(r => r[3] === M); if (!own.length) continue; keys++; hit = true; const order = first(l);
    must(l.every(r => r[3] === M || year(r) < 1848 || year(r) > 1855), k + ': another source between the two years');
    for (const r of own) { must(r[4] === WAS, k + ': ' + r[4]); r[4] = NOW; list.push({ k, row: [r[0], M, sha(r[1]).slice(0, 16)], was: WAS, now: NOW }); }
    must(first(l) === order, k + ': the order moves');
  }
  const n = hit ? gz(JSON.stringify(o)) : b; after.update(n); if (hit) { fs.writeFileSync(path.join(OUT, 'shards', f), n); shards[f] = { was: sha(b), now: sha(n), bytes: n.length }; }
}
const was = before.digest('hex').slice(0, 12), now = after.digest('hex').slice(0, 12); must(was === '3f355ab8a0d0', 'the store is ' + was);
const index = JSON.parse(fs.readFileSync(path.join(ORD, 'index.json'), 'utf8'));
for (const f of fs.readdirSync(ORD).filter(f => f.endsWith('.bin')).sort()) {
  const book = f.slice(0, -4), z = JSON.parse(gun(path.join(ORD, f))); let n = 0;
  for (const [col, c] of Object.entries(z.columns)) {
    let m = 0; for (const e of Object.values(c.m_entries)) for (const x of [e, e.alt, e.alt_by_work]) if (x?.row?.[1] === M) { must(x.wy === WAS, book + ': ' + x.wy); x.wy = NOW; m++; }
    if (m) { n += m; c.m_sha256 = sha(JSON.stringify(c.m_entries)); index.books[book].columns[col].m_sha256 = c.m_sha256; }
  }
  if (n) { const b = gz(JSON.stringify(z)); fs.writeFileSync(path.join(OUT, 'witnessed-orders-v1.3', f), b); index.books[book].sha256 = sha(b); books[book] = n; seconds += n; }
}
fs.writeFileSync(path.join(OUT, 'witnessed-orders-v1.3/index.json'), JSON.stringify(index, null, 1) + '\n'); fs.writeFileSync(path.join(OUT, 'davidson-rows-1848-v1.jsonl'), list.map(x => JSON.stringify(x) + '\n').join(''));
const F = { store_was: was, store_now: now, rows: list.length, keys, shards_changed: Object.keys(shards).length, orders_moved: 0, second_readings: seconds, books_changed: Object.keys(books).length, shards, books };
fs.writeFileSync(path.join(OUT, 'figures-v1.json'), JSON.stringify(F, null, 1) + '\n'); console.log({ ...F, shards: 0, books: 0 });
