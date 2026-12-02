import { join } from "node:path";
const [K3, key] = process.argv.slice(2);
const { openRouteStore } = await import(join(K3, "tools/gloss-store-v1.mjs"));
const s = openRouteStore(join(K3, "data/route-store"));
for (const r of s.routesFor(key) || []) if (["M18", "M17"].includes(String(r[3]))) console.log(JSON.stringify(r).slice(0, 600));
