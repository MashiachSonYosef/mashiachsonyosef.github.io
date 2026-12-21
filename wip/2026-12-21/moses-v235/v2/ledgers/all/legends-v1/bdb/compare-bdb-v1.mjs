// compare-bdb-v1.mjs — 21 December 2026 AD. Corpus lane (Moses). Step 3 of the review «each dictionary by its own legend» for BDB: what
// the served route store (v230.1's shards) serves from BDB, against what BDB's own front matter declares (legends/*.json, step 2 in the
// letter). Two counts per edition:
//   pieces     rows that are one of several different texts the store takes from one and the same BDB text under one key. BDB's own
//              front matter declares no division of a definition's English; the edition's markup (Open Scriptures <def>, the unabridged
//              edition's <highlight>) made it.
//   in ( )     rows whose words stand in that BDB text only inside round brackets. BDB's signs give round brackets no meaning; its
//              preface says it explains the meaning of proper names and gives etymologies, which it sets there. A row that stands only
//              inside them is shown as a reading where BDB gives an explanation.
// M5 rows carry their BDB text in slot 2. M46 rows carry only their own words, so their text is read from the unabridged file's records
// whose own headword (first <bdbheb>/<bdbarc> after the navigation line) has the row's key letters.
// usage (cwd = this folder): node compare-bdb-v1.mjs <v230.1 route-store dir> <999 footsteps>   writes compare-v1.json
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const [STORE, FOOT] = process.argv.slice(2);
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const letters = s => s.normalize('NFD').replace(/[^א-ת]/gu, '').replace(/ך/gu, 'כ').replace(/ם/gu, 'מ').replace(/ן/gu, 'נ').replace(/ף/gu, 'פ').replace(/ץ/gu, 'צ');
const flat = s => String(s ?? '').replace(/<[^>]+>/gu, ' ').replace(/&[a-z]+;/gu, ' ').replace(/\s+/gu, ' ').trim();
// the places a text stands in a BDB text, and whether every one is inside round brackets
const placesIn = (t, D) => { const out = []; if (!t) return out; let i = D.indexOf(t); while (i >= 0) { out.push(i); i = D.indexOf(t, i + 1); } return out; };
const depthAt = (D, i) => { let d = 0; for (let k = 0; k < i; k++) { if (D[k] === '(') d++; else if (D[k] === ')' && d > 0) d--; } return d; };
const onlyInBrackets = (t, D) => { const p = placesIn(t, D); return p.length > 0 && p.every(i => depthAt(D, i) > 0); };
// the unabridged records by their own headword
const csv = fs.readFileSync(path.join(FOOT, 'ledgers/work/ldmprs/source-cache/unabridged-bdb-2026-07-14/unabridged-BDB-Hebrew-lexicon.csv'), 'utf8').split('\n');
const own = new Map();
for (const line of csv) { const id = line.slice(0, line.indexOf('\t')); if (!/^BDB\d+$/u.test(id)) continue;
  const body = line.includes('</div>') ? line.slice(line.indexOf('</div>') + 6) : line; const h = body.match(/<(bdbheb|bdbarc)>([\s\S]*?)<\/\1>/iu); if (!h) continue;
  const k = letters(flat(h[2])); if (!k) continue; (own.get(k) || own.set(k, []).get(k)).push({ id, text: flat(body) }); }
// BDB's own visible marks inside one text: a verb stem (Qal, Niph., Pi., ...) or a numbered or lettered point (1., a., I.). BDB marks
// them but its front matter states no meaning for them; a piece set apart at one is counted apart from a piece split inside one.
const MARK = /(^|\s)(Qal|Niph|Pi|Pu|Hiph|Hoph|Hithp|Hithpa|Pilp|Po|Pol|Polal|Pe|Pil|Hothp|Hishtaph|Tiph|Pa|Peal|Pael|Aph|Haph|Shaph|Ithpe|Ithpa|Ithpeel|Hithpeel|Hithpaal|Ishtaph)\s?\.|(^|\s)([0-9]{1,2}|[a-h]|[IVX]{1,4})\s?\.(?=\s)/gu;
const segOf = (t, D) => { const i = D.indexOf(t); if (i < 0) return -1; let n = 0; for (const m of D.matchAll(MARK)) if (m.index < i) n++; return n; };
const C = { M5: { rows: 0, pieces: 0, pieces_keys: new Set(), texts_divided: 0, in_brackets: 0, in_brackets_under_npr: 0, no_text: 0, pieces_inside_one_part: 0, pieces_alone_in_their_part: 0 }, M46: { rows: 0, pieces: 0, pieces_keys: new Set(), texts_divided: 0, in_brackets: 0, in_brackets_under_npr: 0, no_text: 0, pieces_inside_one_part: 0, pieces_alone_in_their_part: 0 } };
const ex = { M5: { pieces: [], in_brackets: [] }, M46: { pieces: [], in_brackets: [] } };
for (const n of fs.readdirSync(path.join(STORE, 'shards')).filter(f => f.endsWith('.bin')).sort()) {
  const body = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(STORE, 'shards', n))));
  for (const [k, rows] of Object.entries(body)) for (const m of ['M5', 'M46']) {
    const mine = rows.filter(r => String(r[3]) === m); if (!mine.length) continue; const c = C[m];
    // the BDB text each row is taken from
    const textOf = r => m === 'M5' ? [flat(r[2])] : (own.get(letters(k)) || []).map(x => x.text).filter(T => T.includes(flat(r[1])));
    const byText = new Map();
    for (const r of mine) { c.rows++; const Ts = textOf(r); if (!Ts.length || !Ts[0]) { c.no_text++; continue; }
      for (const T of Ts.slice(0, 1)) { const s = byText.get(T) || new Set(); s.add(flat(r[1])); byText.set(T, s); }
      if (Ts.every(T => onlyInBrackets(flat(r[1]), T))) { c.in_brackets++; const npr = /n\.\s?pr\./u.test(Ts[0]); if (npr) c.in_brackets_under_npr++;
        if (ex[m].in_brackets.length < 12 && (npr || ex[m].in_brackets.length < 6)) ex[m].in_brackets.push({ key: k, rank: r[0], row: r[1], bdb_text: Ts[0].slice(0, 220) }); } }
    for (const [T, set] of byText) if (set.size > 1) { c.texts_divided++; c.pieces += set.size; c.pieces_keys.add(k); if (ex[m].pieces.length < 8) ex[m].pieces.push({ key: k, rows: [...set], bdb_text: T.slice(0, 220) });
      const bySeg = new Map(); for (const t of set) { const g = segOf(t, T); bySeg.set(g, (bySeg.get(g) || 0) + 1); }
      for (const [, nn] of bySeg) { if (nn > 1) c.pieces_inside_one_part += nn; else c.pieces_alone_in_their_part += 1; } }
  }
}
for (const m of Object.keys(C)) C[m].pieces_keys = C[m].pieces_keys.size;
const out = { store: STORE.split(/[\\/]/u).slice(-3).join('/'), counts: C, examples: ex };
const s = JSON.stringify(out, null, 1) + '\n'; fs.writeFileSync('compare-v1.json', s); console.log(JSON.stringify({ counts: C, sha256: sha(s) }));
