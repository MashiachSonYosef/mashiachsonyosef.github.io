// RUN: tree
// Synthesis lane · language-lead-rule-v1-a-commentary-word-reads-step-first-in-its-works-own-language
// GUARDS: language-lead-rule-v1-a-commentary-word-reads-step-first-in-its-works-own-language
//
// A COMMENTARY'S WORD READS STEP FIRST, IN ITS WORK'S OWN LANGUAGE (tools/language-leads-v1.mjs), counted a second time:
//   L1  the counts file is what the page's own places say today: for each key, STEP's readings of one STEP word over one
//       written word, Aramaic apart from Hebrew by STEP's own mark, most often first
//   L2  where the rule stands every commentary carries its leads, and no book does; where it does not, none does
//   L3  each lead is the zone's line, a reading a store row under its key gives, credited to a source that gives it, and
//       never a whole entry
//   L4  each lead is the rule's: in an Aramaic work the first of STEP's Aramaic readings the store has, else a dictionary of
//       Aramaic's, else STEP's Hebrew one; in a Hebrew work STEP's Hebrew one; and a key with such a reading leads with it
// Run: node tools/check-language-leads-v1.mjs [--zones <dir>]
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { openRouteStore, readingKey } from "./gloss-store-v1.mjs";
import { isEntryRow } from "./line-rule-v1.mjs";
import { LANGUAGE_LEAD_RULE_ID } from "./language-leads-v1.mjs";
import { isSidecar, zonesServed } from "./zones-on-disk-v1.mjs";
const i = process.argv.indexOf("--zones"), ZONES = i > 0 ? process.argv[i + 1] : "data/zones";
let bad = 0; const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? `  ·  ${d}` : ""}`); };
const gz = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8")), nf = (n) => n.toLocaleString("en-US"), few = (a) => `${nf(a.length)} · ${a.slice(0, 3).join(" | ")}`;
const stands = existsSync("data/commentary-lead-v1.json") && JSON.parse(readFileSync("data/commentary-lead-v1.json", "utf8")).stands === true;
const files = readdirSync(ZONES).filter((f) => f.endsWith(".commentary.bin") && !f.startsWith("fixture-")).sort(), Z = new Map(files.map((f) => [f, gz(join(ZONES, f))]));
const keys = new Set([...Z.values()].flatMap((z) => Object.keys(z.gloss || {})));
// L1
const tally = { a: {}, h: {} };
for (const b of zonesServed("data/zones")) {
  const dir = `data/place-answers-v1/page/${b}`; if (!existsSync(dir)) continue;
  const secs = Object.fromEntries((gz(`data/zones/${b}.bin`).sections || []).map((s) => [s.label, s.words]));
  for (const f of readdirSync(dir)) for (const v of Object.values(gz(join(dir, f)).verses)) for (const e of v.e || []) for (const x of e.f || []) {
    const t = x.t, k = t && t.p && t.w === 1 && ((secs[v.l] || [])[e.i] || {}).k; if (!k || !keys.has(k)) continue;
    const say = t.p.map(([p]) => p).join("/"), at = (tally[t.lg === "a" ? "a" : "h"][k] ||= {}); at[say] = (at[say] || 0) + 1;
  }
}
const best = (o) => Object.keys(o).sort((a, b) => o[b] - o[a] || (a < b ? -1 : 1)).slice(0, 4);
const kept = gz("data/step-most-read-v1.json.gz"), off = [];
for (const [mine, theirs] of [[tally.a, kept.aramaic], [tally.h, kept.hebrew]]) for (const k of new Set([...Object.keys(mine), ...Object.keys(theirs)])) if (JSON.stringify(best(mine[k] || {})) !== JSON.stringify(theirs[k] || [])) off.push(k);
check("L1  the counts are what the places say, Aramaic apart from Hebrew, most often first", !off.length, off.length ? few(off) : `${nf(Object.keys(tally.a).length)} Aramaic keys and ${nf(Object.keys(tally.h).length)} Hebrew`);
// L2
const l2 = files.filter((f) => !!Z.get(f).gloss_lead !== stands).map((f) => `${f} ${Z.get(f).gloss_lead ? "carries leads" : "carries none"}`);
for (const f of readdirSync(ZONES).filter((x) => x.endsWith(".bin") && !isSidecar(x) && !x.startsWith("fixture-"))) if (gz(join(ZONES, f)).gloss_lead) l2.push(`${f}, a book, carries leads`);
for (const [f, z] of Z) if (z.gloss_lead && ((z.emitted_from || {}).language_lead_layer || {}).rule !== LANGUAGE_LEAD_RULE_ID) l2.push(`${f} carries leads and no receipt of the rule`);
check(`L2  the rule ${stands ? "stands, and every commentary carries its leads and no book does" : "does not stand, and no zone carries leads"}`, files.length > 0 && !l2.length, l2.length ? few(l2) : `${files.length} commentaries`);
// L3 and L4
if (stands) {
  const store = openRouteStore("data/route-store"), S = store.index.m_sources, l3 = [], l4 = []; let n = 0, words = 0;
  const step = Object.keys(S).filter((m) => S[m].key === "stepbible_tahot_aligned_translation"), aram = Object.keys(S).filter((m) => /Aramaic dictionary/u.test(S[m].label));
  for (const [f, z] of Z) {
    const aramaic = z.works.every((w) => w.id.startsWith("targum/")), lead = z.gloss_lead || {};
    for (const k of Object.keys(z.gloss || {})) {
      const rows = store.routesFor(k) || [], says = (r, t) => store.readingsOf(r).some((x) => readingKey(x) === readingKey(t)), t = lead[k];
      const stepSays = (list) => (list || []).find((x) => rows.some((r) => step.includes(String(r[3])) && says(r, x))) || null;
      const a = aramaic ? stepSays(kept.aramaic[k]) : null, h = stepSays(kept.hebrew[k]);
      if (t === undefined) { if (a || h) l4.push(`${f} ${k}: STEP reads «${a || h}» and the line leads with none of its own`); continue; }
      n += 1;
      const by = rows.filter((r) => says(r, t)), m = (z.gloss_m || {})[k] || {};
      if (z.gloss[k] !== t) l3.push(`${f} ${k}: the lead is «${t}» and the line «${z.gloss[k]}»`);
      else if (!by.length || !(m.by || []).length || !m.by.every((id) => by.some((r) => String(r[3]) === id))) l3.push(`${f} ${k}: «${t}» is credited to ${(m.by || []).join(" ") || "nobody"}, and ${[...new Set(by.map((r) => r[3]))].join(" ") || "no row"} gives it`);
      else if (by.every(isEntryRow)) l3.push(`${f} ${k}: «${t.slice(0, 40)}» is a whole entry`);
      const dict = aramaic && by.some((r) => aram.includes(String(r[3])));
      if (a ? readingKey(t) !== readingKey(a) : !(dict || (h && readingKey(t) === readingKey(h)))) l4.push(`${f} ${k}: the line leads with «${t}», and the rule with «${a || h || "none"}»`);
    }
    for (const u of Object.values(z.units || {})) for (const e of Object.values(u).flat()) for (const w of e.words || []) if (w.k && lead[w.k]) words += 1;
  }
  check("L3  each lead is the line, a gloss a store row gives under its key, credited to who gives it", n > 0 && !l3.length, l3.length ? few(l3) : `${nf(n)} leads over ${nf(words)} words`);
  check("L4  each lead is the rule's: STEP's reading in the work's own language, a dictionary of Aramaic's, or STEP's Hebrew one", !l4.length, l4.length ? few(l4) : "every key asked");
}
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed"); process.exit(bad ? 1 : 0);
