// verify-v230.1.mjs — 20 December 2026 AD. Corpus lane (Moses). The second road for v230.1: compares v230's rows-v1 with v230.1's, row by
// row, and checks RULE.md's «what must hold» against the unabridged BDB SOURCE file (not the dictionary store the builder read): every row
// that changed is M46; no row v230 classed whole stopped being whole (amended 20 Dec after the first run: a whole row whose reason only
// changed had been counted; the rule says a whole row stays whole); no row keeping its class changed its text; each row now whole has its text marked whole (<highlightword>/<highlight>) by
// a record whose own headword (first <bdbheb>/<bdbarc> after the navigation line) has the row's key letters. Then the served shards:
// which rows differ, key by key.
// usage (cwd = this folder): node verify-v230.1.mjs <v230 rows-v1.jsonl.gz> <v230 shards dir> <999 footsteps>   writes verify-v230.1.json
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import { pathToFileURL } from 'node:url';
const [OLD, OLDSH, FOOT] = process.argv.slice(2);
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const ub = await import(pathToFileURL(path.join(FOOT, 'definition-poc/scripts/lib/unabridged_bdb_routes.mjs')).href);
const rd = f => zlib.gunzipSync(fs.readFileSync(f)).toString('utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const A = rd(OLD), B = rd('run-1/rows-v1.jsonl.gz'); must(A.length === B.length, 'same number of rows');
const letters = s => s.normalize('NFD').replace(/[^\u05D0-\u05EA]/gu, '');
const trimEnds = s => s.replace(/^[\s,;:.\u2013\u2014-]+|[\s,;:.\u2013\u2014-]+$/gu, '').trim();
const own = new Map();
for (const line of fs.readFileSync(path.join(FOOT, ub.UNABRIDGED_BDB_CACHE_REL, ub.UNABRIDGED_BDB_CSV), 'utf8').split('\n')) {
  const id = line.slice(0, line.indexOf('\t')); if (!/^BDB\d+$/u.test(id)) continue;
  const body = line.includes('</div>') ? line.slice(line.indexOf('</div>') + 6) : line; const h = body.match(/<(bdbheb|bdbarc)>([\s\S]*?)<\/\1>/iu); if (!h) continue;
  const k = letters(ub.bdbHtmlText(h[2])); const m = own.get(k) || new Map(); own.set(k, m);
  for (const s of body.matchAll(/<(highlightword|highlight)>([\s\S]*?)<\/\1>/giu)) { const t = trimEnds(ub.bdbHtmlText(s[2])); if (t) m.set(t, [...new Set([...(m.get(t) || []), id])]); }
}
const changed = []; let wholeLost = 0, notM46 = 0, unproved = 0, sameClassTextChanged = 0;
for (let i = 0; i < A.length; i++) {
  const a = A[i], b = B[i]; must(a[0] === b[0] && a[1] === b[1] && a[2] === b[2], 'row order at ' + i);
  if (JSON.stringify(a) === JSON.stringify(b)) continue;
  if (a[3] === 'whole' && b[3] !== 'whole') wholeLost++; if (a[1] !== 'M46') notM46++;
  if (a[3] === b[3] && JSON.stringify(a[6].map(u => u[0])) !== JSON.stringify(b[6].map(u => u[0]))) sameClassTextChanged++;
  const text = b[6].map(u => u[0]); const recs = b[3] === 'whole' ? text.map(t => own.get(letters(a[0]))?.get(trimEnds(t)) || null) : null;
  if (b[3] === 'whole' && recs.some(x => !x)) unproved++;
  changed.push({ key: a[0], m: a[1], rank: a[2], was: [a[3], a[4], a[6].map(u => u[0])], now: [b[3], b[4], text], records_marking_it_whole_by_own_headword: recs });
}
// the served shards: rows that differ, by key (row as the store holds it)
const NEWSH = 'run-1/route-store/shards'; const shardDiff = [];
for (const n of fs.readdirSync(NEWSH).sort()) {
  const x = fs.readFileSync(path.join(OLDSH, n)), y = fs.readFileSync(path.join(NEWSH, n)); if (x.equals(y)) continue;
  const a = JSON.parse(zlib.gunzipSync(x)), b = JSON.parse(zlib.gunzipSync(y));
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const sa = new Set((a[k] || []).map(r => JSON.stringify(r))), sb = new Set((b[k] || []).map(r => JSON.stringify(r)));
    const gone = [...sa].filter(r => !sb.has(r)), added = [...sb].filter(r => !sa.has(r)); if (gone.length || added.length) shardDiff.push({ shard: n, key: k, gone, added }); }
}
const out = { rows: A.length, changed: changed.length, whole_rows_of_v230_no_longer_whole: wholeLost, changed_rows_not_m46: notM46, now_whole_but_no_own_headword_record_marks_it: unproved, rows_keeping_their_class_whose_text_changed: sameClassTextChanged,
  by_change: changed.reduce((m, c) => (m[c.was[0] + ' -> ' + c.now[0]] = (m[c.was[0] + ' -> ' + c.now[0]] || 0) + 1, m), {}), changed_rows: changed,
  shards_changed: new Set(shardDiff.map(d => d.shard)).size, keys_changed: shardDiff.length, served_rows_gone: shardDiff.reduce((s, d) => s + d.gone.length, 0), served_rows_added: shardDiff.reduce((s, d) => s + d.added.length, 0), shard_diff: shardDiff };
const s = JSON.stringify(out, null, 1) + '\n'; fs.writeFileSync('verify-v230.1.json', s);
console.log(JSON.stringify({ ...out, changed_rows: undefined, shard_diff: undefined, sha256: crypto.createHash('sha256').update(s).digest('hex') }));
must(wholeLost === 0 && notM46 === 0 && unproved === 0 && sameClassTextChanged === 0, 'a rule of «what must hold» fails');
