import fs from 'node:fs'; import zlib from 'node:zlib';
import { fnv1a } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s45/reader/tools/lattice-lib-v1.mjs";
import { gradeRow } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s45/reader/tools/pointing-grade-v1.mjs";
import { readLatticePin, openLattice } from "./run/lattice-v13-v1.mjs";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad", d = S + '/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store';
const ix = JSON.parse(fs.readFileSync(d + '/index.json')), by = {}; for (const [m, x] of Object.entries(ix.m_sources)) (by[x.label] ||= []).push(m); console.log('labels held by several sources', Object.entries(by).filter(([, l]) => l.length > 1).map(([k, l]) => [k.slice(0, 60), l.length, l.slice(0, 5).join(' ')]));
const lat = openLattice(S + "/mo/moses-v251/v2/ledgers/all/lattice-v13", readLatticePin(S + '/v45/plan/lattice-drafts/pin/PIN.json').receipt, null);
let dup = 0, coll = 0, trOther = 0; const ex = [];
for (const f of fs.readdirSync(d + '/shards')) for (const [k, q] of Object.entries(JSON.parse(zlib.gunzipSync(fs.readFileSync(d + '/shards/' + f))))) { const c = lat.cards.get(k); if (!c) continue; const seen = new Map(); q.forEach((r, n) => { const s = `${r[1]}|${ix.m_sources[r[3]].label}`, h = fnv1a(s); if (seen.has(h)) { const o = seen.get(h); if (o[1] === s) { dup++; if (c.translit.includes(o[0]) !== c.translit.includes(n)) trOther++; if (ex.length < 5) ex.push([k, s.slice(0, 60), q[o[0]][3], r[3]]); } else coll++; } else seen.set(h, [n, s]); }); }
console.log({ dup, coll, trOther }, ex);
