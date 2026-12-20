// check-bdb-picks-whole-v1.mjs — 20 December 2026 AD. Corpus lane (Moses). Every BDB default pick's words, read against its own
// record's marks in the unabridged BDB (M46): is each word a whole marked stretch of that record, a point's lead, or a piece of a
// stretch? Then every pick word that v230's rows-v1 marks «smaller» at the record's key, with what the record itself marks.
// usage (cwd = this folder): node check-bdb-picks-whole-v1.mjs <999 footsteps>   writes run-1/bdb-picks-whole-v1.json
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const FOOT = process.argv[2]; must(FOOT && fs.existsSync(FOOT), 'give the 999 footsteps folder');
const ub = await import(pathToFileURL(path.join(FOOT, 'definition-poc/scripts/lib/unabridged_bdb_routes.mjs')).href);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const PICKS = '../moses-default-picks-v1';
const CSV = path.join(FOOT, ub.UNABRIDGED_BDB_CACHE_REL, ub.UNABRIDGED_BDB_CSV); const csv = fs.readFileSync(CSV);
const trimEnds = s => s.replace(/^[\s,;:–—-]+|[\s,;:–—-]+$/gu, '').trim();
const recs = new Map(); const lines = csv.toString('utf8').split('\n');
for (let n = 2; n <= lines.length; n++) {
  const line = lines[n - 1]; const id = line.slice(0, line.indexOf('\t')); if (!/^BDB\d+$/u.test(id)) continue;
  const rec = ub.extractUnabridgedBdbRecord(line, n); if (!rec) continue;
  const stretches = [...line.matchAll(/<(highlightword|highlight)>([\s\S]*?)<\/\1>/giu)].map(m => trimEnds(ub.bdbHtmlText(m[2]))).filter(Boolean);
  recs.set(id, { key: rec.normalizedKey, routes: rec.routes, stretches });
}
// the picks as they stand: v1's bdb arrays, with v1.2's bdb mend laid over them (v1.1 mends STEP only)
const books = fs.readdirSync(path.join(PICKS, 'default-picks-v1')).filter(f => f.endsWith('.jsonl')).map(f => f.replace(/\.jsonl$/u, ''));
const at = new Map();
for (const b of books) for (const l of fs.readFileSync(path.join(PICKS, 'default-picks-v1', b + '.jsonl'), 'utf8').split('\n').filter(Boolean)) { const o = JSON.parse(l); if (o.bdb) at.set(b + ' ' + o.p, o.bdb); }
let mended = 0; for (const l of fs.readFileSync(path.join(PICKS, 'default-picks-v1.2/bdb-mend-v1.2.jsonl'), 'utf8').split('\n').filter(Boolean)) { const o = JSON.parse(l); at.set(o.book + ' ' + o.p, o.bdb); mended++; }
// v230's rows at M46: key -> word -> [{rank, status, why, whole}]
const v230 = new Map();
for (const l of zlib.gunzipSync(fs.readFileSync('inputs/v230/rows-v1.jsonl.gz')).toString('utf8').split('\n')) {
  if (!l.includes('"M46"')) continue; const r = JSON.parse(l); if (r[1] !== 'M46') continue;
  const k = v230.get(r[0]) || new Map(); v230.set(r[0], k);
  for (const w of r[5]) { const a = k.get(w) || []; a.push({ rank: r[2], status: r[3], why: r[4], whole: r[6].map(x => x[0]) }); k.set(w, a); }
}
const C = { places: 0, picks: 0, words: 0, by_kind: {}, no_record: 0 }; const pieces = [], v230Smaller = [];
for (const [place, arr] of at) {
  C.places++;
  for (const pk of arr) {
    C.picks++; const [, id, meaning, words] = pk; const rec = recs.get(id); if (!rec) { C.no_record++; continue; }
    if (!words) continue;
    for (const w of words.split(' / ')) {
      C.words++;
      const route = rec.routes.find(r => r.text === w);
      const kind = !route ? 'not a route of its record' : route.routeType === 'highlightword' || route.routeType.endsWith('_highlight') ? 'a whole marked stretch' : 'a point lead (no stretch in the point)';
      C.by_kind[kind] = (C.by_kind[kind] || 0) + 1;
      const holder = rec.stretches.filter(s => s !== w && s.split(/\s*[,;]\s*/u).includes(w));
      if (kind !== 'a whole marked stretch' && holder.length) pieces.push({ place, id, meaning, word: w, kind, stretches_holding_it: holder });
      const vs = (v230.get(rec.key)?.get(w) || []).filter(x => x.status === 'smaller');
      if (vs.length) v230Smaller.push({ place, id, key: rec.key, meaning, word: w, the_record_marks_it: kind, record_stretches: rec.stretches.slice(0, 12), v230_rows: vs });
    }
  }
}
const out = { inputs: { bdb_csv_sha256: sha(csv), rows_v1_sha256: sha(fs.readFileSync('inputs/v230/rows-v1.jsonl.gz')), places_with_bdb: C.places, v1_2_mend_lines: mended }, counts: C,
  picks_that_are_a_piece_of_a_stretch_of_their_own_record: pieces, pick_words_v230_marks_smaller: v230Smaller };
fs.mkdirSync('run-1', { recursive: true }); const s = JSON.stringify(out, null, 1) + '\n'; fs.writeFileSync('run-1/bdb-picks-whole-v1.json', s);
console.log(JSON.stringify({ counts: C, pieces: pieces.length, v230_smaller: v230Smaller.length, sha256: sha(s) }));
