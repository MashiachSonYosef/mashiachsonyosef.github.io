// what the witnessed second readings are once derived at rest under the page's own pool; and how many credits need a shut id taken off
import { readFileSync, readdirSync } from "node:fs"; import { gunzipSync } from "node:zlib"; import { createHash } from "node:crypto";
const [S45, DATA, ORD] = process.argv.slice(2);
const { openRouteStore, opensWithStrongSign, readingKey, factsOf } = await import(S45 + "/tools/gloss-store-v1.mjs"); const { readKinds, restsOffIds } = await import(S45 + "/tools/dictionary-kinds-v1.mjs");
const h16 = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const st = openRouteStore(DATA + "/route-store", { atRest: true, signLast: true }), whole = openRouteStore(DATA + "/route-store");
const src = st.index.m_sources, SHUT = new Set(restsOffIds(readKinds(DATA).rec, src)), workOf = (m) => (src[m] && (src[m].work || src[m].key)) || m;
const T = {}; const inc = (c, w) => { (T[c] ??= {})[w] = (T[c][w] || 0) + 1; }; const memo = new Map();
for (const f of readdirSync(ORD).filter((x) => x.endsWith(".bin")).sort()) {
  const z = JSON.parse(gunzipSync(readFileSync(ORD + "/" + f)).toString("utf8"));
  for (const [col, c] of Object.entries(z.columns)) for (const [k, text] of Object.entries(c.entries)) {
    const M = c.m_entries[k], id = k + "|" + M.row.join("|"); let v = memo.get(id);
    if (!v) { v = [];
      const rows = st.routesFor(k) || [], row = rows.find((x) => x[0] === M.row[0] && x[3] === M.row[1] && h16(x[1]) === M.row[2]);
      const rs = st.readingsOf(row), signed = rs.length && rs.every((x) => opensWithStrongSign(x)) && st.readingPool(rows, "oldest").some((g) => !opensWithStrongSign(g.text));
      if (!rs.length) v.push("refused: no pill"); else if (signed) v.push("refused: sign"); else { v.push("stands");
        const by = M.by.filter((m) => !SHUT.has(m)); if (by.length !== M.by.length) v.push("a shut id leaves by"); const dead = by.filter((m) => !src[m]); if (dead.length) v.push("by names no source");
        const own = new Set(st.carriersOf(rows, rs[0]).map((r) => r[3])); const alone = by.filter((m) => !own.has(m)); if (alone.length) v.push("by names a source by `also` alone");
        const w = [...new Set(by.map(workOf))]; if (by.length > 1) v.push("more than one source"); if (w.length > 1) v.push("more than one work");
        const pool = st.readingPool(rows, "oldest", null, new Set(by)); const alt = pool[0] || null, aw = st.readingPool(rows, "oldest", null, new Set(Object.keys(src).filter((m) => w.includes(workOf(m)))))[0] || null;
        if (alt) v.push("alt"); else v.push("no alt"); if ((aw && aw.text) !== (alt && alt.text)) v.push(aw ? "alt_by_work" : "alt_by_work null");
        const lane = M.alt ? readingKey(M.alt.text) : null; v.push((alt ? readingKey(alt.text) : null) === lane ? "alt is the lane's" : "alt is not the lane's");
      } memo.set(id, v); }
    inc(col, "entries"); for (const x of v) inc(col, x);
  }
}
for (const [c, o] of Object.entries(T)) console.log(c, JSON.stringify(o));
