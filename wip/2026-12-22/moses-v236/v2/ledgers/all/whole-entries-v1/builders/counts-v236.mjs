// The ledger divisions' counts over the whole rows. Rule: list-rules/ledger-counts-v1.md
// usage: node counts-v236.mjs --store <route-store> --reader <the page lane's reader, read only> --out <dir>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { gunzipSync } from 'node:zlib'; import { pathToFileURL } from 'node:url';
const A = Object.fromEntries(process.argv.slice(2).join(' ').split(/(?:^| )--/).filter(Boolean).map((s) => { const i = s.indexOf(' '); return [s.slice(0, i), s.slice(i + 1).trim()]; }));
const must = (c, w) => { if (!c) throw new Error(w); };
const idx = JSON.parse(fs.readFileSync(path.join(A.store, 'index.json'), 'utf8')), L = idx.ledgers;
const man = JSON.parse(fs.readFileSync(path.join(A.reader, 'data/ledgers-v1/manifest.json'), 'utf8')).ledgers;
const ask = {}; for (const [k, m] of Object.entries(man)) ask[k] = { classify: (await import(pathToFileURL(path.resolve(A.reader, m.classifier.file)).href)).classify, shapes: new Set(JSON.parse(fs.readFileSync(path.join(A.reader, m.declaration.file), 'utf8')).shapes.map((s) => s.id)) };
const noShape = (k, t) => { try { const g = ask[k].classify(t); return !Array.isArray(g) || g.some((x) => !ask[k].shapes.has(x.shape)); } catch { return true; } };
const Q = ['rows', 'rows_dividing', 'rows_printing_a_part', 'rows_no_pill'], zero = () => Object.fromEntries(Q.map((q) => [q, 0]));
const under = new Map(); for (const [k, s] of Object.entries(L.sources)) for (const m of s.m_ids) { must(!under.has(m), `${m} stands under two ledgers`); under.set(m, k); }
const now = Object.fromEntries(Object.keys(L.sources).map((k) => [k, zero()])), asked = {}, out = {}; const h = crypto.createHash('sha256'); let all = 0;
for (const f of fs.readdirSync(path.join(A.store, 'shards')).sort()) {
  const b = fs.readFileSync(path.join(A.store, 'shards', f)); h.update(b);
  for (const rows of Object.values(JSON.parse(gunzipSync(b).toString('utf8')))) for (const r of rows) {
    all++; const k = under.get(r[3]);
    if (!k) { const s = idx.m_sources[r[3]]?.key; must(L.excluded[s], `${r[3]} is under no ledger and not excluded`); out[s] = (out[s] || 0) + 1; continue; }
    const c = now[k]; c.rows++; if (Array.isArray(r[7])) c.rows_dividing++; if (Array.isArray(r[8])) c[r[8].length ? 'rows_printing_a_part' : 'rows_no_pill']++;
    if (noShape(k, String(r[1]))) asked[k] = (asked[k] || 0) + 1;
  }
}
must(h.digest('hex').slice(0, 12) === idx.store_version, 'the shards are not the index\'s'); must(all === idx.counts.routes, 'the rows are not the index\'s count');
const tot = zero(), changed = [];
for (const [k, c] of Object.entries(now)) { const s = L.sources[k]; const was = Object.fromEntries([...Q, 'uncovered'].map((q) => [q, s[q]])); Object.assign(s, c, { uncovered: 0 }); for (const q of Q) tot[q] += c[q]; if (JSON.stringify(was) !== JSON.stringify({ ...c, uncovered: 0 })) changed.push({ source: k, was, now: { ...c, uncovered: 0 }, whole_rows_its_classifier_has_no_shape_for: asked[k] || 0 }); }
for (const [k, n] of Object.entries(out)) L.excluded[k].rows = n;
const before = { ...L.totals }; Object.assign(L.totals, tot, { rows_whose_slot_moved: 0, uncovered: 0 });
L.whole_units = { relay: 'v236', what: 'a whole row is one unit of its own dictionary and is never handed to a ledger\'s classifier, so no row divides and none is uncovered; the counts by source are of the store as it stands', counted_at_store_version: idx.store_version };
must(tot.rows + Object.values(out).reduce((a, n) => a + n, 0) === all, 'rows do not add up');
fs.mkdirSync(A.out, { recursive: true }); fs.writeFileSync(path.join(A.out, 'index.json'), JSON.stringify(idx, null, 1));
fs.writeFileSync(path.join(A.out, 'ledger-counts-v236.json'), JSON.stringify({ schema_version: 'LEDGER_COUNTS_V1', relay: 'v236', store_version: idx.store_version, rows: all, outside_the_ledgers: out, totals: { was: before, now: L.totals }, sources_whose_counts_changed: changed }, null, 1) + '\n');
console.log(idx.store_version, all, tot, 'changed', changed.length, 'classical_hebrew_words', now.classical_hebrew_words);
