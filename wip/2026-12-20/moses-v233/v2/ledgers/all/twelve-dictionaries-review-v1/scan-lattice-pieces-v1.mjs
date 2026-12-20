// scan-lattice-pieces-v1.mjs — 20 December 2026 AD. Corpus lane (Moses). Item 2 of the brief of 20 December, pattern A, over lattice v12:
// every card that names one of the twelve Bible dictionaries as a source, read against v230's rows (whole-units-rule-v1) for that source at
// that key. A card's text is a PIECE for a source when v230 marks it a piece of a «smaller» row of that source at the key and no row of that
// source at the key holds it whole. Cards are counted once per key, text and source, over all 39 books.
// usage (cwd = this folder): node scan-lattice-pieces-v1.mjs <lattice v12 folder> <route-store index.json>   writes run-1/lattice-pieces-v1.json
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto'; import readline from 'node:readline';
const must = (ok, why) => { if (!ok) { console.error('stop: ' + why); process.exit(2); } };
const [LAT, IDX] = process.argv.slice(2); must(LAT && IDX, 'give the lattice folder and the route store index');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const TWELVE = ['M9', 'M14', 'M5', 'M46', 'M4', 'M19', 'M3', 'M18', 'M17', 'M97', 'M33', 'M7', 'M45'];
const ms = JSON.parse(fs.readFileSync(IDX, 'utf8')).m_sources; const byLabel = new Map(TWELVE.map(m => [ms[m].label, m]));
must(byLabel.size === 13, 'thirteen labels for the twelve');
const rows = new Map(); // key|M -> {piece:Map(text -> whole texts), whole:Set}
for (const l of zlib.gunzipSync(fs.readFileSync('inputs/v230/rows-v1.jsonl.gz')).toString('utf8').split('\n')) {
  if (!l) continue; const r = JSON.parse(l); if (!TWELVE.includes(r[1])) continue;
  const k = r[0] + '|' + r[1]; const e = rows.get(k) || { piece: new Map(), whole: new Set() }; rows.set(k, e);
  for (const w of r[6]) e.whole.add(w[0]);
  if (r[3] === 'whole') for (const p of r[5]) e.whole.add(p); else for (const p of r[5]) e.piece.set(p, r[6].map(w => w[0]));
}
const seen = new Set(); const C = { cards: 0, card_source_pairs: 0, by_source: {} }; const ex = {};
for (const m of TWELVE) C.by_source[m] = { pairs: 0, piece: 0, piece_as_primary: 0, no_v230_rows_at_key: 0 };
const books = fs.readdirSync(LAT).filter(f => /^routes-.*-v12\.jsonl\.gz$/u.test(f)).sort(); must(books.length === 39, '39 books');
for (const f of books) {
  const rl = readline.createInterface({ input: fs.createReadStream(path.join(LAT, f)).pipe(zlib.createGunzip()), crlfDelay: Infinity });
  for await (const l of rl) {
    const o = JSON.parse(l);
    for (const c of o.routes) {
      C.cards++;
      for (const lab of c.sources || []) {
        const m = byLabel.get(lab); if (!m) continue; const id = o.key + '|' + c.text + '|' + m; if (seen.has(id)) continue; seen.add(id);
        C.card_source_pairs++; const s = C.by_source[m]; s.pairs++;
        const e = rows.get(o.key + '|' + m); if (!e) { s.no_v230_rows_at_key++; continue; }
        if (e.piece.has(c.text) && !e.whole.has(c.text)) {
          s.piece++; if (c.primary_source === lab) s.piece_as_primary++;
          (ex[m] ||= []).length < 8 && ex[m].push({ key: o.key, card: c.text, primary: byLabel.get(c.primary_source) || c.primary_source, whole_unit: e.piece.get(c.text) });
        }
      }
    }
  }
}
const s = JSON.stringify({ inputs: { rows_v1_sha256: sha(fs.readFileSync('inputs/v230/rows-v1.jsonl.gz')), books: books.length }, counts: C, examples: ex }, null, 1) + '\n';
fs.mkdirSync('run-1', { recursive: true }); fs.writeFileSync('run-1/lattice-pieces-v1.json', s);
console.log(JSON.stringify({ by_source: C.by_source, sha256: sha(s) }));
