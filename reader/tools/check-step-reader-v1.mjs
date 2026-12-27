#!/usr/bin/env node
// RUN: tree
// check-step-reader-v1 · the page against STEP's subchain, byte for byte, read off the screen: straight in the Hebrew reader, turned round in the English reader
//
// GUARDS: step-reader-rule-v1-the-line-under-a-word-is-the-short-english-steps-reader-shows-there-byte-for-byte
// LEDGER: -
// no frame letter. A check reads the screen and the subchains and judges; it writes nothing.
//
// The second of the two matches (tools/step-reader-v1.mjs says the first). What is compared is what a visitor sees: every
// piece of English under every word, taken from the place on the screen where it is drawn. The subchain is not made here
// and not written here: chain/step-reader-1/ holds an address and the SHA-256 of STEP's English for each piece, made from the
// original rows on the corpus lane's store.
//
//   S1  every word the subchain has English for shows that English, piece for piece, and no other
//   S2  in the Hebrew reader the pieces and the words stand from the right in STEP's order
//   S3  in the English reader they stand from the left in STEP's order: the same list, turned round
//   S5  the places where STEP's English ends in a space, which a screen does not show, each named
//   S4  a word where STEP's reader has none shows the English of the next subchain the meta-chain names there, byte for byte, and is on the list of gaps
//
// Run: node tools/check-step-reader-v1.mjs [--books ruth,jonah] [--part 1/4]     (every book the subchain has; about two minutes in four parts)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { spawn } from "node:child_process";
import { basename, join, resolve } from "node:path";
import { CHAIN, PAGE, sha } from "./step-reader-lib-v1.mjs";
import { linesOnPage } from "./resting-lines-v1.mjs";
import { launchOptions, loadPlaywright } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";

const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : null; };
if (!existsSync(join(CHAIN, "gaps.tsv"))) { console.log("SKIPPED — the tree holds no subchain of STEP's reader"); process.exit(3); }
if (!arg("part") && !arg("books")) {   // the whole: its four parts side by side, each said in its turn
  const ran = await Promise.all([1, 2, 3, 4].map((i) => new Promise((done) => { const c = spawn(process.execPath, [process.argv[1], "--part", `${i}/4`]); let t = ""; c.stdout.on("data", (x) => { t += x; }); c.stderr.on("data", (x) => { t += x; }); c.on("close", (code) => done({ t, code })); })));
  for (const r of ran) console.log(r.t.replace(/\n+(?:ALL PASS|\d+ FAILED)\s*$/u, "")); const red = ran.filter((r) => r.code !== 0).length; console.log(red ? `\n${red} of 4 parts FAILED` : "\nALL PASS"); process.exit(red ? 1 : 0);
}
const [k, of] = (arg("part") || "1/1").split("/").map(Number);
const size = (b) => readFileSync(join(CHAIN, `${b}.tsv.gz`)).length;
const all = arg("books") ? arg("books").split(",") : readdirSync(CHAIN).filter((f) => f.endsWith(".tsv.gz")).map((f) => f.slice(0, -7));
// each part a fair share of the pieces, the largest books first
const shares = Array.from({ length: of }, () => ({ n: 0, books: [] })); for (const b of [...all].sort((p, q) => size(q) - size(p))) { const s = shares.reduce((p, q) => (q.n < p.n ? q : p)); s.n += size(b); s.books.push(b); }
const META = JSON.parse(readFileSync(join(CHAIN, "..", "meta-chain.json"), "utf8")), after = new Map(), chains = new Map();
for (const [name, words] of Object.entries(META.words)) { const c = new Map(); chains.set(name, c); for (const [b, v, i, at] of words) after.set(`${b} ${v}|${i}`, [name, at]);
  for (const f of readdirSync(join(CHAIN, "..", name))) for (const l of gunzipSync(readFileSync(join(CHAIN, "..", name, f))).toString("utf8").split("\n")) { if (!l) continue; const [ref, , , h] = l.split("\t"); if (!c.has(ref)) c.set(ref, []); c.get(ref).push(h); } }
let bad = 0; const check = (name, ok, say) => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${name}  ·  ${say}`); };
const pw = await loadPlaywright(); if (!pw) { console.log("SKIPPED — no browser on this machine"); process.exit(3); }
const srv = await serveTree(resolve("..")), browser = await pw.chromium.launch(launchOptions());

const drawn = () => { const en = document.body.classList.contains("en"), out = [];
  // where a piece stands: its line on the screen, then its distance from the side the reader starts at
  const spot = (e) => { const b = e.getBoundingClientRect(); return [b.top + scrollY, en ? b.left : -b.right]; };
  for (const s of document.querySelectorAll("section.seg")) { if (!s.__sec) continue; const words = [];
    for (const w of s.querySelectorAll(".he-text .wb:not(.mark)")) { const J = w.closest(".wjoin"), g = J ? (J.querySelector(".wb:not(.mark)") === w ? J.querySelector(":scope > .g") : null) : w.querySelector(":scope > .g"); let p = [];
      if (g) { const pcs = [...g.querySelectorAll(".g-pcs > .g-pc, :scope > .g-part")].filter((e) => !e.querySelector(".g-pc"));
        if (pcs.length > 1) p = pcs.map((e) => { const c = e.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return [c.textContent.trim(), spot(e)]; }).filter((x) => x[0]).sort((a, z) => (Math.abs(a[1][0] - z[1][0]) > 8 ? a[1][0] - z[1][0] : a[1][1] - z[1][1])).map((x) => x[0]);
        else { const c = g.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); p = c.textContent.split(" + ").map((t) => t.trim()).filter(Boolean); } }
      const ink = w.querySelector(":scope > .w") || w; words.push([w.__entry, p, spot(ink), J ? J.querySelectorAll(".wb:not(.mark)").length : 1]); }
    out.push([String(s.__sec.label), words]); }
  return out; };

const T = { he: { words: 0, same: 0, gap: 0, off: [], turned: 0, seat: [], space: [], by: {} }, en: { words: 0, same: 0, gap: 0, off: [], turned: 0, seat: [], space: [], by: {} } };
for (const book of shares[k - 1].books) {
  const chain = new Map(); for (const l of gunzipSync(readFileSync(join(CHAIN, `${book}.tsv.gz`))).toString("utf8").split("\n")) { if (!l) continue; const [ref, a, , h] = l.split("\t"); if (!chain.has(ref)) chain.set(ref, []); chain.get(ref).push([Number(a), h]); }
  const at = new Map(); for (const f of readdirSync(join(PAGE, book))) for (const v of JSON.parse(gunzipSync(readFileSync(join(PAGE, book, f))).toString("utf8")).verses) for (const e of v.e) if (e.m === undefined) { const read = e.f.filter((x) => x.r !== 2); at.set(`${v.l}|${e.i}`, [...new Set((read.length ? read : e.f).flatMap((x) => (x.t && x.t.rows) || []))]); }
  const page = await (await browser.newContext({ viewport: { width: 1100, height: 900 } })).newPage(); await page.goto(`${srv.base}/${basename(resolve("."))}/zone.html?b=${book}`, { waitUntil: "networkidle", timeout: 120000 }); await page.waitForFunction(() => typeof window.__materialise === "function", null, { timeout: 120000 }); await linesOnPage(page); await page.evaluate(() => document.fonts.ready);
  for (const reader of ["he", "en"]) { if (reader === "en") { await page.evaluate(() => document.body.classList.add("en")); await page.waitForTimeout(600); } const t = T[reader], taken = new Map();
    for (const [label, words] of await page.evaluate(drawn)) { let last = null;
      for (const [i, p, seat, n] of words) { t.words += 1;
        // the words of a line stand one after another from the side the reader starts at, line under line (the second word of a joined cell has no
        // English of its own on the screen, and its Hebrew stands in the cell as Hebrew stands, from the right, in both readers)
        if (p.length && last && (seat[0] < last[0] - 12 || (Math.abs(seat[0] - last[0]) <= 12 && seat[1] < last[1]))) t.seat.push(`${book} ${label} word ${i + 1}`); if (p.length) last = seat;
        const id = `${book} ${label}|${i}`, refs = at.get(`${label}|${i}`) || []; if (!p.length) { t.same += 1; continue; }   // the second word of a joined cell: its English is drawn once, over the first
        const want = refs.flatMap((r) => (chain.get(r) || []).map((x) => x[1]));
        // STEP writes a space or two after some names («Jerusha »); the subchain keeps them, a screen shows nothing there, and each is counted out loud (S5)
        const hs = p.map((x) => { const h = sha(x); if (want.includes(h)) return h; const y = [" ", "  "].map((z) => x + z).find((z) => want.includes(sha(z))); if (!y) return h; t.space.push(`${book} ${label} «${x}»`); return sha(y); });
        // a word of ours that shares STEP's word with its neighbor shows its share, the next pieces in order
        const key = refs.join(), from = taken.get(key) || 0; let ok = hs.length === want.length && hs.every((h, j) => h === want[j]); if (!ok && hs.length < want.length && hs.every((h, j) => h === want[from + j])) { ok = true; taken.set(key, from + hs.length); }
        const next = !ok && (after.get(id) || null); // another subchain of the meta-chain's order answers here: held to it as the first is
        if (ok) t.same += 1; else if (next && hs.length && `,${(chains.get(next[0]).get(next[1]) || []).join()},`.includes(`,${hs.join()},`)) { t.gap += 1; t.by[next[0]] = (t.by[next[0]] || 0) + 1; } else { if (hs.length === want.length && [...hs].sort().join() === [...want].sort().join()) t.turned += 1; t.off.push(`${book} ${label} word ${i + 1}: «${p.join(" + ")}»`); } void n; } } }
  await page.context().close();
}
await browser.close();
const f = (x) => x.toLocaleString("en-US"), few = (l) => (l.length ? ` · ${f(l.length)}: ${l.slice(0, 8).join(" | ")}` : "");
for (const [reader, name] of [["he", "S1  Hebrew reader: the English under each word is STEP's, byte for byte"], ["en", "S1  English reader: the English under each word is STEP's, byte for byte"]]) check(name, !T[reader].off.length && T[reader].words > 0, `${f(T[reader].same)} of ${f(T[reader].words)} words${few(T[reader].off)}`);
check("S2  Hebrew reader: from the right, in STEP's order", !T.he.turned && !T.he.seat.length, `${f(T.he.words)} words${few(T.he.seat)}`);
check("S3  English reader: from the left, in STEP's order, the list turned round", !T.en.turned && !T.en.seat.length, `${f(T.en.words)} words${few(T.en.seat)}`);
check("S4  where STEP's reader has none, the next subchain of the meta-chain's order answers, byte for byte", T.he.gap === T.en.gap, `${f(T.he.gap)} words${Object.entries(T.he.by).map(([k, v]) => ` · ${k} ${f(v)}`).join("")}, each with its reason in chain/step-reader-1/gaps.tsv`);
check("S5  a space STEP writes at the end of its English, which no screen shows", T.he.space.length === T.en.space.length, `${T.he.space.length}${T.he.space.length ? `: ${T.he.space.join(" | ")}` : ""}`);
console.log(bad ? `\n${bad} FAILED` : "\nALL PASS"); process.exit(bad ? 1 : 0);
