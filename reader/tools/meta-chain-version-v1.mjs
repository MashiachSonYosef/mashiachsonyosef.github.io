#!/usr/bin/env node
// Synthesis lane · a new version of the meta-chain, at a ship and only then
//
// RULE: meta-chain-version-rule-v1-a-change-in-what-is-served-is-a-new-version-that-carries-the-fingerprint-of-the-one-before-it
// LEDGER: -
// no frame letter. It numbers the meta-chain and keeps the one before it whole; it changes nothing the meta-chain says.
//
// THE OWNER, 27 December 2026: «definitely should have versions», «fingerprint x time versioning is really the brunt of it», and «dont start fake versions».
// Version 1 is the first the meta-chain itself served: the first ship whose pages take their order from it. Nothing before it is given a number: what was
// served until then is held by the commits of this repository, and the old main chain is on the list by the last of them.
// A new version is made when what the meta-chain says differs from the last one served. The one before is kept, byte for byte, in chain/versions/<n>.json,
// and the new one carries its SHA-256: touch an old version, and every one after it stops matching.
//
// Run, at a ship: node tools/meta-chain-version-v1.mjs --on <YYYY-MM-DD> --live <the commit that is live>
//                 node tools/meta-chain-version-v1.mjs --verify [--live <commit>]
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { CHAINS, sha } from "./step-lines-lib-v1.mjs";

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : null; }, PATH = join(CHAINS, "meta-chain.json"), DIR = join(CHAINS, "versions");
const says = (m) => { const { version, on, before, ...rest } = m; return JSON.stringify(rest); }, text = readFileSync(PATH, "utf8"), now = JSON.parse(text);
const live = arg("live") ? (() => { try { return execFileSync("git", ["show", `${arg("live")}:chain/meta-chain.json`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); } catch { return null; } })() : null, last = live ? JSON.parse(live) : null;
if (process.argv.includes("--verify")) {
  const faults = []; if (!Number.isInteger(now.version) || now.version < 1) faults.push("the meta-chain has no version");
  let before = now.before; for (let v = now.version - 1; v >= 1; v -= 1) { const p = join(DIR, `${v}.json`), t = existsSync(p) ? readFileSync(p, "utf8") : null; if (!t || sha(t) !== before) { faults.push(`version ${v} is not the one version ${v + 1} carries`); break; } before = JSON.parse(t).before; }
  if (!faults.length && before !== null) faults.push("version 1 carries one before it"); for (const f of existsSync(DIR) ? readdirSync(DIR) : []) if (!(Number(f.slice(0, -5)) < now.version)) faults.push(`chain/versions/${f} is no version before this one`);
  if (last && last.version && (says(last) !== says(now) ? now.version !== last.version + 1 : now.version !== last.version)) faults.push(`version ${now.version} after ${last.version}: ${says(last) !== says(now) ? "what it says changed" : "what it says did not change"}`);
  for (const f of faults) console.log(`FAIL  ${f}`); console.log(faults.length ? `${faults.length} FAILED` : `ok  version ${now.version}, served from ${now.on}${now.version > 1 ? ", each carrying the fingerprint of the one before it" : ", the first"}`); process.exit(faults.length ? 1 : 0);
}
if (!/^\d{4}-\d{2}-\d{2}$/u.test(arg("on") || "") || !arg("live")) { console.log("usage: --on <YYYY-MM-DD> --live <commit> | --verify"); process.exit(3); }
const put = (v) => { const { schema, version, on, before, ...rest } = now; writeFileSync(PATH, `${JSON.stringify({ schema, ...v, ...rest }, null, 1)}\n`); };
if (last && last.version) { if (says(last) === says(now)) { put({ version: last.version, on: last.on, before: last.before }); console.log(`version ${last.version} stands: nothing it says has changed`); } else { mkdirSync(DIR, { recursive: true }); writeFileSync(join(DIR, `${last.version}.json`), live); put({ version: last.version + 1, on: arg("on"), before: sha(live) }); console.log(`version ${last.version + 1}`); } }
else { put({ version: 1, on: arg("on"), before: null }); console.log("version 1, the first"); }
