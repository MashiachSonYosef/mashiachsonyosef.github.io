#!/usr/bin/env node
// Synthesis lane · toggle-design-rule-v1-the-page-about-the-switches-is-built-from-the-switches
// LEDGER: -
// no frame letter. This tool writes a page, not a record. It READS
// data/toggle-wording-proposals-v1.json and writes nothing back into data/;
// the proposals file is kept by hand as the owner rules on each wording.
//
// THE PAGE WHERE THE OVERLAY IS AGREED, NOT THE PAGE WHERE IT IS DOCUMENTED.
//
// This site puts four things over a licensed text: the reading line under a
// word, the card, the rail of switches, and the marks on words. Everything
// else a reader sees is the text itself. That overlay is the part this
// project actually wrote, so it is the part most worth arguing about before
// more of it is built — what it is allowed to do, and what it says in plain
// English.
//
// WHY THIS IS A TOOL AND NOT A WRITTEN PAGE. There was a written page. It
// stood at /toggles/ from 2026-09-09 and it described "The order switch",
// singular, because that was the only switch there was. Eight more arrived
// and the page never learned about one of them: it carried typed copies of
// what the rail said, and typed copies go stale the day after they are typed.
// The same rot put two statements on the live rail that had stopped being
// true — a branch announced as waiting that had already shipped, and a
// question asking for a ruling that had already been given.
//
// So this page holds no typed copy of any switch. It parses the rail's own
// TOGGLES out of zone.html and draws what it finds, and it photographs the
// live reader rather than describing it. A switch that changes its words
// changes them here on the next build, and a switch nobody has built yet
// cannot appear here at all.
//
// WHAT IT DRAWS FOR EACH SWITCH: the picture, the label, whose voice it
// speaks in, the sentence it says to a reader, and — for the ones that are
// dark — what they are waiting on, in the words the rail itself uses.
//
// Run (from reader/): node tools/build-toggle-design-v1.mjs [--url <a reader address, zone.html?b=<work>>] [--out <folder>]
//      With no --url it serves this tree from the site's root and photographs its own reader on the first book the
//      shelf holds; with no --out it writes the site's /toggles/ (index.html and shots/).
import { startedAs } from "./main-guard-v1.mjs";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { zonesOnDisk, zonesServed, zoneIdOf, defaultZoneUrl } from "./zones-on-disk-v1.mjs";
import { serveTree } from "./serve-tree-v1.mjs";

export const TOGGLE_DESIGN_RULE_ID = "toggle-design-rule-v1-the-page-about-the-switches-is-built-from-the-switches";

/** THE FOUR VOICES, read from the page rather than restated here — the rail
 *  carries the map and this parses it, so the two cannot drift apart. */
export function voicesFrom(page) {
  const m = /const VOICE = \{([\s\S]*?)\n  \};/u.exec(page);
  const out = {};
  if (!m) return out;
  for (const v of m[1].matchAll(/(\w+): \["([^"]*)", "([^"]*)"\]/gu)) out[v[1]] = { name: v[2], gloss: v[3] };
  return out;
}

/** THE SWITCHES, as the rail declares them. Nothing here is typed: an id, a
 *  voice, a label, a sentence, its positions, and whether the rail draws it
 *  live — all of it lifted from the one declaration the reader is served. */
export function togglesFrom(page) {
  const start = page.indexOf("const TOGGLES = [");
  if (start < 0) throw new Error("zone.html no longer declares TOGGLES where this page reads it");
  const blk = page.slice(start, page.indexOf("\n  ];", start));
  const out = [];
  // EACH ENTRY IS BOUNDED BY THE NEXT ONE. A fixed look-ahead spills into the
  // switch below and reads its liveness instead: the first build of this page
  // called two switches dark when the rail draws one. The starts are taken
  // first, and every entry ends where the next begins.
  const starts = [...blk.matchAll(/\{ id: "([a-z]+)", voice: "([a-z]+)", lab: "([^"]*)", why: "((?:[^"\\]|\\.)*)"/gu)];
  for (let si = 0; si < starts.length; si += 1) {
    const m = starts[si];
    const [, id, voice, lab, why] = m;
    const end = si + 1 < starts.length ? starts[si + 1].index : blk.length;
    const after = blk.slice(m.index, end);
    // THE POSITIONS ARE THE DECLARED LIST, where the entry declares one (30 November 2026): «the line reads» names its
    // two positions again inside its own now(), and this page printed them twice
    const declared = /positions: \[([^\n]*)\]/u.exec(after);
    const pos = [...(declared ? declared[1] : after).matchAll(/\{ id: "([a-z][a-z-]*)", lab: "((?:[^"\\]|\\.)*)" \}/gu)].map((p) => p[2].replace(/\\u([0-9a-f]{4})/giu, (_, h) => String.fromCharCode(parseInt(h, 16))));
    const dead = /live: \(\) => false/u.test(after);
    const waits = (/waits: "((?:[^"\\]|\\.)*)"/u.exec(after) || [])[1] || "";
    const un = (s) => String(s || "").replace(/\\u([0-9a-f]{4})/giu, (_, h) => String.fromCharCode(parseInt(h, 16))).replace(/\\"/gu, '"');
    out.push({ id, voice, lab: un(lab), why: un(why), positions: pos, dead, waits: un(waits) });
  }
  return out;
}

/** THE ORDER THE SWITCHES ARE MET IN, WHICH IS AN ARGUMENT AND NOT A LIST.
 *
 *  The rail draws them in the order they were built. A page meant to settle
 *  what the overlay IS should draw them in the order that explains it, and the
 *  voices already carry that order: a reader meets someone else's words first,
 *  then what the scribes themselves put in the text, then the ways this site
 *  arranges those two, and last the single place where this project says
 *  something on its own account.
 *
 *  Least us to most us. The sources lead because they are the easiest thing
 *  here to understand and because they are what this site is for (owner,
 *  2026-09-20: "sources are the easiest to understand and lead concept"). The
 *  project's own claim comes last because it should have to be reached.
 */
export const VOICE_ORDER = Object.freeze(["them", "text", "arrange", "claim"]);
export const VOICE_LEDE = Object.freeze({
  them: "Someone else wrote these. Every one of them is a dictionary, and the switch decides which of them are asked — never what any of them said.",
  text: "The scribes put these in the text. Nobody is interpreting anything: the switch decides which of two things the ink already carries the English follows.",
  arrange: "These are ours, and they only ever move the order. Nothing is hidden by any of them, and no reading is added or taken away.",
  claim: "These are statements this project makes. They are not somebody else's material, or our arrangement of it, and they are marked so a reader can refuse them.",
});

const esc = (s) => String(s).replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;").replace(/"/gu, "&quot;");
const arg = (f, d = null) => { const i = process.argv.indexOf(f); return i >= 0 ? process.argv[i + 1] : d; };

// run as a program, not imported (tools/main-guard-v1.mjs says why it is asked this way)
if (startedAs(import.meta.url)) {
  const HERE = dirname(fileURLToPath(import.meta.url));
  const PAGE = readFileSync(join(HERE, "..", "zone.html"), "utf8");
  // published at /toggles/ and linked from nowhere: the owner, 2026-10-02, keeps
  // it served by its address while the door carries no internal language
  const OUT = arg("--out", join(HERE, "..", "..", "toggles"));
  const SHOTS = join(OUT, "shots");
  // The book is asked of the shelf, never named here. A tool that types a slug
  // goes dormant the day that work is withdrawn, and a dormant tool reports
  // nothing, which reads exactly like green (check-scope-derived-v1 S1).
  // every switch is drawn only under ?rail=all (a book page serves no row of
  // the rail at rest); this page photographs them all, so it opens the reader
  // that way
  // THE PAGE PHOTOGRAPHED IS THIS TREE'S OWN unless --url names another: the tree is served here from the site's
  // root, so the reader's fonts load as they do on the site, on a port the machine gives (tools/serve-tree-v1.mjs).
  // Until 15 November 2026 the default was a typed port (8899), which another tree's server held that day, so the
  // pictures could be of a page this tree does not serve
  const site = arg("--url") ? null : await serveTree(join(HERE, "..", ".."));
  const URL0 = arg("--url", site ? `${site.base}/reader/zone.html?b=${zonesOnDisk()[0]}` : "");
  const URL = URL0.includes("rail=all") ? URL0 : `${URL0}${URL0.includes("?") ? "&" : "?"}rail=all`;
  // A SWITCH KEPT AS A PLACEHOLDER (the owner, 2026-10-16: "oldest first toggle
  // can go to toggle page as a placeholder"): listed below with the other
  // things waiting, not drawn as a live switch; the page reads the source at
  // this place, and the row stays in the rail's fold under ?rail=all for the
  // checks that are written against the other orders.
  const PLACEHOLDER_IDS = new Set(["order"]);
  const toggles = togglesFrom(PAGE).filter((t) => !PLACEHOLDER_IDS.has(t.id)), voices = voicesFrom(PAGE);
  // THE OPEN QUESTION, AS A FILE THAT EMPTIES. A proposal is wording this lane
  // suggests for a switch; it is drawn beside what the rail says today and is
  // not live anywhere. When the owner accepts one it is written into TOGGLES
  // and deleted from here, so the length of this file is the size of what is
  // still unsettled, and the page is a decision instrument rather than a
  // description of itself.
  const PROP = join(HERE, "..", "data", "toggle-wording-proposals-v1.json");
  // THE SWITCHES THE OWNER HAS NAMED AND NOT ASKED FOR (the owner, 2026-10-23:
  // "just put them all as placeholders on /toggles/ i will get there
  // eventually"): a record, never typed here, drawn as a list of what is
  // waiting; a toggle built leaves the record and appears above as a switch.
  const NAMED = (() => { try { return JSON.parse(readFileSync(arg("--named", join(HERE, "..", "data", "toggles-named-v1.json")), "utf8")); } catch { return { named: [] }; } })();
  // THE TABLING (29 November 2026): what the site set aside until it is checked as accurate, one entry each, from
  // its record (data/tabled-v1.json); drawn first on this page, as the project's memory
  const TABLED = JSON.parse(readFileSync(join(HERE, "..", "data", "tabled-v1.json"), "utf8"));
  if (TABLED.schema_version !== "TABLED_V1" || !Array.isArray(TABLED.tabled)) throw new Error("data/tabled-v1.json is not the tabled record");
  // THE OTHER WORKS, COUNTED AS THE CENSUS COUNTS THEM (30 November 2026; the review of ship 29: «about 3,400» here,
  // typed): the works the catalog lists (data/corpus-atlas-v1.json), less the books served and the works the owner
  // has held or tabled (data/work-status-v1.json), which this list names on their own. A label of the record says
  // where the count stands ({other_works}); a placeholder this page does not fill is refused
  const ATLAS = JSON.parse(readFileSync(join(HERE, "..", "data", "corpus-atlas-v1.json"), "utf8"));
  const STATUS = JSON.parse(readFileSync(join(HERE, "..", "data", "work-status-v1.json"), "utf8"));
  const apart = new Set(Object.entries(STATUS.works || {}).filter(([, s]) => s && ["held", "tabled"].includes(s.status)).map(([slug]) => slug));
  const OTHER_WORKS = Number((ATLAS.totals || {}).works) - zonesServed().filter((z) => !apart.has(z)).length - apart.size;
  if (!Number.isInteger(OTHER_WORKS) || OTHER_WORKS < 0) throw new Error("data/corpus-atlas-v1.json gives no count of the works the catalog lists");
  const filled = (s) => String(s).replace(/\{other_works\}/gu, () => OTHER_WORKS.toLocaleString("en-US"));
  for (const x of TABLED.tabled) if (/\{[a-z_]+\}/u.test(filled(x.lab))) throw new Error(`data/tabled-v1.json: ${x.id} names a count this page does not make`);
  // THIS PAGE'S OWN IDENTIFIERS IN AMERICAN SPELLING (CLAUDE.md): the reader's license switch is «licence» in
  // zone.html; its anchor and its picture here are «license»
  const pageId = (id) => String(id).replace(/licence/gu, "license");
  // THE SITE'S NAME, its own address (the CNAME), as the door names it (tools/build-front-door-v1.mjs SITE_NAME)
  const SITE_NAME = (() => { const c = join(HERE, "..", "..", "CNAME"); return existsSync(c) ? readFileSync(c, "utf8").trim().split(/\s+/u)[0] : ""; })() || "The Tabernacle";
  const props = existsSync(PROP) ? JSON.parse(readFileSync(PROP, "utf8")) : {};
  mkdirSync(SHOTS, { recursive: true });

  // ── the pictures, of the live reader, not of a mock ───────────────────────
  const { loadPlaywright, launchOptions } = await import("./playwright-v1.mjs");
  const pw = await loadPlaywright();
  const b = await pw.chromium.launch(launchOptions());
  const p = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 });
  let shotErr = null;
  p.on("pageerror", (e) => { shotErr = e.message; });
  await p.goto(URL, { waitUntil: "networkidle" });
  await p.waitForSelector("section.seg .he-text .wb");
  await p.waitForTimeout(700);
  // the rail, and every fold inside it — since 2026-09-23 all but the
  // sources wait under one closed fold, and a photograph of a closed fold
  // is a photograph of nothing
  await p.evaluate(() => { const r = document.getElementById("rail"); if (r) r.open = true; document.querySelectorAll(".rail details").forEach((d) => { d.open = true; }); });
  await p.waitForTimeout(400);
  // EACH ROW PHOTOGRAPHED CLEAR (the completeness critic of 15 November 2026, N6: row-defaults.png had the page's
  // fixed bottom bar, «Home Menu Top Chapter 1», across the row's sentence). A row is scrolled to the top of the
  // window, where nothing of the page's stands, and photographed only when every point of it the window shows is
  // the row's own: a bar, a panel or a card laid over it refuses the page, as a row the rail did not draw does
  // A ROW TALLER THAN THE CLEAR WINDOW (the sources row on a phone carries the dictionaries that rest shut beside the
  // sources' own chips, about 912px of a 915px window): no place in a 915px window leaves it clear of the page's
  // fixed bottom bar, so it is photographed in a window as tall as the row and the bar, at the same width, and the
  // window goes back after it; every other row is photographed in the phone's own window
  const PHONE = { width: 412, height: 915 };
  const drew = [], laidOver = [];
  for (const t of toggles) {
    const el = await p.$(`.rail .row[data-toggle="${t.id}"]`);
    if (!el) continue;
    const need = await el.evaluate((row) => {
      const nav = document.getElementById("nav"), bar = nav ? Math.ceil(nav.getBoundingClientRect().height || 0) : 0;
      return Math.ceil(row.getBoundingClientRect().height) + Math.max(bar, 64) + 24;
    });
    const tall = need > PHONE.height;
    if (tall) { await p.setViewportSize({ width: PHONE.width, height: Math.min(need, 2400) }); await p.waitForTimeout(300); }
    await el.evaluate((row) => row.scrollIntoView({ block: "start" }));
    await p.waitForTimeout(250);
    const over = await el.evaluate((row) => {
      const r = row.getBoundingClientRect(), seen = new Set();
      for (let y = Math.max(r.top, 0) + 1; y < Math.min(r.bottom, innerHeight) - 1; y += 6) {
        for (let x = Math.max(r.left, 0) + 1; x < Math.min(r.right, innerWidth) - 1; x += 6) {
          const at = document.elementFromPoint(x, y);
          if (at && !row.contains(at)) { const host = at.closest("[id]"); seen.add(host ? `#${host.id}` : at.tagName.toLowerCase()); }
        }
      }
      return [...seen];
    });
    if (over.length) { laidOver.push(`${t.id} (${over.join(", ")})`); if (tall) await p.setViewportSize(PHONE); continue; }
    await el.screenshot({ path: join(SHOTS, `row-${pageId(t.id)}.png`) });
    if (tall) { await p.setViewportSize(PHONE); await p.waitForTimeout(200); }
    drew.push(t.id);
  }
  // WHERE A BOOK PAGE SERVES A SWITCH without ?rail=all, said truly (the completeness critic of 15 November 2026, N6:
  // the default source and the second source were said «drawn only with the switches» while their pills stood in
  // every book page's row of pills). A book page's rail draws two rows, the sources and the forced label (zone.html,
  // THE BOOK PAGE SERVES TWO ROWS); three switches stand above the rail, in the row of pills: the word senses pill,
  // one pill per default source on a work the default picks reach, and the second source, chosen in the note under
  // that row. Every other switch is drawn only with the switches
  // (the default sources and the second stood here until the tabling of 29 November 2026; they are said below)
  // (empty since 30 November 2026: the sources' switch, «13 dictionaries ▾» and its row, rests with the rail, ?rail=all,
  // the owner's ruling of 29 November that a switch not asked for at rest is not on the reader at rest; it is said
  // drawn only with the switches, and the page is refused if a book page draws it at rest)
  const SERVED = new Map([]);
  // THE OLDER CARD'S SWITCHES (28 November 2026). Since the place card stands at rest, the word senses pill and the
  // row of suggested sources belong to the card of readings matched by spelling (zone.html CARD_ONLY): a book page
  // draws them only with that switch on. They are said so, and the page is refused if either is drawn at rest.
  // THE TABLING (29 November 2026, data/tabled-v1.json): the word senses and the other sources' lines are not on a
  // book page at all; the address asks for them for one load. Said so, and the page is refused if one is drawn at rest
  const OLDER = new Map([
    ["senses", "tabled: not on a book page; ?senses=on asks for it for one load"],
    ["defaults", "tabled: not on a book page; ?default=macula, ubs or bdb asks for one for one load"],
    ["second", "tabled with the default sources"],
  ]);
  // WHAT A BOOK PAGE SERVES, SEEN THERE: the reader opened as a reader opens it, without ?rail=all, and each switch
  // it draws found on it: a row of the rail drawn outside the fold, the word senses pill and the default sources'
  // pills in the row of pills, and the chooser of the second in the note a source other than STEP opens. Where
  // SERVED says a switch stands must be where it was found, or the page is refused: the page of 15 November said the
  // default source and its second were drawn only with the switches while both stood on every book page
  const q = await b.newPage({ viewport: { width: 412, height: 915 } });
  await q.goto(URL0.replace(/([?&])rail=all(&|$)/u, (_, a, c) => (c ? a : "")), { waitUntil: "networkidle" });
  await q.waitForSelector("section.seg .he-text .wb");
  const found = await q.evaluate(() => {
    const shown = (el) => !!el && !el.closest("[hidden]");
    const out = { rail: [...document.querySelectorAll(".rail .row[data-toggle]")].filter(shown).map((r) => r.dataset.toggle), pills: [] };
    if (shown(document.getElementById("sensesPill"))) out.pills.push("senses");
    if (shown(document.getElementById("default-pick"))) out.pills.push("defaults");
    return out;
  });
  const other = found.pills.includes("defaults") ? await q.$("#default-pick button:not(#default-step):not([disabled])") : null;
  if (other) {
    // the chooser stands in the note once that source's book file is here (until then the note says it is fetching)
    await other.click();
    if (await q.waitForSelector("#default-note:not([hidden]) .def-order button[data-second]", { timeout: 15000 }).then(() => true, () => false)) found.pills.push("second");
  }
  await q.close();
  await b.close();
  if (site) await site.close();
  const ids = new Set(toggles.map((t) => t.id)), seenServed = [...found.rail, ...found.pills].filter((id) => ids.has(id));
  const pillSaid = (id) => /row of pills/u.test(SERVED.get(id) || "");
  const servedWrong = [...seenServed.filter((id) => !SERVED.has(id) && !OLDER.has(id)).map((id) => `${id} is drawn on a book page and would be said drawn only with the switches`),
    ...seenServed.filter((id) => OLDER.has(id)).map((id) => `${id} is drawn at rest and would be said ${OLDER.get(id)}`),
    ...[...SERVED.keys()].filter((id) => ids.has(id) && !seenServed.includes(id)).map((id) => `${id} would be said ${SERVED.get(id)} and is not drawn there`),
    ...found.rail.filter((id) => ids.has(id) && pillSaid(id)).map((id) => `${id} stands in the rail, not in the row of pills`),
    ...found.pills.filter((id) => SERVED.has(id) && !pillSaid(id)).map((id) => `${id} stands in the row of pills, and would be said ${SERVED.get(id)}`)];
  if (servedWrong.length) throw new Error(`where a book page serves its switches, as found on ${URL0}: ${servedWrong.join("; ")} — refusing to publish a page that says otherwise`);
  if (shotErr) throw new Error(`the reader threw while being photographed, so the pictures cannot be trusted: ${shotErr}`);
  if (laidOver.length) throw new Error(`something of the page stood over the row of ${laidOver.join("; ")} as it was to be photographed — refusing to publish a picture of a switch with the page laid across it`);
  const missing = toggles.filter((t) => !drew.includes(t.id));
  if (missing.length) throw new Error(`the rail drew no row for ${missing.map((t) => t.id).join(", ")} — refusing to publish a page about switches it could not photograph`);

  const live = toggles.filter((t) => !t.dead), dark = toggles.filter((t) => t.dead);
  // where a reader tries each switch: the book this page photographed, with
  // every switch drawn (?rail=all); the two the book page serves are said so
  // the book is the photographed page's, else the first zone on disk: a slug
  // typed here is a claim about the future (check-scope-derived S1)
  const BOOK = (() => { try { return new URL(URL).searchParams.get("b") || zoneIdOf(defaultZoneUrl("")); } catch { return zoneIdOf(defaultZoneUrl("")); } })();
  const inTheRow = toggles.filter((t) => /row of pills/u.test(SERVED.get(t.id) || ""));
  // A ROW OF THE OLDER CARD IS TRIED WITH THAT CARD (30 November 2026): ?rail=all alone does not draw the rows the
  // reader offers only on the card of readings matched by spelling (zone.html CARD_ONLY, read here, not typed), so
  // their address asks for that card too, and opens what the row describes
  const CARD_ONLY = new Set([...(((/const CARD_ONLY = \{[^}]*rows: \[([^\]]*)\]/u.exec(PAGE) || [])[1] || "").matchAll(/"([a-z]+)"/gu))].map((x) => x[1]));
  const tryIt = (t) => `<p class="try">${SERVED.get(t.id) || OLDER.get(t.id) || "drawn only with the switches"} · <a href="/${esc(BOOK)}/?rail=all${CARD_ONLY.has(t.id) ? "&amp;card=spelling" : ""}#rail">try it on ${esc(BOOK)}</a></p>`;
  const openCount = toggles.filter((t) => props[t.id]).length;
  const card = (t) => {
    const pr = props[t.id];
    return `<section class="sw${pr ? " open" : ""}" id="${esc(pageId(t.id))}">
  <h3>${esc(t.lab)}${pr ? `<em class="flag">wording open</em>` : ""}</h3>
  <p class="shot"><img src="shots/row-${esc(pageId(t.id))}.png" alt="the ${esc(t.lab)} row of the rail, as a reader sees it" loading="lazy"></p>
  ${tryIt(t)}
  ${t.positions.length ? `<p class="pos">it offers · ${t.positions.map((x) => `<b>${esc(x)}</b>`).join(" · ")}</p>` : ""}
  ${t.dead ? `<p class="dark">drawn, and dark. It waits on ${esc(t.waits)}.</p>` : ""}
  ${pr ? `<div class="prop">
    <p class="ph">proposed instead</p>
    <p class="pl"><b>${esc(pr.lab)}</b> — ${esc(pr.why)}</p>
    <p class="pn">${esc(pr.note || "")}</p>
  </div>` : `<p class="settled">wording settled — this is what the rail says and what it should say.</p>`}
  <p class="voice-note">${esc((voices[t.voice] || {}).gloss || "")}</p>
</section>`;
  };

  const page = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>the switches · ${esc(SITE_NAME)}</title>
<style>
 :root { --ink:#642460; --faint:#753c6d; --muted:#753c6d; --line:#7f6044; --paper:#ebdec3; --sel:#642460;
   --tekhelet:#23558a; --shani:#a52035; --argaman:#642460; }
 /* one face, linen, since 2026-09-10; the dark face came off this sheet 2026-10-02.
    The reader's own values since 2026-10-10 (the owner: "personally i dont see a
    gain from more than 2/2/2/2 and 3 linen"; "my main point is uniform coloring
    between logo and site"): the page's ground, the purple regular for titles
    and what stands out and the dim for text and links, the dim gold for every
    rule. The paler paper, the faint label purple, the bright argaman and the
    gold used as ink are folded in. */
 * { box-sizing: border-box; }
 body { margin:0; padding:1.2rem 16px 4rem; background:var(--paper); color:var(--ink);
   font:16px/1.65 Georgia,"Times New Roman",serif; }
 .wrap { max-width: 44rem; margin: 0 auto; }
 h1 { font-size:1rem; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); margin:0 0 .8rem; }
 h1 a { color:var(--sel); text-decoration:none; }
 .lede { color:var(--muted); margin:0 0 .7rem; }
 .lede b { color:var(--ink); }
 .law { border-inline-start:2px solid var(--sel); padding:.1rem 0 .1rem .9rem; margin:1.2rem 0; }
 .law p { margin:.35rem 0; }
 .law .big { font-size:1.05rem; color:var(--ink); }
 ol.voices { list-style:none; margin:.6rem 0 0; padding:0; }
 ol.voices li { margin:.3rem 0; font-size:.92rem; color:var(--muted); }
 ol.voices b { font-size:.7rem; letter-spacing:.08em; text-transform:uppercase; }
 .v-them b, .them { color:var(--tekhelet); } .v-text b, .text { color:var(--shani); }
 .v-arrange b, .arrange { color:var(--muted); } .v-claim b, .claim { color:var(--ink); }
 .grp { margin:2.2rem 0 0; }
 .gh { font-size:.68rem; letter-spacing:.14em; text-transform:uppercase; margin:0; color:var(--muted); }
 .gh.v-them { color:var(--tekhelet); } .gh.v-text { color:var(--shani); } .gh.v-claim { color:var(--ink); }
 .gl { margin:.3rem 0 .2rem; font-size:.9rem; color:var(--muted); }
 section.sw { border-top:1px solid var(--line); padding:1.1rem 0 .4rem; }
 section.sw h3 { font-size:1.05rem; margin:0 0 .15rem; color:var(--ink); font-weight:600; }
 section.sw h3 em.flag { font-style:normal; font-size:.58rem; letter-spacing:.08em; text-transform:uppercase;
   color:var(--sel); padding-inline-start:.55rem; }
 section.sw h2 { font-size:1.05rem; margin:0 0 .15rem; color:var(--ink); font-weight:600; }
 section.sw h2 i { font-style:normal; font-size:.62rem; letter-spacing:.09em; text-transform:uppercase;
   padding-inline-start:.6rem; color:var(--faint); }
 h2 i.v-them { color:var(--tekhelet); } h2 i.v-text { color:var(--shani); } h2 i.v-claim { color:var(--ink); }
 .says { margin:.25rem 0 .6rem; color:var(--muted); }
 .shot { margin:.6rem 0; }
 .shot img { width:100%; max-width:24rem; border:1px solid var(--line); border-radius:.4rem; display:block; }
 .pos { font-size:.82rem; color:var(--faint); margin:.4rem 0 0; }
 .pos b { color:var(--muted); font-weight:400; }
 .dark { font-size:.85rem; color:var(--sel); margin:.4rem 0 0; }
 .voice-note { font-size:.78rem; color:var(--faint); font-style:italic; margin:.3rem 0 0; }
 section.sw h2 em.flag { font-style:normal; font-size:.58rem; letter-spacing:.08em; text-transform:uppercase;
   color:var(--sel); padding-inline-start:.55rem; }
 .prop { border-inline-start:2px solid var(--sel); padding:.1rem 0 .1rem .8rem; margin:.7rem 0 .2rem; }
 .prop .ph { font-size:.6rem; letter-spacing:.1em; text-transform:uppercase; color:var(--sel); margin:0 0 .2rem; }
 .prop .pl { margin:0; color:var(--ink); }
 .prop .pn { margin:.35rem 0 0; font-size:.82rem; color:var(--faint); }
 .settled { font-size:.82rem; color:var(--faint); margin:.6rem 0 0; }
 .try { font-size:.8rem; color:var(--muted); margin:.3rem 0 0; }
 .ph-list { margin:.4rem 0 0; padding-left:1.1rem; } .ph-list li { margin:.3rem 0; font-size:.9rem; }
 footer { margin-top:2.4rem; border-top:1px solid var(--line); padding-top:.9rem; font-size:.82rem; color:var(--faint); }
 a { color:var(--muted); }
</style></head><body><div class="wrap">
<h1><a href="/">${esc(SITE_NAME)}</a> · the switches</h1>

<p class="lede">This site puts <b>four things</b> over a licensed text: the reading line under a word, the card that opens when you press one, this rail of switches, and the marks on words. Everything else you see is the text.</p>

<div class="law">
<p class="big">Those four are the only part of this site this project wrote. So they are the part worth arguing about.</p>
<p>The law over all of them: <b>none of them writes on the Hebrew.</b> The text is a floor, not a surface. Every switch here acts inside the card or in the space around the line, and the letters do not move when you press one.</p>
</div>

<p class="lede">And every control says <b>whose statement it is</b>, because a reader should never have to guess whether they are reading a dictionary's opinion, a scribe's mark, this site's arrangement, or a claim this project is making on its own account. The switches below are grouped that way and run in that order — <b>least us to most us</b>.</p>

<p class="lede" style="margin-top:1.1rem">${live.length} switch${live.length === 1 ? "" : "es"} a reader can press today${dark.length ? `, and ${dark.length} drawn and dark` : ""}. Each picture is the rail itself, photographed; this page holds no typed copy of any switch.</p>
<p class="lede">A book page draws this rail only under <code>?rail=all</code> (the owner: "move most of our toggle controls into the /toggles/ branch of the website until we have checked most of them"). Every switch still works and is reachable live there on any book, for example <a href="/genesis/?rail=all">/genesis/?rail=all</a>.${inTheRow.length ? ` Of them, ${inTheRow.length === 1 ? "one also stands" : "these also stand"} above the rail on a book page, in its row of pills: ${inTheRow.map((t) => `<b>${esc(t.lab)}</b>`).join(", ").replace(/, ([^,]*)$/u, " and $1")}.` : ""}</p>
<div class="law">
<p class="big">Previews, by address.</p>
<p>Besides the switches, a few ways of drawing the page are behind an address flag while the owner checks them: <a href="/${esc(BOOK)}/?mode=en">?mode=en</a> opens the English reader (the last reader chosen on a device is remembered); <a href="/${esc(BOOK)}/?mode=en&amp;chain=ltr">?chain=ltr</a> lays a maqaf chain's Hebrew words left to right in the English reader, each under its English, instead of as written; <a href="/${esc(BOOK)}/?blobs=runs">?blobs=runs</a> draws the frames on runs alone, as before 10 October; <a href="/${esc(BOOK)}/?rail=all#rail">?rail=all</a> draws every switch below.</p>
</div>

<div class="law" id="tabled">
<p class="big">Tabled: set aside until checked (${esc(TABLED.ruled.on)}).</p>
<p>The site serves the thirty-nine books word by word: under each word, the source's reading of the whole word; on its card, the word's own readings, the record, and each of the twelve dictionaries' entries as the dictionary gives it. What is below was served, or built to be served, and waits here until it is checked as accurate. The owner: «${esc(TABLED.ruled.words[2])}». The record is <code>data/tabled-v1.json</code>.</p>
<ul class="ph-list">
${TABLED.tabled.map((t) => `<li id="tabled-${esc(t.id)}"><b>${esc(filled(t.lab))}.</b> ${esc(t.what)}. <i>Why it waits:</i> ${esc(t.why)}. <i>Needs:</i> ${esc(t.needs)}.${t.retired && t.retired.note ? ` <i>Retired:</i> ${esc(t.retired.note)}.` : ""}${t.reach ? ` <i>Reached now by its address:</i> ${t.reach.split(", ").map((r) => r.startsWith("/") ? `<a href="${esc(r)}">${esc(r)}</a>` : `<a href="/${esc(BOOK)}/${esc(r)}">${esc(r)}</a>`).join(", ")}.` : ""}</li>`).join("\n")}
</ul>
</div>

<div class="law">
<p class="big">Waiting here, as placeholders.</p>
<p>Things the owner has ruled on in principle and not yet checked, kept off the book page until then (16 October 2026):</p>
<ul class="ph-list">
<li><b>The commentary.</b> Each verse's bar with its works list, the word-anchored marks and the book's open-all switch. Drawn only under <a href="/${esc(BOOK)}/?commentary=on">?commentary=on</a> or <code>?c=open</code>. The owner: "id even potentially move the targum jonathan off for now".</li>
<li id="order"><b>The reading order.</b> The "reads first" switch: the source at this place, or the oldest witness for the form, or another order of the records. The page reads the source at this place; the other orders wait here (16 October: "oldest first toggle can go to toggle page as a placeholder").</li>
<li><b>The order legend.</b> A small legend, in a layman's words, that says the Hebrew sets which card is first and shows the English reader's order as a row of numbers; with gold arrows on the line for the reading direction. The card's own number and arrow are the first piece of it.</li>
${(NAMED.named || []).length ? `</ul>
<p class="big">Named by the owner, not built${NAMED._named_on ? ` (${esc(NAMED._named_on)})` : ""}.</p>
<p>Each one is a switch the owner has named; none is asked for yet, and nothing is built until it is. The record is <code>data/toggles-named-v1.json</code>.</p>
<ul class="ph-list">
${(NAMED.named || []).map((t) => `<li id="named-${esc(t.id)}"><b>${esc(t.lab)}.</b> ${esc(t.what)}. <i>Needs: ${esc(t.needs)}.</i></li>`).join("\n")}
</ul>
<ul class="ph-list">` : ""}
<li><b>The rebuild tool.</b> One command that recreates the whole site from the ledgers, offered at the end ("is there a way at the end of it all to offer a compressed tool that can recreate all of it").</li>
</ul>
</div>

<p class="lede"><b>${openCount} of ${toggles.length} have their wording open.</b> Where a switch is marked so, this lane is proposing different words and the ruling is the owner's. An accepted proposal is written into the reader and deleted from <code>data/toggle-wording-proposals-v1.json</code>, so that file empties as the language settles and its length is the size of what is still unsettled.</p>

${VOICE_ORDER.filter((v) => toggles.some((t) => t.voice === v)).map((v) => `<div class="grp" id="voice-${esc(v)}">
<h2 class="gh v-${esc(v)}">${esc((voices[v] || {}).name || v)}</h2>
<p class="gl">${esc(VOICE_LEDE[v] || (voices[v] || {}).gloss || "")}</p>
${toggles.filter((t) => t.voice === v).map(card).join("\n")}
</div>`).join("\n")}
${toggles.some((t) => !VOICE_ORDER.includes(t.voice)) ? `<div class="grp"><h2 class="gh">not yet placed in a voice</h2>
${toggles.filter((t) => !VOICE_ORDER.includes(t.voice)).map(card).join("\n")}</div>` : ""}

<footer>Built by <code>tools/build-toggle-design-v1.mjs</code>, which parses the switches out of the reader itself and photographs the live rail. An earlier page here carried typed copies and described one switch while the rail carried nine; nothing on this page is typed, so it cannot fall behind that way again. The pictures are of ${esc(String(URL).split("?").pop())}.</footer>
</div></body></html>`;
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "index.html"), page);
  console.log(`${join(OUT, "index.html")} · ${toggles.length} switches (${live.length} live, ${dark.length} dark) · ${drew.length} photographed · ${(page.length / 1024).toFixed(0)} KB`);
}
