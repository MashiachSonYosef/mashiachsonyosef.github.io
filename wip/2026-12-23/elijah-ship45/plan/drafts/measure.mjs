// reading only: the v1.3 orders over the v246 store, by the tools as they stand in s45
import { readFileSync, readdirSync } from "node:fs"; import { gunzipSync } from "node:zlib"; import { createHash } from "node:crypto";
const [S45, DATA, ORD] = process.argv.slice(2);
const { openRouteStore, senseOpened, opensWithStrongSign, readingKey, factsOf, routePrinted } = await import(S45 + "/tools/gloss-store-v1.mjs");
const { readKinds, restsOffIn, restsOffIds } = await import(S45 + "/tools/dictionary-kinds-v1.mjs");
const h16 = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const store = openRouteStore(DATA + "/route-store"), rest = openRouteStore(DATA + "/route-store", { atRest: true, signLast: true });
const kinds = readKinds(DATA); const SHUT = new Set(restsOffIds(kinds.rec, store.index.m_sources));
console.log("store", store.index.store_version, "shut ids", [...SHUT].join(" "));
const C = {}; const inc = (o, w) => { (C[o] ??= {})[w] = (C[o][w] || 0) + 1; }; const ex = {}; const sample = (w, x) => { (ex[w] ??= []).length < 4 && ex[w].push(x); };
for (const f of readdirSync(ORD).filter((x) => x.endsWith(".bin")).sort()) {
  const z = JSON.parse(gunzipSync(readFileSync(ORD + "/" + f)).toString("utf8"));
  const zone = JSON.parse(gunzipSync(readFileSync(`${S45}/data/zones/${f}`)).toString("utf8")); const keys = zone.gloss;
  for (const [col, c] of Object.entries(z.columns)) for (const [k, text] of Object.entries(c.entries)) {
    const M = c.m_entries[k]; inc(col, "entries");
    if (!(k in keys)) { inc(col, "not a key of the zone.gloss today"); sample("nokey", [f, k]); }
    const all = store.routesWhole(k) || []; const named = (r) => all.filter((x) => x[0] === r[0] && x[3] === r[1] && h16(x[1]) === r[2]);
    const hit = named(M.row); if (hit.length !== 1) inc(col, `row names ${hit.length} rows`); const row = hit[0]; if (!row) continue;
    if (row[1] !== text) inc(col, "row text is not the value");
    const by = store.rowOfText(k, text, M.by); if (by !== row) { inc(col, "rowOfText finds another row"); sample("other", [f, k, text, M.row, by && [by[0], by[3]]]); }
    const rs = store.readingsOf(row); if (!rs.length) { inc(col, senseOpened(row) ? "opens a sense (note)" : "prints no pill"); sample("none", [f, k, text, M.row]); continue; }
    if (rs[0] !== text) { inc(col, rs.length > 1 ? "cut to the first of several readings" : "one reading, not the text"); sample("cut", [f, k, text.slice(0, 80), rs[0].slice(0, 60), M.row]); }
    const fx = factsOf(row) || {}; for (const n of ["nothing_shown", "repeats", "shown", "respelled", "opens", "name", "also", "collocations"]) if (n in fx) inc(col, "row fact " + n);
    if (rest.restsOff(row)) { inc(col, "the row itself rests shut"); sample("shutrow", [f, k, text, M.row]); }
    if (rs.every((x) => opensWithStrongSign(x))) { const plain = rest.readingPool(rest.routesFor(k) || [], "oldest").some((g) => !opensWithStrongSign(g.text)); inc(col, plain ? "refused for Strong's sign" : "signed, nothing plain"); }
    const carr = [...new Set(store.carriersOf(all, rs[0]).map((r) => r[3]))].sort(); if (carr.join() !== M.by.join()) { inc(col, "by is not carriersOf"); sample("by", [f, k, text.slice(0, 50), M.by, carr]); }
    for (const [n, a] of [["alt", M.alt], ["alt_by_work", M.alt_by_work]]) {
      if (a === undefined) continue; if (a === null) { inc(col, n + " null"); sample("null", [f, k, text, M.by, M.works, M.alt && [M.alt.text, M.alt.row]]); continue; }
      const hr = named(a.row); if (hr.length !== 1) { inc(col, n + ` names ${hr.length} rows`); continue; }
      const ar = hr[0], ars = store.readingsOf(ar);
      if (!ars.length) { inc(col, n + (senseOpened(ar) ? " opens a sense" : " prints no pill")); sample(n + "none", [f, k, a.text.slice(0, 60), a.row]); }
      else if (ars[0] !== a.text) { inc(col, n + " prints otherwise"); sample(n + "cut", [f, k, a.text.slice(0, 60), ars[0].slice(0, 60)]); }
      const shut = rest.restsOff(ar); if (shut) { inc(col, n + " row rests shut"); sample(n + "shut", [f, k, a.text.slice(0, 40), a.row]); }
      if (a.by.some((m) => SHUT.has(m))) inc(col, n + " by names a shut source");
      const omit = n === "alt" ? new Set(M.by) : new Set(Object.keys(store.index.m_sources).filter((m) => M.works.includes(store.index.m_sources[m].work || m)));
      const g = rest.glossFor(k, "oldest", null, omit); const same = g.text !== null && ars.length && readingKey(g.text) === readingKey(ars[0]);
      inc(col, n + (same ? " is the pool's at rest" : g.text === null ? ": pool at rest has none" : " is not the pool's at rest")); if (!same) sample(n + "pool", [f, k, a.text.slice(0, 50), a.row, g.text && g.text.slice(0, 50), g.by]);
    }
    if (M.alt === undefined) { const g = rest.glossFor(k, "oldest", null, new Set(M.by)); if (g.text !== null) { inc(col, "no alt, the pool at rest has one"); sample("noaltpool", [f, k, text, M.by, g.text, g.by]); } }
    if (M.by.some((m) => SHUT.has(m)) || SHUT.has(M.row[1])) inc(col, "by names a shut source");
  }
}
for (const [c, o] of Object.entries(C)) { console.log("== " + c); for (const [w, n] of Object.entries(o).sort((a, b) => b[1] - a[1])) console.log(String(n).padStart(7), w); }
console.log(JSON.stringify(ex, null, 0).replace(/\],\[/g, "],\n ["));
