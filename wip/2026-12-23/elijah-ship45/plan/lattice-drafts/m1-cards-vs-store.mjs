// cards-v13 against a store's shards, row by row; memory and time
import fs from 'node:fs'; import zlib from 'node:zlib'; import crypto from 'node:crypto';
const S = '/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad';
const L = `${S}/mo/moses-v251/v2/ledgers/all/lattice-v13`;
const [storeDir] = process.argv.slice(2);
const mem = (w) => console.log(w, Math.round(performance.now()), 'ms', Math.round(process.memoryUsage().rss / 1e6), 'MB rss', Math.round(process.memoryUsage().heapUsed / 1e6), 'MB heap');
const ix = JSON.parse(fs.readFileSync(storeDir + '/index.json', 'utf8')); console.log('store', ix.store_version, ix.schema_version, JSON.stringify(ix.counts));
const cards = new Map();
for (const l of zlib.gunzipSync(fs.readFileSync(L + '/cards-v13.jsonl.gz')).toString('utf8').split('\n')) if (l) { const o = JSON.parse(l); cards.set(o.key, o); }
mem('cards read');
const h16 = (t) => crypto.createHash('sha256').update(t).digest('hex').slice(0, 16);
const store = new Map();
for (const f of fs.readdirSync(storeDir + '/shards')) for (const [k, q] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(storeDir + '/shards/' + f))))) if (cards.has(k)) store.set(k, q);
mem('store read (keys of cards)');
const C = { keys: cards.size, keysNotInStore: 0, sameInOrder: 0, other: 0, rows: 0, cardRowFound: 0, cardRowMissing: 0, rowsNoCard: 0, noSlot6: 0, dupRankM: 0, dupTextM: 0, dupTextMOtherHeadwords: 0, translitKeys: 0 }; const noSlot = {}, dupBy = {};
const ex = [];
for (const [k, c] of cards) { const q = store.get(k); if (!q) { C.keysNotInStore++; continue; }
  const same = q.length === c.rows.length && q.every((r, i) => r[0] === c.rows[i][0] && r[3] === c.rows[i][1] && h16(r[1]) === c.rows[i][2]); if (same) C.sameInOrder++; else { C.other++; if (ex.length < 4) ex.push([k, q.length, c.rows.length]); }
  if (c.translit) C.translitKeys++;
  const seen = new Set(), t = new Map(), have = new Set(q.map((r) => r[3] + '|' + r[0] + '|' + h16(r[1])));
  for (const [r, m, h] of c.rows) have.has(m + '|' + r + '|' + h) ? C.cardRowFound++ : C.cardRowMissing++;
  for (const r of q) { C.rows++; if (!Array.isArray(r[6])) { C.noSlot6++; noSlot[r[3]] = (noSlot[r[3]] || 0) + 1; } const id = r[3] + '|' + r[0]; if (seen.has(id)) C.dupRankM++; seen.add(id); const tk = r[3] + '|' + r[1]; if (t.has(tk)) { C.dupTextM++; dupBy[r[3]] = (dupBy[r[3]] || 0) + 1; if (JSON.stringify(t.get(tk)[6]) !== JSON.stringify(r[6])) C.dupTextMOtherHeadwords++; } else t.set(tk, r); } }
console.log(C, 'no slot 6 by source', noSlot, 'dup by source', dupBy, ex); mem('done');
