#!/usr/bin/env node
// RUN: tree
// GUARDS: spoken-order-rule-v1-an-owners-word-is-said-before-the-thing-and-after-what-step-writes-in-front-of-it
// LEDGER: -
// no frame letter. A check reads the record and judges it.
//
// THE ORDER A LINE IS SAID IN, in the book's own player (zone.html) and in the playlist's (listen-v1.js):
//   O1  the two say it by one and the same rule, letter for letter
//   O2  the shapes the rule is for, each said as it should be, over a word of the check's own
//   O3  over every line of every book at rest: no owner's word stands before «is», «are», «was», «were», «am», «will be», «O», nor before a
//       preposition that STEP wrote in front of the thing; an object «her» follows its word; and nothing is lost or added but a «[the]»
//   O4  the record of where STEP's «her» is the object is of this tree
// Usage: node tools/check-spoken-order-v1.mjs   (a few seconds)
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { execFileSync } from "node:child_process";
import { zonesServed } from "./zones-on-disk-v1.mjs";
import { OBJECT_HER_PATH } from "./bake-object-her-v1.mjs";
import { voiceLine } from "./step-reader-lib-v1.mjs";
let bad = 0; const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? `  ·  ${d}` : ""}`); };
const rule = (f) => { const s = readFileSync(f, "utf8"), a = s.indexOf("const OWN = /^(?:my"), z = s.indexOf("return p; };", a); return a < 0 || z < 0 ? null : s.slice(a, z + 12).split("\n").map((x) => x.trim()).join("\n"); }, A = rule("zone.html"), B = rule("listen-v1.js");
check("O1  the book's player and the playlist's say a line by one rule", !!A && A === B);
const inOrder = new Function(`${A || "const inOrder = (l) => [l];"}\nreturn inOrder;`)(), said = (l, o) => inOrder(l, o).filter((x) => x !== "[the]" && x !== "<obj.>").join(" ").replace(/<[^>]*>|[[\]\u200b~\u00bf]/gu, "").replace(/\s+/gu, " ").trim();
const shapes = [["[is] tent + my", "is my tent"], ["and + [are] tents + his", "and are his tents"], ["O tent + our", "O our tent"], ["in place + its", "in its place"], ["for own sake + my", "for my own sake"], ["from + [the] end + their", "from their end"], ["[is the] tent + his", "is his tent"], ["[male] servant + your", "your male servant"], ["he shut tent + its", "he shut its tent"], ["to + tent + your", "to your tent"], ["like + his", "like his"], ["tent + her", "her tent"], ["he found + her", "he found her", true], ["to <the> + her", "to her", true]];
const off = shapes.filter(([l, w, o]) => said(l, o) !== w); check("O2  each shape said as it should be", !off.length, off.map(([l, , o]) => `${l}: ${said(l, o)}`).join("; ") || `${shapes.length} shapes`);
const HER = JSON.parse(readFileSync(OBJECT_HER_PATH, "utf8")).works, wrong = []; let lines = 0, owners = 0; const bag = (t) => t.toLowerCase().replace(/[^a-z ]/gu, "").split(" ").filter((x) => x && x !== "the").sort().join(" ");
for (const w of zonesServed("data/zones")) { let r; try { r = JSON.parse(gunzipSync(readFileSync(`data/resting-lines/${w}.json.gz`)).toString("utf8")); } catch { continue; } const her = new Set((HER[w] || []).map((x) => x.join(" ")));
  const said1 = new Map(JSON.parse(gunzipSync(readFileSync(`data/zones/${w}.bin`)).toString("utf8")).sections.map((s) => [String(s.label), s.words]));   // what the voice reads: a word's pgv where it carries the served line beside it
  for (const [l, ls] of r.sections) for (const [i, , drawn] of ls) { const wd = (said1.get(String(l)) || [])[i], t = voiceLine(wd, drawn); lines += 1; const p = t.split(" + ").map((x) => x.trim()); if (!p.slice(1).some((x) => /^(?:my|your|his|her|its|our|their)$/iu.test(x))) continue; owners += 1; const o = her.has(`${l} ${i}`), s = said(t, o), plain = p.filter((x) => x !== "[the]" && x !== "<obj.>").join(" ").replace(/<[^>]*>|[[\]\u200b~\u00bf]/gu, "");
    if (/\b(?:my|your|his|her|its|our|their) (?:is|are|was|were|am|will be|O|to|with|for|into)\b/u.test(s) || (o && !/\bher$/u.test(s)) || bag(s) !== bag(plain)) wrong.push(`${w} ${l}: ${t} -> ${s}`); } }
check("O3  over every line at rest, no owner's word stands before what STEP wrote in front of its thing, and no word is lost", lines > 1000 && !wrong.length, `${lines.toLocaleString("en-US")} lines, ${owners.toLocaleString("en-US")} with an owner's word · ${wrong.length} wrong ${wrong.slice(0, 6).join(" | ")}`);
let of = null; try { of = execFileSync(process.execPath, ["tools/bake-object-her-v1.mjs", "--verify"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim(); } catch (e) { of = null; console.log(String(e.stderr || e.message).trim()); } check("O4  the record of STEP's object «her» is of this tree", !!of, of || "");
console.log(bad ? `${bad} FAILED` : "ALL PASS"); process.exit(bad ? 1 : 0);
