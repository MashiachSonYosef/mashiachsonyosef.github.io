#!/usr/bin/env node
// RUN: page
// The exporter obeys the licence, the commentary lands where it opens.
// GUARDS: export-rule-v2-numbered-citation-per-reading-hebrew-on-the-work
//
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";

// The book fills in as it is read: a section arrives as its number and a
// reserved height, and builds when it comes within reach. A claim about every
// section is therefore a claim about a book somebody has read through, so this
// reads it through first — going to whatever is still waiting until nothing is.
const readThrough = async (p) => {
  // With a budget: on a 1,179-section zone an unbudgeted read-through ran
  // past the suite's timeout and the check died here, reporting nothing
  // while reading as red. What arrives within twenty seconds is what the
  // laws below are asked of, and the check says how much that was.
  return p.evaluate(async () => {
    let guard = 0; const t0 = Date.now();
    while (guard < 5000 && Date.now() - t0 < 20000) {
      const next = document.querySelector("section.seg.seg-wait");
      if (!next) break;
      next.scrollIntoView({ block: "center" });
      await new Promise((r) => setTimeout(r, 8));
      guard += 1;
    }
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 80));
    const all = document.querySelectorAll("section.seg").length;
    return { all, arrived: all - document.querySelectorAll("section.seg.seg-wait").length };
  });
};
const { chromium } = pw;
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad++; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const URL = defaultZoneUrl();
const b = await chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 }, acceptDownloads: true });
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad++; });
await p.goto(URL, { waitUntil: "networkidle" });
// the export is one button in the section's pill row that drops a menu (the
// owner, 2026-10-30); the menu of the first section is opened for the shape
await p.waitForSelector("section.seg .xp-open");
await p.click("section.seg .xp-open");
await p.waitForSelector("section.seg .xp-menu .xp-row .xp");
const arrived = await readThrough(p);
if (arrived.arrived < arrived.all)
  console.log(`  ..  ${arrived.arrived} of ${arrived.all} sections arrived within the read-through's budget; the per-section law is asked of those`);

// ---- shape ----
const shape = await p.evaluate(() => {
  const t = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");
  const s = document.querySelector("section.seg");
  const btn = s.querySelector(".xp-open");
  const segRow = s.querySelector(".seg-row");
  const rows = [...s.querySelectorAll(".xp-menu .xp-row")];
  const row = rows[0] || null;
  const r = (el) => (el ? el.getBoundingClientRect() : null);
  const b = r(btn), g = r(segRow);
  return {
    perSection: document.querySelectorAll("section.seg .seg-row .xp-open").length,
    sections: document.querySelectorAll("section.seg").length,
    built: document.querySelectorAll("section.seg:not(.seg-wait)").length,
    buttons: row ? row.querySelectorAll(".xp").length : 0,
    labels: row ? [...row.querySelectorAll(".xp")].map(t) : [],
    inPillRow: !!(btn && segRow && segRow.contains(btn)),
    noLineOfItsOwn: !!(b && g && b.top >= g.top - 1 && b.bottom <= g.bottom + 1),
    rows: rows.length,
    rowLabels: rows.map((x) => t(x.querySelector(".xp-lab"))),
    lastIsWork: rows.length ? /^the whole of /u.test(t(rows[rows.length - 1].querySelector(".xp-lab"))) : false,
    workButtons: rows.length ? rows[rows.length - 1].querySelectorAll(".xp").length : 0,
    firstIsSection: rows.length ? /^this /u.test(t(rows[0].querySelector(".xp-lab"))) : false,
  };
});
// every section carries the button from the start (it is in the pill row,
// which is built with the number); the menu is asked of the first section
check("every section carries the export button in its pill row", shape.perSection === shape.sections && shape.sections > 0,
  `${shape.perSection} of ${shape.sections}`);
check("three kinds per section", shape.buttons === 3, shape.labels.join(" | "));
check("the button sits in the section's pill row and takes no line of its own", shape.inPillRow && shape.noLineOfItsOwn);
check("the menu's first row is this section's, its last the whole work's with three kinds", shape.firstIsSection && shape.lastIsWork && shape.workButtons === 3,
  `${shape.rows} rows: ${shape.rowLabels.join(" | ")}`);
check("the chapter's row stands between where the work has chapters", shape.rows === 3 || shape.rows === 2, `${shape.rows} rows`);

// ---- arms before it fires ----
const btn = await p.$("section.seg .xp-row .xp:nth-of-type(3)");
await btn.click();
await p.waitForFunction(() => /Press again/.test(document.querySelector("section.seg .xp-note")?.textContent || ""), { timeout: 25000 });
const armed = await p.evaluate(() => {
  const s = document.querySelector("section.seg");
  return {
    note: s.querySelector(".xp-note").textContent.trim(),
    label: [...s.querySelectorAll(".xp")].map((x) => x.textContent.trim()),
    armedCount: s.querySelectorAll(".xp.armed").length,
  };
});
check("the first press arms and says what would leave", /Press again to save/.test(armed.note), armed.note.slice(0, 110));
check("it names the sources and the obligations", /source/.test(armed.note), "");
check("the armed control says save", armed.label.includes("save") && armed.armedCount === 1);

// ---- the second press writes, and the file obeys the licence ----
const [dl] = await Promise.all([
  p.waitForEvent("download", { timeout: 25000 }),
  p.click("section.seg .xp-row .xp.armed"),
]);
const path = await dl.path();
const text = (await import("node:fs")).readFileSync(path, "utf8");
check("a file is written", text.length > 0, `${dl.suggestedFilename()} · ${text.length} bytes`);
// THE FILE CARRIES NO BOOKKEEPING OF OURS (30 November 2026; the owner: «lots of added words», and the export
// audit of that day: «Work receipt: B-MAM-RESTORE-V5 / N-POSITIONAL-PROTOTYPE», «Store: route-store-rule-v3-…»,
// «Reading: provider-declaration-rule-v1-…», each printed twice or three times). These three laws asked for the work
// receipt, the store's version and the reading rule in the file; they are this site's bookkeeping, held in its own
// records and receipts, and a reader of the file has no use for them. The laws now ask that none is printed.
check("it carries no work receipt: a receipt is this site's bookkeeping, not the file's", !/Work receipt:|^\s*receipt: /mu.test(text));
check("it carries no store id", !/Store: |route-store-rule/u.test(text));
check("it names no rule id", !/[a-z]-rule-v\d+-[a-z]/u.test(text), (text.match(/\S*-rule-v\d+-\S*/u) || ["none"])[0].slice(0, 80));
check("it carries a Sources block", /## Sources/.test(text));
// (since 30 November 2026 a license is named as a human reads it, «CC BY 4.0», never as the record's token,
// «cc_by_4_0»: the owner's ruling 9; an entry still names its license before anything else)
check("every source entry is numbered and names its licence, as a human reads it", (() => {
  const lines = text.split("\n").filter((l) => /^- \[(H|\d+)\] /.test(l));
  return lines.length > 0 && lines.every((l) =>
    (/^- \[H\] (CC|LIC|Public|PUBLIC|NOT|[A-Z])/.test(l) || /^- \[\d+\] [A-Z][^—]* — /.test(l)) &&
    !/^- \[(H|\d+)\] [a-z0-9_]+ —/.test(l) && !/ALLOW_WITH_|\bcc_by/u.test(l));
})(), text.split("\n").filter((l) => /^- \[/.test(l)).slice(0, 1).join(""));

// ---- the licence gate itself ----
// asked of the page's own gate, never of a copy written here: a copy passes
// whatever the page does
const gates = await p.evaluate(() => {
  const f = window.__exportPosture;
  if (typeof f !== "function") return null;
  const out = {};
  for (const k of ["cc_by_nd_4_0", "cc_by_nc_nd_4_0", "", "cc_by_sa_4_0", "public_domain"]) out[k || "(none)"] = f(k).ok;
  return out;
});
check("the page exposes its own export gate", !!gates);
check("NoDerivatives is refused", !!gates && gates.cc_by_nd_4_0 === false && gates.cc_by_nc_nd_4_0 === false);
check("no posture at all is refused", !!gates && gates["(none)"] === false);
check("share-alike and public domain are allowed", !!gates && gates.cc_by_sa_4_0 === true && gates.public_domain === true);

// ---- Hebrew export does not depend on a reading's licence ----
await p.evaluate(() => { document.querySelectorAll(".xp.armed").forEach((x) => x.click()); });
await p.waitForTimeout(200);
const heBtn = await p.$("section.seg .xp-row .xp:nth-of-type(1)");
await heBtn.click();
await p.waitForFunction(() => /Press again/.test(document.querySelector("section.seg .xp-note")?.textContent || ""), { timeout: 25000 });
const heNote = await p.evaluate(() => document.querySelector("section.seg .xp-note").textContent.trim());
// The Hebrew rides on the work's own LICENCE, not its receipt. A receipt says
// which rows were served; it says nothing about what may be done with them,
// and an earlier build printed it in the licence's place.
//
// Which licence is asked of the zone, never typed here. This line used to read
//
//   /CC-BY-NC/.test(heNote) && /Noncommercial/.test(heNote)
//
// which is one work's licence hard-wired into a check. It went red the day the
// two works served were public domain — not because the export was wrong but
// because the check named a licence. Worse than the false red: a page printing
// CC-BY-NC over a work that is not CC-BY-NC would have passed it, because the
// assertion was about a string and not about this work.
const zoneFamily = await p.evaluate(() => {
  const per = ((window.__zone || {}).emitted_from || {}).license_receipts || {};
  const m = String(per.per_occurrence || "").match(/rows:\s*([^·]+)·/u);
  return m ? m[1].trim() : "";
});
check("  the zone records a licence family at all", !!zoneFamily && !/NOT[_ ]ESTABLISHED/iu.test(zoneFamily),
  zoneFamily || "the zone's receipts name no family — nothing may be exported off a licence nobody recorded");
// (as a human reads it since 30 November 2026: the family the zone records, «CC-BY-SA», is named «CC BY-SA …»,
// the version the declarations pin beside it)
const familyRead = zoneFamily.replace(/^CC-/u, "CC ");
check("the Hebrew export names the work's own licence before anything is written",
  !!zoneFamily && heNote.includes(familyRead), `${familyRead || "no family"} · ${heNote.slice(0, 90)}`);

// ---- the commentary lands where it opens ----
await p.evaluate(() => { document.querySelectorAll(".xp.armed").forEach((x) => x.click()); });
await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 3));
await p.waitForTimeout(200);
const land = await p.evaluate(async () => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const secs = [...document.querySelectorAll("section.seg")];
  // whichever section is in view and carries a commentary line; if the page has
  // scrolled somewhere without one, take the next one and bring it into view
  let target = secs.find((s) => s.querySelector(".c-bar") &&
    s.getBoundingClientRect().top > 40 && s.getBoundingClientRect().top < 500);
  if (!target) {
    target = secs.find((s) => s.querySelector(".c-bar") && s.getBoundingClientRect().top > 40) ||
             secs.find((s) => s.querySelector(".c-bar"));
    // No work served today carries a commentary bar. This threw here — an
    // uncaught TypeError on an undefined section — which aborted the run
    // after the licence assertions had passed and before the process could
    // report them. A check that cannot find its subject says so.
    if (!target) return null;
    target.scrollIntoView({ block: "center" });
    await wait(200);
  }
  const bar = target.querySelector(".c-bar");
  const before = target.getBoundingClientRect().top;
  bar.click(); await wait(250);
  const afterOpen = target.getBoundingClientRect().top;
  bar.click(); await wait(250);
  const afterClose = target.getBoundingClientRect().top;
  return { before, afterOpen, afterClose };
});
if (!land) {
  console.log("  --    opening a commentary does not move its section  ·  not asked: no section on this page carries a commentary bar");
  console.log("  --    closing it does not move it either  ·  not asked, same reason");
} else {
  check("opening a commentary does not move its section",
    Math.abs(land.afterOpen - land.before) <= 2, `${Math.round(land.before)} → ${Math.round(land.afterOpen)}`);
  check("closing it does not move it either",
    Math.abs(land.afterClose - land.before) <= 2, `${Math.round(land.before)} → ${Math.round(land.afterClose)}`);
}

await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
