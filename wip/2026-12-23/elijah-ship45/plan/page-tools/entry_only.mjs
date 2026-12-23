import { openRouteStore } from "./sim/tools-b/gloss-store-v1.mjs";
import { gunzipSync } from "node:zlib"; import { readFileSync, readdirSync } from "node:fs";
const D = new URL("./sim/data/", import.meta.url).pathname;
const st = openRouteStore(D + "route-store", { atRest: false, signLast: false });
const st2 = openRouteStore(D + "route-store", { atRest: true, signLast: true });
for (const kind of ["commentary", "book"]) {
  let keys = 0, only = 0, occ = 0, occOnly = 0; const by = {}; const lens = []; const ex = []; const longG = [];
  for (const f of readdirSync(D + "zones/").sort()) {
    if (/^fixture|\.(lattice|volume|hoh)\./.test(f) || !f.endsWith(".bin")) continue;
    if (f.includes(".commentary.") !== (kind === "commentary")) continue;
    const z = JSON.parse(gunzipSync(readFileSync(D + "zones/" + f)));
    const s = kind === "book" ? st2 : st; const use = {};
    const walk = (ws) => { for (const w of ws || []) for (const r of (w.w || [w])) if (r.k) use[r.k] = (use[r.k] || 0) + 1; };
    for (const x of z.sections || []) walk(x.words); for (const u of Object.values(z.units || {})) for (const e of (Array.isArray(u) ? u : [u])) { walk(e.words); }
    for (const k of Object.keys(z.gloss)) {
      const rs = s.routesFor(k); if (!rs) continue; const p = s.readingPool(rs); if (!p.length) continue;
      keys += 1; occ += use[k] || 0;
      if (p[0].lc === 1) { only += 1; occOnly += use[k] || 0; by[p[0].by.join(" ")] = (by[p[0].by.join(" ")] || 0) + 1; lens.push(p[0].text.length); if (ex.length < 12) ex.push([f, k, p[0].text.slice(0, 70), p[0].text.length, use[k] || 0]); }
      else if (p[0].text.length > 60) longG.push([p[0].text.length, p[0].by.join(" "), k, p[0].text.slice(0, 60)]);
    }
  }
  lens.sort((a, b) => a - b);
  console.log(kind, { keys, only, occ, occOnly }, Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 8), "len p50/p90/max", lens[lens.length >> 1], lens[Math.floor(lens.length * 0.9)], lens.at(-1), ex);
  longG.sort((a, b) => b[0] - a[0]); console.log("  gloss lines over 60 chars", longG.length, longG.slice(0, 5));
}
