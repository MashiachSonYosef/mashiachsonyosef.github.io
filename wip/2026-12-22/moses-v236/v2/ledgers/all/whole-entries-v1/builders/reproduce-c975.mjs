// reproduce-c975.mjs — 22 December 2026 AD. Corpus lane (Moses). Lays v230.3's made-spaces lists on store 6aac5d19a7ee the way the page
// lane's apply-made-spaces-v1 writes slot 9, to see that the page's landed store (c975f4411701, by its letter) is what comes out.
// usage: node reproduce-c975.mjs --store <route-store dir, written in place> --lists <v230.3 run-1>
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const arg = n => process.argv[process.argv.indexOf('--' + n) + 1]; const ST = arg('store'), LS = arg('lists');
const L = { M9: 'openscriptures_strongs.made-spaces-v1.2.jsonl', M5: 'openscriptures_bdb_1906.made-spaces-v1.2.jsonl', M46: 'unabridged_bdb_1906.made-spaces-v2.2.jsonl' };
const by = {}; for (const [m, f] of Object.entries(L)) by[m] = new Map(fs.readFileSync(path.join(LS, f), 'utf8').split('\n').filter(Boolean).map(l => { const o = JSON.parse(l); return [o.text, o]; }));
const names = fs.readdirSync(path.join(ST, 'shards')).sort(); const h = crypto.createHash('sha256'); let bytes = 0; const diff = [];
for (const n of names) { const p = path.join(ST, 'shards', n); let b = fs.readFileSync(p); const body = JSON.parse(zlib.gunzipSync(b)); let t = false;
  for (const [k, rows] of Object.entries(body)) for (const r of rows) { const m = String(r[3]); if (!by[m]) continue;
    const c = x => { const l = by[m].get(String(x ?? '')); return l && l.closes && l.closes.length ? l.closes : null; };
    const a = c(r[1]), d = c(r[2]); const has = r[9] ?? null; const l1 = by[m].get(String(r[1] ?? '')), l2 = by[m].get(String(r[2] ?? ''));
    const want = a || d ? [a, d] : null;
    if (JSON.stringify(has) === JSON.stringify(want)) continue;
    diff.push([m, k, r[0], has, want, !!(l1 && l1.note || l2 && l2.note)]);
    if (m === 'M5' && !(l1 && l1.note || l2 && l2.note)) { if (want) { while (r.length <= 9) r.push(null); r[9] = want; } else r[9] = null; while (r.length > 7 && r[r.length - 1] === null) r.length -= 1; t = true; } }
  if (t) { b = zlib.gzipSync(Buffer.from(JSON.stringify(body)), { level: 9 }); fs.writeFileSync(p, b); }
  h.update(b); bytes += b.length; }
const c = {}; for (const d of diff) { const q = d[0] + (d[5] ? ' note' : ''); c[q] = (c[q] || 0) + 1; }
console.log(h.digest('hex').slice(0, 12), bytes, c, JSON.stringify(diff.filter(d => d[0] === 'M5').slice(0, 6)));
