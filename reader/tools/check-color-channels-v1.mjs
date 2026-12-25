#!/usr/bin/env node
// RUN: page
// GUARDS: color-channel-rule-v3-the-materials-are-the-ledgers-the-channels-are-the-owners-ruling-and-the-values-are-ours
//
// The page paints the channels the contract records, and this reads the
// contract to find out what they are.
//
// A channel is not a decoration: it says who is speaking. The corpus speaks in
// tola'at shani, the reading offered for one of its words speaks in tekhelet
// because a dictionary said it and not the source, and this project speaks in
// argaman. The metals carry no voice (the owner, 2026-11-15): gold is only
// ever a Masoretic mark, bronze is the frame that holds the page, and silver
// is the layer this project lays over the text. Since 2026-12-12 the line of
// every blob and of every frame round joined words is the frame's bronze, and
// silver our layering's ink alone: the card numbers, the counted figures and
// STEP's transliteration (structure.took_the_blobs).
//
// WHAT THIS CHECK STOPPED ASSERTING, AND WHY.
// Under v1 the load-bearing assertion was that structure and reader selection
// were more than 60 degrees apart on the wheel — written when one gold was
// doing both jobs and nothing looked different because you had chosen it. v2
// repeals that on the owner's ruling of 2026-09-10: gold is not a final color,
// it is the in-process one, and a selection is the most in-process thing on
// the page, so the two are deliberately one family now. Deleting the assertion
// and putting nothing in its place would have left the original fault
// unguarded, so it is replaced by the thing v2 actually claims — that a
// selection is known by BEHAVING like one. It appears under the reader's hand
// and it leaves when the hand does, and what a reader sees come to rest is
// never gold. That is asserted below by clicking a word and letting it go.
//
// In exchange the check got stricter where v2 is stricter: the three final
// channels must be mutually far apart, so a reader can always tell the corpus
// from a dictionary from us.
//
// What is checked is the channel, never the value. Exodus names gold, silver
// and bronze, tekhelet, argaman, tola'at shani and shesh over and over and
// never says what any of them looked like; the hexes are this page's and
// always were.
//
// Run: node tools/check-color-channels-v1.mjs [url]

import { readFileSync, existsSync } from "node:fs";
import { zonesWithCommentary } from "./zones-on-disk-v1.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadPlaywright, launchOptions } from "./playwright-v1.mjs";
const pw = await loadPlaywright();
import { zonesOnDisk } from "./zones-on-disk-v1.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const RECORD = join(HERE, "..", "data", "color-contract-v1.json");
let bad = 0;
const check = (n, ok, d = "") => { if (!ok) bad += 1; console.log(`${ok ? "  ok  " : "FAIL  "}${n}${d ? "  ·  " + d : ""}`); };

if (!existsSync(RECORD)) {
  console.log("SKIPPED — no color contract record is here (data/color-contract-v1.json)");
  process.exit(3);
}
const contract = JSON.parse(readFileSync(RECORD, "utf8"));
const channels = contract.channels || {};

// The record must say what it replaced and what moved. v1 gave selection to
// electric blue; v2 moved it, and a move that does not say where it came from
// is a value quietly changing its mind.
{
  check("the record names what it supersedes", typeof contract.supersedes === "string" && contract.supersedes.includes("color-channel-rule-v2"));
  check("the ruling says who decided the channels, not just what they are",
    !!(contract.who_decided_what && contract.who_decided_what.the_owner && contract.who_decided_what.the_ledger));
  check("the channel that moved off its v1 value says where it moved from",
    typeof (channels.reader_selection || {}).moved_from === "string");
  check("and so does the frame, which moved off gold on 2026-11-15",
    typeof (channels.structure || {}).moved_from === "string" && /\bgold\b/u.test(channels.structure.moved_from));
  // the fixture this all descends from still has to agree about structure,
  // which is the one channel v2 did not touch
  const LEDGER = join(HERE, "..", "data", "y-genesis-navigation-v1.js");
  if (existsSync(LEDGER)) {
    const m = readFileSync(LEDGER, "utf8").match(/"color_contract":(\{[^}]*\})/);
    if (m) {
      const old = JSON.parse(m[1]);
      // The fixture's two surfaces described the tent's dark face, which this
      // edition dropped on 2026-09-10. They cannot be carried forward against
      // a face that does not exist, and quietly dropping the comparison would
      // read as though it still passed. So the surviving half is asserted, and
      // the other half is stated as retired rather than deleted.
      if (old.structure === (channels.structure || {}).material) check("the fixture's structure role is carried forward unchanged", true, `fixture ${old.structure} vs contract ${old.structure}`);
      else check(`the fixture's structure role (${old.structure}) is stated as retired: the record says structure moved from it`,
        typeof (channels.structure || {}).moved_from === "string" && channels.structure.moved_from.includes(old.structure),
        `fixture ${old.structure} vs contract ${(channels.structure || {}).material}`);
      const retired = [old.base_surface, old.commentary_surface].filter(Boolean);
      console.log(`  --    the fixture's surfaces (${retired.join(", ")}) described the dark face, `
        + `dropped ${contract.faces.dropped_on}; there is no face left to carry them onto`);
    }
  }
}

// What each material the contract names means as a measurement. Hue is degrees
// on the wheel; lightness separates a brown from a gold and an argaman ink
// from the argaman ground, which are the same angle.
const FAMILY = {
  // the real gold, never the orange one (the owner, 2026-11-15: "i still
  // prefer the pale/real gold, not the orangey one"): #967c26, #a48829 and #d3af37 are
  // hue 46; the orange #93661a and #a06c10 were 38, and fall outside
  "gold": { hue: [42, 52], minSat: 0.25, light: [0.30, 0.85] },
  // bronze, a brown and not an orange ("bronze is distinctly not orange"):
  // #7f6044 is hue 28 at 0.30; made darker or lighter it keeps both
  "bronze": { hue: [22, 34], minSat: 0.15, maxSat: 0.40, light: [0.25, 0.55] },
  // silver, a cool gray ("silver is distinct too"): #7c8187 is hue 213 at 0.04;
  // the regular, the numbers' ink #53575b, is hue 210 at lightness 0.34, and
  // is what our layering is measured by since its lines went to bronze
  "silver": { hue: [180, 260], minSat: 0, maxSat: 0.12, light: [0.30, 0.80] },
  // (gold at its amber value was measured here while a selection was amber;
  // it has been purple since 2026-10-03 and the amber was folded away on
  // 2026-10-10, so no channel names it)
  "tola'at shani": { hue: [-15, 25], minSat: 0.20, light: [0.25, 0.75] },
  "tekhelet": { hue: [185, 235], minSat: 0.25, light: [0.30, 0.85] },
  // the field ink is argaman too, brought down to a neutral, so the box has
  // to reach the light end where the night face writes; and its dark end is
  // the owner's own purple: the swatch formalized on 2026-11-10 ("i do want
  // to formalize the correct blue, scarlet and purple chatgpt showed") is
  // #642460, lightness 0.27, a shade under the 0.30 this box began at when
  // the page's purple was a violet of its own choosing
  "argaman": { hue: [250, 320], minSat: 0.15, light: [0.25, 0.92] },
  // the grounds, which are surfaces and not channels
  "purple": { hue: [250, 320], minSat: 0.05, light: [0.01, 0.30] },
  "brown": { hue: [15, 50], minSat: 0.05, light: [0.01, 0.30] },
  "linen": { hue: [30, 60], minSat: 0.03, light: [0.82, 0.97] },
  // (parchment, the commentary's own ground, was folded into the linen on
  // 2026-10-10; the record no longer names it)
};

const rgb = (s) => {
  const p = String(s).match(/(\d+(?:\.\d+)?)/g);
  return p && p.length >= 3 ? p.slice(0, 3).map(Number) : null;
};
const hsl = ([r, g, b]) => {
  const R = r / 255, G = g / 255, B = b / 255;
  const mx = Math.max(R, G, B), mn = Math.min(R, G, B), d = mx - mn;
  const l = (mx + mn) / 2;
  const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d !== 0) {
    if (mx === R) h = 60 * (((G - B) / d) % 6);
    else if (mx === G) h = 60 * ((B - R) / d + 2);
    else h = 60 * ((R - G) / d + 4);
  }
  if (h < 0) h += 360;
  return { h, s: sat, l };
};
const inFamily = (colour, name) => {
  const c = rgb(colour); if (!c) return { ok: false, why: "unreadable" };
  const { h, s, l } = hsl(c);
  const f = FAMILY[name]; if (!f) return { ok: false, why: `no measurement declared for "${name}"` };
  const lo = f.hue[0], hi = f.hue[1];
  const hueOk = lo < 0 ? (h >= 360 + lo || h <= hi) : (h >= lo && h <= hi);
  const ok = hueOk && s >= f.minSat && (f.maxSat == null || s <= f.maxSat) && l >= f.light[0] && l <= f.light[1];
  return { ok, why: `hue ${h.toFixed(0)}° sat ${s.toFixed(2)} light ${l.toFixed(2)}` };
};
// CIE L*, because a ground has to be judged by how big a STEP it makes and a
// contrast ratio cannot say that. A ratio is built for reading text off a
// background, and it compresses hard at the dark end: the same ratio is a
// different amount of visible change on linen than it is on the tent's ground,
// which is exactly what left the two faces not matching when they were tuned
// to the same ratio. L* is perceptually even, so one number means one thing on
// both faces. About 1 unit is a just-noticeable difference.
const Lstar = (c) => {
  const lin = (v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  const y = 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  return y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y;
};
const inFamilyAsWash = (colour, name) => {
  const c = rgb(colour); if (!c) return { ok: false, why: "unreadable" };
  const { h, s, l } = hsl(c);
  const f = FAMILY[name]; if (!f) return { ok: false, why: `no measurement declared for "${name}"` };
  const lo = f.hue[0], hi = f.hue[1];
  const hueOk = lo < 0 ? (h >= 360 + lo || h <= hi) : (h >= lo && h <= hi);
  const ok = hueOk && s >= 0.12 && l >= 0.78 && l <= 0.96;
  return { ok, why: `hue ${h.toFixed(0)}° sat ${s.toFixed(2)} light ${l.toFixed(2)} (a tint: hue in the family, light 0.78–0.96)` };
};
// CIE Lab and the plain CIE76 distance, because on 2026-09-11 the washes
// stopped being a darker linen and became a colored one: a pale blue and a
// pale rose at nearly the ground's own lightness. L* alone called that step
// invisible while every eye on the page saw it at once. A step is a step in
// COLOR; lightness is one of its three axes. About 2.3 ΔE is a just-noticeable
// difference.
const Lab = (c) => {
  const lin = (v) => { const x = v / 255; return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; };
  const R = lin(c[0]), G = lin(c[1]), B = lin(c[2]);
  const X = (0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047, Y = 0.2126 * R + 0.7152 * G + 0.0722 * B, Z = (0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
};
const deltaE = (a, b) => { const p = Lab(a), q = Lab(b); return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); };
const alphaOf = (c) => { const m = String(c).match(/[\d.]+/gu); return m && m.length > 3 ? Number(m[3]) : 1; };
// shortest way round the wheel
const apartOn = (a, c) => { const d = Math.abs(hsl(a).h - hsl(c).h) % 360; return Math.min(d, 360 - d); };

// One representative of each channel, taken off the live page. A channel with
// no bearer on this zone is said to be absent, never scored as a fault.
const SAMPLE = {
  // a channel is sampled the way the record says it is borne: a wash off the
  // ground behind the glyph, an ink off the glyph itself
  text_as_written: ["section.seg .he-text .wb:not(.active):not(.chosen) .w", (channels.text_as_written || {}).borne_as === "wash" ? "backgroundColor" : "color"],
  reading_as_shown: ["section.seg .he-text .g:not(.bare)", (channels.reading_as_shown || {}).borne_as === "wash" ? "backgroundColor" : "color"],
  // the inks, kept beside the washes: every glyph is argaman now, and what
  // has to be proved is that each one still reads on the ground its own
  // channel puts behind it
  text_ink: ["section.seg .he-text .wb:not(.active):not(.chosen) .w", "color"],
  reading_ink: ["section.seg .he-text .g:not(.bare)", "color"],
  our_own_voice: ["header.top p#meta", "color"],
  structure: [".vnum", "borderColor"],
  // the marks' gold, where the page draws the marks (data-mark-ink="gold")
  masoretic_marks: ["section.seg .he-text .mg, section.seg .he-text .mg-all", "webkitTextFillColor"],
  // our layering: its ink, since 2026-12-12 (structure.took_the_blobs); the
  // verses of our own count on the shut line stand on every page at rest, the
  // card numbers and the transliteration only once the reader turns them on
  our_layering: ["#stamp .toc-n .ours, #stamp .desk .v, #stamp td.num.ours", "color"],
  // the line round a blob and the frame round joined words: the frame's metal
  tie_line: ["section.seg .he-text svg.wj-tie path.wj-line", "stroke"],
  reader_selection: [".mode-btn.on, .blob-btn.on", "color"],
};
const FINAL = Object.entries(channels).filter(([k, d]) => k !== "rule" && d && d.final).map(([k]) => k);

const BASE = (process.argv[2] || "http://127.0.0.1:8899/zone.html").split("?")[0];
const b = await pw.chromium.launch(launchOptions());
const p = await b.newPage({ viewport: { width: 412, height: 915 } });
p.on("pageerror", (e) => { console.log("PAGE ERROR:", e.message); bad += 1; });
// a work that carries a commentary, when one does, so the commentary surface
// is on the page to be read; the first work on the shelf otherwise
await p.goto(`${BASE}?b=${zonesWithCommentary()[0] || zonesOnDisk()[0]}&c=open`, { waitUntil: "networkidle" });
await p.waitForSelector("section.seg .he-text .wb");
await p.waitForTimeout(2600);
await p.waitForFunction(() => (window.__tiePending || 0) === 0, null, { timeout: 60000 }).catch(() => console.log("  note: the blobs were still drawing after 60s"));

// and whether THIS page carries one: a built chapter page of a work without
// a commentary has no commentary surface to read, whatever the shelf holds
// elsewhere, and failed its three commentary lines for want of one
const commentaryHere = zonesWithCommentary().length > 0
  && await p.evaluate(() => !!document.querySelector("section.seg .c-mark, section.seg .c-mark-slot, section.seg .c-inline, #cIndex, #cwork, .c-choose"));
if (zonesWithCommentary().length > 0 && !commentaryHere) console.log("  --  this page carries no commentary; its surface is checked on a page that does");
// ONE FACE since 2026-09-10. The loop is kept at one pass rather than
// unrolled, so that a second face costs one line here if one is ever
// wanted again, and so every message below still says which face it read.
for (const face of ["day"]) {
// The page turns its face over a 0.12s transition, and a fixed wait sampled
// the pressed button mid-turn when the machine was busy. What is judged is
// the face as painted, so the read waits until two frames 100ms apart paint
// the same colors, up to 3s.
await p.waitForFunction(() => new Promise((resolve) => {
  const paint = () => [document.body, document.querySelector(".mode-btn.on, .blob-btn.on"), document.querySelector(".vnum")]
    .map((e) => (e ? getComputedStyle(e).backgroundColor + "/" + getComputedStyle(e).color : "")).join("|");
  const a = paint();
  setTimeout(() => resolve(paint() === a), 100);
}), null, { timeout: 3000, polling: 50 }).catch(() => console.log("  note: the face did not settle within 3s; measuring as painted now"));
console.log(`— the ${face} face, as the page paints it —`);
console.log(`  channels: ${Object.entries(channels).filter(([k]) => k !== "rule").map(([k, v]) => `${k}=${v.material}`).join(" · ")}`);

const painted = await p.evaluate((sample) => {
  const cs = (sel, prop) => { const e = document.querySelector(sel); return e ? getComputedStyle(e)[prop] : null; };
  const out = {};
  for (const [k, [sel, prop]] of Object.entries(sample)) out[k] = cs(sel, prop);
  out.base_surface = cs("body", "backgroundColor");
  out.markInk = document.documentElement.dataset.markInk || "";
  out.anyTie = !!document.querySelector("section.seg .he-text svg.wj-tie path.wj-line");
  out.tieLines = [...new Set([...document.querySelectorAll("section.seg .he-text svg.wj-tie path.wj-line")].map((x) => getComputedStyle(x).stroke))];
  // a word's commentary opens in a slot, a section's in its own line; either is the surface
  const cEl = ["section.seg .c-mark-slot:not(.c-choose)", "section.seg .c-inline:not([hidden])", "#cIndex"].map((s) => document.querySelector(s)).find(Boolean);
  out.commentary_surface = cEl ? getComputedStyle(cEl).backgroundColor : null;
  out.commentary_where = cEl ? (cEl.id ? `#${cEl.id}` : `.${[...cEl.classList].join(".")}`) : null;
  out.commentary_edges = cEl ? ["Top", "Right", "Bottom", "Left"].map((s) => ({ w: parseFloat(getComputedStyle(cEl)[`border${s}Width`]) || 0, c: getComputedStyle(cEl)[`border${s}Color`], st: getComputedStyle(cEl)[`border${s}Style`] })) : [];
  return out;
}, SAMPLE);

// each channel wears the family its material names
for (const [key, decl] of Object.entries(channels)) {
  if (key === "rule") continue;
  const got = painted[key];
  if (!got && key === "masoretic_marks" && painted.markInk !== "gold") { console.log(`  --    masoretic marks: this work draws no mark in gold (data-mark-ink="${painted.markInk || ""}"), so the channel is absent here, not judged`); continue; }
  if (!got && key === "our_layering") { console.log("  --    our layering: no figure of our own count stands on this page, so the channel is absent here, not judged"); continue; }
  if (!got) { check(`  ${key.replace(/_/gu, " ")} is painted at all`, false, "nothing on this page carries it"); continue; }
  // a channel borne as a WASH is its material at a tint: the same hue, held
  // pale so the one ink reads over it. It is judged on hue and on being a
  // tint, not on the value box a glyph in that material would have to sit in
  // (2026-09-11: the washes became opaque tints, because a translucent blue
  // over warm linen composites to grey and nobody could name it)
  const r = decl.borne_as === "wash" ? inFamilyAsWash(got, decl.material) : inFamily(got, decl.material);
  check(`  ${key.replace(/_/gu, " ")} is ${decl.material}${decl.borne_as === "wash" ? ", as a tint" : ""}`, r.ok, `${got} · ${r.why}`);
}
// the blobs' and frames' lines are the frame's metal: the owner gave them to
// bronze on 2026-12-12 («the bronze frame is to simply notify per the rule of
// the license same as holding a pill»; structure.took_the_blobs), every one
// of them, not the first alone
{
  const mat = (channels.structure || {}).material || "bronze";
  if (!painted.anyTie) console.log("  --    the blobs' lines: no blob or frame is drawn on this page, so they are absent here, not judged");
  else {
    const off = painted.tieLines.filter((c) => !inFamily(c, mat).ok);
    check(`  every blob's and frame's line is ${mat}, the frame's metal`, off.length === 0,
      `${painted.tieLines.join(", ")}${off.length ? ` · not ${mat}: ${off.map((c) => `${c} (${inFamily(c, mat).why})`).join(", ")}` : ""}`);
  }
}
// the two grounds
for (const [key, name] of [["base_surface", contract.faces[face].base_surface], ["commentary_surface", contract.faces[face].commentary_surface]]) {
  const got = painted[key];
  if (!got) {
    if (!commentaryHere && key === "commentary_surface") { console.log(`  --    ${key}: no served work carries a commentary, so it has nothing to check against`); continue; }
    check(`  ${key.replace(/_/gu, " ")} is painted at all`, false, "nothing on the page carries it"); continue;
  }
  const r = inFamily(got, name);
  check(`  the ${key.replace(/_/gu, " ")} is ${name}`, r.ok, `${got} · ${r.why}`);
}

// WHO IS SPEAKING — the three final channels must be mutually far apart, so a
// reader can always tell the corpus from a dictionary from us. This is the
// assertion v2 added in exchange for the one it repealed.
// Two inks are distinguishable if they are far apart on the wheel OR if one is
// saturated and the other is not. The second clause is not a loophole, it is
// the design: our own voice is the page's field, argaman held down to a
// neutral, and a reader tells it from a channel precisely BECAUSE it is not
// insisting on a color. Hue alone called a grey and a blue confusable at 46
// degrees, which no eye ever would.
for (let i = 0; i < FINAL.length; i += 1) for (let j = i + 1; j < FINAL.length; j += 1) {
  const a = rgb(painted[FINAL[i]]), c = rgb(painted[FINAL[j]]);
  const d = a && c ? apartOn(a, c) : 0;
  const ds = a && c ? Math.abs(hsl(a).s - hsl(c).s) : 0;
  // a ground and an ink cannot be confused either: a pale tint and a dark
  // glyph are told apart by lightness before hue is even asked
  const dl = a && c ? Math.abs(hsl(a).l - hsl(c).l) : 0;
  check(`  ${FINAL[i].replace(/_/gu, " ")} and ${FINAL[j].replace(/_/gu, " ")} cannot be confused`,
    d >= 45 || ds >= 0.30 || dl >= 0.30,
    `${d.toFixed(0)} degrees apart, saturation differs by ${ds.toFixed(2)}, lightness by ${dl.toFixed(2)} \u00b7 ${painted[FINAL[i]]} vs ${painted[FINAL[j]]}`);
}

// Legibility is attested, not assumed: WCAG relative-luminance ratios measured
// off the live page, per face, against the ground the page actually paints.
{
  const lum = ([r, g, bl]) => {
    const f = (v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : (((c + 0.055) / 1.055) ** 2.4); };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bl);
  };
  const ratio = (a, c) => { const [x, y] = [lum(a), lum(c)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const ground = rgb(painted.base_surface);
  // A WASH IS SEE-THROUGH, so what a reader's eye meets is the wash laid over
  // the ground. Composite it, then ask the two questions this design owes:
  // can the reader SEE the channel, and can they still READ the ink on it.
  // An opaque reading of a 14% wash would answer neither.
  const over = (fg, bg) => {
    const f = rgb(fg), b = rgb(bg), a = alphaOf(fg);
    if (!f || !b) return null;
    return [0, 1, 2].map((i) => Math.round(f[i] * a + b[i] * (1 - a)));
  };
  for (const [what, key, wash, ink] of [
    ["the corpus", "text_as_written", painted.text_as_written, painted.text_ink],
    ["a reading", "reading_as_shown", painted.reading_as_shown, painted.reading_ink],
  ]) {
    if ((channels[key] || {}).borne_as !== "wash") {
      // borne as ink: nothing is laid behind it, so what has to be true is
      // that the ink reads on the bare ground and IS the channel's material
      const legible = ratio(rgb(ink), ground);
      check(`  ${what} is written in its channel and reads on the bare ground (>= 4.5:1)`,
        !!rgb(ink) && legible >= 4.5, `${legible.toFixed(1)}:1 · ${ink} on rgb(${ground.join(", ")})`);
      continue;
    }
    const laid = over(wash, painted.base_surface);
    if (!laid || !rgb(ink)) { check(`  ${what} carries a channel behind it`, false, `wash ${wash}, ink ${ink}`); continue; }
    // seen: the wash has to be separable from the bare ground, or it is a
    // channel nobody can perceive and the page is lying about marking anything.
    // 6 \u0394E is about two and a half just-noticeable differences. It is a floor
    // and not a target: the tints sit at about 8 (rose) and 17 (blue), which is
    // where the page was when the blue finally read as blue.
    const step = deltaE(laid, ground);
    check(`  ${what}'s channel is visible behind it (>= 6.0 \u0394E against the bare ground)`,
      step >= 6.0, `${step.toFixed(2)} \u0394E (${Math.abs(Lstar(laid) - Lstar(ground)).toFixed(1)} of it in L*) \u00b7 wash ${wash} lays down rgb(${laid.join(", ")})`);
    // read: the ink has to survive the ground its own channel puts under it
    const legible = ratio(rgb(ink), laid);
    check(`  ${what} still reads on top of its own channel (>= 4.5:1)`,
      legible >= 4.5, `${legible.toFixed(1)}:1 \u00b7 ${ink} on rgb(${laid.join(", ")})`);
  }
  for (const [what, colour, floor] of [
    // our own voice runs small and italic in several places, so it is held to
    // the normal-text floor rather than the large-text one
    ["our own voice on the ground", painted.our_own_voice, 4.5],
    ["the selection on the ground", painted.reader_selection, 4.5],
    // structure is line work now, so it is held to the floor a rule has to
    // clear to be seen (3:1) rather than the one a paragraph has to clear to
    // be read. It got brighter when it stopped being text, and this is the
    // number that says brighter was allowed.
    ["structure, as a rule on the ground", painted.structure, 3],
    // the blobs' line is the frame's line work, held to the floor a rule has
    // to clear to be seen; our layering is ink now, a number read as text
    ["the blobs' and frames' line on the ground", painted.tie_line, 3],
    ["our layering's ink on the ground", painted.our_layering, 4.5],
    // the marks are read with their letters, and the owner chose their gold
    // at 2.6:1 (2026-11-15); the floor keeps the pale gold of the name, 1.6:1,
    // off the line
    ["the Masoretic marks on the ground", painted.masoretic_marks, 2.5],
  ]) {
    if (!colour) { console.log(`  --    ${what}: not drawn on this page, not judged`); continue; }
    const c = rgb(colour);
    const r2 = c && ground ? ratio(c, ground) : 0;
    check(`  ${what} reads (>= ${floor}:1)`, r2 >= floor, `${r2.toFixed(1)}:1`);
  }
}
// THREE LINENS (the owner, 2026-10-09: "maybe linen should have 3 shades?";
// 2026-10-10: "personally i dont see a gain from more than 2/2/2/2 and 3
// linen"). Until 2026-10-10 a commentary stood on a parchment of its own and
// this asserted that it did not sit on the text's surface. The parchment was
// a fourth linen, so it is folded into the ground, and what sets a commentary
// apart is what the owner's ruling leaves it: its red rail where it reads
// under its verse (a frame, where it is the book's index of commentaries),
// never a ground of its own.
if (commentaryHere) {
  const a = rgb(painted.base_surface), c = rgb(painted.commentary_surface);
  const same = !!a && !!c && a.every((x, i) => Math.abs(x - c[i]) < 3) && alphaOf(painted.commentary_surface) > 0.98;
  check("  a commentary stands on the text's own linen, not a fourth", same,
    `${painted.base_surface} vs ${painted.commentary_surface} (${painted.commentary_where})`);
  const edges = (painted.commentary_edges || []).filter((e) => e.st !== "none" && e.w > 0 && alphaOf(e.c) > 0.5);
  const rail = edges.find((e) => e.w >= 2 && inFamily(e.c, (channels.text_as_written || {}).material || "tola'at shani").ok);
  const isIndex = painted.commentary_where === "#cIndex";
  check("  and is set apart by its red rail (or, as the index, by its frame)", !!rail || (isIndex && edges.length > 0),
    edges.map((e) => `${e.w}px ${e.c}`).join(" · ") || "no edge");
}
}


// GOLD IS THREAD, AND A THREAD HAS NO SURFACE. Exodus 39:3 is the whole of
// this one: they beat the gold into thin plates and cut it into threads, to
// work it into the tekhelet, into the argaman, into the tola'at shani and into
// the shesh. Worked INTO the dyed cloth — never laid over it. So gold may be a
// hairline, a rule, an underline, a caret or an ink, and it may never be a
// filled ground. The moment it has a surface it has stopped being thread, and
// the page is back to a gold that means whatever it is sitting on.
{
  const grounds = await p.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll("body *")) {
      const bg = getComputedStyle(e).backgroundColor;
      const m = String(bg).match(/(\d+(?:\.\d+)?)/gu);
      if (!m || m.length < 3) continue;
      const alpha = m.length > 3 ? Number(m[3]) : 1;
      if (alpha < 0.02) continue;                       // transparent is no ground
      const r = Number(m[0]), g = Number(m[1]), b = Number(m[2]);
      out.push({ bg, r, g, b, id: e.id, where: e.tagName.toLowerCase() + (e.className && typeof e.className === "string" ? "." + e.className.trim().split(/\s+/u).join(".") : "") });
    }
    return out;
  });
  // a ground counts as gold if it lands in the gold family AND is saturated
  // enough to read as gold rather than as the warm neutral the page is written
  // on — the linen day ground is hue 41 and must not be scored as a gold fill
  const golden = grounds.filter((x) => {
    const { h, s: sat, l } = hsl([x.r, x.g, x.b]);
    return h >= 30 && h <= 62 && sat >= 0.45 && l >= 0.20 && l <= 0.80;
  });
  check("no gold is laid down as a ground \u2014 it is thread, and thread has no surface",
    golden.length === 0, golden.length ? `${golden.length} filled: ${golden.slice(0, 4).map((x) => x.where + " " + x.bg).join(" · ")}` : "checked every element on the page");
  // nor bronze nor silver: Exodus makes sockets, hooks, bands and pegs of
  // them, the fittings that hold the cloth, and the cloth is the ground. One
  // thing alone is excepted, by its own name: the play button of the audiobook
  // at the head of a book, drawn filled in the picture the owner picked
  // (25 December 2026)
  const metal = grounds.filter((x) => x.id !== "hearBook").filter((x) => inFamily(`rgb(${x.r}, ${x.g}, ${x.b})`, "bronze").ok || inFamily(`rgb(${x.r}, ${x.g}, ${x.b})`, "silver").ok);
  check("nor is bronze or silver, but the audiobook's play button: they are fittings, and the linen is the only ground",
    metal.length === 0, metal.length ? `${metal.length} filled: ${metal.slice(0, 4).map((x) => x.where + " " + x.bg).join(" · ")}` : "checked every element on the page");

  // AND GOLD IS NEVER INK AT REST. Ruled 2026-09-10 with the field: gold is
  // rules, borders and boxes, and the only glyph it may reach is one the
  // reader is holding, which it leaves with them. So nothing on a page at rest
  // should be readable in gold. Anything the reader has hold of is skipped,
  // because that is exactly the case the rule allows.
  const restInks = await p.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll("body *")) {
      if (e.closest('.active, .chosen, [aria-pressed="true"], [aria-expanded="true"], .on, .at, .armed')) continue;
      // two more the reader holds or the owner ruled (2026-10-02): the summary of
      // what this page answers under, which is the reader's own choice shown back
      // in gold; and the site's name, whose .com is gold as a mark, not as ink
      if (e.closest('#home a.home, .wordmark')) continue;
      // and one the owner voted (relayed by Moses, 2026-10-11): "every mark
      // gold, vowels included". A Masoretic mark is gold at rest, by its
      // class (masoretic-marks-rule-v1); the letters laid over it keep the
      // corpus's ink, and check-masoretic-gold-v1 holds both. The card's
      // head is the same word made large and wears the same gold (the
      // owner, 2026-10-10). Nothing else on the page is excused by it.
      if (e.closest('.he-text .mg, .he-text .mg-all, #hud .head .mg, #hud .head .mg-all')) continue;
      // and the held edition's own figures in the count (the owner, 19
      // November 2026: «gold is usually the masoretics language but if
      // leningrad practices their technique he is gold too so id put his
      // count in gold»; masoretic_marks.carries): its column «theirs», on
      // the rows of the held edition alone
      if (e.closest('#stamp tr.held td.num.theirs')) continue;
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      // the ink a glyph is filled with, which is its color unless a fill
      // says otherwise: a gold fill under a red color is a gold glyph
      const cs = getComputedStyle(e);
      const c = cs.webkitTextFillColor && cs.webkitTextFillColor !== "currentcolor" ? cs.webkitTextFillColor : cs.color;
      const m = String(c).match(/(\d+(?:\.\d+)?)/gu);
      if (!m || m.length < 3) continue;
      out.push({ c, r: +m[0], g: +m[1], b: +m[2], where: e.tagName.toLowerCase() + (typeof e.className === "string" && e.className.trim() ? "." + e.className.trim().split(/\s+/u).join(".") : "") });
    }
    return out;
  });
  const goldInk = restInks.filter((x) => {
    const { h, s: sat, l } = hsl([x.r, x.g, x.b]);
    return h >= 30 && h <= 62 && sat >= 0.45 && l >= 0.20 && l <= 0.80;
  });
  check("no glyph but a Masoretic mark is gold",
    goldInk.length === 0, goldInk.length ? `${goldInk.length} in gold: ${goldInk.slice(0, 4).map((x) => x.where + " " + x.c).join(" / ")}` : "checked every text-bearing element at rest");
  // and no line: since 2026-11-15 the frame is bronze, and since 2026-12-12
  // the blobs' lines with it, so a gold border, outline or stroke is a frame
  // left on the old metal
  const goldLines = await p.evaluate(() => {
    const out = [];
    const nm = (e) => e.tagName.toLowerCase() + (e.id ? `#${e.id}` : "") + (typeof e.className === "string" && e.className.trim() ? `.${e.className.trim().split(/\s+/u).join(".")}` : "");
    for (const e of document.querySelectorAll("body *")) {
      if (e.closest('#home a.home, .wordmark')) continue;
      const cs = getComputedStyle(e);
      if (cs.display === "none") continue;
      for (const s of ["Top", "Right", "Bottom", "Left"]) if (parseFloat(cs[`border${s}Width`]) > 0 && cs[`border${s}Style`] !== "none") out.push([nm(e) + " border", cs[`border${s}Color`]]);
      if (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0) out.push([nm(e) + " outline", cs.outlineColor]);
      if (e instanceof SVGElement && cs.stroke && cs.stroke !== "none") out.push([nm(e) + " stroke", cs.stroke]);
    }
    return out;
  });
  const goldLine = goldLines.filter(([, c]) => { const m = String(c).match(/(\d+(?:\.\d+)?)/gu); if (!m || m.length < 3 || (m.length > 3 && Number(m[3]) < 0.02)) return false; const { h, s: sat, l } = hsl([+m[0], +m[1], +m[2]]); return h >= 30 && h <= 62 && sat >= 0.45 && l >= 0.20 && l <= 0.80; });
  check("and no border, outline or line is gold: the frame and the blobs' lines are bronze",
    goldLine.length === 0, goldLine.length ? `${goldLine.length} in gold: ${[...new Set(goldLine.map(([w, c]) => `${w} ${c}`))].slice(0, 5).join(" / ")}` : `${goldLines.length} lines read`);

  // EVERY TOKEN A RULE ASKS FOR IS DECLARED. On 2026-09-10 the night block was
  // deleted and --link went with it, because it had been declared there and
  // nowhere else. Nine rules went on asking for it. CSS does not error on that:
  // an undefined custom property makes the declaration invalid at computed-value
  // time, and for an inherited property like color that means INHERIT — so every
  // link on the reader quietly took the color of whatever sat around it and no
  // check saw anything, because every color on the page was still a legal color.
  // Deleting a block of tokens is a normal thing to do and this is the trap it
  // sets, so the trap is what gets checked.
  const orphans = await p.evaluate(() => {
    const declared = new Set();
    const used = new Map();
    for (const sheet of document.styleSheets) {
      let rules; try { rules = sheet.cssRules; } catch { continue; }
      for (const r of rules) {
        if (!r.style) continue;
        for (const prop of r.style) if (prop.startsWith("--")) declared.add(prop);
        const txt = r.style.cssText || "";
        for (const m of txt.matchAll(/var\(\s*(--[\w-]+)\s*(,)?/gu)) {
          // a var() with a fallback cannot be orphaned — it says what to do
          if (!m[2] && !used.has(m[1])) used.set(m[1], r.selectorText || "(a rule)");
        }
      }
    }
    return [...used.entries()].filter(([t]) => !declared.has(t)).map(([t, where]) => `${t} (first asked for by ${where})`);
  });
  check("every token a rule asks for is declared somewhere, or carries a fallback",
    orphans.length === 0,
    orphans.length ? `${orphans.length} orphaned: ${orphans.slice(0, 4).join(" \u00b7 ")}` : "no rule asks for a token nothing declares");
}

// THE SECOND FACE IS GONE, AND HAS TO BE GONE EVERYWHERE. A half-removed face
// is worse than either state: a stray data-scheme rule or a leftover button
// would paint some elements from a palette nothing else uses. So what is
// checked is the absence, not the toggle.
{
  const left = await p.evaluate(() => ({
    button: !!document.getElementById("face"),
    attr: document.documentElement.dataset.scheme || null,
    api: typeof window.__face !== "undefined",
    kept: (() => { try { return localStorage.getItem("scheme"); } catch { return null; } })(),
  }));
  check("no face button survives the second face",
    !left.button && !left.api, `button ${left.button}, window.__face ${left.api}`);
  check("nothing paints from a face the page no longer has",
    !left.attr, left.attr ? `data-scheme="${left.attr}" is still on the root` : "no data-scheme on the root");
  check("and a device that remembered a face has been let go of it",
    !left.kept, left.kept ? `localStorage still holds scheme="${left.kept}"` : "nothing kept");
  const sheet = await p.evaluate(() => [...document.querySelectorAll("style")].map((e) => e.textContent).join("\n"));
  const strays = (sheet.match(/\[data-scheme[^\]]*\]/gu) || []).length;
  check("and no rule is still written for one", strays === 0, `${strays} data-scheme rules in the stylesheet`);
}

// THE FAULT V1 EXISTED FOR, ASSERTED THE WAY THE OWNER RULED IT ON 2026-09-11:
// a held word is BOXED IN GOLD, the whole block, and nothing else changes. It
// keeps its ink and its channel, nothing is filled behind it, and the box goes
// when the reader lets go. Gold is the frame, and a selection is the frame
// drawn around one word — so gold is exactly what a held word wears, and the
// only thing it wears. Nothing held is amber.
{
  const first = "section.seg .he-text .wb";
  const faceOf = (sel) => p.evaluate((s) => {
    const e = document.querySelector(s); const w = e && (e.querySelector(".w") || e);
    const box = e ? getComputedStyle(e) : null;
    return w ? { ink: getComputedStyle(w).color, wash: getComputedStyle(w).backgroundColor,
      box: box && box.outlineStyle !== "none" && parseFloat(box.outlineWidth) > 0 ? box.outlineColor : "none" } : null;
  }, sel);
  const atRest = await faceOf(first);
  await p.evaluate((s) => document.querySelector(s + " .w")?.click(), first);
  await p.waitForTimeout(500);
  const held = await faceOf(first);
  const triplet = (c) => (rgb(c) || []).join(",");
  check("a word keeps its ink when the reader takes hold of it", !!atRest && !!held && atRest.ink === held.ink, `${atRest && atRest.ink} → ${held && held.ink}`);
  const frameMat = (channels.structure || {}).material || "bronze";
  const boxed = !!held && held.box !== "none" ? inFamily(held.box, frameMat) : { ok: false, why: "no outline" };
  check(`and is boxed in ${frameMat}, the whole block, rather than being filled`, boxed.ok && !!held && alphaOf(held.wash) < 0.02,
    `outline ${held && held.box} · ${boxed.why} · ground ${held && held.wash}`);
  // the card is that box projected forward: its outline and its two pointer
  // lines are the frame's material too (the owner, 2026-11-15: "if bronze
  // held the tent maybe that's the hud color"; on 15 November the card's
  // outline was still the purple's dim, and no law read it)
  const cardLines = await p.evaluate(() => {
    const hud = document.getElementById("hud");
    const lines = [...document.querySelectorAll("#tether path")].filter((x) => (x.getAttribute("d") || "").trim());
    return { edge: hud && !hud.hidden ? getComputedStyle(hud).borderTopColor : null, lines: lines.map((x) => getComputedStyle(x).stroke) };
  });
  const cardOk = !!cardLines.edge && inFamily(cardLines.edge, frameMat).ok && cardLines.lines.length > 0 && cardLines.lines.every((c) => inFamily(c, frameMat).ok);
  check(`and the card it opens is outlined in ${frameMat}, with its pointer lines`, cardOk,
    `outline ${cardLines.edge} · ${cardLines.lines.length} pointer lines ${[...new Set(cardLines.lines)].join(", ")}`);
  const selInk = await p.evaluate(() => { const e = document.querySelector(".mode-btn.on, .blob-btn.on"); return e ? getComputedStyle(e).color : null; });
  check("and nothing about the held word is the amber the page keeps for its own controls",
    !!held && held.ink !== selInk && triplet(held.wash) !== triplet(selInk || ""), `held ${held && held.ink} on ${held && held.wash}; amber is ${selInk}`);
  // let go: press Escape, which the reader binds to closing the card
  await p.keyboard.press("Escape");
  await p.waitForTimeout(500);
  const released = await faceOf(first);
  check("and the box goes when the reader lets go", !!released && released.box === "none" && released.ink === atRest.ink,
    `outline ${released && released.box} · ink ${released && released.ink}`);
  const mat = (channels.text_as_written || {}).material || "tola'at shani";
  const r = inFamily(atRest.ink, mat);
  check(`so the color it settles at is its own channel, ${mat}, never gold`, r.ok, `${atRest.ink} · ${r.why}`);
}

// TWO OF EACH COLOR AND THREE LINENS (the owner, 2026-10-10: "personally i
// dont see a gain from more than 2/2/2/2 and 3 linen"; "id probably go regular
// and dim. i dont like our bold that much"; "my main point is uniform coloring
// between logo and site"). Asked of the page as painted, with a card open over
// the line (and a commentary open, where a work carries one), so a third shade
// cannot creep back in under a new name: every glyph is one of the eight inks
// the four families keep, every ground is one of the three linens, and a
// pressed reading is the resting reading's own blue, worn bold. The values are
// read off :root by name, so what is checked is the roles and not a hex.
{
  await p.evaluate(() => document.querySelector("section.seg .he-text .wb .w")?.click());
  await p.waitForTimeout(900);
  const got = await p.evaluate(() => {
    const probe = document.createElement("i"); document.body.append(probe);
    const as = (prop, v) => { probe.style[prop] = v; return getComputedStyle(probe)[prop]; };
    const INKS = ["--shani", "--shani-dim", "--tekhelet", "--tekhelet-dim", "--argaman", "--argaman-dim", "--mark-ink"];
    const inks = Object.fromEntries(INKS.map((t) => [as("color", `var(${t})`), t]));
    // the card numbers (a word's address on its card) are written in the
    // regular silver, our own mark, and so are the figures this project
    // counted on the page, in the count (the owner, 19 November 2026: «silver
    // is our language so id use that for the counted words on the page by
    // us»), and STEP's transliteration of each word (the owner, 12 December
    // 2026: «i think we should actually make the transliterations silver»),
    // and the stand-alone «[the]» of STEP's reader (the owner, 24 December 2026: «i think it would be silver in our
    // reader, not grey, right? its steps opinion»), and nothing else is: the places a metal other than the marks' gold is
    // ink (color-channel-rule-v3, our_layering.reads_as)
    const NUMBERS = "#hud .head .wn, #hud .head .tr-head, #stamp .toc-n .ours, #stamp .desk .v, #stamp td.num.ours, section.seg .he-text .wb > .tr, .he-text .wb > .g.hand, .he-text .wjoin > .g > .g-part.hand, .he-text .g-pcs > .g-pc.hand";
    const numberInk = as("color", "var(--silver)");
    const ground = { bg: as("backgroundColor", "var(--bg)"), cell: as("backgroundColor", "var(--cell-wash)"), press: as("backgroundColor", "var(--press-wash)") };
    probe.remove();
    const trip = (c) => (String(c).match(/[\d.]+/gu) || []).slice(0, 3).join(",");
    const alpha = (c) => { const m = String(c).match(/[\d.]+/gu) || []; return m.length > 3 ? Number(m[3]) : 1; };
    const nm = (e) => e.tagName.toLowerCase() + (e.id ? `#${e.id}` : "") + (typeof e.className === "string" && e.className.trim() ? `.${e.className.trim().split(/\s+/u).join(".")}` : "");
    const strayInk = [], strayGround = [];
    let glyphs = 0, grounds = 0;
    for (const e of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      if (alpha(cs.backgroundColor) >= 0.02) {
        grounds += 1;
        const bgc = cs.backgroundColor;
        const ok = trip(bgc) === trip(ground.bg) || bgc === ground.cell || bgc === ground.press;
        if (!ok && strayGround.length < 6) strayGround.push(`${nm(e)} ${bgc}`);
      }
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
      const c = cs.webkitTextFillColor && cs.webkitTextFillColor !== "currentcolor" ? cs.webkitTextFillColor : cs.color;
      if (alpha(c) === 0) continue;                     // a glyph drawn by its background (the name's .com) has no ink of its own
      glyphs += 1;
      if (!inks[c] && !(c === numberInk && e.matches(NUMBERS)) && strayInk.length < 6) strayInk.push(`${nm(e)} ${c}`);
    }
    for (const path of document.querySelectorAll("svg.wj-tie path")) {
      grounds += 1;
      const f = getComputedStyle(path).fill;
      // a blob's line is drawn on its own over every fill (drawPairs), and a
      // line lays no ground
      if (f === "none") continue;
      if (f !== ground.press && trip(f) !== trip(ground.bg) && f !== ground.cell && strayGround.length < 6) strayGround.push(`svg.wj-tie path ${f}`);
    }
    const on = document.querySelector('#hud .r-pills button[aria-pressed="true"]');
    const off = document.querySelector('#hud .r-pills button:not([aria-pressed="true"])');
    const pressed = on ? { on: getComputedStyle(on).color, weight: Number(getComputedStyle(on).fontWeight), off: off ? getComputedStyle(off).color : null, reading: inks[getComputedStyle(on).color] || null } : null;
    return { glyphs, grounds, strayInk, strayGround, pressed, card: !!document.querySelector("#hud:not([hidden])") };
  });
  check("every glyph is one of the eight inks: a regular and a dim of each of the three dyes, the marks' gold, and the silver on the numbers, the transliteration and STEP's reader's «[the]» alone",
    got.glyphs > 0 && got.strayInk.length === 0,
    got.strayInk.length ? `off the palette: ${got.strayInk.join(" · ")}` : `${got.glyphs} glyphs read, a card ${got.card ? "open" : "not open"}`);
  check("every ground is one of the three linens: the ground (or a veil of it), the cell, the pressed linen",
    got.grounds > 0 && got.strayGround.length === 0,
    got.strayGround.length ? `a fourth ground: ${got.strayGround.join(" · ")}` : `${got.grounds} grounds read, the blobs among them`);
  if (got.pressed) {
    check("a pressed reading is the resting reading's own blue, worn bold, and not a blue of its own",
      got.pressed.reading === "--tekhelet" && (!got.pressed.off || got.pressed.off === got.pressed.on) && got.pressed.weight >= 600,
      `pressed ${got.pressed.on} (${got.pressed.reading}) at ${got.pressed.weight}, at rest ${got.pressed.off}`);
  } else console.log("  --    no reading is pressed on the card this word opens, so the pressed reading has nothing to show");
  await p.keyboard.press("Escape");
}

await p.close(); await b.close();
console.log(bad ? `\n${bad} FAILED` : "\nall checks passed");
process.exit(bad ? 1 : 0);
