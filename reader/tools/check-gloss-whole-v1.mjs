#!/usr/bin/env node
// RUN: page
// The reading under a word is shown whole, in both readers, and the page does
// not move while it is being read.
// GUARDS: zone-gloss-rule-v9-a-gloss-before-an-entry-printed-form-ledger-division-whole-without-a-ledger-at-rest-a-rendering-carrying-strongs-sign-after-every-plain-one-antiquity-1940-lastuary
//
import { allSources } from "./all-sources-v1.mjs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";
const { chromium } = pw;
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad++; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const b = allSources(await chromium.launch(launchOptions()));
const p = await b.newPage({ viewport: { width: 412, height: 915 } });
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad++; });
await p.goto(defaultZoneUrl(), { waitUntil: "networkidle" });
// A glossed word, wherever it stands: the first word of a book can be one
// the store has nothing for — the Aramaic Targum to Ruth opens on such a
// word — and waiting on it declares an honest bare form a broken page.
await p.waitForSelector("section.seg .he-text .wb .g:not(.bare)");

// The book fills in as it is read: a section arrives as its number and a
// reserved height and builds when it comes within reach. A claim about the
// page not moving is a claim about a page that has finished arriving, so this
// reads it through first — otherwise a section settling two screens down is
// mistaken for the word under test having moved something.
//
// The read-through has a budget. On a 1,179-section zone it ran past the
// suite's own timeout and the check died at the next step, reporting nothing
// while reading as red. The laws below need the page settled where the word
// under test stands, and hold whatever arrives later: the height may only
// grow downward, and the width must not move at all. So the read-through
// stops after twenty seconds and says how far it got.
const readThrough = await p.evaluate(async () => {
  let guard = 0; const t0 = Date.now();
  while (guard < 5000 && Date.now() - t0 < 20000) {
    const next = document.querySelector("section.seg.seg-wait");
    if (!next) break;
    next.scrollIntoView({ block: "center" });
    await new Promise((r) => setTimeout(r, 8));
    guard += 1;
  }
  const waiting = document.querySelectorAll("section.seg.seg-wait").length;
  const all = document.querySelectorAll("section.seg").length;
  window.scrollTo(0, 0);
  await new Promise((r) => setTimeout(r, 80));
  return { arrived: all - waiting, all };
});
if (readThrough.arrived < readThrough.all)
  console.log(`  ..  ${readThrough.arrived} of ${readThrough.all} sections arrived within the read-through's budget; the laws below hold for what arrives later`);

const clip = () => p.evaluate(() => {
  const gs = [...document.querySelectorAll("section.seg .he-text .wb .g")].slice(0, 4000);
  let clipped = 0, longest = "";
  for (const g of gs) {
    if (g.scrollWidth > g.clientWidth + 1 || g.scrollHeight > g.clientHeight + 1) clipped++;
    const t = g.textContent.trim(); if (t.length > longest.length) longest = t;
  }
  const cs = getComputedStyle(gs[0]);
  return { n: gs.length, clipped, longest: longest.length, sample: longest.slice(0, 46),
           ellipsis: cs.textOverflow, clamp: cs.webkitLineClamp };
});

const he = await clip();
check("no reading under a word is cut off in the Hebrew reader", he.clipped === 0,
  `${he.clipped} of ${he.n} · longest shown is ${he.longest} chars, "${he.sample}…"`);
check("nothing is left ellipsising", he.clamp === "none", `line-clamp ${he.clamp}`);

// The page must not re-wrap while the reader works in it — and a reader who
// RULES a longer reading is owed the whole of it. The old resolution froze
// the box at first-paint height and let the hover title carry the tail, and
// the owner met the result on a phone, where nothing hovers: the owner's own ruling
// clipped to "both…" — the one reading on the page the page refused to
// show. The law now (owner, 2026-08-29): shown whole outranks held still.
// The box grows by whole lines — a reading costs its own word a few lines,
// never the reader the reading. Its width was held so nothing re-wrapped
// beside it until 2026-10-17, when the owner chose "Same as default": a
// ruled cell is the cell the page draws for that reading, one paint path.
let before = await p.evaluate(() => ({
  docWidth: document.documentElement.scrollWidth,
  docHeight: document.body.scrollHeight,
}));
// find a word whose catalog holds a reading far longer than the one painted —
// otherwise this proves nothing
let grew = 0, ruledIx = -1;
// Only a word that carries a reading has a record to open — a bare word is
// the store's honest silence, and waiting for its pills declares it broken.
// The word blocks that carry a reading, found from the reading up: on a
// 15,000-word page a :has() query never came back, and the check died at it.
// No element handle is held across the loop either: the page keeps building
// sections as they come into reach, and a handle taken before that is a
// handle to a node that may be gone. Each press finds its word afresh.
const glossedCount = await p.evaluate(() => document.querySelectorAll("section.seg .he-text .wb .g:not(.bare)").length);
const pressGlossed = (i) => p.evaluate((ix) => {
  const g = document.querySelectorAll("section.seg .he-text .wb .g:not(.bare)")[ix];
  const wb = g && g.closest(".wb");
  if (!wb) return false;
  wb.scrollIntoView({ block: "center" });
  wb.click();
  return true;
}, i);
for (let i = 0; i < Math.min(glossedCount, 10); i++) {
  if (!(await pressGlossed(i))) break;
  await p.waitForSelector("#hud .r-pills button", { timeout: 20000 });
  await p.waitForTimeout(250);
  grew = await p.evaluate((i) => {
    const bs = [...document.querySelectorAll("#hud .r-pills button")];
    const g = [...document.querySelectorAll("section.seg .he-text .wb .g:not(.bare)")].map((el) => el.closest(".wb"))[i].querySelector(".g");
    const now = g.textContent.trim().length;
    const longest = Math.max(...bs.map((b) => b.textContent.trim().length));
    return longest - now;
  }, i);
  if (grew > 40) { ruledIx = i;
    // the page's height the moment before the ruling, with the card open and
    // the layout settled: sections the read-through reached keep settling
    // for a while after it, and a height taken at the start read their
    // settling as the ruling's doing (58316 → 58294 under a parallel suite,
    // 2026-10-16; the same ruling grew the page 58303 → 58398 run alone)
    await p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    before.docHeight = await p.evaluate(() => document.body.scrollHeight);
    await p.evaluate(() => {
      const bs = [...document.querySelectorAll("#hud .r-pills button")];
      bs.sort((a, b) => b.textContent.length - a.textContent.length)[0].click();
    }); break; }
  await p.keyboard.press("Escape"); await p.waitForTimeout(80);
}
console.log(`  ..  worst case found: a reading ${grew} characters longer than the one painted`);
await p.waitForTimeout(400);
const after = await p.evaluate((i) => {
  const wb = [...document.querySelectorAll("section.seg .he-text .wb .g:not(.bare)")].map((el) => el.closest(".wb"))[i];
  const g = wb ? wb.querySelector(".g") : null;
  return {
    docWidth: document.documentElement.scrollWidth,
    docHeight: document.body.scrollHeight,
    clipped: g ? g.scrollHeight > g.clientHeight + 1 || g.scrollWidth > g.clientWidth + 1 : true,
    widthHeld: !!(wb && wb.style.width),
    // the reading's own length: a ruled line wears the chosen record's chip
    // since 2026-10-08, and the chip is not the reading
    text: g ? (() => { const c = g.cloneNode(true); c.querySelectorAll(".g-lic").forEach((x) => x.remove()); return c.textContent.trim().length; })() : 0,
    title: g ? (g.title || "").length : 0,
  };
}, ruledIx);
check("the ruled reading is shown whole — the box grows to fit what the reader chose",
  ruledIx >= 0 && !after.clipped, `${after.text} chars, none clipped`);
// The width held since 2026-08-29 so that nothing re-wrapped beside a ruling
// is retired (the owner, 2026-10-17, "Same as default": a ruled cell is the
// cell the page draws for that reading, one paint path). What stays is the
// page: a ruling never makes it scroll sideways, and the cell holds no size
// of its own (check-ruled-equals-first-paint-v1 compares it with the first
// paint).
check("its word sizes as the page draws it, holding no width of its own, and the page never scrolls sideways",
  !after.widthHeld && after.docWidth === before.docWidth,
  `page ${before.docWidth}px wide → ${after.docWidth}px · width held: ${after.widthHeld}`);
check("the page grew only downward, the reading's own lawful cost",
  after.docHeight >= before.docHeight,
  `page ${before.docHeight} → ${after.docHeight}`);
check("and the whole reading still rides the box for any surface that asks",
  after.title >= after.text, `title carries ${after.title} chars`);
// after the ruling, the global law still holds everywhere: nothing on the
// page is clipped, the repainted occurrences included
const ruledSweep = await clip();
check("no reading anywhere is cut off after the ruling", ruledSweep.clipped === 0,
  `${ruledSweep.clipped} of ${ruledSweep.n}`);
await p.keyboard.press("Escape");

// The tether: an open card runs two gold lines back to the word it opened
// from, so the page says where you were working.
//
// It was four lines to the Hebrew word's own corners (the owner's ruling of
// 2026-08-30). On 2026-09-11 the owner replaced it: the whole block is boxed
// in gold — "a big gold box around the entire selected" — and the tether is
// the FRUSTUM of that box and the card, two lines leaving the box's far
// corners for the card's near corners, so the card reads as the box opening
// out. This check followed the old drawing for two days and reported "0
// lines" against a page that was drawing two; it now reads what is there.
//
// It is an overlay either way — it must take no taps, and it must die with
// the card.
{
  const t = await p.evaluate(async () => {
    const wb = (document.querySelector("section.seg .he-text .wb .g:not(.bare)") || {}).closest?.(".wb");
    wb.click();
    await new Promise((r) => setTimeout(r, 900));
    const svg = document.getElementById("tether");
    const open = svg && getComputedStyle(svg).display !== "none";
    const paths = svg ? [...svg.querySelectorAll("path")] : [];
    const drawn = paths.filter((l) => (l.getAttribute("d") || "").trim()).length;
    const noTaps = svg && getComputedStyle(svg).pointerEvents === "none";
    // The lines leave the BLOCK's own box, outset by its gold outline, and
    // land on the card. Read the two ends of each path and ask that of them,
    // rather than assuming which pair of corners this geometry chose: above,
    // below or beside the card are four different frustums of one box.
    const b = wb.getBoundingClientRect();
    const h = document.getElementById("hud").getBoundingClientRect();
    const OUT = 4.5, near = (v, lo, hi) => v >= lo - 2.5 && v <= hi + 2.5;
    const ends = paths.map((l) => (l.getAttribute("d") || "").match(/-?\d+(?:\.\d+)?/gu) || []).filter((m) => m.length === 4).map((m) => m.map(Number));
    const onBox = ends.every(([x, y]) => near(x, b.left - OUT, b.right + OUT) && near(y, b.top - OUT, b.bottom + OUT));
    const onCard = ends.every(([, , x, y]) => near(x, h.left, h.right) && near(y, h.top, h.bottom));
    // and the block wears the box the lines leave from
    const boxed = getComputedStyle(wb).outlineStyle === "solid" && Number.parseFloat(getComputedStyle(wb).outlineWidth) > 0;
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await new Promise((r) => setTimeout(r, 300));
    const closed = getComputedStyle(svg).display === "none";
    const unboxed = !getComputedStyle(wb).outline.includes("solid") || getComputedStyle(wb).outlineStyle !== "solid";
    return { open, drawn, ends: ends.length, noTaps, onBox, onCard, boxed, closed, unboxed };
  });
  check("an open card runs its tether back to the word", t.open && t.drawn === 2 && t.ends === 2,
    `${t.drawn} lines drawn, ${t.ends} read`);
  check("  and each line leaves the held block's own box for the card",
    t.onBox && t.onCard, `on the box ${t.onBox} · on the card ${t.onCard}`);
  check("  the block it leaves is boxed in gold while the card stands open", t.boxed);
  check("the tether takes no taps and dies with the card", t.noTaps && t.closed);
  check("  and the box goes with it", t.unboxed);
}

await p.click("#modeEn");
await p.waitForTimeout(600);
const en = await clip();
check("nor in the English reader", en.clipped === 0,
  `${en.clipped} of ${en.n} · longest ${en.longest} chars`);
{ const { mkdirSync } = await import("node:fs"); const { dirname: dn, join: jn } = await import("node:path"); const { fileURLToPath: fu } = await import("node:url"); const sh = jn(dn(fu(import.meta.url)), "..", "build", "shots"); mkdirSync(sh, { recursive: true }); await p.screenshot({ path: jn(sh, "gloss-whole-en.png") }); }
await p.evaluate(() => { const b = document.getElementById("modeEn"); if (b.classList.contains("on")) b.click(); });   // the one reader pill: off is the Hebrew reader
await p.waitForTimeout(500);
await p.evaluate(() => document.querySelector("section.seg").scrollIntoView({ block: "start" }));
await p.waitForTimeout(200);
{ const { mkdirSync } = await import("node:fs"); const { dirname: dn, join: jn } = await import("node:path"); const { fileURLToPath: fu } = await import("node:url"); const sh = jn(dn(fu(import.meta.url)), "..", "build", "shots"); mkdirSync(sh, { recursive: true }); await p.screenshot({ path: jn(sh, "gloss-whole-he.png") }); }
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
