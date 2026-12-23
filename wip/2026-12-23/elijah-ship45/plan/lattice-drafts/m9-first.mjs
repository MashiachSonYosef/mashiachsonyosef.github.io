import { zonesServed } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s45/reader/tools/zones-on-disk-v1.mjs";
import { openRouteStore } from "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s45/reader/tools/gloss-store-v1.mjs";
import fs from 'node:fs'; import zlib from 'node:zlib';
const D = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/plan/lattice-drafts";
const yearOf = (r) => { const y = String(r[4]); return /^\d{4}$/.test(y) ? Number(y) : Infinity; }, tierOf = (r) => (yearOf(r) <= 1940 ? 0 : 1);
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
console.log(zonesServed().slice(0, 3)); const book = zonesServed()[0], z = JSON.parse(zlib.gunzipSync(fs.readFileSync(`data/zones/${book}.bin`)));
for (const dir of ["data/route-store", D + "/tree/data/route-store"]) { const st = openRouteStore(dir, { atRest: true, signLast: true }); let n = 0;
  for (const [i, w] of z.sections[0].words.entries()) { if (!w.k) continue; const rs = st.routesWhole(w.k); if (!rs || rs.length < 2) continue; const sorted = [...rs].sort((a, b) => tierOf(a) - tierOf(b) || yearOf(a) - yearOf(b) || a[0] - b[0])[0], stored = [...rs].sort((a, b) => a[0] - b[0])[0];
    if (norm(sorted[1]) === norm(stored[1]) || yearOf(stored) === Math.min(...rs.map(yearOf))) continue;
    const pool = st.readingPool(st.routesFor(w.k), "oldest"); console.log(dir.slice(-22), i, w.k, rs.length, 'stored', stored[3], stored[4], stored[1].slice(0, 30), '| sorted', sorted[3], sorted[4], sorted[1].slice(0, 50), 'open', !st.restsOff(sorted), '| pool first', pool[0] && pool[0].text.slice(0, 60)); if (++n > 2) break; } }
