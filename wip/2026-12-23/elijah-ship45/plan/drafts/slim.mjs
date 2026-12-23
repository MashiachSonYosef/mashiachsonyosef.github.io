// is a slim form (row references) lossless? re-expand every column over the v246 store and meet the lane's order_sha256 and m_sha256
import { readFileSync, readdirSync } from "node:fs"; import { gunzipSync, gzipSync } from "node:zlib"; import { createHash } from "node:crypto"; import { join } from "node:path";
const [DATA, ORD, DECL] = process.argv.slice(2);
const sha = (s) => createHash("sha256").update(s).digest("hex"), h16 = (s) => sha(s).slice(0, 16), gz = (o) => gzipSync(Buffer.from(JSON.stringify(o)), { level: 9 }).length;
const index = JSON.parse(readFileSync(join(DATA, "route-store/index.json"), "utf8")), SRC = index.m_sources, LIC = JSON.parse(readFileSync(DECL, "utf8")).export_postures;
const cache = new Map(); const rowsOf = (k) => { const s = sha(k).slice(0, 2); if (!cache.has(s)) cache.set(s, JSON.parse(gunzipSync(readFileSync(join(DATA, "route-store/shards", s + ".bin"))).toString("utf8"))); return cache.get(s)[k] || []; };
const work = (m) => SRC[m].work || m, uniq = (a) => [...new Set(a)].sort();
const at = (k, r) => { const q = rowsOf(k).filter((x) => x[0] === r[0] && x[3] === r[1] && h16(x[1]) === r[2]); if (q.length !== 1) throw new Error(k + " " + r + " names " + q.length); return q[0]; };
const credit = (row, by) => { const s = SRC[row[3]], y = Number.parseInt(row[4], 10); return { lic: LIC[s.licensePosture].name, m: s.label, y: s.sourceYear, ...(Number.isInteger(y) ? { wy: String(y) } : {}), row: [row[0], row[3], h16(row[1])], by, works: uniq(by.map(work)) }; };
let ok = 0, bad = 0, slimTotal = 0, sideTotal = 0; const per = [];
for (const f of readdirSync(ORD).filter((x) => x.endsWith(".bin")).sort()) {
  const z = JSON.parse(gunzipSync(readFileSync(join(ORD, f))).toString("utf8")); const slim = {}, texts = [], tix = new Map(), creds = [], cix = new Map(), side = {};
  const T = (t) => { if (!tix.has(t)) { tix.set(t, texts.length); texts.push(t); } return tix.get(t); };
  for (const [col, c] of Object.entries(z.columns)) {
    const S = (slim[col] = {}), E = {}, ME = {}, sc = (side[col] = {});
    for (const [k, t] of Object.entries(c.entries)) {
      const M = c.m_entries[k];
      S[k] = [M.row, M.by, M.alt ? [M.alt.row, M.alt.by] : 0, ...(M.alt_by_work !== undefined ? [M.alt_by_work ? [M.alt_by_work.row, M.alt_by_work.by] : null] : M.words ? [0] : []), ...(M.words ? [M.words] : [])];
      const [row, by, alt, abw, words] = S[k], r = at(k, row), sec = (a) => { const x = at(k, a[0]); return { text: x[1], ...credit(x, a[1]) }; };
      E[k] = r[1]; ME[k] = { ...credit(r, by), ...(words ? { words } : {}), ...(alt ? { alt: sec(alt) } : {}), ...(abw === undefined || abw === 0 ? {} : { alt_by_work: abw && sec(abw) }), built_from_row: true };
      // the page's sidecar: each text once, each credit once
      const cr = (m) => { const j = JSON.stringify([m.row[1], m.wy || 0, m.by]); if (!cix.has(j)) { cix.set(j, creds.length); creds.push([m.row[1], m.wy || 0, m.by]); } return cix.get(j); };
      sc[k] = [T(t), cr(M), ...(M.alt ? [T(M.alt.text), cr(M.alt)] : []), ...(M.alt_by_work ? [T(M.alt_by_work.text), cr(M.alt_by_work)] : [])];
    }
    const good = sha(JSON.stringify(E)) === c.order_sha256 && sha(JSON.stringify(ME)) === c.m_sha256; if (good) ok += 1; else { bad += 1; console.log("differs", f, col); }
  }
  const a = gz(slim), b = gz({ texts, creds, side }); slimTotal += a; sideTotal += b; per.push([f, a, b]);
}
console.log("columns met", ok, "not met", bad, "· slim input", (slimTotal / 1e6).toFixed(2), "MB · page sidecars", (sideTotal / 1e6).toFixed(2), "MB"); console.log(per.filter((x) => /amos|genesis|isaiah|psalms/.test(x[0])));
