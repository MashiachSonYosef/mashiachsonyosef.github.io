import { openRouteStore as A } from "./sim/tools/gloss-store-v1.mjs";
import { gunzipSync } from "node:zlib"; import { readFileSync, readdirSync } from "node:fs";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/";
const o = A(S + "s45/reader/data/route-store"), n = A(new URL("./sim/data/route-store", import.meta.url).pathname);
const join = (t) => String(t).split("/").map((x) => x.trim()).filter(Boolean).join(" + ").replace(/\.$/, "");
const D = S + "s45/reader/data/zones/";
for (const f of readdirSync(D).sort()) {
  if (/^fixture|\.(lattice|volume|hoh|commentary)\./.test(f)) continue;
  const z = JSON.parse(gunzipSync(readFileSync(D + f)));
  const ks = (z.work_he_tokens || []).map((t) => t.k).filter(Boolean); const k = ks[0];
  const by = (s) => [...new Set((s.routesFor(k) || []).filter((r) => s.readingsOf(r).some((x) => join(x) === z.work)).map((r) => r[3]))].join(" ");
  const a = by(o), b = by(n);
  if (a !== b) console.log(f, z.work, ks.join(","), "| old", a || "none", "| new", b || "NONE");
}
