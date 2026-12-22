#!/usr/bin/env node
// witnessed-whole-rule-v1.2 (RULE.md beside this file): the witnessed orders of relay
// v231.1 carried over relay v236's store, where every BDB row is its entry whole.
//
// Usage: node reissue-witnessed-whole-v1.2.mjs --reader <the page lane's reader>
//          --orders <v231.1 run-1> --was <store c975f4411701> --now <v236 route-store>
//          --round <row-strikes-round-27-v1.json.gz> --out <dir>
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";

const RULE_ID = "witnessed-whole-rule-v1.2-a-bdb-reading-is-the-entry-its-row-became";
const arg = (f) => { const i = process.argv.indexOf(f); if (i < 0 || !process.argv[i + 1]) { console.error(`missing ${f}`); process.exit(2); } return process.argv[i + 1]; };
const READER = arg("--reader"), ORDERS = arg("--orders"), WAS = arg("--was"), NOW = arg("--now"), ROUND = arg("--round"), OUT = arg("--out");
if (existsSync(OUT) && readdirSync(OUT).length) { console.error(`${OUT} is not empty`); process.exit(2); }
const tool = (f) => import(pathToFileURL(resolve(READER, "tools", f)).href);
const { openRouteStore, routePrinted } = await tool("gloss-store-v1.mjs");
const { glossCarriers, glossSource } = await tool("gloss-m-v1.mjs");
const must = (ok, why) => { if (!ok) { console.error(`REFUSED: ${why}`); process.exit(1); } };
const sha = (b) => createHash("sha256").update(b).digest("hex");
const flat = (t) => String(t).replace(/\s+/gu, "");
const BDB = new Set(["M5", "M46"]);

const was = openRouteStore(WAS), now = openRouteStore(NOW);
const version = (dir) => { const h = createHash("sha256"); for (const f of readdirSync(join(dir, "shards")).filter((x) => x.endsWith(".bin")).sort()) h.update(readFileSync(join(dir, "shards", f))); return h.digest("hex").slice(0, 12); };
const V_WAS = version(WAS), V_NOW = version(NOW);
must(V_WAS === "c975f4411701", `the store before is ${V_WAS}`);
const roundRec = JSON.parse(gunzipSync(readFileSync(ROUND)).toString("utf8"));
must(roundRec.round_number === 27 && roundRec.round.store_version.was === V_WAS && roundRec.round.store_version.now === V_NOW, "round 27 does not join the two stores");
const went = new Map();   // key, rank, source -> the rank it stands at now
for (const r of roundRec.round.rows) {
  if (r.action !== "retext") continue;
  went.set(`${r.key}\t${r.rank}\t${r.m}`, r.folded_into ? r.folded_into[0].rank : r.rank);
}

const licNames = JSON.parse(readFileSync(join(READER, "tools", "declarations-v1.json"), "utf8")).export_postures;
const lic = (p) => (p ? ((licNames[p] || {}).name || p) : "License unrecorded");
const names = (M) => [...(M.by || []), ...((M.alt || {}).by || [])].some((m) => BDB.has(m));
const wholeWords = (inside, want) => {
  const f = flat(inside), w = flat(want); if (!w) return false;
  for (let at = f.indexOf(w); at >= 0; at = f.indexOf(w, at + 1)) {
    if (!/[\p{L}\p{N}]/u.test(at ? f[at - 1] : "") && !/[\p{L}\p{N}]/u.test(f[at + w.length] || "")) return true;
  }
  return false;
};
const EDGE = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;
const HOW = [["its text exactly", (r, t) => String(r[1]) === t], ["its text as printed", (r, t) => routePrinted(r) === t], ["its text, spaces aside", (r, t) => flat(r[1]) === flat(t)], ["its text, the marks at its edges aside", (r, t) => r[1].replace(EDGE, "") === t.replace(EDGE, "")], ["whole words inside it", (r, t) => wholeWords(r[1], t)]];

mkdirSync(OUT, { recursive: true });
const index = JSON.parse(readFileSync(join(ORDERS, "index.json"), "utf8"));
const indexSha = sha(readFileSync(join(ORDERS, "index.json")));
const changes = [], removed = [], counts = {}, found = {};
for (const file of readdirSync(ORDERS).filter((f) => f.endsWith(".bin")).sort()) {
  const book = file.slice(0, -4), z = JSON.parse(gunzipSync(readFileSync(join(ORDERS, file))).toString("utf8"));
  z.rule = RULE_ID; z.taken_from = `v236 witnessed-whole-v1.2, reissued from ${z.taken_from}`; z.reissued_on = "2026-12-22";
  for (const [col, c] of Object.entries(z.columns)) {
    const C = (counts[col] ||= { entries: 0, untouched: 0, bdb_value_whole_now: 0, bdb_value_the_same: 0, credit_read_again: 0, credit_the_same: 0, credited_to_who_gives_it_now: 0, stood_on_bdb_alone: 0, dropped: 0 });
    const drop = (k, why) => { C.dropped += 1; removed.push({ book, column: col, key: k, text: c.entries[k], credit: c.m_entries[k], why }); delete c.entries[k]; delete c.m_entries[k]; };
    for (const k of Object.keys(c.entries)) {
      const text = c.entries[k], M = c.m_entries[k];
      C.entries += 1;
      if (!M || !names(M)) { C.untouched += 1; continue; }
      const credited = was.mIdsOfLabel(M.m).filter((m) => (M.by || []).includes(m));
      must(credited.length === 1, `${book} ${col} ${k}: ${M.m} is ${credited.length} of the sources in by`);
      let from = credited[0];
      if (!BDB.has(from)) {
        const car = glossCarriers(now, k, text);
        if (car) {
          const stands = car.by.includes(from);
          const { by, alt, built_from_row, ...own } = M;
          const next = { ...(stands ? own : glossSource(now, k, text)), by: car.by, ...(car.alt ? { alt: car.alt } : {}), ...(stands && !built_from_row ? {} : { built_from_row: true }) };
          if (JSON.stringify(next) === JSON.stringify(M)) C.credit_the_same += 1;
          else { C[stands ? "credit_read_again" : "credited_to_who_gives_it_now"] += 1; c.m_entries[k] = next; changes.push({ book, column: col, key: k, what: "credit", m_was: M.m, m: next.m, by_was: by, by: next.by }); }
          continue;
        }
        const bdb = [...new Set((was.routesFor(k) || []).filter((r) => BDB.has(r[3]) && was.carriersOf([r], text).length).map((r) => r[3]))];
        must(bdb.length > 0, `${book} ${col} ${k}: no source gives «${text}» now, and none of BDB's gave it before`);
        from = bdb[0]; C.stood_on_bdb_alone += 1;
      }
      const rows = (was.routesFor(k) || []).filter((r) => r[3] === from);
      let chosen = null, how = null;
      for (const [say, holds] of HOW) { chosen = rows.find((r) => holds(r, text)); if (chosen) { how = say; break; } }
      if (!chosen) { drop(k, `no row of ${from} at this key holds the value`); continue; }
      found[how] = (found[how] || 0) + 1;
      const id = `${k}\t${chosen[0]}\t${from}`, rank = went.has(id) ? went.get(id) : chosen[0];
      const pick = (now.routesFor(k) || []).find((r) => r[0] === rank && r[3] === from);
      must(pick, `${book} ${col} ${k}: round 27 sends rank ${chosen[0]} to ${rank}, where no row of ${from} stands`);
      const value = String(pick[1]), src = now.index.m_sources[pick[3]], yr = Number.parseInt(pick[4], 10);
      const car = glossCarriers(now, k, routePrinted(pick));
      c.entries[k] = value;
      c.m_entries[k] = { lic: lic(src.licensePosture), m: src.label || "", y: src.sourceYear || "", ...(Number.isInteger(yr) ? { wy: String(yr) } : {}), by: car ? car.by : [pick[3]], ...(car && car.alt ? { alt: car.alt } : {}), built_from_row: true };
      C[value === text ? "bdb_value_the_same" : "bdb_value_whole_now"] += 1;
      if (value !== text) changes.push({ book, column: col, key: k, what: "value", was: text, m: pick[3], rank_was: chosen[0], rank, value_sha16: sha(value).slice(0, 16) });
    }
    c.order_sha256 = sha(JSON.stringify(c.entries)); c.m_sha256 = sha(JSON.stringify(c.m_entries));
    c.order_file = c.order_file.replace("-whole-v1-", "-whole-v1.2-"); c.m_file = c.m_file.replace("-whole-v1-", "-whole-v1.2-");
    c.version = "whole-v1.2"; c.build = "moses-witnessed-whole-v1.2"; c.store_version_rows_and_years = V_NOW;
    c.m_rule = "witnessed-whole-rule-v1.2: a BDB reading is the entry its row became in v236, its credit built from that row and marked built_from_row; every other entry as v231.1 left it, its list of carriers read again where BDB was on it";
    Object.assign(index.books[book].columns[col], { order_sha256: c.order_sha256, m_sha256: c.m_sha256, reissued: Object.keys(c.entries).length });
  }
  const bytes = gzipSync(Buffer.from(JSON.stringify(z)), { level: 9 }); bytes[9] = 3;
  writeFileSync(join(OUT, file), bytes);
  index.books[book].sha256 = sha(bytes);
}
Object.assign(index, { rule: RULE_ID, version: "whole-v1.2" });
index.carried = { relay: "v236", from: { relay: "v231.1", index_sha256: indexSha }, stores: { was: V_WAS, now: V_NOW }, round: 27, counts, chosen_row_found_by: found, dropped: removed.length };
writeFileSync(join(OUT, "index.json"), JSON.stringify(index, null, 1) + "\n");
const gz = gzipSync(Buffer.from(changes.map((x) => JSON.stringify(x)).join("\n") + "\n"), { level: 9 }); gz[9] = 3;
writeFileSync(join(OUT, "changes-v1.2.jsonl.gz"), gz);
writeFileSync(join(OUT, "dropped-v1.2.jsonl"), removed.map((x) => JSON.stringify(x) + "\n").join(""));
console.log(JSON.stringify(index.carried, null, 1));
