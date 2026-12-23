// the readings of a span place's joined rung on the older card, offline: held, kinds shut, readingsOfRow, readingKey, oldestFirst
// node card-at.mjs <book> <ref> <first> <store: old|new> [ubs]   (ubs: a UBS row's pill is its glosses, the proposed code)
import { readFileSync } from "node:fs";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/", R = S + "s45/reader/";
const { restsOffOf, readKinds } = await import(R + "tools/dictionary-kinds-v1.mjs"); const G = await import(R + "tools/gloss-store-v1.mjs");
const [book, ref, first, which, ubs, rule] = process.argv.slice(2);   // rule: the page area's line rule, a row slot 11 names an entry, a definition or a list follows every gloss
const entryish = (row) => (rule && row[11] ? 1 : 0);
const store = G.openRouteStore(R + "data/route-store"); const rix = JSON.parse(readFileSync(R + "data/route-store/index.json", "utf8"));
const DIR = which === "old" ? R + "data/span-store/" : S + "v45/plan/drafts-spans/data/span-store/"; const six = JSON.parse(readFileSync(DIR + "index.json", "utf8"));
const ms = { ...rix.m_sources, ...six.m_sources }; const restsOff = restsOffOf(readKinds(R + "data").rec, rix.m_sources, G.factsOf);
const f = JSON.parse(readFileSync(`${DIR}${book}.json`, "utf8")); const pl = f.placesList.find((p) => p.ref === ref && p.first === Number(first));
const rows = f.keys[pl.key]; const spanJoin = (t) => String(t).split("/").map((x) => x.trim()).filter(Boolean).join(" + ").replace(/\.$/, ""); const key = (t) => spanJoin(t).toLowerCase();
const readings = (row) => { const u = ubs && ((row[10] || {}).ubs); return u ? [...new Set(u.map(([, g]) => g.join(", ")))] : store.readingsOf(row); };
const held = pl.held || {}; const groups = new Map(); const shut = [], heldR = [];
for (const r of rows) { const row = r.slots; if (held[r.row_id]) { heldR.push([held[r.row_id], row[3], row[1].slice(0, 60)]); continue; } if (restsOff(row)) { shut.push([row[3], row[1].slice(0, 90)]); continue; }
  const y = Number.parseInt(row[4], 10); for (const x of readings(row)) { const k = key(x); const g = groups.get(k) || { text: x, year: Infinity, rank: Infinity, recs: [] }; g.year = Math.min(g.year, Number.isInteger(y) ? y : Infinity); g.rank = Math.min(g.rank, row[0]); g.recs.push(row); groups.set(k, g); } }
const tier = (g) => (g.year <= 1940 ? 0 : 1), dated = (g) => (Number.isFinite(g.year) ? 0 : 1);
const out = [...groups.values()].sort((a, b) => Math.min(...a.recs.map(entryish)) - Math.min(...b.recs.map(entryish)) || tier(a) - tier(b) || dated(a) - dated(b) || (dated(a) ? 0 : a.year - b.year) || a.rank - b.rank);
const yr = (r) => { const y = Number.parseInt(r[4], 10); return Number.isInteger(y) ? y : 9e9; };
out.forEach((g, i) => { g.recs.sort((a, b) => entryish(a) - entryish(b) || yr(a) - yr(b)); console.log(`${i + 1}. PILL «${spanJoin(g.text)}»  [${g.recs.map((r) => `${r[3]} r${r[0]} ${r[4] === "S_NO_SOURCE_YEAR" ? "-" : r[4]}`).join(", ")}]\n     record «${g.recs[0][2]}» label ${JSON.stringify(g.recs[0][11] || null)}`); });
console.log("rest shut:", JSON.stringify(shut)); console.log("held:", JSON.stringify(heldR)); const lead = rows.find((r) => !r.form_of && !restsOff(r.slots) && !held[r.row_id]); console.log("opens on (spanLineRow):", lead ? `${lead.slots[3]} «${lead.slots[1]}»` : null);
