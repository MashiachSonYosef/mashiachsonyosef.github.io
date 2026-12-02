// every UBS row in the route store (M18, and M17, the same dictionary via HiperBiblia): its readings as the page divides them,
// flagged where a reading looks like a piece of the definition line («= town», «formerly», the arrows) or a bare category word
import { readdirSync } from "node:fs";
import { join } from "node:path";
const K3 = process.argv[2];
const { openRouteStore } = await import(join(K3, "tools/gloss-store-v1.mjs"));
const store = openRouteStore(join(K3, "data/route-store"));
const CAT = new Set(["town", "man", "woman", "men", "territory", "tribe", "region", "city", "people", "mountain", "river", "place", "clan", "group", "valley", "location", "district", "king", "god", "deity", "land", "country", "family"]);
const flag = { def: [], cat: [] }; let rows = 0, readings = 0; const bySrc = {};
const { gunzipSync } = await import("node:zlib"); const { readFileSync } = await import("node:fs");
for (const f of readdirSync(join(K3, "data/route-store/shards"))) {
  const body = JSON.parse(gunzipSync(readFileSync(join(K3, "data/route-store/shards", f))).toString("utf8"));
  for (const [k, rs] of Object.entries(body)) for (const r of rs) {
    const m = String(r[3]); if (m !== "M18" && m !== "M17") continue;
    rows += 1; bySrc[m] = (bySrc[m] || 0) + 1;
    for (const t of store.readingsOf(r)) {
      readings += 1; const s = String(t).trim();
      if (/^=|formerly|\u25c4|\u25ba|\{L:/u.test(s)) flag.def.push(`${m} ${k} «${s.slice(0, 90)}»`);
      else if (CAT.has(s.toLowerCase())) flag.cat.push(`${m} ${k} «${s}» (row: «${String(r[1]).slice(0, 80)}»)`);
    }
  }
}
console.log(JSON.stringify({ rows, readings, bySrc, defLike: flag.def.length, catWords: flag.cat.length }));
console.log("DEF-LIKE:"); flag.def.slice(0, 15).forEach((x) => console.log("  " + x));
console.log("CATEGORY WORDS:"); flag.cat.slice(0, 25).forEach((x) => console.log("  " + x));
