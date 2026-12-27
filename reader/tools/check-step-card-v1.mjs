#!/usr/bin/env node
// RUN: tree
// check-step-card-v1 · STEP's entry on the card, whole: the words served against their subchains, and cards read off the screen
//
// GUARDS: step-card-rule-v1-under-a-word-its-card-shows-steps-entry-whole-each-part-as-step-cuts-it-and-says-what-is-left-out
// LEDGER: -
// no frame letter. A check reads the screen and the subchains and judges; it writes nothing.
//
//   K1  every entry served for the card is the one the subchains hold: its Hebrew, transliteration, short English and each part, letter for letter, in STEP's order
//   K2  every number STEP puts on a word of the thirty-nine books opens its own entry; the few with none are counted, and no other is put in their place
//   K3  cards opened on the page show the entry whole: the short English uncut, slashes and all, every part in its order, nothing of what is kept out, and the card says so
//   K4  wrong on purpose, each is refused: a short English cut at its slash, a part gone, two parts turned round, a part that may not be shown given words
//
// Run: node tools/check-step-card-v1.mjs     (about a minute)
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, resolve, basename } from "node:path";
import { CHAINS, PAGE, sha } from "./step-lines-lib-v1.mjs";
import { launchOptions, loadPlaywright } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";

const SHARDS = "data/step-entries-v1", META = existsSync(join(CHAINS, "meta-chain.json")) ? JSON.parse(readFileSync(join(CHAINS, "meta-chain.json"), "utf8")).card : null;
if (!META || !existsSync(SHARDS)) { console.log("SKIPPED — the tree holds no entries of STEP's for the card"); process.exit(3); }
let bad = 0; const n = (x) => Number(x).toLocaleString("en-US"), check = (name, faults, say) => { if (faults.length) bad += 1; console.log(`${faults.length ? "FAIL  " : "  ok  "}${name}  ·  ${faults.length ? `${n(faults.length)}: ${faults.slice(0, 4).join(" | ")}` : say}`); };
const read = (p) => gunzipSync(readFileSync(p)).toString("utf8"), rows = (d) => read(join(CHAINS, d, "entries.tsv.gz")).split("\n").filter(Boolean).map((l) => l.split("\t")), LEFT = { 1: "left-out:ONLINE_BIBLE_PERMISSION", 2: "left-out:NOT_IN_STEPS_NAMES_FILE" };
// the subchains, put together again: number -> [the three of the head, [a part's fingerprint or why it is out, ...]]
const chain = new Map(rows(META.head).map(([t, ...h]) => [t, [h, []]])); META.parts.forEach((d, k) => { for (const [t, , h] of rows(d)) { if (!chain.has(t) || chain.get(t)[1].length !== k) { check("K1  the subchains", [`${d} ${t}: a part with none before it`]); process.exit(1); } chain.get(t)[1].push(h); } });
const served = new Map(readdirSync(SHARDS).flatMap((f) => Object.entries(JSON.parse(read(join(SHARDS, f))).tags)));
const wrong = (t, e, c = chain.get(t)) => (!c ? "no subchain has it" : JSON.stringify(e.slice(0, 3).map((x) => sha(x))) !== JSON.stringify(c[0]) ? "its head is not STEP's" : JSON.stringify(e[3].map((m) => (typeof m === "string" ? sha(m) : LEFT[m]))) !== JSON.stringify(c[1]) ? "its parts are not STEP's" : "");
check("K1  every entry served is the one the subchains hold, letter for letter, in STEP's order", [...[...served].map(([t, e]) => [t, wrong(t, e)]).filter(([, w]) => w).map(([t, w]) => `${t}: ${w}`), ...[...chain.keys()].filter((t) => !served.has(t)).map((t) => `${t}: not served`)], `${n(served.size)} entries, ${n([...served.values()].reduce((s, e) => s + e[3].filter((m) => typeof m === "string").length, 0))} parts`);
const tagOf = (x) => String(x || "").split("\\")[0].replace(/[{}+ ]/gu, ""); let put = 0; const none = new Map(), books = readdirSync(PAGE).filter((b) => existsSync(join(CHAINS, "step-verse-1", `${b}.tsv.gz`)));
for (const b of books) for (const f of readdirSync(join(PAGE, b))) for (const v of JSON.parse(read(join(PAGE, b, f))).verses) for (const e of v.e) for (const x of e.f || []) for (const p of (x.t && x.t.p) || []) { const t = tagOf(p[1]); if (!/^H\d{4}/u.test(t)) continue; if (chain.has(t)) put += 1; else none.set(t, (none.get(t) || 0) + 1); }
const lone = [...none.values()].reduce((a, b) => a + b, 0); check("K2  every number on a word opens its own entry, and one with none opens none", put > 460000 && lone < 200 ? [] : [`${n(put)} open one, ${n(lone)} have none`], `${n(put)} pieces open one · ${n(lone)} pieces under ${none.size} numbers have none in STEP's file`);
{ const [t, e] = [...served].find(([, x]) => x[2].includes("/")), [u, g] = [...served].find(([, x]) => x[3].filter((m) => typeof m === "string").length > 2 && x[3].some((m) => typeof m === "number")), turned = [...g[3]]; [turned[0], turned[1]] = [turned[1], turned[0]];
  const tried = { "cut at its slash": wrong(t, [e[0], e[1], e[2].split("/")[0], e[3]]), "a part gone": wrong(u, [...g.slice(0, 3), g[3].slice(1)]), "two turned round": wrong(u, [...g.slice(0, 3), turned]), "a part kept out, given words": wrong(u, [...g.slice(0, 3), g[3].map((m) => (typeof m === "number" ? "words" : m))]) }; check("K4  wrong on purpose, each is refused", Object.entries(tried).filter(([, w]) => !w).map(([k]) => k), Object.keys(tried).join(", ")); }
const pw = await loadPlaywright(); if (!pw) { console.log("SKIPPED — no browser on this machine: no card was read"); process.exit(bad ? 1 : 3); }
const srv = await serveTree(resolve("..")), browser = await pw.chromium.launch(launchOptions()), faults = []; let cards = 0, shown = 0, whole = 0;
// the shortest works on the shelf, every word of their first verses, and of the longest: the entry of each part of each word
const small = [...books].sort((a, b) => readFileSync(join(CHAINS, "step-verse-1", `${a}.tsv.gz`)).length - readFileSync(join(CHAINS, "step-verse-1", `${b}.tsv.gz`)).length);
await Promise.all([...new Set([...small.slice(0, 5), ...small.slice(-1)])].map(async (b) => { const p = await (await browser.newContext({ viewport: { width: 430, height: 1200 } })).newPage(), errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("response", (r) => { if (r.status() >= 400 && r.url().includes("step-entries")) errs.push(`${r.status()} ${r.url()}`); });
  await p.goto(`${srv.base}/${basename(resolve("."))}/zone.html?b=${b}`, { waitUntil: "networkidle" }); await p.waitForFunction(() => typeof window.__materialise === "function" && document.querySelector("section.seg .he-text .wb")); const doc = JSON.parse(read(join(PAGE, b, "1.json.gz")));
  for (const v of doc.verses.slice(0, 2)) for (const e of v.e.filter((x) => x.m === undefined)) { const h = await p.evaluateHandle(([l, i]) => { const s = [...document.querySelectorAll("section.seg")].find((x) => x.__sec && String(x.__sec.label) === l); return s && [...s.querySelectorAll(".he-text .wb:not(.mark)")].find((x) => x.__entry === i); }, [v.l, e.i]); const at = `${b} ${v.l} ${e.i}`;
    if (!h.asElement()) { faults.push(`${at}: the word is not on the page`); continue; } await p.evaluate(() => document.querySelectorAll("#hud .step-entry").forEach((x) => x.remove())); await h.evaluate((x) => { x.scrollIntoView({ block: "center" }); x.click(); });
    const came = await p.waitForFunction(() => { const x = [...document.querySelectorAll("#hud .step-entry")].filter((y) => y.getClientRects().length); return x.length && x.every((y) => y.dataset.entry === "here"); }, null, { timeout: 8000 }).then(() => true, () => false); if (!came) { if ((e.f[0].t || {}).p) faults.push(`${at}: no entry came`); continue; }
    const got = await p.evaluate(() => [...document.querySelectorAll("#hud .step-entry")].filter((x) => x.getClientRects().length).map((x) => ({ says: [...x.querySelectorAll(".signs")].map((y) => y.textContent).join(" "), all: [...x.querySelectorAll("[data-tag]")].map((y) => [y.dataset.tag, y.querySelector("b").textContent, [...y.querySelectorAll(".defn")].slice(1).map((z) => z.textContent)]) })));
    const forms = e.f.map((x) => [...new Set(((x.t || {}).p || []).map((y) => tagOf(y[1])).filter((y) => chain.has(y)))]).filter((x) => x.length); cards += 1; if (!got.length) { faults.push(`${at}: the entry is not on the screen`); continue; }
    for (const g of got) { if (!forms.some((f) => f.join() === g.all.map((x) => x[0]).join())) faults.push(`${at}: ${g.all.map((x) => x[0]).join()} is not what STEP puts on the word`); let out = 0; for (const [t, gloss, parts] of g.all) { const c = chain.get(t), want = c[1].filter((x) => !x.startsWith("left-out")); out += c[1].filter((x) => x === LEFT[1]).length; shown += 1; if (gloss.includes("/")) whole += 1; if (sha(gloss) !== c[0][2]) faults.push(`${at} ${t}: «${gloss}» is not STEP's`); if (parts.map((x) => sha(x)).join() !== want.join()) faults.push(`${at} ${t}: its parts on the screen are not STEP's`); }
      if (!g.says.includes("What the word can mean")) faults.push(`${at}: it does not say what the entry is`); if (out && !g.says.includes("Online Bible")) faults.push(`${at}: it does not say what is left out`); } }
  for (const x of errs) faults.push(`${b}: ${x}`); await p.context().close(); }));
check("K3  a card opened shows STEP's entry whole and says what is left out", [...faults, ...(whole ? [] : ["no entry with a slash was met"])], `${n(cards)} cards, ${n(shown)} entries, ${n(whole)} of them with a slash, uncut`);
await browser.close(); console.log(bad ? `\n${bad} FAILED` : "\nALL PASS"); process.exit(bad ? 1 : 0);
