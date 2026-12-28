#!/usr/bin/env node
// RUN: tree
// GUARDS: spoken-order-rule-v2-our-english-is-steps-line-in-steps-order-and-nothing-in-it-is-moved
// LEDGER: -
// no frame letter. A check reads the record and judges it.
//
// OUR ENGLISH IS STEP'S LINE IN STEP'S ORDER (the owner, 27 December 2026: «thats been the goal since the beginning»):
//   O1  the book's player and the playlist's say a line by one rule, letter for letter
//   O2  the shapes the rule is for, each said as STEP has it
//   O3  over every line of every book at rest: what is said is the line's own words in the line's own order, and what is left out is a sign, a word
//       STEP marks to be left out, or a stand-alone «[the]»
//   O5  the line turned round: the Hebrew reader's line, laid from the right as STEP's own reader lays it, its pieces read off the screen from the
//       left and that list reversed, is the English reader's line read from the left, piece for piece
//   O4  the English reader draws a word's pieces in the order they are written: from the left, each after the one before it, on the page as opened
// Usage: node tools/check-spoken-order-v2.mjs   (about 15 seconds)
import { readFileSync } from "node:fs"; import { gunzipSync } from "node:zlib";
import { basename, resolve } from "node:path"; import { zonesServed } from "./zones-on-disk-v1.mjs"; import { launchOptions, loadPlaywright } from "./playwright-v1.mjs"; import { serveTree } from "./serve-tree-v1.mjs";
let bad = 0; const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? `  ·  ${d}` : ""}`); };
const rule = (f) => { const m = /const spoken = (\(line\) => .*);\n/u.exec(readFileSync(f, "utf8")); return m && m[1]; }, A = rule("zone.html"), B = rule("listen-v1.js");
check("O1  the book's player and the playlist's say a line by one rule", !!A && A === B);
const said = new Function(`return ${A || "() => \"\""};`)(), shapes = [["[is] tent + my", "is tent my"], ["and + [are] tents + his", "and are tents his"], ["O tent + our", "O tent our"], ["from + [the] end + their", "from the end their"], ["to <the> + her", "to her"], ["<obj.>", ""], ["he found + her", "he found her"]];
const off = shapes.filter(([l, w]) => said(l) !== w); check("O2  each shape said as STEP has it", !off.length, off.map(([l]) => `${l}: ${said(l)}`).join("; ") || `${shapes.length} shapes`);
const wrong = []; let lines = 0, owners = 0;
for (const w of zonesServed("data/zones")) { let r; try { r = JSON.parse(gunzipSync(readFileSync(`data/resting-lines/${w}.json.gz`)).toString("utf8")); } catch { continue; }
  for (const [l, ls] of r.sections) for (const [, , t] of ls) { lines += 1; if (/ \+ (?:my|your|his|her|its|our|their)(?: |$)/iu.test(t)) owners += 1; const own = t.split(" + ").filter((x) => x.trim() !== "[Obj.]").join(" ").replace(/<[^>]*>/gu, " ").replace(/[^\p{L}\p{N}]+/gu, ""); if (said(t).replace(/[^\p{L}\p{N}]+/gu, "") !== own) wrong.push(`${w} ${l}: ${t} -> ${said(t)}`); } }
check("O3  over every line at rest, what is said is STEP's words in STEP's order", lines > 1000 && owners > 100 && !wrong.length, `${lines.toLocaleString("en-US")} lines, ${owners.toLocaleString("en-US")} with an owner's word · ${wrong.length} otherwise ${wrong.slice(0, 5).join(" | ")}`);
const srv = await serveTree(resolve("..")), b = await (await loadPlaywright()).chromium.launch(launchOptions()), out = [];
// (the work of the longest verses, so that enough pieces are read off the screen)
const WORK = zonesServed("data/zones").map((w) => { try { const f = readFileSync(`data/resting-lines/${w}.json.gz`); return [w, f.length, JSON.parse(gunzipSync(f).toString("utf8")).sections.length]; } catch { return null; } }).filter((x) => x && x[2] >= 80).sort((x, y) => y[1] / y[2] - x[1] / x[2] || (x[0] < y[0] ? -1 : 1))[0][0];
for (const reader of ["en", "he"]) { const p = await (await b.newContext({ viewport: { width: 1200, height: 900 } })).newPage(); await p.goto(`${srv.base}/${basename(resolve("."))}/zone.html?b=${WORK}`, { waitUntil: "load" }); await p.waitForFunction(() => document.querySelectorAll("section.seg .g-pcs").length > 40, null, { timeout: 40000 });
  if (reader === "en") await p.evaluate(() => { document.body.classList.add("en"); }); await p.waitForTimeout(300);
  out.push(await p.evaluate(() => { let n = 0; const off = []; for (const r of document.querySelectorAll("section.seg .g-pcs")) { const x = [...r.querySelectorAll(":scope > .g-pc")].map((e) => [e.textContent.trim(), e.getBoundingClientRect(), getComputedStyle(e).order]).filter(([, q]) => q.width); if (x.length < 2) continue; n += 1; const ltr = getComputedStyle(r).direction === "ltr"; for (let i = 1; i < x.length; i += 1) { const [, a, o] = x[i - 1], [, z, q] = x[i], line = Math.abs(a.top - z.top) < 4; if (o !== q || (line && (ltr ? z.left < a.left : z.left > a.left)) || (!line && z.top < a.top)) { off.push(x.map((y) => y[0]).join(" + ")); break; } } } return { n, off: off.length, of: off.slice(0, 4) }; })); await p.close(); }
{ const p = await (await b.newContext({ viewport: { width: 2600, height: 1200 } })).newPage(); await p.goto(`${srv.base}/${basename(resolve("."))}/zone.html?b=${WORK}`, { waitUntil: "load" }); await p.waitForFunction(() => document.querySelectorAll("section.seg .g-pcs").length > 40, null, { timeout: 40000 });
  const read = () => p.evaluate(() => [...document.querySelectorAll("section.seg")].filter((s) => s.__sec && s.querySelector(".g-pcs")).slice(0, 22).map((s) => { const c = [...s.querySelectorAll(".he-text .wb:not(.mark)")].flatMap((w) => { const g = w.querySelector(":scope > .g"); if (!g) return []; const t = w.querySelector(":scope > .w").getBoundingClientRect(), q = [...g.querySelectorAll(":scope > .g-pcs > .g-pc")]; return (q.length ? q : [g]).map((e) => { const k = e.cloneNode(true); k.querySelectorAll && k.querySelectorAll(".g-lic").forEach((y) => y.remove()); const x = e.getBoundingClientRect(); return { t: k.textContent.trim(), x: x.left, row: Math.round(t.top), wrap: Math.round(x.top) }; }); }); return { l: s.__sec.label, c }; }));
  const screen = (v) => { const rows = new Map(); for (const c of v.c) { if (!rows.has(c.row)) rows.set(c.row, []); rows.get(c.row).push(c); } return [...rows.keys()].sort((x, y) => x - y).map((k) => rows.get(k).sort((x, y) => x.x - y.x || x.wrap - y.wrap).map((c) => c.t)); };
  const he = await read(); await p.evaluate(() => { document.body.classList.add("en"); }); await p.waitForTimeout(400); const en = await read(), wrongs = []; let n = 0;
  he.forEach((v, i) => { const cut = (x) => x.flatMap((t) => t.split(" + ").map((y) => y.trim())).filter(Boolean), turned = cut(screen(v).flatMap((row) => row.reverse())), ours = cut(screen(en[i]).flat()); n += ours.length; if (JSON.stringify(turned) !== JSON.stringify(ours)) wrongs.push(`${v.l}: ${turned.map((x, k) => (x === ours[k] ? null : `${x} / ${ours[k]}`)).filter(Boolean).slice(0, 3).join(" ; ")}`); });
  check("O5  the line read off the screen from the left and reversed is our English line, piece for piece", n > 200 && !wrongs.length, `${he.length} verses, ${n} pieces · ${wrongs.length} otherwise ${wrongs.slice(0, 4).join(" | ")}`); }
check("O4  a word's pieces are drawn in the order they are written, in the English reader and in the Hebrew", out.every((x) => x.n > 40 && !x.off), JSON.stringify(out)); await b.close(); if (srv.close) srv.close();
console.log(bad ? `${bad} FAILED` : "ALL PASS"); process.exit(bad ? 1 : 0);
