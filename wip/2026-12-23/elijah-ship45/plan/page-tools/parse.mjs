import { gunzipSync } from "node:zlib"; import { readFileSync } from "node:fs";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/";
const t = (p) => { const b = readFileSync(p); let best = [9e9, 9e9]; for (let i = 0; i < 9; i += 1) { const a = performance.now(); const u = gunzipSync(b); const m = performance.now(); JSON.parse(u); const z = performance.now(); best = [Math.min(best[0], m - a), Math.min(best[1], z - m)]; } return `${b.length} bytes, unzip ${best[0].toFixed(1)} ms, parse ${best[1].toFixed(1)} ms`; };
for (const x of ["01", "63", "b1", "e4"]) console.log(x, "old", t(S + `s45/reader/data/route-store/shards/${x}.bin`), "| new", t(S + `mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store/shards/${x}.bin`));
