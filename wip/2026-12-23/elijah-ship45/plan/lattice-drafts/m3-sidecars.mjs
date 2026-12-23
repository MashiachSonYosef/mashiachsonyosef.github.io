import fs from 'node:fs'; import zlib from 'node:zlib';
const Z = '/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s45/reader/data/zones/';
let T = { books: 0, surfaces: 0, emptyG: 0, emptyGWithSt: 0, dash: 0, bytes: 0, keys: 0, cards: 0, hg: 0, surfaceUnderTwoKeys: 0, keysNoCards: 0 };
const J = {};
for (const f of fs.readdirSync(Z).filter((x) => x.endsWith('.lattice.bin') && !x.startsWith('fixture'))) { const b = fs.readFileSync(Z + f), s = JSON.parse(zlib.gunzipSync(b)); T.books++; T.bytes += b.length;
  for (const g of Object.values(s.grades)) { T.surfaces++; if (g.g === '') { T.emptyG++; if (g.st) T.emptyGWithSt++; } if (g.g.includes('-')) T.dash++; }
  for (const r of Object.values(s.routes)) { T.keys++; T.cards += r.f.length; if (!r.f.length) T.keysNoCards++; }
  for (const [k, v] of Object.entries(s.emitted_from.join)) if (typeof v === 'number') J[k] = (J[k] || 0) + v; }
console.log(T); console.log(J);
