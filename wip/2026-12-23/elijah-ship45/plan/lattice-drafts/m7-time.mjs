import fs from 'node:fs'; import zlib from 'node:zlib';
import { readLatticePin, openLattice, readPositions, positionsFile } from "./run/lattice-v13-v1.mjs";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad", D = S + "/v45/plan/lattice-drafts", L = S + "/mo/moses-v251/v2/ledgers/all/lattice-v13";
let t = performance.now(); const say = (w) => { const n = performance.now(); console.log(w, Math.round(n - t), 'ms · rss', Math.round(process.memoryUsage().rss / 1e6), 'MB · heap', Math.round(process.memoryUsage().heapUsed / 1e6)); t = performance.now(); };
const { receipt } = readLatticePin(D + "/pin/PIN.json"); say('pin');
const z = JSON.parse(zlib.gunzipSync(fs.readFileSync(D + '/tree/data/zones/' + process.argv[2] + '.bin'))); say('zone');
const want = new Set(); for (const s of z.sections) for (const w of s.words) { if (w.w) w.w.forEach((r) => r.k && want.add(r.k)); else if (w.k) want.add(w.k); if (w.h) want.add(w.h); }
const o = openLattice(L, receipt, want); say(`openLattice for ${want.size} keys (${o.cards.size} with cards)`);
const all = openLattice(L, receipt, null); say(`openLattice for every key (${all.cards.size})`);
let n = 0; await readPositions(L, receipt, process.argv[2], (p) => { n++; }); say(`positions ${n}`);
let c = 0; for (const l of fs.readFileSync(S + '/v42/stems/row-stems-v2.jsonl', 'utf8').split('\n')) if (l) { const x = JSON.parse(l); if (want.has(x.key)) c++; } say(`row-stems ${c}`);
for (const l of fs.readFileSync(S + '/v42/stems/place-stems-v2.jsonl', 'utf8').split('\n')) if (l) JSON.parse(l); say('place-stems');
