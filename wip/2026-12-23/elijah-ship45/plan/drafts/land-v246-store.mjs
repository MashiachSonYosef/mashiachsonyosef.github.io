#!/usr/bin/env node
// DRAFT (plan of ship 45, area «store»). Lays the reissued store of relay v246 over a tree whose store is 2882324f8ff3.
// It copies bytes, and merges one file, index.json. It writes nothing into a shard.
//
//   node land-v246-store.mjs --reader <tree>/reader --mo <S/mo> --mo-earlier <S/mo-earlier> [--dry]
import { readFileSync, writeFileSync, copyFileSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { gunzipSync } from "node:zlib";
import { join, dirname } from "node:path";
const arg = (n, d = null) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
const DRY = process.argv.includes("--dry"), READER = arg("reader"), MO = arg("mo"), ME = arg("mo-earlier");
const refuse = (w) => { console.error(`REFUSED · ${w}`); process.exit(1); };
if (!READER || !MO || !ME) refuse("--reader, --mo and --mo-earlier are asked");
const sha = (b) => createHash("sha256").update(b).digest("hex");
const V246 = join(MO, "moses-v246/v2/ledgers/all/reissue-v1"), V236 = join(ME, "moses-v236/v2/ledgers/all/whole-entries-v1");
const FROM = join(V246, "store/route-store"), TO = join(READER, "data/route-store"), DATA = join(READER, "data");
const put = (from, to, want = null) => {
  const b = readFileSync(from);
  if (want && sha(b) !== want) refuse(`${from} is ${sha(b)}, and ${want} is asked`);
  if (!DRY) { mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, b); }
};
const versionOf = (dir) => { const h = createHash("sha256"); for (const f of readdirSync(join(dir, "shards")).filter((x) => /^[0-9a-f]{2}\.bin$/u.test(x)).sort()) h.update(readFileSync(join(dir, "shards", f))); return h.digest("hex").slice(0, 12); };

// ---- what is here before -------------------------------------------------------------------------
const ours = JSON.parse(readFileSync(join(TO, "index.json"), "utf8")), theirs = JSON.parse(readFileSync(join(FROM, "index.json"), "utf8"));
if (ours.store_version !== "2882324f8ff3" || versionOf(TO) !== ours.store_version) refuse(`the tree's store is ${ours.store_version} (its shards ${versionOf(TO)}), and this lands over 2882324f8ff3`);
if (theirs.store_version !== "3f355ab8a0d0" || versionOf(FROM) !== theirs.store_version) refuse(`the lane's shards are ${versionOf(FROM)} and its index says ${theirs.store_version}`);
const RECORD = "73ebadcb199df9cc711adbb917eaf89c540511d1a76fcbc4d630f51928d7188c";
if (sha(readFileSync(join(DATA, "row-strikes-v1.json"))) !== RECORD) refuse("data/row-strikes-v1.json is not the record rounds 25 to 28 follow");

// ---- the shards, the struck ranks ----------------------------------------------------------------
for (const f of readdirSync(join(FROM, "shards")).sort()) put(join(FROM, "shards", f), join(TO, "shards", f));
put(join(FROM, "struck-ranks-v1.json.gz"), join(TO, "struck-ranks-v1.json.gz"));

// ---- the four rounds beside the record, each following the one before it ---------------------------
const ROUNDS = [
  [25, join(ME, "moses-v230.2/v2/ledgers/all/whole-units-v1.2/run-1/row-strikes-round-25-v1.json.gz"), "f8cb02566e6164889b75994f3336be19fe7a29a4c272a9ade3c5df0b97af9f9b"],
  [26, join(ME, "moses-v230.3/v2/ledgers/all/whole-units-v1.3/part-a/row-strikes-round-26-v1.json.gz"), "a4ebb0fc029d0e89caa609440af193034feea18e71c458c520494274b334b24f"],
  [27, join(V236, "store/row-strikes-round-27-v1.json.gz"), "9d994eabd87007abb0db94d85be42898529d74138efeb75979cb687d7470e2a6"],
  [28, join(V246, "store/row-strikes-round-28-v1.json.gz"), "36f4d7418659e65fa14ac999dc4fbc6e5145c329587e048d4de1a4be0b06e65b"],
];
let before = null;
for (const [n, from, want] of ROUNDS) {
  const x = JSON.parse(gunzipSync(readFileSync(from)).toString("utf8"));
  if (x.round_number !== n || x.record_sha256 !== RECORD || (before && (x.follows || {}).sha256 !== before)) refuse(`round ${n} does not follow the round before it`);
  put(from, join(DATA, `row-strikes-round-${n}-v1.json.gz`), want);
  before = want;
}

// ---- the index: the lane's, with this tree's own history lines and any key the lane's copy lacks ----
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const mine = ours.store_version_history, lane = theirs.store_version_history;
if (!same(mine, lane.slice(0, mine.length))) refuse("the lane's history does not open with this tree's own lines");
const out = { ...theirs };
const lacked = Object.keys(ours).filter((k) => !(k in theirs));
for (const k of lacked) out[k] = ours[k];
// the page lane's own move of 22 December (6aac5d19a7ee -> c975f4411701), as its tool wrote it, in place of the lane's note of it
const OWN = { was: "6aac5d19a7ee", now: "c975f4411701", why: "made-spaces-rule-v1-a-space-our-build-put-where-a-tag-stood-closes-at-print-as-the-corpus-lanes-list-names-it", on: "2026-12-22T03:13:57.330Z" };
out.store_version_history = [...mine, ...lane.slice(mine.length).map((h) => (h.was === OWN.was && h.now === OWN.now ? OWN : h))];
for (let i = 1; i < out.store_version_history.length; i += 1) if (out.store_version_history[i].was !== out.store_version_history[i - 1].now) refuse(`the history breaks at line ${i}`);
if (out.store_version_history.at(-1).now !== out.store_version) refuse("the history does not end at the store it names");
if (!DRY) writeFileSync(join(TO, "index.json"), JSON.stringify(out, null, 1));
console.log(`${DRY ? "dry run · " : ""}store ${ours.store_version} -> ${out.store_version} · 256 shards, struck ranks, rounds 25 to 28 · index: ${out.store_version_history.length} history lines, ${lacked.length} key(s) of this tree's kept that the lane's copy lacks (${lacked.join(", ") || "none"})`);
