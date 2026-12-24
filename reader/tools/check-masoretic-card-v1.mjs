#!/usr/bin/env node
// RUN: page
// GUARDS: masoretic-card-rule-v1-each-mark-of-a-word-by-the-grammars-own-entry-for-its-book-class-and-place
// LEDGER: -
// no frame letter. A check reads the card's files, the lane's files and the page, and writes nothing.
//
// THE MASORETIC CARD (tools/bake-masoretic-card-v1.mjs), held a second way:
//   M1  names.json says the lane's files and nothing else: every name, sentence, section, rank and class sentence is that
//       file's, byte for byte; a rank only where the lane's rank is a number; none of the lane's own help (tell_lane)
//   M2  every word of the thirty-nine books has a code for each mark its text shows, of that very mark, in order, and one for
//       each stroke, verse end or inverted nun the zone draws after it; no word more, no word less
//   M3  the marks by class are the marks ledger's own counts (data/masoretic-marks-v1.json classes_seen)
//   M4  the entries are the letter's, asked here from the text alone: each entry's system is its book's and place's; the
//       entry of U+0598 never in the 21 books; I.21 only where a silluq or an atnah closes the chain; an accent with a stroke
//       only before a stroke; and the book's own two counts hold («only used 16 times», «seven times altogether»)
//   P1  at rest nothing of the card is asked for; asked, one book's file and the names come
//   P2  on a verse of the 21 books and on one of the three: every mark of the word is on the card once, each entry's name
//       and sentences the file's, a rank only where the file has one, the credit with both licenses
//   P3  no page errors
// Usage: node tools/check-masoretic-card-v1.mjs   (about 25 seconds)
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";
let bad = 0; const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? `  ·  ${d}` : ""}`); };
const few = (a) => `${a.length} · ${a.slice(0, 3).join(" | ")}`, nf = (n) => n.toLocaleString("en-US"), gz = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8")), sha = (b) => createHash("sha256").update(b).digest("hex");
const D = "data/masoretic-card-v1/", L = "data/masoretic-names/masoretic-names-v1/", jl = (f) => readFileSync(L + f, "utf8").trim().split("\n").map((l) => JSON.parse(l));
const N = JSON.parse(readFileSync(`${D}names.json`, "utf8")), PIN = JSON.parse(readFileSync(`${D}PIN.json`, "utf8")), R = jl("readings-v1.jsonl"), M = jl("marks-v1.jsonl"), by = new Map(R.map((r) => [r.id, r]));
{ const off = [], same = (a, b) => JSON.stringify(a) === JSON.stringify(b), bare = (xs) => (xs || []).map((d) => [d.text, d.section]);
  if (sha(readFileSync(`${L}readings-v1.jsonl`)) !== PIN.made_from.readings || sha(readFileSync(`${L}marks-v1.jsonl`)) !== PIN.made_from.marks || sha(readFileSync(`${L}classes-v1.json`)) !== PIN.made_from.classes || sha(readFileSync(`${D}names.json`)) !== PIN.names.sha256) off.push("the pin's sums");
  for (const r of R) { const e = N.entries[r.id]; if (!e) { off.push(`${r.id} is missing`); continue; }
    if (!same([...e.names, ...e.names_he].sort(), [...r.names].sort()) || !same(bare(e.does), bare(r.does)) || (e.way || null) !== (r.joins_or_divides || null) || (e.rank ?? null) !== (r.rank ?? null) || (e.means || null) !== (r.name_means || null) || (e.rank_words || {}).text !== (r.rank_words || {}).text) off.push(r.id);
    if (e.sent_to && (e.sent_to.id !== r.see || !same(bare(e.sent_to.does), bare(by.get(r.see).does)))) off.push(`${r.id} sends elsewhere`); }
  if (Object.keys(N.entries).length !== R.length) off.push("an entry the lane has not"); for (const m of M) if (N.unicode[m.cp] !== m.unicode.name) off.push(m.cp);
  const said = JSON.stringify(N); for (const r of R) if (r.tell_lane && said.includes(JSON.stringify(r.tell_lane).slice(1, -1))) off.push(`${r.id}: the lane's help is in the file`);
  check("M1  every name, sentence and rank of the card's file is the grammar's as the lane gives it, and the lane's own help is not in it", !off.length, off.length ? few(off) : `${R.length} entries, ${M.length} signs`); }
const cp = (c) => `U+${c.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`, marksIn = (s) => [...s].filter((c) => /[\u0591-\u05c7]/u.test(c)).map(cp);
const poetic = (b, ref) => { const [c, v] = ref.split(":").map(Number), at = c * 1000 + v; return ["psalms", "proverbs"].includes(b) || (b === "job" && at >= 3002 && at <= 42006); };
{ const m2 = [], m4 = [], seen = {}, uses = {}; let words = 0, signs = 0;
  const books = zonesServed("data/zones").filter((b) => PIN.books[b]);
  if (books.length !== Object.keys(PIN.books).length) m2.push("a book of the pin is not served");
  for (const b of books) {
    if (sha(readFileSync(`${D}${b}.json.gz`)) !== PIN.books[b].sha256) m2.push(`${b}: not the pin's bytes`);
    const V = gz(`${D}${b}.json.gz`).verses, z = gz(`data/zones/${b}.bin`);
    if (Object.keys(V).length !== z.sections.length) m2.push(`${b}: ${Object.keys(V).length} verses of ${z.sections.length}`);
    for (const sec of z.sections) {
      const codes = (V[sec.label] || "").split(" ").filter(Boolean), ws = []; for (const w of sec.words) if (!w.mark) ws.push({ s: w.s, after: "" }); else if (ws.length && /[\u05c0\u05c3\u05c6]/u.test(w.s)) ws.at(-1).after += w.s;
      if (codes.length !== ws.length) { m2.push(`${b} ${sec.label}: ${codes.length} words of ${ws.length}`); continue; }
      ws.forEach((w, i) => {
        const [on, af = ""] = codes[i].split("+"), got = on === "-" ? [] : [...on].map((c) => N.codes[c]), want = marksIn(w.s), aft = [...af].map((c) => N.codes[c]); words += 1; signs += want.length;
        if (got.map((x) => x && x.cp).join() !== want.join() || aft.map((x) => x && x.cp).join() !== [...w.after].map(cp).join()) { if (m2.length < 9) m2.push(`${b} ${sec.label} word ${i + 1}`); return; }
        const sys = poetic(b, sec.label) ? "II" : "I";
        for (const x of [...got, ...aft]) for (const id of x.entries) { const r = by.get(id); uses[id] = (uses[id] || 0) + 1;
          if (r.system && r.system !== sys) m4.push(`${b} ${sec.label}: ${id} in system ${sys}`);
          if (r.stroke && !w.after.includes("\u05c0")) m4.push(`${b} ${sec.label}: ${id} with no stroke`);
          if (id === "I.21") { let j = i; while (ws[j].s.endsWith("\u05be") && ws[j + 1]) j += 1; const rest = ws.slice(i, j + 1).map((y) => y.s).join(""); if (!/[\u0591\u05bd]/u.test(rest)) m4.push(`${b} ${sec.label}: I.21 with no silluq or atnah`); } }
        for (const x of got) { const c = x.entries.length ? (by.get(x.entries[0]).ledger_class || null) : null, k = `${x.cp.slice(2)} ${c || ""}`; seen[k] = (seen[k] || 0) + 1; if (x.cp === "U+0598" && sys === "I" && x.entries.length) m4.push(`${b} ${sec.label}: U+0598 in the 21 books`); }
      });
    } }
  check("M2  every word has a code for each mark its text shows, and for each sign after it", !m2.length && words > 0, m2.length ? few(m2) : `${nf(words)} words, ${nf(signs)} marks`);
  const led = JSON.parse(readFileSync("data/masoretic-marks-v1.json", "utf8")).classes_seen.places, m3 = [];
  for (const [code, cls] of Object.entries(led)) { if (!/^05(9[1-9A-F]|A\w|B\w|C[0-7])$/u.test(code)) continue; const split = Object.keys(cls).length > 1; for (const [c, n] of Object.entries(cls)) { const mine = split ? seen[`${code} ${c}`] || 0 : Object.entries(seen).filter(([k]) => k.startsWith(`${code} `)).reduce((a, [, x]) => a + x, 0); if (mine !== n) m3.push(`${code} ${c}: ${mine} here, ${n} in the ledger`); } }
  check("M3  the marks by class are the marks ledger's own counts", !m3.length, m3.length ? few(m3) : `${Object.keys(led).length} signs of the ledger`);
  if (uses["I.11b"] !== 16) m4.push(`Great Pazer ${uses["I.11b"]} times`); if (uses["I.3b"] / 2 !== 7) m4.push(`Great Shalsheleth ${uses["I.3b"] / 2} times`);
  check("M4  each entry is of its book, its place and its stroke, and the book's own two counts hold", !m4.length, m4.length ? few(m4) : "Great Pâzēr 16 times and Great Šalšèleth 7, as the book says"); }
const srv = await serveTree("."), b = await (await loadPlaywright()).chromium.launch(launchOptions()), errs = [], [first] = zonesServed("data/zones").filter((x) => PIN.books[x] && !poetic(x, "4:1")), poem = zonesServed("data/zones").find((x) => PIN.books[x] && poetic(x, "4:1"));
{ const open = async (bk, ref, n, q) => { const p = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(), asked = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("request", (r) => { const m = /masoretic-card-v1\/(\S+)$/u.exec(r.url()); if (m) asked.push(m[1]); });
    await p.goto(`${srv.base}/zone.html?b=${bk}${q}#${ref}:${n}`, { waitUntil: "domcontentloaded" }); await p.waitForFunction((q) => (q ? window.__cards && window.__cards.mas : document.querySelector("#hud:not([hidden]) .r-pills button")), q, { timeout: 45000 }); await p.waitForTimeout(400); return { p, asked }; };
  const refOf = (bk) => gz(`data/zones/${bk}.bin`).sections[2].label, rest = await open(first, refOf(first), 1, ""), off = []; let words = 0, rows = 0; await rest.p.context().close();
  let asked = [];
  for (const bk of [first, poem]) { const ref = refOf(bk), n = gz(`data/zones/${bk}.bin`).sections[2].words.filter((w) => !w.mark).length, o = await open(bk, ref, 1, "&cards=masoretic"); await o.p.context().close(); if (bk === first) asked = o.asked;
    const got = await Promise.all([...new Set([1, 2, Math.ceil(n / 2), n])].map(async (w) => { const x = await open(bk, ref, w, "&cards=masoretic"), r = await x.p.evaluate(() => ({ s: document.querySelector("section.seg .wb.active .w, .wb.on .w")?.textContent || "", mas: window.__cards.mas, rows: [...document.querySelectorAll(".mas-card .mc-row")].map((e) => ({ ids: e.dataset.entries, says: [...e.querySelectorAll(".mc-entry")].map((y) => ({ name: y.querySelector(".mc-name b").textContent, way: (y.querySelector(".mc-way") || {}).textContent || "", say: [...y.querySelectorAll(".mc-say")].map((q) => { const c = q.cloneNode(true); c.querySelectorAll(".mc-at, .mc-of").forEach((k) => k.remove()); return c.textContent.trim(); }) })) })), foot: (document.querySelector(".mas-card .sc-credit") || {}).textContent || "", faults: window.__cards.faults })); await x.p.context().close(); return [w, r]; }));
    const V = gz(`${D}${bk}.json.gz`).verses[ref].split(" "), known = new Set([...R.flatMap((r) => [...(r.does || []), ...(r.rank_words ? [r.rank_words] : [])]), ...Object.values(N.classes).flat()].map((d) => d.text.trim()));
    for (const [w, r] of got) { words += 1; rows += r.rows.length; const at = `${bk} ${ref} word ${w}`, want = [...V[w - 1].replace("+", "").replace("-", "")].length, have = r.mas.rows.reduce((a, x) => a + x.signs, 0);
      if (r.faults.length) off.push(`${at}: ${r.faults[0]}`); if (want !== have) off.push(`${at}: ${have} marks of ${want}`);
      for (const x of r.rows) for (const [i, id] of x.ids.split("|").entries()) { const e = by.get(id), y = x.says[i]; if (!e) continue; if (e.names.length && !e.names.includes(y.name.split(" or ")[0])) off.push(`${at}: ${id} is named ${y.name}`); if (/rank \d/u.test(y.way) !== Number.isInteger(e.rank)) off.push(`${at}: ${id} says «${y.way}»`); for (const q of y.say) if (!known.has(q)) off.push(`${at}: «${q.slice(0, 50)}» is no sentence of the book's`); }
      if (!r.foot.includes("public domain") || !r.foot.includes("CC BY-SA 4.0")) off.push(`${at}: the credit`); } }
  check("P1  at rest nothing of the card is asked for, and asked it takes the names and its own book alone", !rest.asked.length && asked.slice().sort().join() === [`${first}.json.gz`, "names.json"].sort().join(), rest.asked.length ? rest.asked.join() : asked.join(", "));
  check("P2  every mark of a word stands on its card, with the book's name, words and rank, and the credit", !off.length && rows > 0, off.length ? few(off) : `${words} words, ${rows} rows, in ${first} and ${poem}`); }
await b.close(); check("P3  no page errors", !errs.length, errs.slice(0, 2).join(" | "));
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed"); process.exit(bad ? 1 : 0);
