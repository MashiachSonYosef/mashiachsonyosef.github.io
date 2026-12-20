// count-m46-shared-rows-v1.mjs — 20 December 2026 AD. Corpus lane (Moses). v230's rows-v1 marks an M46 row «smaller» key-wide. A row holds
// one text under one key, and BDB has several records under one letters key (Hebrew and Biblical Aramaic, homonyms). This counts the M46
// rows v230 marks smaller whose every piece is a whole marked stretch of some record under that key (headword from <bdbheb> or <bdbarc>).
// usage (cwd = this folder): node count-m46-shared-rows-v1.mjs <999 footsteps>   writes run-1/m46-shared-rows-v1.json
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
const FOOT = process.argv[2]; const ub = await import(pathToFileURL(path.join(FOOT, 'definition-poc/scripts/lib/unabridged_bdb_routes.mjs')).href);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const csv = fs.readFileSync(path.join(FOOT, ub.UNABRIDGED_BDB_CACHE_REL, ub.UNABRIDGED_BDB_CSV)).toString('utf8').split('\n');
const letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, '').replace(/ך/gu, 'כ').replace(/ם/gu, 'מ').replace(/ן/gu, 'נ').replace(/ף/gu, 'פ').replace(/ץ/gu, 'צ');
const trimEnds = s => s.replace(/^[\s,;:–—-]+|[\s,;:–—-]+$/gu, '').trim();
const whole = new Map(); // key -> Map(text -> [BDBid])
for (const line of csv) {
  const id = line.slice(0, line.indexOf('\t')); if (!/^BDB\d+$/u.test(id)) continue;
  const hm = line.match(/<(bdbheb|bdbarc)>([\s\S]*?)<\/\1>/iu); if (!hm) continue; const k = letters(ub.bdbHtmlText(hm[2])); if (!k) continue;
  const m = whole.get(k) || new Map(); whole.set(k, m);
  for (const s of line.matchAll(/<(highlightword|highlight)>([\s\S]*?)<\/\1>/giu)) { const t = trimEnds(ub.bdbHtmlText(s[2])); if (t) m.set(t, [...new Set([...(m.get(t) || []), id])]); }
}
const C = { m46_rows: 0, smaller: 0, smaller_every_piece_whole_in_a_record_at_the_key: 0, by_why: {} }; const ex = [];
for (const l of zlib.gunzipSync(fs.readFileSync('inputs/v230/rows-v1.jsonl.gz')).toString('utf8').split('\n')) {
  if (!l.includes('"M46"')) continue; const r = JSON.parse(l); if (r[1] !== 'M46') continue; C.m46_rows++;
  if (r[3] !== 'smaller') continue; C.smaller++;
  const m = whole.get(letters(r[0])); const ids = r[5].map(p => m?.get(p));
  if (r[5].length && ids.every(Boolean)) { C.smaller_every_piece_whole_in_a_record_at_the_key++; C.by_why[r[4]] = (C.by_why[r[4]] || 0) + 1; if (ex.length < 40) ex.push({ key: r[0], rank: r[2], why: r[4], pieces: r[5], v230_whole: r[6].map(x => x[0]), records_marking_each_piece_whole: ids }); }
}
const s = JSON.stringify({ rows_v1_sha256: sha(fs.readFileSync('inputs/v230/rows-v1.jsonl.gz')), counts: C, first_40: ex }, null, 1) + '\n';
fs.writeFileSync('run-1/m46-shared-rows-v1.json', s); console.log(JSON.stringify({ C, sha256: sha(s) }));
