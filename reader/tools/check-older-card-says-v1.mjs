#!/usr/bin/env node
// RUN: page
// TABLED: spelling-card
// GUARDS: source-switch-rule-v1-a-reading-remembers-who-carried-it
// LEDGER: -
// no frame letter. It reads the store, a served book and the page, and writes nothing.
//
// THE OLDER CARD SAYS WHO SAYS A READING, AND FOLLOWS ITS LINE (ship 46, 23 December 2026), on the page:
//   O1  where the row a pill stands on names other sources that read the same words and have no row of their own (the
//       corpus lane's `also`, relay v246), the card names each among those that also give the reading, once, and the
//       count beside them is of works, not of editions
//   O2  one of those pressed is the reading's credit: the line keeps its words and its chip names that source
//   O3  «reads first» changed with a card open: the pill pressed is the line's under every order whose line is a reading
//   O4  a witnessed order whose file does not come says so under the row, the lines and the order pressed stand as they
//       did, and a second press asks again and clears what was said
//   O5  a dictionary's own "/" under the headword lookup prints as its source wrote it from the first paint
//   O6  under a record of either BDB, of Strong's or of UBS stand the abbreviations and signs that stand in it, by that
//       source's own list: BDB's the lines data/legend-keys-v1/r/ names for the row, with the list's credit; Strong's and
//       UBS's each one that stands in the words shown, and nothing under a record with none (24 December 2026)
// The words are found in the served book and the store, never named here (check-scope-derived S1).
//
// Usage: node tools/check-older-card-says-v1.mjs      (about 40 seconds)
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { join } from "node:path";
import { openRouteStore, factsOf } from "./gloss-store-v1.mjs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";
import { zonesServed } from "./zones-on-disk-v1.mjs";
import { workOf } from "./gloss-m-v1.mjs";
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const read = (p) => JSON.parse(gunzipSync(readFileSync(p)).toString("utf8"));
const store = openRouteStore(join("data", "route-store"), { atRest: true }), M = store.index.m_sources;
// the smallest served book with words of O5 and enough of O1
let pick = null;
for (const b of zonesServed("data/zones").map((b) => [b, readFileSync(join("data", "zones", `${b}.bin`)).length]).sort((a, c) => a[1] - c[1]).map((x) => x[0])) {
  const z = read(join("data", "zones", `${b}.bin`)), also = [], heads = [], seen = new Set();
  for (const s of z.sections || []) (s.words || []).filter((w) => w && w.k).forEach((w) => {
    if (typeof w.hg === "string" && w.hg.includes("/") && w.hm && !/TAHOT|aligned component/u.test(w.hm.m)) heads.push(w.hg);
    if (seen.has(w.k) || w.w || w.kq) return; seen.add(w.k);
    const rows = (store.routesFor(w.k) || []).filter((r) => M[r[3]]);
    for (const r of rows) {
      const a = (factsOf(r) || {}).also; if (!Array.isArray(a)) continue;
      const text = String(r[1]).trim(); if (text.includes("/") || text.length > 40) continue;
      const own = new Set(store.carriersOf(rows, text).map((x) => String(x[3]))), ids = a.map((x) => String(x[0])).filter((id) => M[id] && !own.has(id));
      if (ids.length && store.carriersOf(rows, text)[0] === r) { also.push({ k: w.k, ref: s.label, w, text, m: String(r[3]), ids, own: [...own] }); break; }
    }
  });
  if (also.length >= 12 && heads.length) { pick = { b, also, heads: [...new Set(heads)] }; break; }
}
if (!pick) { check("O1 a served book holds such rows", false); process.exit(1); }
const srv = await serveTree("."), pw = await loadPlaywright(), browser = await pw.chromium.launch(launchOptions());
const errors = [];
const open = async (q, init = null, route = null) => {
  const c = await browser.newContext({ viewport: { width: 412, height: 915 } }), p = await c.newPage(); p.on("pageerror", (e) => errors.push(String((e && e.message) || e)));
  if (init) await p.addInitScript(init); if (route) await route(p);
  await p.goto(`${srv.base}/zone.html?b=${pick.b}&card=spelling${q}`, { waitUntil: "networkidle" }); await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 }); return p;
};
const IN = () => {
  window.__t = {
    vis: (e) => !!e && e.getClientRects().length > 0, hud: () => document.getElementById("hud"),
    line: (g) => { if (!g) return null; const c = g.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return c.textContent.trim(); },
    word: (ref, k) => { const i = [...document.querySelectorAll("section.seg")].findIndex((s) => s.__sec && s.__sec.label === ref); if (i < 0) return null; if (window.__materialise) window.__materialise(i, i + 1); const s = document.querySelectorAll("section.seg")[i]; const ws = (s.__sec.words || []).filter((w) => w && w.k); return [...s.querySelectorAll(".he-text .wb:not(.mark)")][ws.findIndex((w) => w.k === k)] || null; },
    pills: () => [...window.__t.hud().querySelectorAll(".r-pills button")].filter(window.__t.vis),
    wait: async (f, ms = 15000) => { const t = performance.now(); while (performance.now() - t < ms) { const x = f(); if (x) return x; await new Promise((r) => setTimeout(r, 60)); } return null; },
  };
};
try {
  { // O1, O2
    const p = await open(""); await p.evaluate(IN); const wrong = [], off = []; let judged = 0, chips = 0;
    for (const x of pick.also.slice(0, 40)) {
      if (judged >= 12) break;
      const got = await p.evaluate(async ({ ref, k, text }) => {
        const T = window.__t, wb = T.word(ref, k); if (!wb) return { skip: "not on the page" };
        wb.scrollIntoView({ block: "center" }); (wb.querySelector(".w span") || wb.querySelector(".w") || wb).click();
        await T.wait(() => T.pills().some((b) => b.getAttribute("aria-pressed") === "true")); await new Promise((r) => setTimeout(r, 500));
        const b = T.pills().find((y) => y.textContent.trim().toLowerCase() === text.toLowerCase()); if (!b) return { skip: "no pill of it here" };
        b.click(); await new Promise((r) => setTimeout(r, 300));
        const l = [...T.hud().querySelectorAll(".d-also")].filter(T.vis).find((y) => /^also (given|in another)/iu.test(y.textContent)); if (!l) return { none: true, row: T.hud().querySelector(".d-card").dataset.row };
        const ms = [...l.querySelectorAll("button.d-also-m")], more = [...l.querySelectorAll("select option")].filter((o) => o.value !== "").length, said = l.querySelector(".d-also-lab").textContent, row = T.hud().querySelector(".d-card").dataset.row;
        const last = ms[ms.length - 1], name = last.firstChild.textContent.trim(); last.click(); await new Promise((r) => setTimeout(r, 400));
        const g = wb.querySelector(":scope > .g") || (wb.closest(".wjoin") || document).querySelector(".g"), chip = g && g.querySelector(".g-lic");
        return { n: ms.length + more, said, row, name, line: T.line(g), title: chip ? chip.title : "", text: b.textContent.trim() };
      }, { ref: x.ref, k: x.k, text: x.text });
      await p.keyboard.press("Escape"); await p.waitForTimeout(80);
      if (got.skip || (got.row && got.row.split("|")[1] !== x.m)) continue;   // (a row the card's gates hold back, or an older one's words shown)
      judged += 1; const at = `${pick.b} ${x.ref} ${x.k} «${x.text}»`;
      if (got.none) { wrong.push(`${at}: no other source is named, and ${x.ids.join(" ")} read it too`); continue; }
      const works = new Set(x.ids.map((id) => workOf(store.index, id))); works.delete(workOf(store.index, x.m));
      if (got.n < x.ids.length) wrong.push(`${at}: ${got.n} named, the row names ${x.ids.length}`);
      const n = Number((/given by (\d+) more/iu.exec(got.said) || [0, 0])[1]); if (n < works.size) wrong.push(`${at}: «${got.said}», and the row names ${works.size} other works`);
      if (String(got.line || "").toLowerCase() !== got.text.toLowerCase()) off.push(`${at}: ${got.name} pressed, the line reads «${got.line}»`); else if (!got.title) off.push(`${at}: no credit under the line`); else chips += 1;
    }
    check("O1  the sources a row names as reading its words are named among those that also give the reading, counted by work", wrong.length === 0 && judged >= 6, wrong.length ? `${wrong.length} · ${wrong.slice(0, 3).join(" · ")}` : `${judged} readings pressed in ${pick.b}`);
    check("O2  one of them pressed keeps the line's words and is credited", off.length === 0 && chips > 0, off.length ? off.slice(0, 3).join(" · ") : `${chips} pressed`);
    await p.context().close();
  }
  { // O6
    const p = await open("&kinds=open"); await p.evaluate(IN); const wrong = [], n = { bdb: 0, strongs: 0, ubs: 0, none: 0 };
    const lists = JSON.parse(readFileSync("data/legend-keys-v1/strongs.json", "utf8")), { createHash } = await import("node:crypto");
    const LABELS = { "=": ["Description"], "\u25ba": ["Function", "Social role/status"], "\u25c4": ["Source", "Lineage/ancestry"], "\u2248": ["Association"] };
    for (const x of pick.also.slice(0, 8)) {
      const got = await p.evaluate(async ({ ref, k }) => {
        const T = window.__t, wb = T.word(ref, k); if (!wb) return []; wb.scrollIntoView({ block: "center" }); (wb.querySelector(".w span") || wb.querySelector(".w") || wb).click();
        await T.wait(() => T.pills().some((b) => b.getAttribute("aria-pressed") === "true")); await new Promise((r) => setTimeout(r, 400)); const out = [];
        for (let i = 0; i < T.pills().length; i += 1) {
          T.pills()[i].click(); await new Promise((r) => setTimeout(r, 40)); const card = T.hud().querySelector(".d-card"), key = card.querySelector(".d-body > .d-key"), text = (card.querySelector(".d-body > .d-text") || {}).textContent || "";
          if (key) await T.wait(() => key.dataset.key !== "asked", 8000);
          out.push({ row: card.dataset.row, key: card.dataset.key, text, state: key ? key.dataset.key : null, ab: key ? [...key.querySelectorAll(".ab")].map((y) => [y.dataset.n || "", y.textContent, y.classList.contains("own")]) : [], signs: key ? (key.querySelector(".signs") || {}).textContent || "" : "", credit: key ? (key.querySelector(".ab-credit") || {}).textContent || "" : "" });
        }
        return out;
      }, { ref: x.ref, k: x.k });
      await p.keyboard.press("Escape"); await p.waitForTimeout(80);
      for (const g of got) {
        if (!g.row) continue; const [rank, m] = g.row.split("|"), src = (M[m] || {}).key, at = `${x.ref} ${g.key} ${m} «${g.text.slice(0, 40)}»`;
        if (g.state === "failed" || g.state === "asked") { wrong.push(`${at}: the key did not come`); continue; }
        if (src === "openscriptures_bdb_1906" || src === "unabridged_bdb_1906") {
          // (the row's number is its number in the shard itself: a store opened at rest leaves rows out)
          const hex = createHash("sha256").update(g.key).digest("hex").slice(0, 2), raw = readFileSync(join("data", "route-store", "shards", `${hex}.bin`)), rows = JSON.parse((raw[0] === 31 ? gunzipSync(raw) : raw).toString("utf8"))[g.key] || [];
          const F = JSON.parse(readFileSync(join("data", "legend-keys-v1", "r", `${hex}.json`), "utf8"))[g.key] || {};
          const may = rows.map((r, i) => [r, i]).filter(([r]) => String(r[0]) === rank && String(r[3]) === m).map(([, i]) => (F[i] || []).map((y) => (typeof y === "number" ? `${y}` : Array.isArray(y[1]) ? y[1].join(" ") : `${y[0]}`)).join("|"));
          if (!may.includes(g.ab.map((y) => y[0]).join("|"))) wrong.push(`${at}: lines ${g.ab.map((y) => y[0]).join(" ")}, the files name ${may.join(" or ")}`);
          else if (g.ab.length && !/^Abbreviations: Brown, Driver and Briggs, 1906/u.test(g.credit)) wrong.push(`${at}: no credit for the list`); else n[g.ab.length ? "bdb" : "none"] += 1;
        } else if (src === "openscriptures_strongs") {
          const said = g.ab.filter((y) => !y[2]).map((y) => y[1]), abbr = said.filter((s) => / = /u.test(s)).map((s) => s.slice(0, s.indexOf(" = ")));
          const lone = (a) => { for (let i = g.text.indexOf(a); i >= 0; i = g.text.indexOf(a, i + 1)) if (!/[\p{L}\p{M}]/u.test([...g.text.slice(0, i)].pop() || "") && !/[\p{L}.]/u.test([...g.text.slice(i + a.length)][0] || "")) return true; return false; };
          const want = Object.keys(lists.abbreviations).filter(lone);
          if (abbr.slice().sort().join("|") !== want.slice().sort().join("|")) wrong.push(`${at}: says ${abbr.join(" ") || "nothing"}, his words hold ${want.join(" ") || "none"}`);
          else if (g.text.includes("\u00d7") !== said.includes(lists.signs["\u00d7"])) wrong.push(`${at}: his sentence on \u00d7`); else n[said.length ? "strongs" : "none"] += 1;
        } else if (src === "ubs_sdbh_hebrew_v0_9_2") {
          const signs = g.signs ? g.signs.split(" \u00b7 ").filter((s) => LABELS[s[0]]) : []; const bad = signs.filter((s) => !g.text.includes(s[0]) || !LABELS[s[0]].includes(s.slice(2)));
          if (bad.length || (signs.length && Object.keys(LABELS).some((s) => g.text.includes(s) && !signs.some((y) => y[0] === s)))) wrong.push(`${at}: «${g.signs}»`); else n[signs.length ? "ubs" : "none"] += 1;
        } else if (g.state !== null) wrong.push(`${at}: a key under a source that names nothing`);
      }
    }
    check("O6  under a record stand the abbreviations and signs that stand in it, by its own source's list, and no other", wrong.length === 0 && n.bdb > 0 && n.strongs > 0 && n.ubs > 0 && n.none > 0, wrong.length ? `${wrong.length} · ${wrong.slice(0, 3).join(" · ")}` : `${n.bdb} of BDB, ${n.strongs} of Strong's, ${n.ubs} of UBS; ${n.none} records with none`);
    await p.context().close();
  }
  { // O3, O4
    let held = true;
    const p = await open("&rail=all", null, (q) => q.route(/\.orders\.bin/u, (r) => (held ? r.fulfill({ status: 404, body: "" }) : r.continue()))); await p.evaluate(IN);
    const press = (lab) => p.evaluate((lab) => { const b = [...document.querySelectorAll("#defRow button.dfp")].find((x) => x.textContent === lab); if (b) b.click(); return !!b; }, lab);
    const says = () => p.evaluate(() => { const x = document.getElementById("defSays"); return x && window.__t.vis(x) ? x.textContent : ""; });
    const lines = () => p.evaluate(() => [...document.querySelectorAll("section.seg .he-text .wb > .g")].map(window.__t.line).join("|"));
    await press("oldest first"); await p.waitForTimeout(800); const was = await lines(); await press("witnessed here"); await p.waitForTimeout(1500);
    const first = await says(), same = (await lines()) === was && (await p.evaluate(() => [...document.querySelectorAll("#defRow button.dfp[aria-pressed=true]")].map((b) => b.textContent).join("|"))) === "oldest first"; held = false; await press("witnessed here"); await p.waitForTimeout(2500); const then = await says(), came = await p.evaluate(() => !!window.__ordersStore);
    check("O4  a witnessed order whose file does not come says so, leaves the lines and the order as they were, and is asked for again at the next press", /did not arrive/u.test(first) && same && then === "" && came, `said «${first}»${same ? "" : " · lines moved"} · then «${then}» · ${came ? "the file came" : "the file was not asked for again"}`);
    const labs = await p.evaluate(() => [...document.querySelectorAll("#defRow button.dfp:not([disabled])")].map((b) => b.textContent)), apart = []; let n = 0;
    for (const x of pick.also.slice(0, 3)) {
      await press("oldest first"); await p.waitForTimeout(400);
      await p.evaluate(async ({ ref, k }) => { const T = window.__t, wb = T.word(ref, k); window.__at = wb; wb.scrollIntoView({ block: "center" }); (wb.querySelector(".w span") || wb.querySelector(".w") || wb).click(); await T.wait(() => T.pills().some((b) => b.getAttribute("aria-pressed") === "true")); }, { ref: x.ref, k: x.k });
      for (const lab of [...labs, ...[...labs].reverse()].filter((l) => !/^witnessed/u.test(l))) {   // (a witnessed order may open the card on an entry, which is no line: check-witnessed-order W6)
        await press(lab); await p.waitForTimeout(900);
        const got = await p.evaluate(() => { const T = window.__t, on = T.pills().filter((b) => b.getAttribute("aria-pressed") === "true").map((b) => b.textContent.trim()); return { line: T.line(window.__at.querySelector(":scope > .g")), on, has: T.pills().map((b) => b.textContent.trim().toLowerCase()) }; });
        const low = String(got.line || "").toLowerCase(); if (!got.has.includes(low)) continue;   // (a line of pieces is pressed on its block, not whole)
        n += 1; if (got.on.length !== 1 || got.on[0].toLowerCase() !== low) apart.push(`${pick.b} ${x.ref} ${x.k}, ${lab}: the line «${got.line}», pressed «${got.on.join(" ; ")}»`);
      }
      await p.keyboard.press("Escape");
    }
    check("O3  «reads first» changed with a card open leaves the line's own pill pressed", apart.length === 0 && n >= 12, apart.length ? `${apart.length} of ${n} · ${apart.slice(0, 3).join(" · ")}` : `${n} readings of the card over ${labs.length} orders`);
    await p.context().close();
  }
  { // O5
    const p = await open("&rail=all", () => { try { localStorage.setItem("fh.lookup", "headword"); } catch { /* no memory */ } }); await p.reload({ waitUntil: "networkidle" }); await p.waitForTimeout(1500);
    const all = await p.evaluate(() => { const n = document.querySelectorAll("section.seg").length; if (window.__materialise) window.__materialise(0, n); const line = (g) => { const c = g.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return c.textContent.trim(); }; return [...document.querySelectorAll("section.seg .he-text .wb > .g")].map(line); });
    const stands = pick.heads.filter((h) => all.includes(h.trim())), broken = pick.heads.filter((h) => all.includes(h.split("/").map((x) => x.trim()).join(" + ")));
    check("O5  a dictionary's own «/» prints as written under the headword lookup, no card opened", broken.length === 0 && stands.length > 0, broken.length ? `«${broken.slice(0, 3).join("», «")}» printed with a +` : `${stands.length} of ${pick.heads.length} such headwords read on ${pick.b}`);
    await p.context().close();
  }
} finally { await browser.close(); await srv.close(); }
check("O0  no page error", errors.length === 0, errors.slice(0, 2).join(" · "));
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed"); process.exit(bad ? 1 : 0);
