#!/usr/bin/env node
// RUN: page
// A card that opens with nothing on it to press is a card that does nothing.
//
// The reader's law, stated plainly: whatever the shape of the form — eight
// divisions, two hundred readings, a four-hundred-word definition — the card
// opens showing the reading that is standing under the word, at least one
// reading they can press, and the source it stands on. Everything longer than
// its share scrolls inside its own band. Nothing is dropped to achieve any of
// it: every division, every block, every reading is present and reachable.
//
// This runs the whole first chapter's worth of words at three window sizes,
// because the failure it exists to catch only showed on some shapes of form.
//
// ONE CARD PER READING (29 November 2026; the owner: «do you not see my point
// on the M/D?»): on the place card the record a pressed pill stands on is its
// one card under the pills (the listing's one row shown), with no record box:
// its line of readings is the record and its head (the source and its
// license) the source, and the listing is the box it scrolls in. The older
// card keeps its record box, read as before.
// WHAT STANDS UNDER THE WORD IS SAID ONCE (restated 23 December 2026): since ship
// 29 the reading row («standing under the word») is not drawn where a pressed
// pill already says it, so the law asks for the pressed pill in view, or for
// the reading row where no pill is pressed.
// THE DIVISIONS AND BLOCKS stand on the page only where asked for (?pieces=on,
// data/tabled-v1.json), so every size is judged twice: at rest, where a card
// whose word stands whole (#hud.whole-word) shows neither, and with them asked.
// GUARDS: span-slice-rule-v1-compspan-template-exact-key
//
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import { asked, PIECES } from "./older-card-v1.mjs";
import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";
const { chromium } = pw;
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad++; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };

const URL = defaultZoneUrl();
const VIEWPORTS = [
  { width: 412, height: 915, name: "a phone" },
  { width: 412, height: 690, name: "a short phone" },
  { width: 1440, height: 900, name: "a desktop" },
  { width: 900, height: 440, name: "a desktop window squashed flat" },
];
const WORDS = 24;
let sizes = 0;

const b = await chromium.launch(launchOptions());
for (const how of [{}, PIECES]) for (const vp of VIEWPORTS) {
  const p = await b.newPage({ viewport: { width: vp.width, height: vp.height } });
  p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad++; });
  await p.goto(asked(URL, how), { waitUntil: "networkidle" });
  await p.waitForSelector("section.seg .he-text .wb");
  // a bare word is the store's honest silence — only a word carrying a
// reading has a record this check can open
const wbs = await p.$$("section.seg .he-text .wb:has(.g:not(.bare))");
// The division-dependent walks below used to open the first glossed word and
// wait for its component system — true on every zone until the fleet, where
// a first word may carry none. The word for those walks is derived: the
// first glossed word among the opening sixty whose card offers divisions.
// None at all → those walks are skipped in words, not failed.
const divIx = how !== PIECES ? -1 : await p.evaluate(async () => {
  const ws = [...document.querySelectorAll("section.seg .he-text .wb:has(.g:not(.bare))")].slice(0, 60);
  for (let i = 0; i < ws.length; i += 1) {
    ws[i].click();
    await new Promise((r) => setTimeout(r, 350));
    if (document.querySelectorAll("#hud .s-pills button").length > 0) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await new Promise((r) => setTimeout(r, 150));
      return i;
    }
    const x = document.querySelector("#hud .head button");
    if (x) x.click();
    await new Promise((r) => setTimeout(r, 150));
  }
  return -1;
});
const wbDiv = divIx >= 0 ? wbs[divIx] : null;

  const seen = [];
  for (let i = 0; i < Math.min(wbs.length, WORDS); i += 1) {
    await wbs[i].click();
    await p.waitForSelector("#hud .r-pills button", { timeout: 20000 });
    // THE CARD AS IT STANDS, NOT AS IT POPS. A card opened after another pops
    // for its first fifth of a second, and the page does not snap a band to
    // its rows through that transform (zone.html, snapBands: a band measured
    // through it was pulled back to one row). Looked at 90ms after its pills
    // showed, a band was caught mid-pop, five pills cut at its foot, and was
    // whole 150ms later: this law read red from 6 November for that alone.
    // The card is judged once nothing on it is still moving, and the frames
    // after, in which the page's own loop examines the bands.
    await p.waitForFunction(() => { const h = document.getElementById("hud"); return !h.getAnimations || !h.getAnimations().some((x) => x.playState === "running"); }, null, { timeout: 5000 }).catch(() => null);
    await p.waitForTimeout(90);
    seen.push(await p.evaluate(() => {
      const h = document.getElementById("hud"), hb = h.getBoundingClientRect();
      // "on the card" means a reader can put a finger on it and hit it. Testing
      // the pill's rect against the card's edges is not that test and it passed
      // a build where the readings were rendering behind the record: present,
      // on screen, and dead. This asks the page what is actually at that point.
      const pressable = (e) => {
        const r = e.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) return false;
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
        const t = document.elementFromPoint(x, y);
        return !!t && (t === e || e.contains(t));
      };
      const inside = (e) => { const r = e.getBoundingClientRect(); return !!e && r.top >= hb.top - 1 && r.bottom <= hb.bottom + 1; };
      const pills = [...h.querySelectorAll(".r-pills button")];
      // the record and its source: the place card's one card (ONE CARD PER READING, above), else the record box
      const L = h.querySelector(":scope > .place-card.one-card");
      const one = L ? [...L.querySelectorAll(".row")].find((x) => !x.hidden && x.getClientRects().length) || null : null;
      const mEl = L ? one && one.querySelector(":scope > .src") : h.querySelector(".d-foot .att");
      const dEl = L ? one && [...one.querySelectorAll(".line")].find((x) => x.getClientRects().length) : h.querySelector(".d-text");
      const divs = [...h.querySelectorAll(".b-cut .s-pills button")];
      const band = (q) => { const e = h.querySelector(q); return e ? { h: Math.round(e.getBoundingClientRect().height), all: e.scrollHeight } : null; };
      return {
        word: h.querySelector(".head b")?.textContent || "",
        readings: pills.length, pressable: pills.filter(pressable).length,
        divisions: divs.length, divisionsPressable: divs.filter(pressable).length,
        ...(() => {
          const now = h.querySelector(".r-now"), v = h.querySelector(".r-now .v"), drawn = !!v && v.getClientRects().length > 0;
          const pill = pills.find((x) => x.getAttribute("aria-pressed") === "true") || null, box = h.querySelector(".r-pills"), r = pill && pill.getBoundingClientRect(), q = box && box.getBoundingClientRect();
          const pillIn = !!pill && inside(pill) && r.bottom > q.top && r.top < q.bottom;
          return { nowIn: drawn ? inside(now) : pillIn, nowText: (drawn ? v.textContent : pill ? pill.textContent : "").trim() };
        })(),
        whole: h.classList.contains("whole-word"),
        mIn: !!mEl && inside(mEl),
        // the same hit-test on the structural bands: a division you can see
        // but cannot hit is a division that is not there
        blocks: [...h.querySelectorAll(".b-cell .s-pills button")].length,
        blocksPressable: [...h.querySelectorAll(".b-cell .s-pills button")].filter(pressable).length,
        // A band cut mid-pill reads as something broken. A band that stops on a
        // row boundary reads as something that scrolls — which is what it is.
        sliced: [".b-cut .s-pills", ".b-cell .s-pills", ".b-read .r-pills"].reduce((n, q) => {
          const box = h.querySelector(q); if (!box) return n;
          const r = box.getBoundingClientRect();
          return n + [...box.children].filter((c) => {
            const cr = c.getBoundingClientRect();
            return cr.top < r.bottom - 0.5 && cr.bottom > r.bottom + 0.5;
          }).length;
        }, 0),
        // and how the two bands compare, which is the thing being normalised
        divRows: (() => { const box = h.querySelector(".b-cut .s-pills");
          if (!box || !box.children.length) return 0;
          return new Set([...box.children].filter((c) => {
            const cr = c.getBoundingClientRect(), r = box.getBoundingClientRect();
            return cr.bottom <= r.bottom + 0.5;
          }).map((c) => Math.round(c.getBoundingClientRect().top))).size; })(),
        divRowsAll: (() => { const box = h.querySelector(".b-cut .s-pills");
          if (!box || !box.children.length) return 0;
          return new Set([...box.children].map((c) => Math.round(c.getBoundingClientRect().top))).size; })(),
        dStarts: (() => { const d = dEl; if (!d) return false;
          const r = d.getBoundingClientRect(); return r.top >= hb.top - 1 && r.top < hb.bottom; })(),
        cardIn: hb.top >= -1 && hb.bottom <= innerHeight + 1,
        // the card gives up height to stay under its word; a band's share is
        // read against the height it actually got, not the one it might have had
        constrained: !!h.style.maxHeight,
        overflow: h.scrollHeight - Math.round(hb.height),
        readBand: band(".b-read .r-pills"), cutBand: band(".b-cut .s-pills"), dBody: band(L ? ":scope > .place-card" : ".d-body"),
      };
    }));
    await p.keyboard.press("Escape");
    await p.waitForTimeout(40);
  }

  const noPress = seen.filter((s) => s.pressable < 1);
  const noDiv = seen.filter((s) => !s.whole && s.divisions > 0 && s.divisionsPressable < 1);
  const noNow = seen.filter((s) => !s.nowIn || !s.nowText);
  const noM = seen.filter((s) => !s.mIn);
  const noD = seen.filter((s) => !s.dStarts);
  const spill = seen.filter((s) => s.overflow > 1 || !s.cardIn);
  const worst = seen.reduce((a, s) => (a && a.pressable <= s.pressable ? a : s), null);
  const fattest = seen.reduce((a, s) => (a && a.readings >= s.readings ? a : s), null);

  console.log(`— ${vp.name}, ${vp.width}×${vp.height}, ${seen.length} words, ${how === PIECES ? `the pieces asked for (${seen.filter((s) => !s.whole && s.divisions > 0).length} with divisions)` : "at rest"} —`);
  if (how === PIECES) check("  the pieces asked for stand on a card", seen.some((s) => !s.whole && s.divisions > 0));
  check("  every card opens with a reading the reader can press", noPress.length === 0,
    noPress.length ? noPress.slice(0, 2).map((s) => s.word).join(", ")
                   : `fewest ${worst.pressable} on ${worst.word} (${worst.readings} readings)`);
  check("  a form that divides shows a division to press", noDiv.length === 0,
    noDiv.slice(0, 2).map((s) => `${s.word}: ${s.divisions} divisions, none pressable`).join("; ") || "all showing");
  // a division of one block is the word itself: its row repeats the division
  // and the fit gives it up on a window too short for it (2026-10-23), so a
  // block to press is owed where a division has two or more
  const noBlock = seen.filter((s) => !s.whole && s.blocks > 1 && s.blocksPressable < 1);
  check("  a division with blocks shows a block to press", noBlock.length === 0,
    noBlock.slice(0, 2).map((s) => `${s.word}: ${s.blocks} blocks, none pressable`).join("; ") || "all showing");
  const sliced = seen.filter((s) => s.sliced > 0);
  check("  no band is cut through a pill", sliced.length === 0,
    sliced.slice(0, 2).map((s) => `${s.word}: ${s.sliced} half-shown`).join("; ") || "every band stops on a row");
  // How many whole rows of divisions a window is entitled to. Three where there
  // is room, fewer on a short one — the point is that the band is a share of the
  // card rather than a token, and that the share is a decision rather than
  // whatever was left over.
  const owed = vp.height >= 660 ? 3 : vp.height >= 480 ? 2 : 1;
  const divided = seen.filter((s) => s.divisions > 3);
  // either all of them, or the whole share the window owes — a band showing
  // four divisions on one row is showing four divisions, not a token
  const thin = divided.filter((s) =>
    s.divRows < Math.min(s.constrained ? 1 : owed, s.divRowsAll));
  check("  a form with many divisions shows its share of them, not a token row",
    thin.length === 0,
    thin.length ? thin.slice(0, 2).map((s) => `${s.word}: ${s.divisions} divisions over ${s.divRows} rows, owed ${owed}`).join("; ")
      : divided.length ? `${divided[0].divisions} divisions over ${divided[0].divRows} whole rows, ${owed} owed here`
                       : "no form here divides more than three ways");
  check("  every card says what is standing under the word", noNow.length === 0,
    noNow.slice(0, 2).map((s) => s.word).join(", ") || "all saying it");
  check("  every card shows the record and its source", noD.length === 0 && noM.length === 0,
    [...noD, ...noM].slice(0, 2).map((s) => s.word).join(", ") || "all showing");
  check("  no card spills off its own edges", spill.length === 0,
    spill.slice(0, 2).map((s) => `${s.word} by ${s.overflow}px`).join(", ") || "none");
  check("  a long band scrolls inside itself rather than taking the card",
    // (or stands whole, where the card has the room: the readings take what the card under them leaves empty, 23
    // December 2026, and take none of it: its record and its source are in view and nothing spills)
    !fattest.readBand || fattest.readBand.all > fattest.readBand.h || (fattest.mIn && fattest.dStarts && fattest.overflow <= 1 && fattest.cardIn),
    `${fattest.word}: ${fattest.readings} readings, ${fattest.readBand?.all}px of pills in a ${fattest.readBand?.h}px band, ${fattest.pressable} pressable at once`);
  // ---- the shape the corpus has not reached yet -----------------------
  //
  // Eight divisions is what 1 Kings happens to carry. The structure is not
  // bounded at eight, and a band that holds today because the number is small
  // is a band that has not been tested. So: two hundred divisions and two
  // hundred blocks, cloned onto a real card, and the readings must still be
  // there to press.
  if (wbDiv) {
    await wbDiv.click();
    await p.waitForSelector("#hud .r-pills button", { timeout: 20000 });
    await p.waitForTimeout(150);
    // A maqaf run's card offers its whole forms as divisions — as written,
    // joined, the folds — and a form no source publishes is offered and says
    // so, with no reading under it and no record: that is the card telling
    // the truth, not a band that lost its pills. The stress stands on a
    // division that HAS readings, so the many-part one is tried first and
    // the others in their order until one answers.
    const stood = await p.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const bs = [...document.querySelectorAll("#hud .b-cut .s-pills button")];
      const many = bs.find((x) => (x.textContent.match(/\+/g) || []).length >= 2) || bs[1];
      const opened = bs.find((x) => x.getAttribute("aria-pressed") === "true") || null;
      const order = many ? [many, ...bs.filter((x) => x !== many)] : bs;
      for (const d of order) {
        d.click(); await wait(400);
        if (document.querySelector("#hud .r-pills button")) return d.textContent.trim();
      }
      if (opened) { opened.click(); await wait(400); }
      return null;
    });
    if (!stood) console.log("        no division of this card carries a reading — stressing the card as it opened");
    const stressed = await p.evaluate(() => {
      const h = document.getElementById("hud");
      for (const q of [".b-cut .s-pills", ".b-cell .s-pills"]) {
        const row = h.querySelector(q); if (!row) continue;
        const proto = row.querySelector("button"); if (!proto) continue;
        while (row.querySelectorAll("button").length < 200) {
          const c = proto.cloneNode(true); c.setAttribute("aria-pressed", "false"); row.append(c);
        }
      }
      // cloning pills straight into the DOM skips the render path that would
      // normally re-fit the bands, so say so the way a window resize does
      window.dispatchEvent(new Event("resize"));
      const hb = h.getBoundingClientRect();
      const press = (e) => {
        const r = e.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) return false;
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        if (x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false;
        const t = document.elementFromPoint(x, y);
        return !!t && (t === e || e.contains(t));
      };
      const inside = (e) => { if (!e) return false; const r = e.getBoundingClientRect();
        return r.top >= hb.top - 1 && r.bottom <= hb.bottom + 1; };
      const P = (q) => [...h.querySelectorAll(q)];
      // the record and its source: the place card's one card (ONE CARD PER READING, above), else the record box
      const L = h.querySelector(":scope > .place-card.one-card");
      const one = L ? [...L.querySelectorAll(".row")].find((x) => !x.hidden && x.getClientRects().length) || null : null;
      return {
        divisions: P(".b-cut .s-pills button").length, divPress: P(".b-cut .s-pills button").filter(press).length,
        blocks: P(".b-cell .s-pills button").length, blockPress: P(".b-cell .s-pills button").filter(press).length,
        readings: P(".r-pills button").length, readPress: P(".r-pills button").filter(press).length,
        m: inside(L ? one && one.querySelector(":scope > .src") : h.querySelector(".d-foot .att")),
        d: (() => { const x = L ? one && [...one.querySelectorAll(".line")].find((y) => y.getClientRects().length) : h.querySelector(".d-text"); if (!x) return false;
          const r = x.getBoundingClientRect(); return r.top >= hb.top - 1 && r.top < hb.bottom; })(),
      };
    });
    check("  with 200 divisions and 200 blocks, a reading is still there to press",
      stressed.readPress > 0,
      `${stressed.readPress} of ${stressed.readings} readings, ${stressed.divPress} of ${stressed.divisions} divisions, ${stressed.blockPress} of ${stressed.blocks} blocks`);
    check("  and the record and its source are still in view",
      stressed.d && stressed.m, `record ${stressed.d}, source ${stressed.m}`);
    await p.keyboard.press("Escape");
  }
  // ---- the card carries no commentary at all --------------------------
  //
  // It used to. A commentary attached at a word was appended to the card as a
  // sibling of the bands, and a word carrying a full Rashi — every word of
  // Genesis 1:1 — flattened the readings region to nothing and its pills
  // rendered behind the record. Commentary is the section's other text and now
  // opens in the section, in the line, at the words it covers. Nothing about a
  // commentary belongs in the box that holds the readings and the record.
  {
    await wbs[1].click();
    await p.waitForSelector("#hud .r-pills button", { timeout: 20000 });
    await p.waitForTimeout(200);
    const onCard = await p.evaluate(() => {
      const h = document.getElementById("hud");
      return { band: h.querySelectorAll(".c-band").length,
        pills: h.querySelectorAll(".c-pills").length,
        card: h.querySelectorAll(".c-card").length,
        kinds: [...h.children].map((e) => e.className || e.tagName).join(", ") };
    });
    check("  the card holds the readings and the record, and no commentary",
      onCard.band === 0 && onCard.pills === 0 && onCard.card === 0, onCard.kinds);
    await p.keyboard.press("Escape");
  }
  // ---- the record stands under the deepest path -----------------------
  //
  // Division, then block, then a route: the path with the most pills on the
  // card, and the one that lost the record on a real phone — the bands
  // demanded everything, the record lent itself down past a line, and the
  // source stood on nothing. Whatever the bands take, at least two lines of
  // the record stay visible above its source, and the whole record stays
  // reachable by the slot's own scroll.
  if (wbDiv) {
    await wbDiv.click();
    await p.waitForSelector("#hud .s-pills button", { timeout: 20000 });
    await p.waitForTimeout(250);
    await p.evaluate(() => {
      const pills = [...document.querySelectorAll("#hud .s-pills button")];
      (pills.find((x) => x.textContent.includes("+")) || pills[pills.length - 1]).click();
    });
    await p.waitForTimeout(400);
    await p.evaluate(() => {
      const blocks = [...document.querySelectorAll("#hud [class*=blk] button")];
      if (blocks.length) blocks[blocks.length - 1].click();
    });
    await p.waitForTimeout(800);
    const r = await p.evaluate(() => {
      // the place card's one card stands in the listing, which is its slot; its line of readings the record, its
      // head the source (ONE CARD PER READING, above); else the record box
      const L = document.querySelector("#hud > .place-card.one-card");
      const one = L ? [...L.querySelectorAll(".row")].find((x) => !x.hidden && x.getClientRects().length) || null : null;
      const slot = L || document.querySelector("#hud .d-slot");
      const body = L ? one : document.querySelector("#hud .d-card .d-body");
      const foot = L ? one && one.querySelector(":scope > .src") : document.querySelector("#hud .d-card .d-foot");
      if (!slot || !body || !foot) return null;
      const sr = slot.getBoundingClientRect(), br = body.getBoundingClientRect(), fr = foot.getBoundingClientRect();
      const line = parseFloat(getComputedStyle((L ? body.querySelector(".line") : document.querySelector("#hud .d-text")) || body).lineHeight) || 26;
      // the one card's source stands over its record (its head), the record box's under it (its foot)
      const visible = L ? Math.max(0, Math.min(br.bottom, sr.bottom) - Math.max(fr.bottom, sr.top)) : Math.max(0, Math.min(br.bottom, fr.top) - Math.max(br.top, sr.top));
      // a record one line long standing whole IS the law satisfied — the
      // demand is two lines or the whole record, whichever is less; a window
      // squashed flat affords one line at rest, with the rest a scroll away
      const afford = innerHeight >= 660 ? 2 : 1;
      const owed = Math.min(Math.round(line * afford), body.scrollHeight) - 2;
      return { visible: Math.round(visible), owed, line: Math.round(line),
        reachable: slot.scrollHeight >= body.scrollHeight,
        footInView: fr.bottom <= sr.bottom + 1 && fr.top >= sr.top - 1,
        hasText: (body.textContent || "").trim().length > 0 };
    });
    check(`  under division and block, the record still stands above its source (${vp.name})`,
      !!r && r.hasText && r.visible >= r.owed,
      r ? `${r.visible}px visible, ${r.owed}px owed` : "no record on the card at all");
    check("  and the whole record is reachable, its source in view",
      !!r && r.reachable && r.footInView,
      r ? `scrollable ${r.reachable} · foot in view ${r.footInView}` : "nothing to reach");
    await p.keyboard.press("Escape");
  }
  sizes += 1;
  await p.close();
}
check("four window sizes were judged, at rest and with the pieces asked for", sizes === 2 * VIEWPORTS.length && VIEWPORTS.length === 4, `${sizes} of 8`);
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
