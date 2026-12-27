#!/usr/bin/env node
// RUN: tree
// check-source-suggested-v1 · the BSB's whole-word rendering stands on the card as one more source, credited, and moves no line at rest
//
// GUARDS: source-suggested-rule-v1-a-running-bible-reads-the-whole-word-and-is-credited-by-name
// LEDGER: -
// no frame letter. This writes nothing: it reads data/source-suggested/ (written
// by tools/project-source-suggested-v1.mjs) and the page.
//
// S1  the ledger on disk: every book's file lays its places on the zone's own
//     words (0 mismatched), laid + held = the lane's places, the index's
//     totals are the files' sums and the lane's 304,605 renderings over
//     305,431 places, and the credit carries the licence's two paragraphs;
//     and the place card names it as the index credits it (credit_line)
// THE BSB IS ONE MORE SOURCE (30 November 2026; the owner: «is it not just
// adding it as a 13th dictionary?», and «source suggested that to me isnt
// even a category anymore ... each source has suggestions and theyre in our
// toggles»). So since ship 31:
// S2  no «source suggested» a reader can see on a book page, at rest or with
//     the rail's switches (?rail=all): no switch or label of its own; the
//     BSB's chip stands on the sources' list with the others, by its card's
//     name, on, even where a device remembers the old switch off
// S3  the first book on the shelf's first word's card reads the BSB's own
//     cell for it on the card's band, «here BSB reads» (the file's rendering,
//     its spaces kept in the title), credited under Public Domain; and the
//     first word of that section whose cell carries no sign of its own (a
//     bracket, «<…>», «¿», « ~ », Strong's sign, which the signs switch holds
//     back at rest for every source) offers its cell as a pill the BSB
//     carries; at the book's first cell that is exactly a dash, «-», its
//     line and a pill «-» the BSB carries, as UBS's «-» is a reading (the
//     owner: «if - means N/A basically that is kind of how most people read
//     that word»); and at the first other sign cell (three dots, vvv, empty),
//     no reading, no line and no pill (the book, the words and the cells are
//     read off the shelf and the file, never typed: no check names a work)
// S4  the BSB moves no line at rest: the line under every word of 1:1 is the
//     same with its chip on and switched off on the sources' list
import { allSources } from "./all-sources-v1.mjs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { readFileSync, readdirSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { placeCardOf } from "./place-card-v1.mjs";
const PORT = process.env.SERVE_PORT || "8899";   // the runner serves 8899; a hand run says its own
let bad = 0;
const check = (name, ok, say) => { console.log(`${ok ? "  ok " : "FAIL "} ${name}${say ? `  ·  ${say}` : ""}`); if (!ok) bad += 1; };

// S1 — the files
const ix = JSON.parse(readFileSync("data/source-suggested/index.json", "utf8"));
const files = readdirSync("data/source-suggested").filter((f) => f.endsWith(".json") && f !== "index.json").sort();
let places = 0, laid = 0, held = 0, mismatched = 0, badFiles = [];
for (const f of files) {
  const F = JSON.parse(readFileSync(`data/source-suggested/${f}`, "utf8"));
  const z = JSON.parse(gunzipSync(readFileSync(`data/zones/${F.book}.bin`)).toString("utf8"));
  let n = 0; for (const s of z.sections || []) n += (s.words || []).length;
  const c = F.counts;
  places += c.places; laid += c.laid; held += c.held; mismatched += c.mismatched;
  const laidN = F.places.filter(Boolean).length, heldN = Object.keys(F.held || {}).length;
  if (!(F.candidate_only === true && F.places.length === n && laidN === c.laid && heldN === c.held && c.laid + c.held + c.mismatched === c.places && F.from && /^[0-9a-f]{64}$/.test(F.from.sha256) && F.from.relay === "FOR-ELIJAH-v63.1.md")) badFiles.push(F.book);
}
check("S1  every book's file lays the lane's places on the zone's own words, and says where it came from",
  files.length === 39 && mismatched === 0 && badFiles.length === 0 && ix.totals.places === places && ix.totals.laid === laid && laid === 304605 && places === 305431,
  `${files.length} books · ${places.toLocaleString()} places · ${laid.toLocaleString()} laid · ${held.toLocaleString()} held · ${mismatched} mismatched${badFiles.length ? ` · astray: ${badFiles.join(", ")}` : ""}`);
const m = ix.m || {};
check("    and the credit carries the BSB's name and its licence's two paragraphs",
  m.credit_line === "Berean Standard Bible (BSB)" && Array.isArray(m.licence_text) && m.licence_text.length === 2 && /public domain/.test(m.licence_text[0]) && /freely permitted/.test(m.licence_text[1]) && m.year === 2023,
  `${m.credit_line} · ${(m.licence_text || []).map((t) => t.length).join(" + ")} bytes · ${m.year}`);
const cardName = placeCardOf({ data: "", fault: () => {} }).credits("titles").bsb;
check("    and the place card names it as the index credits it", cardName === m.credit_line, `the card: ${JSON.stringify(cardName)} · the index: ${JSON.stringify(m.credit_line)}`);

// S2-S4 — the page: the first book on the shelf, its first word, and the first
// DASH cell among its opening sections (built at load), read off the file
// the first book on the shelf: the first the served index names, in its own order
const BOOK = Object.keys(ix.books).sort()[0];
const FILE = JSON.parse(readFileSync(`data/source-suggested/${BOOK}.json`, "utf8"));
const Z = JSON.parse(gunzipSync(readFileSync(`data/zones/${BOOK}.bin`)).toString("utf8"));
const firstLabel = Z.sections[0].label;
const firstCell = FILE.places[0];
// the first word of the first section whose BSB cell is words with no sign of its own (zone.html's SOURCE_SIGN)
const SIGNED = [/^(X|\u00d7|\+) /u, /\u00bf/u, /<[^>]*>/u, /\[[^\]]*\]/u, / ~ /u];
const plainIdx = (Z.sections[0].words || []).findIndex((w, i) => { const c = FILE.places[i]; return !w.mark && c && c[1] === "WORDS" && !SIGNED.some((re) => re.test(String(c[0]).trim())); });
const plainCell = plainIdx >= 0 ? String(FILE.places[plainIdx][0]).trim() : null;
// a word whose own card opens on a press: not a chain's part, not inside a run
const covered = new Set();
for (const f of [`data/hud-runs/${BOOK}.json`, `data/run-cards/${BOOK}.json`]) { try { for (const c of JSON.parse(readFileSync(f, "utf8")).cards || []) for (const i of c.idx) covered.add(`${c.unit}:${i}`); } catch { /* no such lane on this book */ } }
const joined = (w) => !!(w.presentation_join && (w.presentation_join.join_next_without_separator || w.presentation_join.join_previous_without_separator));
// the first sign cell (a dash, three dots, vvv or an empty cell) on a word
// that stands alone, anywhere in the book; its section is built on the way
// (a sign other than a dash: three dots, vvv, an empty cell)
const SAYS = { THREE_DOTS: "the neighboring English carries it", VVV: "the neighboring English carries it", EMPTY: "the BSB's cell is empty" };
let dash = null, minus = null;
{ let n = 0; for (const [si, sec] of Z.sections.entries()) for (const [wi, w] of (sec.words || []).entries()) { n += 1; const at = FILE.places[n - 1]; const alone = !w.mark && !joined(w) && !covered.has(`${sec.unit}:${wi}`); if (!dash && at && SAYS[at[1]] && alone) dash = { label: sec.label, secIdx: si, wordIdx: wi, cell: at[0], kind: at[1], id: sec.unit }; if (!minus && at && at[1] === "DASH" && String(at[0]).trim() === "-" && alone) minus = { label: sec.label, wordIdx: wi, cell: at[0] }; } }
check(`    the first book on the shelf (${BOOK}) opens with a rendered cell and a sign cell stands on a word of its own`, !!(firstCell && firstCell[1] === "WORDS" && dash),
  `${firstLabel} word 1 ${JSON.stringify(firstCell ? firstCell[0] : null)} · ${dash ? `${dash.kind} at ${dash.label} word ${dash.wordIdx + 1}` : "no sign cell on a word of its own"}`);
const { chromium } = await loadPlaywright();
const b = allSources(await chromium.launch(launchOptions()));
const ID = m.label;
const open = async ({ rail = false, bsbOff = false } = {}) => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  await ctx.addInitScript(([bsbOff, id]) => { try { localStorage.setItem("fh.suggested", "off"); if (bsbOff) localStorage.setItem("fh.sources.off", JSON.stringify([id])); } catch { /* a device that remembers nothing still reads */ } }, [bsbOff, ID]);
  const p = await ctx.newPage();
  p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
  await p.goto(`http://127.0.0.1:${PORT}/zone.html?b=${BOOK}${rail ? "&rail=all" : ""}`, { waitUntil: "networkidle", timeout: 90000 });
  await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 });
  await p.waitForTimeout(600);
  const r = await p.evaluate(async ([firstLabel, dashLabel, dashIdx, id, plainIdx, minusLabel, minusIdx]) => {
    const wait = (ms) => new Promise((x) => setTimeout(x, ms));
    const secOf = (label) => [...document.querySelectorAll("section.seg")].find((s) => s.querySelector(".vnum")?.textContent === label);
    const s = secOf(firstLabel);
    const wbs = [...s.querySelectorAll(".he-text .wb")];
    const lines = wbs.map((w) => (w.querySelector(":scope > .g") || w.closest(".wjoin")?.querySelector(":scope > .g") || { textContent: "" }).textContent);
    const chips = wbs.map((w) => ((w.querySelector(":scope > .g .g-lic") || {}).dataset || {}).line || "");
    const cardOf = async (w) => {
      (w.querySelector(".w span") || w.querySelector(".w")).click();
      const t0 = Date.now(); while (Date.now() - t0 < 8000 && !document.querySelector("#hud .r-pills button")) await wait(50);
      await wait(800);
      const sug = document.querySelector("#hud .r-sug");
      const pills = [...document.querySelectorAll("#hud .r-pills button")].filter((x) => (x.dataset.by || "").split(" ").includes(id)).map((x) => x.textContent.trim());
      const out = { has: !!sug, text: sug ? sug.textContent.trim() : "", lab: sug ? (sug.querySelector("i") || {}).textContent || "" : "", title: sug ? (sug.querySelector("b") || {}).title || "" : "", chip: sug ? (sug.querySelector(".g-lic") || {}).textContent || "" : "", chipTitle: sug ? (sug.querySelector(".g-lic") || {}).title || "" : "", pills };
      const x = document.querySelector("#hud .head button"); if (x) x.click(); await wait(150);
      return out;
    };
    let ds = secOf(dashLabel);
    if (ds && !ds.querySelector(".he-text")) { ds.scrollIntoView({ block: "center" }); const t0 = Date.now(); while (Date.now() - t0 < 8000 && !ds.querySelector(".he-text")) await wait(100); await wait(300); }
    const dwb = ds ? [...ds.querySelectorAll(".he-text .wb")][dashIdx] : null;
    document.querySelectorAll(".rail details").forEach((d) => { d.open = true; });
    const seen = (el) => !!el && !el.closest("[hidden]") && el.getClientRects().length > 0;
    const chip = document.querySelector('#sourcesRow .src-row[data-key="bsb"]');
    let ms = secOf(minusLabel);
    if (ms && !ms.querySelector(".he-text")) { ms.scrollIntoView({ block: "center" }); const t0 = Date.now(); while (Date.now() - t0 < 8000 && !ms.querySelector(".he-text")) await wait(100); await wait(300); }
    const mwb = ms ? [...ms.querySelectorAll(".he-text .wb")][minusIdx] : null;
    return { lines, chips, minus: mwb ? await cardOf(mwb) : { has: false, pills: [], text: "no such word built" }, first: await cardOf(wbs[0]), plain: plainIdx >= 0 ? await cardOf(wbs[plainIdx]) : { pills: [] }, dash: dwb ? await cardOf(dwb) : { has: false, pills: [], text: "no such word built" },
      said: (document.body.innerText.match(/source suggested/giu) || []).length, row: !!document.querySelector('.rail .row[data-toggle="suggested"]'),
      chip: chip && seen(chip) ? { name: chip.querySelector(".src-name").textContent, on: chip.querySelector("button.dfp").getAttribute("aria-pressed") } : null };
  }, [firstLabel, dash ? dash.label : "", dash ? dash.wordIdx : 0, ID, plainIdx, minus ? minus.label : "", minus ? minus.wordIdx : 0]);
  await ctx.close();
  return r;
};
const rest = await open(), rail = await open({ rail: true }), railOff = await open({ rail: true, bsbOff: true });
const shown = String(firstCell[0]).trim();
check("S2  no «source suggested» a reader can see, at rest or with the switches; no switch of its own; the BSB's chip on the sources' list, by its card's name, on", rest.said === 0 && rail.said === 0 && !rest.row && !rail.row && !!rail.chip && rail.chip.name === m.credit_line && rail.chip.on === "true",
  `«source suggested» ${rest.said} at rest, ${rail.said} with the switches · a row of its own: ${rest.row || rail.row} · its chip ${rail.chip ? `«${rail.chip.name}», on ${rail.chip.on}` : "absent"}`);
check(`S3  ${BOOK} ${firstLabel}'s first word reads the BSB's own cell on the band, «here ${ID} reads», Public Domain`,
  rest.first.has && rest.first.lab === `here ${ID} reads ` && rest.first.text.includes(shown) && rest.first.title.includes(JSON.stringify(String(firstCell[0]))) && rest.first.chip === "Public Domain" && /Berean Standard Bible/.test(rest.first.chipTitle),
  `${rest.first.text.slice(0, 90)} · title ${rest.first.title.slice(0, 60)} · chip ${rest.first.chip}`);
check(`    and word ${plainIdx + 1} of ${firstLabel}, its cell carrying no sign, offers the cell as the BSB's pill`, plainIdx >= 0 && rest.plain.pills.some((t) => t === plainCell),
  `${JSON.stringify(plainCell)} · the BSB's pills there: ${rest.plain.pills.join(" | ") || "none"}`);
check(`    and the dash at ${minus ? `${minus.label} word ${minus.wordIdx + 1}` : "?"} is the BSB's «-»: its line and a pill it carries`, !!minus && rest.minus.has && rest.minus.lab === `here ${ID} reads ` && rest.minus.text.startsWith(`here ${ID} reads -`) && rest.minus.pills.includes("-"),
  `${rest.minus.has ? rest.minus.text.slice(0, 60) : "no line"} · the BSB's pills there: ${rest.minus.pills.join(" | ") || "none"}`);
check(`    and the ${dash ? dash.kind : "sign"} cell at ${dash ? dash.label : "?"}, a sign and no reading, gives no line and no pill`, !!dash && !rest.dash.has && rest.dash.pills.length === 0,
  `${rest.dash.has ? `a line: ${rest.dash.text.slice(0, 80)}` : "no line"} · ${rest.dash.pills.length} pill(s) of the BSB`);
check(`S4  the BSB moves no line at rest: no line under ${firstLabel}'s words credits it, and every one is the same with its chip switched off`,
  !rest.chips.includes(ID) && JSON.stringify(railOff.lines) === JSON.stringify(rest.lines) && railOff.lines.length === rest.lines.length && railOff.first.pills.length === 0 && !railOff.first.has,
  `${rest.lines.length} words · ${railOff.lines.filter((t, i) => t !== rest.lines[i]).length} differ with it off · off, its pills ${railOff.first.pills.length} and its line ${railOff.first.has ? "stands" : "gone"}`);
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
