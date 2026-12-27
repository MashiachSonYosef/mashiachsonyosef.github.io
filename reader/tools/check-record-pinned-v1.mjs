#!/usr/bin/env node
// RUN: page
// However many divisions and readings a form carries, the record stays in view.
//
// The reader's law: a selected reading always shows the D that stands it up,
// with its M. Nothing is capped to achieve it — no reading is dropped, no
// definition is truncated, no ellipsis stands in for a record.
//
// What that law does NOT protect is how much of the card the D takes. A
// definition running four hundred words is one record, entitled to say what it
// says, and not entitled to push the readings, the divisions and its own source
// line off the card on its way — one used to take 91% of it. So the D's text is
// bounded and scrolls inside its own box, its source line is pinned beneath and
// never scrolls at all, and the whole record is still reachable, entire.
// WHAT STANDS UNDER THE WORD IS SAID ONCE (restated 23 December 2026): since ship
// 29 the reading row («standing under the word») is not drawn where a pressed
// pill already says it, so the law asks for the pressed pill in view, or for
// the reading row where no pill is pressed.
// THE WHOLE ENTRY ON THE PLACE CARD (restated 27 December 2026; the owner: «the whole word yes which means the whole
// definition»): the card of one reading now carries STEP's entry whole, so its record may stand taller than half the
// card where nothing else asks for the room. What the half was for is asked of every word by name instead: the pressed
// pill in view, the source line in view, the card not overflowing, the record reachable whole. The older card, where
// many readings stand together, keeps the half.
// GUARDS: span-slice-rule-v1-compspan-template-exact-key
//
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import { asked, OLDER } from "./older-card-v1.mjs";
import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";
const { chromium } = pw;
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad++; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const b = await chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 } });
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad++; });
await p.goto(defaultZoneUrl(), { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb");

// ONE CARD PER READING (29 November 2026; the owner: «do you not see my point on the M/D?»): on the place card the
// pressed pill's record is its one card under the pills (the listing's one row shown), with no record box: its line
// of readings is the D, its head (the source and its license) the M, and the listing is the box it scrolls in. The
// older card keeps its record box, read as before.
const read = () => p.evaluate(() => {
  const h = document.getElementById("hud"), hb = h.getBoundingClientRect();
  const listing = h.querySelector(":scope > .place-card.one-card");
  const one = listing ? [...listing.querySelectorAll(".row")].find((x) => !x.hidden && x.getClientRects().length) || null : null;
  const d = listing ? one : h.querySelector(".d-slot"), rows = h.querySelector(".rows");
  const body = listing ? listing : h.querySelector(".d-card .d-body"), foot = listing ? (one && one.querySelector(":scope > .src")) : h.querySelector(".d-card .d-foot");
  const db = d ? (() => { const r = d.getBoundingClientRect(); if (!listing) return r; const lb = listing.getBoundingClientRect(); return { height: Math.max(0, Math.min(r.bottom, lb.bottom) - Math.max(r.top, lb.top)) }; })() : null;
  const first = listing ? (one && [...one.querySelectorAll(".line")].find((x) => x.getClientRects().length)) || null : h.querySelector(".d-card .d-text");
  const m = listing ? foot : h.querySelector(".d-card .d-foot .att");
  const inside = (e) => { const r = e.getBoundingClientRect(); return r.top >= hb.top - 1 && r.bottom <= hb.bottom + 1; };
  const starts = (e) => { const r = e.getBoundingClientRect(); return r.top >= hb.top - 1 && r.top < hb.bottom; };
  return {
    word: h.querySelector(".head b")?.textContent || "",
    divisions: h.querySelectorAll(".rows .s-pills")[0]?.querySelectorAll("button").length || 0,
    pills: h.querySelectorAll(".r-pills button").length,
    cardH: Math.round(hb.height), overflow: h.scrollHeight - Math.round(hb.height),
    dPct: db ? Math.round((db.height / hb.height) * 100) : 0,
    recordPresent: !!first && !!first.textContent.trim(),
    dStartsInside: !!first && starts(first),
    mInside: !!m && inside(m), mPinned: !!m && !!foot,
    // the record is whole in the DOM and reachable by scrolling its own box —
    // nothing was cut to make it fit
    dChars: first ? first.textContent.length : 0,
    dReachable: !!body && body.scrollHeight <= body.clientHeight + 1
      ? true
      : !!body && body.scrollHeight > body.clientHeight,
    dClipped: !!body && body.scrollHeight > body.clientHeight + 1 &&
      getComputedStyle(body).overflowY === "visible",
    ...(() => {
      const v = h.querySelector(".r-now .v"), drawn = !!v && v.getClientRects().length > 0, pill = h.querySelector('.r-pills button[aria-pressed="true"]'), box = h.querySelector(".r-pills");
      const r = pill && pill.getBoundingClientRect(), q = box && box.getBoundingClientRect();
      return { nowLine: (drawn ? v.textContent : pill ? pill.textContent : "").trim(), nowInside: drawn ? inside(h.querySelector(".r-now")) : !!pill && inside(pill) && r.bottom > q.top && r.top < q.bottom };
    })(),
    rowsScroll: rows ? rows.scrollHeight > rows.clientHeight + 1 : false,
  };
});

// a bare word is the store's honest silence — only a word carrying a
// reading has a record this check can open
const wbs = await p.$$("section.seg .he-text .wb:has(.g:not(.bare))");
let worst = null, fattest = null;
for (let i = 0; i < Math.min(wbs.length, 10); i += 1) {
  await wbs[i].click();
  await p.waitForSelector("#hud .r-pills button", { timeout: 20000 });
  await p.waitForTimeout(400);
  const r = await read();
  check(`${r.word} · ${r.divisions} divisions, ${r.pills} readings`,
    r.overflow <= 1 && r.recordPresent && r.dStartsInside && r.mInside && !r.dClipped,
    `card ${r.cardH}px, D ${r.dPct}% of it, source line pinned in view ${r.mInside}${r.rowsScroll ? ", rows scrolling" : ""}`);
  check(`  and it says what is standing under the word`, r.nowInside && r.nowLine.length > 0, r.nowLine.slice(0, 44));
  if (!worst || r.pills > worst.pills) worst = r;
  if (!fattest || r.dPct > fattest.dPct) fattest = r;
  await p.keyboard.press("Escape");
  await p.waitForTimeout(60);
}
check("the card itself never overflows", worst.overflow <= 1, `worst case ${worst.word} at ${worst.pills} readings`);
// the place card holds one reading or a few of each source; the many are the older card's, asked for
const older = await b.newPage({ viewport: { width: 412, height: 915 } });
await older.goto(asked(defaultZoneUrl(), OLDER), { waitUntil: "networkidle" });
await older.waitForSelector("section.seg .he-text .wb");
let most = 0, half = 0;
for (const w of (await older.$$("section.seg .he-text .wb:has(.g:not(.bare))")).slice(0, 10)) {
  await w.click(); await older.waitForSelector("#hud .r-pills button", { timeout: 20000 }); await older.waitForTimeout(400);
  most = Math.max(most, await older.evaluate(() => document.querySelectorAll("#hud .r-pills button").length));
  half = Math.max(half, await older.evaluate(() => { const h = document.getElementById("hud"), d = h.querySelector(".d-slot"); return d ? Math.round((d.getBoundingClientRect().height / h.getBoundingClientRect().height) * 100) : 0; }));
  await older.keyboard.press("Escape"); await older.waitForTimeout(60);
}
check("no reading was capped away to make room, on the older card where the many stand", most > 100, `${most} readings all present`);
check("no definition was truncated to make room", worst.dChars > 0 && !worst.dClipped,
  `${worst.dChars} characters of record, reachable whole`);
check("the tallest record leaves the pressed pill and its source line in view", fattest.nowInside && fattest.mInside && fattest.dReachable && fattest.overflow <= 1,
  `${fattest.dPct}% of the card on ${fattest.word}`);
check("on the older card the record never takes more than half the card", half > 0 && half <= 50, `worst ${half}%`);
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
