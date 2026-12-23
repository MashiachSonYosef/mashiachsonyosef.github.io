// over every place: pills per card, what the pressed pill's first record is, and how BDB and Strong stand; v3 with held, UBS by its glosses
import { readFileSync, readdirSync } from "node:fs";
const S = "/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/", R = S + "s45/reader/";
const { restsOffOf, readKinds } = await import(R + "tools/dictionary-kinds-v1.mjs"); const G = await import(R + "tools/gloss-store-v1.mjs");
const store = G.openRouteStore(R + "data/route-store"); const rix = JSON.parse(readFileSync(R + "data/route-store/index.json", "utf8")); const restsOff = restsOffOf(readKinds(R + "data").rec, rix.m_sources, G.factsOf);
const spanJoin = (t) => String(t).split("/").map((x) => x.trim()).filter(Boolean).join(" + ").replace(/\.$/, ""); const key = (t) => spanJoin(t).toLowerCase(); const yr = (r) => { const y = Number.parseInt(r[4], 10); return Number.isInteger(y) ? y : 9e9; };
const run = (DIR, ubs) => { const c = { places: 0, cards: 0, pills: 0, kjFirst: 0, ubsHidden: 0, twoBdb: 0, strongPills: {}, maxPills: 0, longPill: 0 };
  const readings = (row) => { const u = ubs && ((row[10] || {}).ubs); return u ? [...new Set(u.map(([, g]) => g.join(", ")))] : store.readingsOf(row); };
  for (const f of readdirSync(DIR).filter((x) => x !== "index.json").sort()) { const file = JSON.parse(readFileSync(DIR + f, "utf8"));
    for (const pl of file.placesList) { c.places += 1; const held = pl.held || {}; const rows = (file.keys[pl.key] || []).filter((r) => !restsOff(r.slots) && !held[r.row_id]); if (!rows.length) continue; c.cards += 1;
      const groups = new Map(); for (const r of rows) for (const x of readings(r.slots)) { const k = key(x); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r.slots); }
      c.pills += groups.size; c.maxPills = Math.max(c.maxPills, groups.size); for (const k of groups.keys()) if (k.length > 200) c.longPill += 1;
      const lead = rows.find((r) => !r.form_of); if (lead) { const k = key(readings(lead.slots)[0] || lead.slots[1]); const g = [...(groups.get(k) || [])].sort((a, b) => yr(a) - yr(b)); if (g[0] && /^King James/.test(g[0][11] || "")) c.kjFirst += 1; }
      const bdb = new Set(), st = new Set(); for (const [k, g] of groups) for (const s of g) { if (s[3] === "M5" || s[3] === "M46") bdb.add(k); if (s[3] === "M9" || s[3] === "M14") st.add(k); } if (bdb.size > 1) c.twoBdb += 1; c.strongPills[st.size] = (c.strongPills[st.size] || 0) + 1; } }
  return c; };
console.log("v2.1, as served:", JSON.stringify(run(R + "data/span-store/", false))); const N = S + "v45/plan/drafts-spans/data/span-store/";
console.log("v3, today's code:", JSON.stringify(run(N, false))); console.log("v3, UBS by its glosses:", JSON.stringify(run(N, true)));
