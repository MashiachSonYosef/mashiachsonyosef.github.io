#!/usr/bin/env node
// RUN: page
// GUARDS: conveniences-at-rest-rule-v2-where-the-reader-was-the-numbers-the-way-back-and-the-shelving-are-read-at-rest
// LEDGER: -
// no frame letter. A check reads the page and judges it; it is not the
// ledger for one.
//
// WHAT IS KEPT FOR THE READER'S EASE IS READ AT REST AGAIN (the owner, 10
// December 2026: «can we add caching back in?», and 11 December, of which:
// «conveniences only»). Since 29 November the page at rest read nothing a
// device kept («we want our real website to be served accurately right now
// then add slowly»). Four things kept for the reader's ease come back: where
// the reader was in each book, the card numbering, the way back from a
// dictionary's page and the strip's shelving. None of them changes what a
// line or a card reads. A kept choice that does stays read under ?rail=all
// alone. The English reader was a fifth for a day: the owner, 12 December, of
// the lines of a word, «default to hebrew english each time you open the
// website so no cache because i dont want people stuck on a stupid UI».
//
//   K1  a fresh visit: the Hebrew reader, the numbers off, the book open at
//       its first verse, no way back offered, the strip shelved by century
//   K2  with the four kept on the device, a visit at rest opens with the
//       numbers on, the book at the verse kept for it, the way back offered
//       under its label, the strip shelved as kept
//   K3  a kept choice that is not one of the four is not read at rest: a
//       source kept switched off stands on at rest, and is off under ?rail=all;
//       the English reader kept, the page opens in the Hebrew reader at rest,
//       and in the English reader under ?rail=all
//   K4  no page errors
//
// The book is the first served zone and the kept verse a section found on
// its page, never named here (check-scope-derived S1); the source is the
// first the route store's index names.
//
// Usage: node tools/check-conveniences-at-rest-v1.mjs [url]
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
import { defaultZoneUrl, zoneIdOf } from "./zones-on-disk-v1.mjs";

let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const URL0 = defaultZoneUrl(/^https?:/u.test(process.argv[2] || "") ? process.argv[2] : "");
const BASE = URL0.split("?")[0];
const BOOK = zoneIdOf(URL0);
const errors = [];

const pw = await loadPlaywright();
const b = await pw.chromium.launch(launchOptions());
// a visit with these kept on the device, written once before the page first loads
const visit = async (kept, query = "") => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } });
  await ctx.addInitScript((k) => { try { if (!sessionStorage.getItem("check")) { localStorage.clear(); for (const [a, v] of Object.entries(k)) localStorage.setItem(a, v); sessionStorage.setItem("check", "1"); } } catch { /* a device that remembers nothing still reads */ } }, kept);
  const p = await ctx.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(`${BASE}?b=${BOOK}${query}`, { waitUntil: "networkidle" });
  await p.waitForSelector("section.seg .he-text .wb", { timeout: 60000 });
  await p.waitForTimeout(1500);
  const said = await p.evaluate(() => {
    const top = [...document.querySelectorAll("section.seg")].find((s) => s.getBoundingClientRect().bottom > 80);
    const secs = [...document.querySelectorAll("section.seg")].map((s) => (s.__sec ? String(s.__sec.label) : ""));
    return { en: document.body.classList.contains("en"), nums: (document.getElementById("numsPill") || { getAttribute: () => null }).getAttribute("aria-pressed") === "true",
      top: top && top.__sec ? String(top.__sec.label) : "", first: secs.find(Boolean) || "", later: secs.filter(Boolean)[Math.min(9, secs.filter(Boolean).length - 1)] || "",
      back: ((document.getElementById("dictBack") || {}).textContent || "").trim(), shelve: window.__shelveBy || "", off: Array.isArray(window.__sourcesOff) ? [...window.__sourcesOff] : null };
  });
  await ctx.close();
  return said;
};

// K1
const fresh = await visit({});
check("K1  a fresh visit: the Hebrew reader, the numbers off, the book at its first verse, no way back, the strip shelved by century",
  !fresh.en && !fresh.nums && !!fresh.first && fresh.top === fresh.first && !fresh.back && fresh.shelve === "century",
  `reader ${fresh.en ? "English" : "Hebrew"} · numbers ${fresh.nums ? "on" : "off"} · at ${fresh.top} (first ${fresh.first}) · way back ${fresh.back ? `«${fresh.back}»` : "none"} · shelved by ${fresh.shelve}`);

// K2
const label = `the verse kept for ${BOOK}`;
const at = fresh.later;
const eased = await visit({
  "fh.nums": "on", [`fh.at.${BOOK}`]: at,
  "fh.dict.back": JSON.stringify({ href: `${BASE}?b=${BOOK}#${fresh.first}`, label }),
  "fh.sources.shelve": "language",
});
check("K2  the four kept, a visit at rest opens with the numbers on, the book at its kept verse, the way back offered, the strip shelved as kept",
  !!at && at !== fresh.first && eased.nums && eased.top === at && eased.back === `Back to ${label}` && eased.shelve === "language",
  `numbers ${eased.nums ? "on" : "off"} · at ${eased.top} (kept ${at}) · way back ${eased.back ? `«${eased.back}»` : "none"} · shelved by ${eased.shelve}`);

// K3
const ROOT = BASE.replace(/zone\.html$/u, "");
const msrc = await (async () => { try { return (await (await fetch(`${ROOT}data/route-store/index.json`)).json()).m_sources || {}; } catch { return {}; } })();
const source = Object.values(msrc).map((v) => v && v.key).find((k) => typeof k === "string" && k && !(fresh.off || []).includes(k)) || "";
const kept = { "fh.sources.off": JSON.stringify([source]), "fh.mode": "en" };
const atRest = await visit(kept);
const onRail = await visit(kept, "&rail=all");
check("K3  a source kept switched off, and the English reader kept, are not read at rest, and are under ?rail=all",
  !!source && Array.isArray(atRest.off) && !atRest.off.includes(source) && Array.isArray(onRail.off) && onRail.off.includes(source) && !atRest.en && onRail.en,
  source ? `${source}: at rest ${atRest.off && atRest.off.includes(source) ? "off" : "on"} · under ?rail=all ${onRail.off && onRail.off.includes(source) ? "off" : "on"} · the reader at rest ${atRest.en ? "English" : "Hebrew"}, under ?rail=all ${onRail.en ? "English" : "Hebrew"}` : "the route store's index names no source");

// K4
check("K4  no page errors", errors.length === 0, errors.length ? errors[0].slice(0, 160) : `${BOOK}, five visits`);

await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
