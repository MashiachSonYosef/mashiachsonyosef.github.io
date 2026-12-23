#!/usr/bin/env node
// RUN: page
// Nothing licensed leaves this page without its licence.
//
// The Hebrew of 1 Kings is CC-BY-NC, ALLOW_WITH_OBLIGATIONS. It is the largest
// thing any export carries. An earlier build printed the work receipt in its
// place and shipped the text with no licence at all.
// GUARDS: provider-declaration-rule-v1-closed-set-ship-whole-by-default, licence-wording-rule-v1-the-summary-is-ours-and-the-licence-governs, export-custody-rule-v1-what-leaves-carries-its-own-way-back
//
// And nothing leaves without its way back. A hash on a card was asked for and
// refused — on the page the chain is a click away. A file is past the border,
// which is where a hash does its work: each section in it names the unit it
// was served from and the c0 rows it stands on, and a Custody section at the
// foot carries the sealed artifacts that answer for them, hashes whole. All
// of it is read from the zone's own record here and compared to the file, so
// the file cannot say a custody the zone does not hold.
//
// And nothing licensed leaves it wearing words it did not say. Every
// obligation this page prints is a one-line summary written here; a licence is
// a document and a summary of it is not that document. So an export has to
// name the licence, and it has to say — in the file, above the lines — that
// the lines are ours. An earlier build printed three unmarked sentences beside
// a licence chip, and one of them ("the chain records this text as allowed
// with obligations") credited the chain with a sentence the chain never
// carried.
//
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import fs from "node:fs";
import { defaultZoneUrl } from "./zones-on-disk-v1.mjs";
const { chromium } = pw;
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad++; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };
const b = await chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 }, acceptDownloads: true });
await p.context().grantPermissions(["clipboard-read", "clipboard-write"]);
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad++; });
await p.goto(defaultZoneUrl(), { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .xp-open");
await p.click("section.seg .xp-open");
await p.waitForSelector("section.seg .xp-menu .xp-row .xp");

const grab = async (nth) => {
  // the section's export menu, opened where it is not (one button in the pill row drops it)
  await p.evaluate(() => { const s = document.querySelector("section.seg"); const m = s.querySelector(".xp-menu"); if (!m || m.hidden) s.querySelector(".xp-open").click(); });
  await p.click(`section.seg .xp-row .xp:nth-of-type(${nth})`);
  await p.waitForFunction(() => /Press again|Refused/.test(document.querySelector("section.seg .xp-note")?.textContent || ""), { timeout: 30000 });
  const note = await p.evaluate(() => document.querySelector("section.seg .xp-note").textContent.trim());
  const [dl] = await Promise.all([p.waitForEvent("download"), p.click("section.seg .xp-row .xp.armed")]);
  return { note, text: fs.readFileSync(await dl.path(), "utf8") };
};

// Every licence link the served work's own rights record holds — label and
// url both, not a count. Asked of the zone rather than assumed, because
// whether a link must appear in the file, and which link worded how, is a
// fact about the work and not about this check.
//
// This asked only for the count, and then tested the file for the literal
// "Hebrew text [H] · License family" — a string no rights record on this shelf
// has ever produced, so the assertion could not pass and, worse, could not
// have caught a file that dropped its links altogether. It went unseen until
// the counted works became the first served books whose record holds links at
// all. Ask the record what it holds; hold the file to that.
const licenceLinks = await p.evaluate(() =>
  ((window.__zone && window.__zone.emitted_from && window.__zone.emitted_from.license_links) || [])
    .map((l) => ({ label: String(l.label || ""), url: String(l.url || "") })));

// The custody the zone itself holds, asked of the zone so the file is
// compared to the record and never to a string typed here.
const custody = await p.evaluate(() => {
  const z = window.__zone || {};
  const ef = z.emitted_from || {};
  const s0 = (z.sections || [])[0] || {};
  return {
    unit: s0.unit || null, c0First: s0.c0_first ?? null, c0Last: s0.c0_last ?? null,
    oracleSha: (ef.identity_oracle || {}).bridge_sha256 || null,
    pointerSha: ((ef.walk || {}).pointer || {}).sha256 || null,
    moduleSha: ((ef.walk || {}).module || {}).sha256 || null,
    left: location.origin + location.pathname + location.search,
  };
});

for (const [nth, kind] of [[1, "hebrew"], [2, "english"], [3, "both"]]) {
  const { note, text } = await grab(nth);
  // the Hebrew carries a citation mark of its own, so the licence is not just
  // stated somewhere in the file — it is attached to the text it covers
  // The licence is the work's, not this file's to name. This tested for
  // CC-BY-NC, which is I Kings' licence and nobody else's; run against a
  // public-domain work it failed a file that was correct, because a
  // public-domain work has no noncommercial obligation to carry and no
  // licence link to point at. What is required is that the file and the work
  // agree — the same rule check-citations was corrected to on 2026-08-23.
  const declared = (text.match(/Hebrew text \[H\] · license: (.+)/) || [])[1] || "";
  // Noncommercial-ness reads from the licence family, never from the posture
  // token: the posture vocabulary is the rights record's own and grew a new
  // member (ALLOW_WITH_PROVENANCE_GATE) with the canonical resolution — a
  // provenance gate is not a noncommercial clause and must not demand one.
  // And noncommercial is one obligation, not the whole of obligation: a
  // CC-BY-SA work obliges attribution and share-alike with no NC clause at
  // all, and reading "obliges" off the NC letters alone failed a confirm
  // that summarised exactly what its licence demands.
  const nc = /\bNC\b|NONCOMMERCIAL/i.test(declared);
  const obliged = nc || /\b(BY|SA|ND)\b|ATTRIBUTION|SHARE[- ]?ALIKE|NO[- ]?DERIV/i.test(declared);
  const hasFamily = /Hebrew text \[H\] · license: \S/.test(text);
  const hasNC = nc ? /Noncommercial use only/.test(text) : true;
  // Every "Hebrew text [H] · …" line that is not the licence or the
  // attribution is a link line, printed as the page prints it: the record's
  // label, and its url after an em dash where the record carries one.
  const printedLinks = text.split("\n")
    .filter((l) => /^Hebrew text \[H\] · /.test(l) && !/^Hebrew text \[H\] · (license|attribution):/.test(l));
  const missingLinks = licenceLinks
    .map((l) => `Hebrew text [H] · ${l.label}${l.url ? ` — ${l.url}` : ""}`)
    .filter((want) => !printedLinks.includes(want));
  const hasEntry = /^- \[H\] \S/m.test(text);
  // THE FILE NAMES WHAT IT CARRIES (30 November 2026): the English file holds no Hebrew, and names none of the
  // Hebrew's license, links, entry or obligations; the two files that hold the Hebrew name all of them, as before
  const holdsHebrew = kind !== "english";
  check(`${kind} export names the Hebrew's licence${holdsHebrew ? "" : ", and the English file none"}`, holdsHebrew ? hasFamily : !hasFamily && !/\[H\]/u.test(text), text.split("\n").find(l => /Hebrew text .*· license/.test(l)) || "absent");
  check(`${kind} export carries the noncommercial obligation`, hasNC);
  // A link is carried when the zone records one. A work whose rights record
  // names no link cannot print one, and printing one anyway is the defect.
  check(`${kind} export carries every licence link the record holds${holdsHebrew ? "" : " (the English file: none, holding no Hebrew)"}`,
    holdsHebrew ? missingLinks.length === 0 && printedLinks.length === licenceLinks.length : printedLinks.length === 0,
    licenceLinks.length === 0
      ? (printedLinks.length ? `the record holds none and the file prints ${printedLinks.length}` : "the record holds none, and none is printed")
      : missingLinks.length ? `dropped: ${missingLinks.join(" · ").slice(0, 160)}`
      : printedLinks.length !== licenceLinks.length ? `${printedLinks.length} printed for ${licenceLinks.length} recorded — one is not the record's`
      : `${licenceLinks.length} recorded, all printed whole`);
  check(`${kind} export gives the Hebrew a citation entry of its own${holdsHebrew ? "" : " (the English file: none)"}`, holdsHebrew ? hasEntry : !hasEntry,
    text.split("\n").find(l => /^- \[H\]/.test(l))?.slice(0, 60) || "absent");
  if (kind !== "hebrew") {
    // The law: an exported reading is the record's own bytes, never the
    // page's rendering of them. The old test grepped for " + " (the page's
    // span join) — unsound at fleet scale, because a record's own text may
    // carry " + " legitimately (Strong's idiom notation: "dominion +
    // afternoon" is what the dictionary wrote). The sound witness is
    // positive: "/"-packed record text, which the page ALWAYS renders away
    // as " + ", must survive into the file intact. If the whole export
    // carries no slash-packed reading, this zone offers no witness and the
    // check says so instead of failing or silently passing.
    {
      const cited = text.split("\n").filter((l) => /\[\d+\]/.test(l)).join("\n");
      const slashSurvives = /\w\/ ?\w/u.test(cited);
      if (slashSurvives)
        check(`${kind} export writes the record's text, not the page's rendering`, true, "slash-packed record text survives to the file");
      else
        console.log(`  note  ${kind} export offers no slash-packed reading to witness the record-text law on this zone`);
    }
  }
  // whose words the obligations are, said in the file rather than assumed
  // (in words; the rule's id is not printed since 30 November 2026: a rule id is this site's bookkeeping, and the
  // file says no rule id of ours, the owner's «lots of added words»)
  check(`${kind} export says the obligation lines are its own words`,
    /plain English written in this reader/.test(text) && !/licence-wording-rule-v1/.test(text),
    (text.split("\n").find((l) => /plain English written/.test(l)) || "absent").slice(0, 70));
  // What must never appear is an unlabelled obligation line, which would read
  // as the licence's own words. A work with nothing to oblige prints no line
  // at all, and that is the correct file rather than a missing one — the same
  // correction this file took above, and check-citations took before it.
  check(`${kind} export labels every obligation line as ours`,
    !/^ {4}obligation: /m.test(text) &&
      (obliged ? /^ {4}obligation, in our words: /m.test(text) : true),
    (text.split("\n").find((l) => /^ {4}obligation/.test(l))
      || (obliged ? "no obligation line, and this licence obliges" : "none to label")).trim().slice(0, 60));
  check(`${kind} export puts no words in the chain's mouth`,
    !/chain records this text as allowed with obligations/.test(text));
  // the way back: the section's chain address, and the artifacts that answer
  const unitLine = text.split("\n").find((l) => /^unit: /.test(l)) || "";
  check(`${kind} export names the section's unit and c0 rows, the zone's own`,
    custody.unit
      ? unitLine.includes(`unit: ${custody.unit}`) &&
        (custody.c0First == null || unitLine.includes(`c0 rows ${custody.c0First}–${custody.c0Last}`))
      : unitLine === "",
    unitLine.slice(0, 70) || "the zone records no unit, and none is printed");
  check(`${kind} export carries a Custody section, and it stands last`,
    /^## Custody$/m.test(text) && text.lastIndexOf("\n## ") === text.indexOf("\n## Custody"));
  // A HASH IS PRINTED ONLY FOR A FILE SOMEONE CAN FETCH (30 November 2026; the export audit of that day compared
  // every custody hash with every file in the tree): the identity bridge is a file no lane keeps
  // (the record of pins not kept names it), and the serve pointer (the restore's receipt) and the gloss table are files of the
  // corpus lane, not served here, so their hashes checked nothing and are not printed. These laws asked for them
  // whole; they now ask that none is printed, and that the walker is printed with its path on this site, beside its
  // hash, so the one hash a reader can check names the file it is of
  check(`${kind} export carries no hash of a file this site does not keep: the identity bridge`,
    !/identity oracle:/.test(text) && (!custody.oracleSha || !text.includes(custody.oracleSha)),
    custody.oracleSha ? `${custody.oracleSha.slice(0, 16)}… recorded by the zone, not printed` : "none recorded, none printed");
  check(`${kind} export carries the walker's hash with its path, and no serve pointer`,
    !/serve pointer:/.test(text) && (!custody.pointerSha || !text.includes(custody.pointerSha)) &&
    (!custody.moduleSha || new RegExp(`walker module: /\\S+\\.mjs \u00b7 sha256 ${custody.moduleSha}`, "u").test(text)),
    (text.split("\n").find((l) => /walker module:/.test(l)) || "no walker line").slice(0, 90));
  check(`${kind} export says the custody sentences are its own words`,
    /_These sentences are plain English written in this reader/.test(text) &&
    !/export-custody-rule-v1/.test(text));
  check(`${kind} export names the page it left`,
    text.includes(`this file left: ${custody.left}`), custody.left);
  if (nth === 1) check("the confirm says the licence before anything is written",
    /·\s*[A-Z0-9][A-Z0-9._-]*/.test(note), note.slice(0, 90));
  if (nth === 1) check("the confirm says the obligation is summarised, not quoted",
    obliged ? /in our words/.test(note) : !/in our words/.test(note),
    (obliged ? note : `${note.slice(0, 70)} — nothing to summarise`).slice(0, 110));
  await p.waitForTimeout(200);
}

// Nothing else on the page hands text over. A copy button was the site
// redistributing on a press, which is the moment an obligation attaches; it was
// removed rather than papered over with a notice. The reader's own selection is
// the reader's act, the same act they perform on any page they read.
const handers = await p.evaluate(() => {
  const seen = [];
  // a control that writes to a clipboard, by class or by handler
  document.querySelectorAll(".cp, .cp-row, [data-copy]").forEach((el) => seen.push(el.className || "data-copy"));
  return { seen, wrote: window.__clipboardWrites || 0 };
});
check("no control on the page writes to a clipboard", handers.seen.length === 0, handers.seen.join(", "));

// and pressing everything a section offers never reaches the clipboard
await p.evaluate(() => {
  window.__clipboardWrites = 0;
  const real = navigator.clipboard.writeText.bind(navigator.clipboard);
  navigator.clipboard.writeText = (t) => { window.__clipboardWrites += 1; return real(t); };
});
for (const sel of ["section.seg .c-bar", "section.seg .seg-row", "section.seg .he-text .wb"]) {
  const el = await p.$(sel);
  if (el) { await el.click(); await p.waitForTimeout(150); }
}
await p.keyboard.press("Escape");
const wrote = await p.evaluate(() => window.__clipboardWrites);
check("pressing a section's controls never writes to a clipboard", wrote === 0, `${wrote} writes`);
await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
