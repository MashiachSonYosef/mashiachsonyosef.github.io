// scan-span-pieces-v1.mjs — 20 December 2026 AD. Corpus lane (Moses). Item 2, pattern A, over the served span store (span-store v2.1, one
// file per book): every record of one of the twelve Bible dictionaries, its text read against v230's rows for that source at the record's key
// (as written, and with the maqaf taken out). Counted once per key, text and source.
// usage (cwd = this folder): node scan-span-pieces-v1.mjs <span-store folder>   writes run-1/span-pieces-v1.json
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const TWELVE = ['M9', 'M14', 'M5', 'M46', 'M4', 'M19', 'M3', 'M18', 'M17', 'M97', 'M33', 'M7', 'M45'];
const rows = new Map();
for (const l of zlib.gunzipSync(fs.readFileSync('inputs/v230/rows-v1.jsonl.gz')).toString('utf8').split('\n')) {
  if (!l) continue; const r = JSON.parse(l); if (!TWELVE.includes(r[1])) continue;
  const k = r[0] + '|' + r[1]; const e = rows.get(k) || { piece: new Map(), whole: new Set() }; rows.set(k, e);
  for (const w of r[6]) e.whole.add(w[0]); if (r[3] === 'whole') for (const p of r[5]) e.whole.add(p); else for (const p of r[5]) e.piece.set(p, r[6].map(w => w[0]));
}
const DIR = process.argv[2]; const seen = new Set(); const C = {}; const ex = [];
for (const f of fs.readdirSync(DIR).filter(f => f.endsWith('.json')).sort()) {
  const o = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
  for (const [key, recs] of Object.entries(o.keys || {})) for (const r of recs) {
    const m = r.slots[3], t = r.slots[1]; if (!TWELVE.includes(m)) continue; const id = key + '|' + t + '|' + m; if (seen.has(id)) continue; seen.add(id);
    const c = C[m] ||= { records: 0, piece: 0, whole: 0, no_v230_rows_at_key: 0 }; c.records++;
    const e = rows.get(key + '|' + m) || rows.get(key.replace(/־/gu, '') + '|' + m);
    if (!e) { c.no_v230_rows_at_key++; continue; }
    if (e.piece.has(t) && !e.whole.has(t)) { c.piece++; if (ex.length < 30) ex.push({ book: f, key, m, text: t, whole_unit: e.piece.get(t) }); } else if (e.whole.has(t)) c.whole++;
  }
}
const s = JSON.stringify({ counts: C, examples: ex }, null, 1) + '\n'; fs.writeFileSync('run-1/span-pieces-v1.json', s); console.log(JSON.stringify({ C, sha256: sha(s) }));
