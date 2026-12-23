import { readFileSync, readdirSync } from "node:fs"; import { gunzipSync } from "node:zlib"; import { createHash } from "node:crypto";
const [S45, DATA, ORD] = process.argv.slice(2);
const { openRouteStore, senseOpened, opensWithStrongSign, readingKey, factsOf } = await import(S45 + "/tools/gloss-store-v1.mjs");
const h16 = (s) => createHash("sha256").update(s).digest("hex").slice(0, 16);
const whole = openRouteStore(DATA + "/route-store", { signLast: true }), rest = openRouteStore(DATA + "/route-store", { atRest: true, signLast: true });
const src = rest.index.m_sources, workOf = (m) => src[m].work || m;
const C = {}; const inc = (w) => { C[w] = (C[w] || 0) + 1; }; const ex = {}; const sample = (w, x) => { (ex[w] ??= []).length < 6 && ex[w].push(x); };
const done = new Set();
for (const f of readdirSync(ORD).filter((x) => x.endsWith(".bin")).sort()) {
  const z = JSON.parse(gunzipSync(readFileSync(ORD + "/" + f)).toString("utf8"));
  for (const [col, c] of Object.entries(z.columns)) for (const [k] of Object.entries(c.entries)) {
    const M = c.m_entries[k];
    for (const [n, a] of [["alt", M.alt], ["abw", M.alt_by_work]]) {
      if (!a) continue;
      const row = (whole.routesWhole(k) || []).find((x) => x[0] === a.row[0] && x[3] === a.row[1] && h16(x[1]) === a.row[2]);
      const omit = n === "alt" ? new Set(M.by) : new Set(Object.keys(src).filter((m) => M.works.includes(workOf(m))));
      const shut = !!rest.restsOff(row); inc(n + " all"); if (shut) inc(n + " shut");
      const said = whole.readingsOf(row)[0]; const g = whole.glossFor(k, "oldest", null, omit), gr = rest.glossFor(k, "oldest", null, omit);
      const eqW = said && g.text !== null && readingKey(g.text) === readingKey(said), eqR = said && gr.text !== null && readingKey(gr.text) === readingKey(said);
      inc(n + (shut ? " shut" : " open") + (eqW ? " = whole pool" : " != whole pool") + (eqR ? " = rest pool" : gr.text === null ? ", rest pool none" : " != rest pool"));
      if (!shut && !eqR && !done.has(n + k)) { done.add(n + k);
        const gw = rest.readingPool(rest.routesFor(k), "oldest", null, omit); const mine = gw.findIndex((x) => said && readingKey(x.text) === readingKey(said));
        const why = !said ? (senseOpened(row) ? "opens a sense" : "prints no pill") : row[4] !== undefined && gw[0].year !== (Number.parseInt(row[4], 10) || Infinity) ? "the other group is older by a merge or a fact row" : "rank";
        inc(n + " open differs: " + why); sample(n + " " + why, [k, said && said.slice(0, 40), a.row, row[4], "| pool:", gw.slice(0, 2).map((x) => [x.text.slice(0, 40), x.year, x.ledger, x.by.join()]), "at", mine]); }
    }
  }
}
for (const [w, n] of Object.entries(C).sort()) console.log(String(n).padStart(7), w);
for (const [w, l] of Object.entries(ex)) { console.log("# " + w); for (const x of l) console.log("   " + JSON.stringify(x)); }
