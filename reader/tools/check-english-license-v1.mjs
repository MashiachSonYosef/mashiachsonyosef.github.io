#!/usr/bin/env node
// RUN: page
// The English and license reader: they never separate, even by a display
// degree — the owner's ruling, 2026-08-30.
// GUARDS: gloss-m-rule-v1-a-reading-shown-is-a-reading-licensed
//
// A gloss the baked table answers for carries its M's license in its own
// record, in both readers, and the card says it in full. Since 2026-10-16
// the chip is not drawn on the line in either reader (the owner, seeing it
// go: "i do see you removed the CC BY 4.0 (hopefully to inside the hud), so
// thats good toward the final product mentality"); it is still there, read
// by the export and these checks. A chip never rides a copy — it is frame,
// not text. And a repaint under a ruling drops the baked chip with the text
// it rode on: an absent chip over a wrong one.
//
// Run: node tools/check-english-license-v1.mjs [zone-url]
import { allSources } from "./all-sources-v1.mjs";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";
const { chromium } = pw;
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };

const b = allSources(await chromium.launch(launchOptions()));
const p = await b.newPage({ viewport: { width: 412, height: 915 } });
await p.context().grantPermissions(["clipboard-read", "clipboard-write"]);
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
await p.goto(defaultZoneUrl(), { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb .g:not(.bare)");

// 1 · both readers wear the license — the owner chose the demonstration
// look (2026-08-30): the chip rides the reading in the Hebrew reader too,
// never separated even by a display degree
const heMode = await p.evaluate(() => {
  const chips = [...document.querySelectorAll("section.seg .g .g-lic")];
  return { chips: chips.length,
    visible: chips.filter((c) => getComputedStyle(c).display !== "none").length };
});
check("the Hebrew reader carries the chips in the record, and draws none on the line",
  heMode.chips > 0 && heMode.visible === 0,
  `${heMode.chips} chips carried, ${heMode.visible} showing`);

// 2 · English reader: every chip shows, and glossed words overwhelmingly wear one
await p.click("#modeEn");
await p.waitForTimeout(600);
const enMode = await p.evaluate(() => {
  const gs = [...document.querySelectorAll("section.seg .he-text .wb .g:not(.bare)")];
  const chipped = gs.filter((g) => g.querySelector(".g-lic"));
  const showing = chipped.filter((g) => getComputedStyle(g.querySelector(".g-lic")).display !== "none").length;
  const sample = chipped[0] ? { lic: chipped[0].querySelector(".g-lic").textContent,
    title: chipped[0].querySelector(".g-lic").title } : null;
  return { glossed: gs.length, chipped: chipped.length, showing, sample };
});
check("in the English reader the license rides the reading in its record, and none is drawn on the line",
  enMode.chipped > 0 && enMode.chipped >= enMode.glossed * 0.5 && enMode.showing === 0,
  `${enMode.chipped} of ${enMode.glossed} glossed words carry their chip · ${enMode.showing} showing`);
check("the chip is a license name and the witness rides its hover",
  !!enMode.sample && enMode.sample.lic.length > 1 && /witness|licenses —|·/.test(enMode.sample.title),
  enMode.sample ? `${enMode.sample.lic} · ${enMode.sample.title.slice(0, 50)}` : "no chip to read");

// 3 · a copy never carries the chip: select a glossed word's English by
// triple-tap and read the clipboard — frame text stays out of copies
const copied = await p.evaluate(async () => {
  const g = [...document.querySelectorAll("section.seg .he-text .wb .g:not(.bare)")]
    .find((x) => x.querySelector(".g-lic"));   // the chip is in the line's record and off the line since 2026-10-16
  if (!g) return null;
  const lic = g.querySelector(".g-lic").textContent;
  const sel = window.getSelection(); sel.removeAllRanges();
  const range = document.createRange(); range.selectNodeContents(g);
  sel.addRange(range);
  document.execCommand("copy");
  const t = await navigator.clipboard.readText().catch(() => sel.toString());
  return { text: t, lic };
});
check("a copy carries the reading and never the chip",
  !!copied && !copied.text.includes(copied.lic),
  copied ? JSON.stringify(copied.text.slice(0, 60)) : "no chipped gloss to copy");

// 4 · a ruling repaints the line and the chip with it: the chosen reading
// wears the license of the record it was chosen from, named on its hover
// (the owner, 2026-10-08: "if i select a new R pill ... doesnt show the CC
// license on the english runner"). Before that day a ruled line wore no
// chip at all — absent over wrong; now the chip is the chosen record's own.
await p.evaluate(() => { const b = document.getElementById("modeEn"); if (b.classList.contains("on")) b.click(); });   // the one reader pill: off is the Hebrew reader
await p.waitForTimeout(400);
const ruled = await p.evaluate(async () => {
  const wbs = [...document.querySelectorAll("section.seg .he-text .wb:has(.g:not(.bare))")].slice(0, 40);
  for (const wb of wbs) {
    wb.click();
    await new Promise((r) => setTimeout(r, 400));
    const pills = [...document.querySelectorAll("#hud .r-pills button")];
    const other = pills.find((x) => x.getAttribute("aria-pressed") !== "true");
    if (other) {
      other.click();
      await new Promise((r) => setTimeout(r, 500));
      const g = wb.querySelector(".g");
      // the record the pill was chosen from, as the card names it: the older card's record box, or (ONE CARD PER
      // READING, 29 November 2026; the owner: «do you not see my point on the M/D?») the place card's one card, by the
      // store's label of its source's record (window.__placeCard.card), which the chip's hover names
      const one = window.__placeCard && window.__placeCard.card;
      const att = document.querySelector("#hud .d-slot:not([hidden]) .d-card .att");
      const named = one ? one.label || "" : att ? att.textContent.split(" · ")[0].trim() : "";
      const chipEl = g.querySelector(".g-lic");
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      return { chip: !!chipEl, lic: chipEl ? chipEl.textContent : "", hover: chipEl ? chipEl.title : "", named, text: g.textContent.trim().slice(0, 40) };
    }
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    await new Promise((r) => setTimeout(r, 120));
  }
  return null;
});
check("a ruling repaints the line and the chosen record's chip rides it",
  !!ruled && ruled.chip === true && /^CC |^Public|^GFDL|^License/.test(ruled.lic) && (!ruled.named || ruled.hover.includes(ruled.named)),
  ruled ? `"${ruled.text}" · ${ruled.lic || "no chip"} · hover names ${ruled.named ? (ruled.hover.includes(ruled.named) ? "the chosen record" : "another record: " + ruled.hover.slice(0, 60)) : "(record unread)"}` : "no second reading offered in forty words");

await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
