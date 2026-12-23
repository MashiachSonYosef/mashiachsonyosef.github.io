// what a joined line over a span key would read, v2.1 against v3, and at how many places a joined line is drawn at all (call 3's rule)
import { readFileSync, readdirSync, existsSync } from "node:fs"; import { gunzipSync } from "node:zlib";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/", R = S + "s45/reader/";
const { restsOffOf, readKinds } = await import(R + "tools/dictionary-kinds-v1.mjs"); const { factsOf } = await import(R + "tools/gloss-store-v1.mjs");
const rix = JSON.parse(readFileSync(R + "data/route-store/index.json", "utf8")); const restsOff = restsOffOf(readKinds(R + "data").rec, rix.m_sources, factsOf);
const dp = JSON.parse(readFileSync(R + "data/default-picks/index.json", "utf8"));
const A = R + "data/span-store/", B = S + "v45/plan/drafts-spans/data/span-store/";
const lead = (f, key, pl) => (f.keys[key] || []).find((r) => !r.form_of && !restsOff(r.slots) && !(pl && pl.held && pl.held[r.row_id])) || null;
let joinedOld = 0, joinedNew = 0, places = 0; const list = []; const keys = new Map(); const byM = {};
for (const f of readdirSync(B).filter((x) => x !== "index.json").sort()) {
  const bk = f.slice(0, -5); const o = JSON.parse(readFileSync(A + f, "utf8")), n = JSON.parse(readFileSync(B + f, "utf8"));
  const z = JSON.parse(gunzipSync(readFileSync(R + `data/zones/${bk}.bin`)).toString("utf8")); const stands = new Set(((dp.books[bk] || {}).step_words || []).filter((r) => r[2] === 1).map((r) => r[0]));
  const says = (w) => Array.isArray(w.pg) && w.pg.length > 0 && w.pg.every((x) => x && String(x.g || "").trim());
  const byRef = new Map(); let c = 0; for (const sec of z.sections || []) { const ws = []; for (const w of sec.words || []) { c += 1; if (!w.mark) ws.push({ w, n: c }); } byRef.set(String(sec.label), ws); }
  for (const pl of n.placesList) { places += 1; const ws = (byRef.get(String(pl.ref)) || []).slice(pl.first - 1, pl.last);
    const own = ws.length && ws.every((q) => says(q.w) || stands.has(q.n));
    if (!own) { const nr = lead(n, pl.key, pl); if (nr) { joinedNew += 1; list.push(`${bk} ${pl.ref} ${pl.first}-${pl.last} [${nr.slots[3]}] ${nr.slots[1].slice(0, 80)}`); } } }
  for (const k of Object.keys(n.keys)) { if (keys.has(k)) continue; const a = lead(o, k, null), b = lead(n, k, null); keys.set(k, [a && a.slots[3], a && a.slots[1], b && b.slots[3], b && b.slots[1]]); }
}
let moved = 0, toUbs = 0; const ex = []; const longest = [];
for (const [k, [am, at, bm, bt]] of keys) { const t = `${am}->${bm}`; byM[t] = (byM[t] || 0) + 1; if (at !== bt) { moved += 1; if (bm === "M18") toUbs += 1; if (ex.length < 14) ex.push([am, at, bm, bt]); } if (bt) longest.push([bt.length, bm, bt]); }
console.log({ places, joinedLinesDrawnNew: joinedNew, keys: keys.size, moved, toUbs }); console.log(byM); console.log(list.slice(0, 20)); console.log(ex); console.log(longest.sort((a, b) => b[0] - a[0]).slice(0, 5));
