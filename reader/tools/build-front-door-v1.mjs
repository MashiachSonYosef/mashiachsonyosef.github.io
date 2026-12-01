#!/usr/bin/env node
// LEDGER: N B Y
// the license shown for each work, the groupings the door lists, and the addresses it links to.
//
// Synthesis lane · front-door-rule-v1-the-door-lists-what-the-zones-carry
//
// The site's front door, built from the zones rather than typed — both of its
// faces: the page a reader arrives at, and the README somebody browsing the
// repository arrives at. Both said the same kind of thing and both went stale
// the same way, so both are now read out of the zones at build time.
//
// It was typed. Two books were named by hand with their section counts written
// out beside them, and when a third work arrived — the commentary, 181 units
// across 58 works on Genesis and 817 on I Kings — the door did not mention it,
// because nothing was going to notice that it should. A door somebody
// maintains by hand is a door that is out of date the moment it is not
// maintained, and nobody can tell by looking.
//
// So it reads the zones and says what is in them. Add a book and it appears.
// Add a commentary and it appears under its book with its own count.
//
// Two rules this page keeps, and keeps by construction rather than by memory:
//
//   1. It prints no Hebrew it cannot stand behind. A book's own title is
//      corpus text; it appears here exactly as its zone carries it — the
//      ledger's word — with the store's licensed reading beside it under
//      "commonly read as", the same two-row frame as the masthead
//      inside. The title is a doorway: pressing it opens the book, where the
//      same word opens its full record. A work whose ledger has not named a
//      title shows the open slot instead, in the masthead's own words. No
//      other Hebrew may appear, and the guard below holds the page to that.
//   2. Every number names its grain and its pinned source. Physical and
//      named-shelf C0 counts come from the sealed physical handoff; the
//      rendered count is recomputed from the COMPspan records actually
//      carried by the built zones. Those grains are never made to impersonate one
//      another.
//
//   --zones  directory of built zones        (default data/zones)
//   --out    directory to write the door into (default deploy-root)
//   --physical-handoff exact compact physical count handoff
//   --count-bindings    exact atlas/overlay/hash binding record
//
// Run: node tools/build-front-door-v1.mjs

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, unlinkSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { basename, dirname, join } from "node:path";
import { FILE_24_ON_THE_DOOR } from "./door-filing-v1.mjs";
import { fileURLToPath } from "node:url";
import { openRouteStore } from "./gloss-store-v1.mjs";
import { exactK } from "./k-normalization-v2.mjs";
import { isSidecar, zonesSealed } from "./zones-on-disk-v1.mjs";
import { readRecord, recordPath, whyNotOfThisTree, sha256Of, creditedIn, cardNameOf, isGap } from "./resting-lines-v1.mjs";

const arg = (n, d) => { const i = process.argv.indexOf(`--${n}`); return i > 0 ? process.argv[i + 1] : d; };
// A RECORD THE DOOR IS BUILT FROM IS READ, OR THE DOOR IS NOT BUILT. Until 10
// November 2026 ten of them were read "if the file is there": an absent
// filing, order, attestation, status ruling, source classification, color
// contract, demonstrations record, overlay count, reference groups or
// address history became a quiet default, and the door was written without
// it and exited 0 (proven by taking each away in turn). An eleventh, the
// posture table, was read behind a catch that could not fire. Every one of
// them is in this repository, so an absent one is a broken tree, and a door
// built from a broken tree is not a door.
// TWO NAMES ARE ORDERED BY THEIR OWN CODE POINTS, never by asking the machine
// how its language sorts: the same names file the same way wherever the
// door is built.
const byCodePoint = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const recordAt = (path, what) => {
  if (!existsSync(path)) throw new Error(`no ${path} (${what}) \u2014 refusing to write a door without it`);
  return JSON.parse(readFileSync(path, "utf8"));
};
const ZONES = arg("zones", "data/zones");
const OUT = arg("out", "deploy-root");
const PLAN = arg("plan", "build/build-plan-v1.json");
const GATE = arg("serve-gate", "data/serve-gate-receipt-v1.json");

// refusals-gate-rule-v1 · THE DOOR SERVES WHAT THE GATE PASSED, NOT WHAT THE
// SHELF HOLDS.
//
// Since 2026-09-06 the gate is the frame's own refusals (tools/check-c0-
// refusals-v1.mjs): a book is served when no line of the C0 letter refuses a
// position of it as built, AND its count is stamped beside the witnesses on
// its own page — the counted works. The count itself is not a gate (owner,
// 2026-09-05: "this is our stamp of proof, not a gate anymore"); a book
// whose count differs from a witness is served with the difference shown.
// The paragraphs below are the count gate's, kept as the record of why a
// door consults something written by somebody else.
//
// For a year the shelf was the authority: a zone existed, so a book was
// served, and the only question was whether the build had run. That is a door
// that reports on itself. It cannot tell a book that is right from a book
// that is merely finished, because nothing it consults was written by anybody
// else.
//
// The masorah finalis was. It is the one claim in the corpus a machine can
// test, and the count gate tests it. A book on that receipt is a book whose
// own arithmetic equals the arithmetic the scribes published for it. A book
// absent from it is not a book we have shown ourselves able to count — which
// is not the same as a book we know to be wrong, and is the same reason it
// may not be served either way.
//
// No receipt is a refusal, never a pass. A door that serves everything
// because the gate did not run is the failure this replaces.
const gateReceipt = (() => {
  if (!existsSync(GATE)) throw new Error(`no serve-gate receipt at ${GATE} — refusing to write a door that serves ungated books; run tools/check-c0-refusals-v1.mjs --write`);
  return JSON.parse(readFileSync(GATE, "utf8"));
})();
const GATE_PASSED = new Set(gateReceipt.served || []);
const GATE_SHA = gateReceipt.served_sha256 || {};
const gated = (slug) => GATE_PASSED.has(slug);
// the receipt names the bytes it judged; a zone rebuilt since the gate ran
// is not the zone the gate served, and the door refuses rather than serve it
// on an old verdict
const assertJudgedBytes = (slug, bytes) => {
  const judged = GATE_SHA[slug];
  if (judged && judged !== sha256(bytes)) throw new Error(`${slug}: the zone on the shelf is not the bytes the gate judged (${judged.slice(0, 12)}… judged, ${sha256(bytes).slice(0, 12)}… on disk); run tools/check-c0-refusals-v1.mjs --write`);
};
// The shelf's zones, after the gate. Everywhere the door asks what it may
// serve, it asks here — one listing, so a book cannot be counted in a tally
// it is withheld from, or given a page the shelf never lists.
const shelfZoneFiles = () => readdirSync(ZONES)
  .filter((x) => x.endsWith(".bin") && !x.startsWith("fixture-") && !isSidecar(x))
  .filter((x) => gated(x.replace(/\.bin$/, "")))
  .sort();

const read = (f) => JSON.parse(gunzipSync(readFileSync(f)).toString("utf8"));
const has = (f) => existsSync(join(ZONES, f));
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const n = (x) => Number(x).toLocaleString("en-US");

// ---- what a commentary sidecar holds, for whichever row draws it ----------
//
// A book can carry both grains at once, and Genesis does: some commentary is
// placed on a word, the rest stands on the section because nothing places it
// any closer. An earlier version of this took whichever grain it met first
// and printed that one, which named half of what was there.
//
// This used to be counted inside the loop over the serve plan's works, so a
// commentary only reached the door if its base book was one of them. The
// plan names one; the shelf carries twenty-eight sidecars. Twenty-seven
// commentaries were therefore built, pinned, served at their own addresses
// and mentioned nowhere a reader could find them. The tally is a fact about
// a slug, not about which list a slug happens to be in, so it lives here and
// every row that draws a book asks it.
const COMMENTARY_TALLY = new Map();
const commentaryTally = (slug) => {
  if (COMMENTARY_TALLY.has(slug)) return COMMENTARY_TALLY.get(slug);
  let onWord = 0, onSection = 0, heldLicense = 0, noText = 0, byCoordinate = 0, noCloser = 0, worksCount = 0;
  const side = `${slug}.commentary.bin`;
  if (has(side)) {
    const c = read(join(ZONES, side));
    const seen = new Set();
    for (const unit of Object.values(c.units || {})) {
      for (const list of Object.values(unit.words || {}))
        for (const e of list) { onWord += 1; seen.add(e.family_en || e.ref); }
      for (const e of unit.section || []) {
        onSection += 1; seen.add(e.family_en || e.ref);
        if (e.held === "license") heldLicense += 1;
        else if (e.held) noText += 1;
        // The section is not one thing. For 1 Kings the chain itself puts the
        // commentary there, by coordinate; for Genesis it is where a segment
        // stands when nothing places it closer. Saying "on the section" for
        // both would flatten a proof and a shrug into one number.
        else if (e.basis === "SEALED_UNIT_COORDINATE_IDENTITY" || e.basis === "SEALED_UNIT_COORDINATE_PREFIX") byCoordinate += 1;
        else noCloser += 1;
      }
    }
    worksCount = (c.works && c.works.length) ? c.works.length : seen.size;
  }
  const t = { units: onWord + onSection, onWord, onSection, heldLicense, noText, byCoordinate, noCloser, works: worksCount };
  COMMENTARY_TALLY.set(slug, t);
  return t;
};

const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
const TEXT_PIN_RULE = "EXACT_GIT_BLOB_BYTES__LF_ENFORCED_BY_GITATTRIBUTES_V1";
// The engine directory's name is read from where this tool stands, never
// typed. Every path that leaves this file — the pinned inputs, the store
// base, the reader's home on each work page — derives from it, and the
// deep-equal against the bindings record below holds the derivation to the
// record. Renaming the folder is then one move and one record edit.
const ENGINE = basename(join(dirname(fileURLToPath(import.meta.url)), ".."));
// The door's own stylesheet, hoisted so the demonstrations page wears the
// same face rather than a second one drifting beside it.
const DOOR_CSS_BASE = "  /* color-channel-rule-v3 · the materials are the ledger's, the channels are\n     the owner's rulings of 2026-09-10 and 2026-11-15, and the values are ours.\n     A channel says who is speaking: the corpus in tola'at shani, a\n     dictionary's reading of one of its words in tekhelet, this project's own\n     prose in argaman. The metals speak for no one: bronze is the frame\n     around any of them, silver the layer this project draws over the text,\n     and gold only the Masoretic signs. The door had fallen two whole channels\n     behind the reader — tekhelet and argaman were defined there and nowhere\n     here — so the way in was painting with a smaller vocabulary than the\n     rooms, and the invented blue-grey it claimed to have dropped was still\n     hard-wired into two card borders. */\n  /* ONE FACE. The tent's dark face was dropped on 2026-09-10 at the owner's\n     word; what is left is the courtyard, linen in daylight, which is the\n     face the channels were tuned on. color-scheme is stated so a device\n     set to dark does not hand its own chrome to a light page. */\n  :root {\n    color-scheme: light;\n    /* THE READER'S OWN PALETTE, FOLDED (the owner, 2026-10-10: \"personally i\n       dont see a gain from more than 2/2/2/2 and 3 linen\"; \"id probably go\n       regular and dim. i dont like our bold that much\"; \"my main point is\n       uniform coloring between logo and site\"): each of the four colors a\n       regular and a dim and nothing bolder, three linens, and every older\n       name pointing at one of them. The woven name is dyed in the same\n       pairs. */\n    /* three linens: the ground, the cell (a glaze on the ground, which a\n       hover and a chip wear), and the pressed linen; a card stands on the\n       ground */\n    --bg:#ebdec3; --cell-wash:rgba(74,48,8,.06); --press-wash:#dccbaa;\n    /* the three metals (the owner, 2026-11-15: \"if bronze held the tent maybe\n       that's the hud color\", \"maybe silver would be like outlining all the\n       compspan boxes\", \"gold as masoretic signs\"; the reader's own block says\n       why each value): two bronzes, the dim at rest, every frame, chip and\n       line, the regular under the hand, a hover and a pressed edge; silver our\n       layering, the dim its line and the regular the card numbers; gold only the signs, and the and of the typed\n       name. The selection is the bronze as a tint the words read through. */\n    --bronze:#6d523a; --bronze-dim:#7f6044; --silver:#53575b; --silver-dim:#6e7378; --gold:#967c26;\n    --line:var(--bronze-dim); --chip-line:var(--bronze-dim);\n    --sel-text:rgba(127, 96, 68, 0.17);\n    /* two purples: the regular for titles, values and what is pressed, the\n       dim for running text, notes, labels and links at rest (\"titles get\n       regular and text gets dim\") */\n    --argaman:#642460; --argaman-dim:#753c6d;\n    --ink:var(--argaman); --ink-strong:var(--argaman); --muted:var(--argaman-dim); --faint:var(--argaman-dim);\n    --sel:var(--argaman); --link:var(--argaman-dim);\n    --shesh:var(--argaman); --shesh-bright:var(--argaman);\n    /* FOUR COLORS, ruled 2026-10-02: one soft red, one soft blue, the gold and the\n     purple, and the purple alone at its full depth. The deep red the titles wore and the royal blue are retired; the deep\n     names now carry the soft values, and the olive-brown text of the neutral is\n     the purple ink, since gold is never text at rest. No title is drawn in a color of its own.\n     The red and the blue are two each: the regular for every word and\n     reading, a pressed reading the regular blue worn bold; the dim only\n     between pieces and beside them. Since 2026-11-10 the red, the blue and\n     the purple are the swatches' values the owner formalized, and each dim\n     its regular thinned with the linen (zone.html states the rule). */\n    --shani:#a52035; --shani-dim:#be6367;\n    --tekhelet:#23558a; --tekhelet-dim:#768ea2;\n    --shani-ink:var(--shani); --tekhelet-ink:var(--tekhelet);\n    /* shadows are depth under a card, never a ground anything is written on */\n    --shade:rgba(96,80,48,.35);\n    --shadow-card:0 14px 40px rgba(96,80,48,.30); }\n  * { box-sizing: border-box; }\n  html { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }\n  body { margin:0; min-height:100vh; background:var(--bg); color:var(--ink);\n         font:16px/1.6 Georgia,\"Times New Roman\",serif; display:flex; align-items:center;\n         justify-content:center; padding:1.4rem 1rem; overflow-x:hidden; }\n  main { width:100%; max-width:40rem; }\n  h1 { margin:0 0 .35rem; font-size:2.1rem; letter-spacing:.02em; color:var(--ink-strong); }\n  /* THE NAME IS THE MARK, in four colors (the owner, 2026-10-02, and 2026-10-03: \"remember the tabernacles red and blue are crafted from gold ... maybe and should be gold. and .com should be purple\"): fire in shani, and in gold, hail in tekhelet, the .com in argaman, its dot still turning out of the blue (the owner: \"a transition into the purple .com right so its not so standoutish ... even if just the . is blueish purple\"), each word its own color, solid (the and once turned red into gold into blue, and the turn from gold to blue passed through a green no thread of the mark is dyed, so since 2026-10-08 it is gold through). Each word wears its color's regular, and the and the dim gold every frame wears at rest, the very pairs the drawn mark is woven in (the owner, 2026-10-10: \"my main point is uniform coloring between logo and site\"); the name's own brighter gold is folded away. The split is the owner's ruling on this one name, read from CNAME; any other name stands whole in shani. The face is Outfit at 600 (SIL Open Font License 1.1, subset to the letters of the name, its license beside it at /fonts/); where it has not loaded, Georgia. The and is gold at rest by the owner's ruling on the name, and the color check names the mark. */\n  @font-face { font-family:'wordmark'; src:url('/fonts/outfit-wordmark-600.woff2') format('woff2'); font-weight:600; font-style:normal; font-display:swap; }\n  .masthead { margin:0 0 .4rem; }\n  .wordmark { display:inline-block; margin:0; font-family:'wordmark',Georgia,serif; font-size:2.1rem; letter-spacing:-.01em; font-weight:600; color:var(--shani-ink); text-decoration:none; padding-bottom:.06em; border-bottom:1px solid var(--bronze-dim); }\n  a.wordmark { font-size:1.2rem; }\n  /* the drawn mark, on the door: as wide as 26rem allows, its threads two to\n     three pixels apart */\n  .wordmark:has(img.wm-mark) { max-width:100%; box-sizing:border-box; }\n  .wordmark img.wm-mark { display:block; width:26rem; max-width:min(100%, calc(100vw - 2.5rem)); height:auto; }\n  /* the same mark, small, is the way home on every other page of the door (the owner, 2026-10-08: no page prints an older drawing of the name) */\n  a.wordmark { border-bottom:none; padding-bottom:0; }\n  a.wordmark img.wm-mark-s { display:block; height:1.5rem; width:auto; max-width:min(100%, calc(100vw - 2.5rem)); }\n  /* (the window caps it too: a mark that failed to load has no shape of its own, and its box stood 416px wide on a 412px phone) */\n  .wordmark .wm-fire { color:var(--shani); } .wordmark .wm-and { color:var(--gold); } .wordmark .wm-hail { color:var(--tekhelet); } .wordmark .wm-tld { color:var(--argaman); }\n  p.sub { margin:0 0 .4rem; color:var(--muted); font-size:.9rem; }\n  /* The face speaks plainly; the audited panel stands whole behind one quiet\n     fold, its grains and receipts byte-identical for the count guard. What a\n     reader meets first is what they can read, not the machine room. */\n  .face-line { margin:.8rem 0 .5rem; color:var(--muted); font-size:.9rem; }\n  /* The gate says the shelf's state as figures, not as a paragraph. Each\n     carries its full sentence in the hover, and the receipt carries all of\n     it; the door prints the number and the word. */\n  .gate-notice { display:flex; flex-wrap:wrap; gap:.15rem .9rem; align-items:baseline; margin:.5rem 0 .7rem; }\n  .gate-notice .gc { font-variant-numeric:tabular-nums; color:var(--ink); white-space:nowrap;\n    font-family:ui-monospace,Menlo,Consolas,monospace; font-size:.86rem; cursor:help; }\n  .gate-notice .gl { font-family:Georgia,\"Times New Roman\",serif; font-variant:small-caps;\n    letter-spacing:.08em; color:var(--faint); font-size:.76rem; margin-inline-start:.15rem; }\n  /* There was a block here that lifted the readable works to the top of the\n     page in a shape of their own. It was a proof-of-concept affordance: with\n     two books live, the door had to point somewhere. It is gone. The door\n     lists what the corpus holds, in one order, by one rule, and a work that\n     can be read is reached the same way as any other — through its family, or\n     by typing its name. Nothing is promoted by hand. */\n  .counts-fold { margin:.4rem 0 1.1rem; }\n  .counts-fold > summary { cursor:pointer; color:var(--faint); font-size:.78rem;\n    letter-spacing:.04em; list-style:none; }\n  .counts-fold > summary::-webkit-details-marker { display:none; }\n  .counts-fold > summary::before { content:\"▸ \"; }\n  .counts-fold[open] > summary::before { content:\"▾ \"; }\n  .countboard { margin:.8rem 0 1.2rem; padding:.75rem; border:1px solid var(--line);\n                border-radius:.65rem; background:var(--bg); }\n  .countgrid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.45rem; }\n  .count { margin:0; padding:.45rem .5rem; border-left:2px solid var(--bronze-dim); }\n  .count .num { display:block; color:var(--ink-strong); font-size:1rem; font-variant-numeric:tabular-nums; }\n  .count .grain { display:block; color:var(--muted); font-size:.7rem; line-height:1.35; }\n  .count-detail, .count-grain, .count-audit { margin:.55rem 0 0; color:var(--faint); font-size:.68rem; line-height:1.45; }\n  .count-grain { color:var(--muted); }\n  /* no anchor falls back to the browser's own link purple — which is not\n     argaman and must not be read as it: argaman is this project's voice, and\n     a color a browser picked says nothing at all. The door's links wear the\n     door's own gold. */\n  a { color:var(--muted); }\n  a:hover { color:var(--ink-strong); }\n  .count-audit a { color:var(--muted); }\n  @media (max-width:620px) { .countgrid { grid-template-columns:1fr; } }\n  .books { display:flex; flex-direction:column; gap:.55rem; }\n  .bookcard { display:flex; flex-direction:column; align-items:flex-start; gap:.15rem;\n           border:1px solid var(--line); border-radius:.7rem; background:var(--bg);\n           padding:.7rem .9rem .6rem; }\n  .bookcard:hover { border-color:var(--bronze); }\n  a.book { display:flex; flex-direction:column; align-items:flex-start; gap:.15rem;\n           text-decoration:none; color:var(--ink); align-self:stretch; }\n  /* Two ways in, and the Hebrew one comes first: the title opens the word's\n     own record — readings oldest source first — because the answer this\n     project gives to an unreadable word is never the force-read below it. */\n  a.titleway { text-decoration:none; display:inline-flex; flex-direction:column; align-items:flex-start; gap:.05rem; }\n  a.titleway .g { font-size:.72rem; color:var(--argaman-dim); border-bottom:1px dotted var(--bronze-dim); }\n  a.titleway:hover .g { color:var(--tekhelet-ink); }\n  a.titleway:hover .he { color:var(--argaman); }\n  /* The title is the book's own. The English beside it is not a translation of\n     it and must not be able to be read as one — it is how a reader who does not\n     read Hebrew finds and refers to the book. So each line says which of the\n     two it is before the thing itself. The labels are ours; the title is not. */\n  .bookcard .row { display:flex; align-items:baseline; gap:.55rem; flex-wrap:wrap; }\n  .bookcard .lab { flex:0 0 auto; min-width:7rem; font-size:.6rem; letter-spacing:.18em;\n                text-transform:uppercase; color:var(--faint); }\n  .bookcard .en { font-size:1.05rem; font-variant:small-caps; letter-spacing:.12em; color:var(--muted); }\n  /* the door's Hebrew is the corpus's own letters and wears the corpus's own\n     channel, so a book name reads the same here as it does inside the book */\n  .bookcard .he, a.sub-work .he { font-family:\"Frank Ruehl CLM\",\"David Libre\",\"SBL Hebrew\",Georgia,serif;\n    font-size:1.25rem; color:var(--argaman); }\n  .bookcard .he.none, a.sub-work .he.none { font-family:Georgia,serif; font-size:.85rem;\n    font-style:italic; color:var(--argaman-dim); }\n  .bookcard .chip { font-size:.62rem; letter-spacing:.06em; color:var(--muted);\n    border:1px solid var(--line); border-radius:.6rem; padding:.1rem .45rem; }\n  /* the N chip: where the TEXT came from, as against the M chip beside it,\n     which says who attests the NAME. It is the page speaking about\n     provenance, so it is argaman on a gold rule and wears no channel wash. */\n  .n-row { display:block; margin-top:.35rem; }\n  /* over-qualified deliberately: the group summary sets .chip at a higher\n     specificity than a bare class, and this is the third rule in this file to\n     lose that race quietly */\n  details.fam > summary .n-row span.n-chip { display:inline-block; font-size:.66rem; letter-spacing:.04em;\n    color:var(--argaman-dim); background:none; border:1px solid var(--bronze-dim);\n    border-radius:.6rem; padding:.12rem .5rem;\n    /* it wraps rather than ellipsising: a provenance line cut to \"Miqra\n       accord\\u2026\" names an edition without naming it, which is worse than\n       printing nothing at all */\n    white-space:normal; overflow:visible; text-overflow:clip;\n    max-width:100%; overflow-wrap:anywhere; }\n  a.sub-work .he { font-size:1.05rem; margin-right:.5rem; }\n  .bookcard .of { margin-top:.25rem; color:var(--faint); font-size:.76rem; }\n  .bookcard .of.slots, a.sub-work .of.slots { margin-top:.2rem; font-style:italic; }\n  /* The commentary is not a third book. It arrives shut, and what is behind it\n     is one entry per book, each going to the book it belongs to — because that\n     is where a commentary is read. */\n  #find { margin:0 0 1rem; }\n  #find input { width:100%; padding:.6rem .9rem; border:1px solid var(--line); border-radius:.55rem;\n    background:var(--bg); color:var(--ink); font:inherit; font-size:.92rem; }\n  #find input::placeholder { color:var(--faint); }\n  #find input:focus { outline:none; border-color:var(--bronze); }\n  .workgroup { border:1px solid var(--line); border-radius:.7rem; background:var(--bg); overflow:hidden; }\n  .workgroup .bookcard { border:none; border-radius:0; background:none; }\n  a.sub-work { display:block; padding:.6rem .9rem .6rem 1.7rem; border-top:1px solid var(--line);\n    text-decoration:none; color:var(--ink); }\n  a.sub-work:hover { background:var(--cell-wash); }\n  a.sub-work .en { display:block; font-size:.98rem; color:var(--muted); }\n  a.sub-work .of { display:block; margin-top:.2rem; color:var(--faint); font-size:.78rem; }\n  /* A family is the outermost frame, and its head is the same register at\n     family grain: Hebrew name (an open slot until a ledger names one), the\n     force-read below, the sums of what it holds on the fold's face. Nested\n     folds: the family folds its groups; each group folds its record lines. */\n  /* THE SHELF CONTAINS ITS BOOKS, and now says so. Head and rows were boxed\n     separately and stood as siblings, so a corpus and a book inside it read as\n     two things of one rank. The shelf’s own box holds both: the head at the\n     top of it, the books within. Three weights, faintest outermost, so the eye\n     reads the container before its contents. */\n  section.family details.fam { border:1px solid var(--line); border-radius:.75rem;\n    padding:.5rem .55rem; margin:.2rem 0 .7rem; }\n  section.family .fgroups { padding-inline-start:.1rem; }\n  /* the census banner: a quiet rule between the shelf and the records —\n     the shelf is books, the census is the bridge's ledger of the rest */\n  section.census-head { margin-top: 2.2rem; padding-top: 1rem;\n    border-top: 1px solid var(--line); }\n  section.census-head .of { letter-spacing: 0.04em; }\n  /* the reader, working: one derived verse with the machinery live */\n  .demo-he .fw { font:inherit; color:inherit; background:none; border:none; padding:0; cursor:pointer;\n    font-family:\"Frank Ruehl CLM\",\"David Libre\",\"SBL Hebrew\",Georgia,serif; }\n  .demo-he .fw:hover { color:var(--ink-strong); }\n  .demo-he .fw.inert { cursor:default; }\n  #demo { margin: 1rem 0 1.4rem; padding: .9rem 1rem 1rem; border: 1px solid var(--line);\n    border-radius: .6rem; background: var(--bg); }\n  #demo .demo-lab { margin: 0 0 .55rem; font-size: .7rem; letter-spacing: .12em;\n    text-transform: uppercase; color: var(--ink-strong); }\n  #demo .d-verse { margin: 0; font-size: 1.35rem; line-height: 1.5; }\n  #demo .dw { display: inline-block; margin: 0 .18rem .4rem; text-align: center; vertical-align: top; }\n  #demo .dw .g { display: block; font-size: .6rem; line-height: 1.35; color:var(--argaman-dim);\n    max-width: 9em; direction: ltr; }\n  #demo .of { margin: .45rem 0 0; font-size: .78rem; color: var(--faint); }\n  /* The demonstrations. Deliberately unlike a served card: a dashed rule and\n     a plain warning, because the one thing this block must never do is pass\n     for text the chain carried. */\n  #poc { margin: 0 0 1.5rem; padding: .9rem 1rem 1rem; border: 1px dashed var(--line); border-radius: 4px; }\n  #poc .pc-warn { margin: 0 0 1rem; font-size: .8rem; color: var(--faint); line-height: 1.5; }\n  #poc .pc { margin: 0 0 1.1rem; padding: 0 0 1rem; border-bottom: 1px solid var(--line); }\n  #poc .pc:last-child { border-bottom: 0; padding-bottom: 0; margin-bottom: 0; }\n  #poc .pc-head { margin: 0; display: flex; gap: .5rem; align-items: baseline; flex-wrap: wrap; }\n  #poc .pc-kind { font-variant: small-caps; letter-spacing: .1em; font-size: .82rem; }\n  #poc .pc-letter { font-size: .7rem; border: 1px solid var(--line); border-radius: 3px; padding: 0 .3rem; color: var(--faint); }\n  #poc .pc-at { font-size: .74rem; color: var(--faint); }\n  #poc .pc-title { margin: .1rem 0 .5rem; font-size: .92rem; }\n  #poc .pc-verse { margin: .5rem 0 .2rem; font-size: 1.15rem; line-height: 2.1; }\n  #poc .pc-site { border-bottom: 2px solid var(--bronze-dim); padding-bottom: .1rem; }\n  #poc .pc-verse-en { margin: 0 0 .1rem; font-size: .8rem; color: var(--faint); line-height: 1.5; }\n  #poc .pc-ref { margin: 0 0 .6rem; font-size: .72rem; color: var(--faint); }\n  #poc .pc-law { margin: 0 0 1.1rem; font-size: .78rem; color: var(--muted); }\n  #poc .pc-mode { font-size: .62rem; letter-spacing: .1em; border: 1px solid var(--line); border-radius: 3px; padding: 0 .3rem; color: var(--faint); }\n  #poc .pc-under { border-bottom: 2px solid var(--bronze); padding-bottom: .12rem; }\n  #poc .pc-btns { display: flex; gap: .4rem; flex-wrap: wrap; margin: .5rem 0 .4rem; }\n  #poc .pc-pick { font: inherit; font-size: .76rem; padding: .2rem .55rem; border-radius: 3px;\n    border: 1px solid var(--line); background: none; color: var(--muted); cursor: pointer; }\n  #poc .pc-pick[aria-pressed=\"true\"] { color: var(--ink-strong); font-weight: 700; border-color:var(--bronze); background:var(--press-wash); box-shadow:0 0 0 1px var(--bronze); }\n  #poc .pc-delim { margin-inline-start: .3rem; color: var(--faint); }\n  /* the transmitted-form pill when the record writes it in Latin: it is a\n     term, not a word of the text, so it wears the spacing the row labels do. */\n  #poc .pc-term { letter-spacing: .07em; }\n  #poc .pc-belongs { margin: .1rem 0 .35rem; font-size: .74rem; color: var(--faint); }\n  #poc .pc-cells { margin: .2rem 0; display: flex; gap: .45rem; align-items: baseline; flex-wrap: wrap; }\n  #poc .pc-other { margin: .4rem 0 0; padding-top: .35rem; border-top: 1px dotted var(--line);\n    display: flex; gap: .45rem; align-items: baseline; flex-wrap: wrap; opacity: .78; }\n  #poc .pc-otherlab { font-size: .7rem; color: var(--faint); margin-inline-end: .2rem; }\n  #poc .pc-incard { margin: .4rem 0 .2rem; font-size: .76rem; color: var(--faint); line-height: 1.5; }\n  #poc .pc-nested { margin: .5rem 0; padding: .5rem .7rem; border-inline-start: 2px solid var(--line); }\n  #poc .pc-nestlab { margin: 0 0 .25rem; font-size: .7rem; letter-spacing: .08em; color: var(--faint); }\n  #poc .pc-arrow { color: var(--faint); }\n  /* display:flex beats the hidden attribute, so both division rows drew at\n     once. hidden has to win where it is set. */\n  .pc-hudwrap .pc-divcells[hidden], .pc-hudwrap .pc-hudpane[hidden] { display: none; }\n  .pc-hudwrap .pc-divcells { margin: .3rem 0 0; display: flex; gap: .4rem; align-items: baseline; flex-wrap: wrap; }\n  .pc-hudwrap .s-pills[dir=\"rtl\"], .pc-hudwrap .pc-divcells[dir=\"rtl\"], #poc .pc-cells[dir=\"rtl\"], #poc .pc-other[dir=\"rtl\"] { direction: rtl; }\n  .pc-hudwrap .pc-div { font: inherit; font-size: .82rem; }\n  /* THE READER'S OWN CARD STYLES, lifted from zone.html verbatim so the\n     demonstration wears the card rather than a drawing of it. The one rule\n     changed is the positioning: in the reader the card floats over the page,\n     here it stands inside the demonstration it belongs to. */\n/* One register at every head: the same labelled two-row frame the masthead\n     uses, sized down to chapter grain. The label column, the quiet slot and\n     the force-read row match the masthead's forms so a reader learns the\n     frame once. */\n  /* The frame is the page's voice, not the corpus's text: labels, registers,\n     locators, and absence sentences never ride along in a copy. The same law\n     that keeps a reading out of a copied Hebrew verse keeps \"commonly force\n     read as\" out of a drag that crosses a section head — the browser already\n     treats unselectable as not-selected, and the copy rewrite follows it.\n     The title words inside the frame stay selectable; they are text. */\n  .nh-lab, .nh-en, .nh-he.unnamed, .nh-of, .vlabel, .t-lab, .t-note, .t-sug,\n  .sug-fold, .en-t, header.top .lic-chip, .vnum, .toc-note, #meta, .byline { user-select: none; -webkit-user-select: none; }\n.c-inline .lab .lic-chip { text-transform: none; letter-spacing: 0.02em; }\n/* The HUD floats. The Hebrew never moves — law of the house. */\n  /* A card that always carries a whole record needs room for one; 55vh put\n     the source and its license below the fold on a phone. */\n  /* overflow-y: auto, not hidden. Every band on this card has a floor, and on a\n     window short enough that the floors themselves do not fit, hidden would\n     have cut the bottom off — which is the source line, the license, the one\n     thing here that is not the reader's to lose. Scrolling puts it below the\n     fold; hiding loses it. At any ordinary height nothing scrolls, because\n     nothing has to. */\n  .pc-hudwrap { position: static;  max-width: 23rem; width: min(23rem, 92vw); max-height: min(84vh, 50rem);\n    display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden;\n    background: var(--bg); border: 1px solid var(--bronze-dim); border-radius: 0.7rem;\n    padding: 0.85rem 1.05rem; box-shadow: var(--shadow-card); }\n/* what scrolls, and what does not */\n  /* The card is a stack of bands, and each keeps its own share.\n     One region that scrolled as a whole meant whichever band came first could\n     spend the entire card: eight divisions took three rows of pills, the block\n     row took a fourth, and every selectable reading was below the fold on a\n     card that had just opened. A reader who cannot see one thing to press has\n     been handed a card that does nothing.\n     So each band is bounded and scrolls inside itself, and the readings — the\n     thing the reader came to press — take what is left and never less than two\n     rows. Nothing is dropped to achieve it: every division, every block and\n     every reading is in its band, whole and reachable. */\n  /* The rows region shrinks; what it must never do is shrink below the floors\n     of the bands inside it, because a band that overflows here is clipped at\n     this edge and its pills end up behind the record — present, on screen, and\n     dead to a finger. It is held off that by arithmetic rather than by a\n     keyword: the bands beside the readings are capped at a fixed height, the\n     record is capped at a fraction of the window, and the readings' floor is a\n     single row — so what is left for the readings is never less than the row\n     they are owed. (min-content is the wrong keyword here: a wrapping row's\n     min-content height is its height at its narrowest, which for two hundred\n     pills is enormous, and the card scrolled at every size.) */\n  .pc-hudwrap .rows { flex: 1 1 auto; min-height: 0; display: flex; flex-direction: column;\n    overflow: hidden; }\n/* overflow: hidden on the band itself, so a band can never paint outside its\n     own share. Without it a pill box whose floor was taller than the band's\n     rendered straight over the record below and the reader pressed the record\n     instead of the reading — the pill was there, on screen, and dead. */\n  .pc-hudwrap .band { display: flex; flex-direction: column; min-height: 0; overflow: hidden; }\n.pc-hudwrap .band > .r-label { flex: 0 0 auto; }\n/* overflow-x hidden as well as overflow-y auto: setting one axis to auto makes\n     the other auto too, and a horizontal scrollbar nobody asked for took nine\n     pixels off the height — so a box given exactly three rows had room to show\n     two and a sliver, and the sliver was a pill cut in half. */\n  .pc-hudwrap .band > .s-pills, .pc-hudwrap .band > .r-pills { overflow-y: auto; overflow-x: hidden; min-height: 0; }\n/* The structural bands do not shrink. Letting them was the same mistake in a\n     new place: a band whose height is decided by what its siblings weigh gets\n     squeezed to nothing by the one carrying two hundred readings, and a reader\n     could not press a division or a block at all. Their size is decided here\n     and nowhere else — a row and a half of pills, then they scroll. */\n  /* The floor goes on the box that holds the pressable things, not on the band\n     around it: a band held at a minimum whose pill box was still free to shrink\n     gave a row of half-cut pills and nothing to press. One whole row always\n     stands, a row and a half is the most either takes, and the rest scrolls. */\n  /* Every band takes exactly what it is given — no growing into slack, no\n     shrinking to make room. The heights are handed out above, in whole rows,\n     and a band that could still shrink afterwards undid that: a box given\n     three rows sat in a band nine pixels shorter and cut the third one in\n     half. */\n  .pc-hudwrap .b-cut, .pc-hudwrap .b-cell, .pc-hudwrap .b-read { flex: 0 0 auto; min-height: 0; }\n/* And the record yields before any of them does. It has a floor of its own —\n     the source line plus a line of the definition — so yielding never costs the\n     license, which is the one thing on this card that is not the reader's to\n     lose. Below that floor the provenance goes; the record does not. */\n  .pc-hudwrap .prov { flex: 0 1 auto; overflow: hidden; }\n/* The D is the foundational record and it is always on the card. How much of\n     the card it takes is not the part that is foundational.\n     The old cap was `max-height: 58%`, and it never bound anything: a\n     percentage height resolves against a container with a definite height, and\n     this card has only a maximum, so the cap computed to none and one long\n     record took 91% of the card — the readings, the divisions and the source\n     all pushed out by a single definition. So the bound is a length, which\n     always resolves; the record's text scrolls inside it; and the source line\n     is pinned under it rather than scrolling with it. The reader's law is that\n     a selected reading always shows one whole D with its M, and pinning the M\n     is how that holds however long the D runs. */\n  /* 0 0, not 0 1: a shrinkable D slot loses its share to whichever sibling has\n     the bigger content, and a form with two hundred readings has a rows region\n     thousands of pixels tall — it took nearly all the shrink and squeezed the\n     source line out of the bottom of a slot that was only 7% of the card. The\n     rows region is the one that scrolls, so it is the one that gives. */\n  /* No floor at all, and none is needed once the slot does not shrink: it takes\n     the smaller of what it holds and its cap, and inside it the source line is\n     the part that never gives. min-content was tried here and is a trap — a\n     block of text's min-content height is its height at its narrowest, so the\n     floor came out at 365px on a card capped at 221 and a min beats a max. The\n     same keyword had already lied once, in the rows region. */\n  /* 0 0, not 0 1. Shrink is handed out in proportion to how much content each\n     sibling has, and the rows region carries thousands of pixels of pills — so\n     when the card was short both it and the record were driven to their floors\n     together, and the record's floor cut the source line off. The rows region\n     scrolls inside itself; it is the one that can afford to give, so it gives\n     all of it. What bounds the record is its cap, not its neighbours. */\n  /* One arrangement at every height: the record and its source share one\n     scroll, and the source line sticks to the bottom of it. This used to be\n     the short-screen arrangement only, while taller screens got a flex\n     column that clipped — and a real phone's font metrics found the seam\n     between the two and lost the record entirely, foot standing on nothing.\n     The record's floor is three lines, not one: a floor of one line is\n     clipping wearing a scrollbar's clothes. */\n  .pc-hudwrap .d-slot { flex: 0 0 auto; max-height: max(32vh, 10rem); overflow-y: auto; }\n.pc-hudwrap .d-card { display: block; }\n.pc-hudwrap .d-body { min-height: 3.9rem; }\n.pc-hudwrap .d-foot { position: sticky; bottom: 0; background: var(--bg); padding-top: 0.15rem; }\n/* What is standing under the word right now. The card used to answer this\n     only by which pill was lit, and with two hundred pills in a scrolling row\n     the lit one is often not on screen — so the reader closed the card to find\n     out whether their choice held. It is the first thing under the handle and\n     it never scrolls. */\n  .pc-hudwrap .r-now { flex: 0 0 auto; margin: 0.1rem 0 0.35rem; padding-bottom: 0.35rem;\n    border-bottom: 1px solid var(--line); direction: ltr; }\n.pc-hudwrap .r-now .k { display: block; color: var(--faint); font-size: 0.68rem;\n    letter-spacing: 0.08em; text-transform: uppercase; }\n/* Bounded, like every other region on this card. One Strong's route runs to\n     four hundred and ninety-two characters, and printed whole it was most of a\n     phone — the divisions, the blocks and the record all pushed out of sight by\n     the line that was only supposed to say what had been chosen. Three lines,\n     then it scrolls. The whole of it is still on its pill and still in the\n     record underneath. */\n  .pc-hudwrap .r-now .v { display: block; color: var(--ink-strong); font-size: 0.94rem;\n    line-height: 1.3; overflow-wrap: anywhere;\n    max-height: 3.9em; overflow-y: auto; overflow-x: hidden; }\n.pc-hudwrap .r-now .v.none { color:var(--argaman-dim); font-style: italic; }\n.pc-hudwrap[hidden] { display: none; }\n/* The head is the handle. A card the reader can move is a card that stops\n     being in the way, and a card that is never re-anchored while it is open\n     stops moving on its own. It is sticky so the handle is reachable however\n     far the record below it has been scrolled. */\n  .pc-hudwrap .head { cursor: grab; touch-action: none; flex: 0 0 auto; }\n.pc-hudwrap .head:active { cursor: grabbing; }\n.pc-hudwrap.moved { box-shadow: var(--shadow-card), 0 0 0 1px var(--bronze-dim); }\n.pc-hudwrap .head button { cursor: pointer; }\n.pc-hudwrap .head { display: flex; justify-content: space-between; align-items: baseline; gap: 0.6rem;\n    flex-wrap: wrap; border-bottom: 1px solid var(--line); padding-bottom: 0.4rem; margin-bottom: 0.3rem; }\n.pc-hudwrap .head .kq-role { flex: 1 1 100%; margin: 0; color: var(--muted);\n    font-size: 0.74rem; font-style: italic; direction: ltr; text-align: left; }\n.pc-hudwrap .head b { font-size: 1.55rem; color: var(--shani);\n    font-family: \"Frank Ruehl CLM\", \"Frank Ruehl\", \"David Libre\", \"SBL Hebrew\", Georgia, serif; }\n.pc-hudwrap .head button { background: none; border: 0; color: var(--link); font-size: 1.15rem; cursor: pointer; }\n.pc-hudwrap p { margin: 0.45rem 0; }\n.pc-hudwrap .att { color: var(--muted); font-size: 0.78rem; }\n.pc-hudwrap .att a { color: var(--link); }\n/* R pills — one route per pill, one selected at a time (the reader's law). */\n  .pc-hudwrap .r-label { margin: 0.5rem 0 0.3rem; color: var(--faint); font-size: 0.74rem;\n    letter-spacing: 0.06em; text-transform: uppercase; }\n/* Every R is here, so this row is the one thing on the card allowed to be\n     long. It scrolls on its own rather than pushing the D and M off the end. */\n  .pc-hudwrap .r-pills { display: flex; flex-wrap: wrap; gap: 0.35rem; direction: ltr; }\n/* A pill shows its whole reading. It used to clamp at two lines, which made\n     the card claim a reading it was not showing — the code beneath says R is\n     \"never truncated away\" and the clamp was quietly making that false. A long\n     reading now takes the room it needs; the row scrolls, so the D and the M\n     below it are still one flick away, and a reading that runs to a paragraph\n     looks like one, which is information about the record, not noise. */\n  .pc-hudwrap .r-pills button { border: 1px solid var(--line); background: var(--bg); color: var(--muted);\n    border-radius: 0.9rem; padding: 0.22rem 0.7rem; font: inherit; font-size: 0.76rem; cursor: pointer;\n    max-width: 100%; text-align: left; white-space: normal; overflow-wrap: anywhere; }\n.pc-hudwrap .r-pills button[aria-pressed=\"true\"] { color: var(--tekhelet-ink); border-color: var(--bronze); background: var(--press-wash); box-shadow: 0 0 0 1px var(--bronze); }\n.pc-hudwrap .r-more { margin-top: 0.35rem; background: none; border: 0; color: var(--link);\n    font: inherit; font-size: 0.76rem; cursor: pointer; padding: 0; }\n.pc-hudwrap .r-overflow { margin-top: 0.45rem; }\n.pc-hudwrap .r-overflow select { width: 100%; font: inherit; font-size: 0.78rem; color: var(--muted);\n    background: var(--bg); border: 1px solid var(--line); border-radius: 0.45rem;\n    padding: 0.3rem 0.5rem; cursor: pointer; }\n.pc-hudwrap .r-overflow select:hover { border-color:var(--bronze); }\n.pc-hudwrap .r-overflow select.on { color: var(--tekhelet-ink); border-color: var(--bronze); background: var(--press-wash); box-shadow: 0 0 0 1px var(--bronze); }\n.pc-hudwrap .d-card { margin-top: 0.55rem; border-top: 1px solid var(--line); padding-top: 0.45rem; }\n/* P — the sources that carry the same record. A corroboration is not a\n     louder kind of source, so it wears the same chip and the same weight as\n     the one above it, a size down, and reads as a list rather than a claim. */\n  .pc-hudwrap .d-also { margin: 0.3rem 0 0; padding-top: 0.3rem; border-top: 1px dotted var(--line);\n    display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.3rem 0.45rem; }\n.pc-hudwrap .d-also-lab { flex: 1 0 100%; color: var(--faint); font-size: 0.66rem;\n    letter-spacing: 0.08em; text-transform: uppercase; }\n.pc-hudwrap .d-also-m { font: inherit; font-size: 0.74rem; color: var(--muted); cursor: pointer;\n    background: var(--bg); border: 1px solid var(--line); border-radius: 0.6rem;\n    padding: 0.16rem 0.55rem; text-align: left; max-width: 100%; }\n.pc-hudwrap .d-also-m:hover { border-color: var(--bronze); color: var(--ink); }\n.pc-hudwrap .d-also-read { display: block; color: var(--faint); font-size: 0.68rem; }\n.pc-hudwrap .d-also-more { font: inherit; font-size: 0.72rem; color: var(--muted);\n    background: var(--bg); border: 1px solid var(--line); border-radius: 0.5rem;\n    padding: 0.16rem 0.4rem; cursor: pointer; max-width: 100%; }\n.pc-hudwrap .d-cut { margin: 0 0 0.35rem; font-size: 0.72rem; color: var(--muted);\n    border-inline-start: 2px solid var(--bronze-dim); padding-inline-start: 0.5rem; }\n/* The D record, whole and never clipped. The sense the reader selected is\n     lit inside it, so a truncated pill still resolves to something readable. */\n  .pc-hudwrap .d-card .d-text { margin: 0.25rem 0; color: var(--muted); }\n.pc-hudwrap .d-card .d-sense.on { color: var(--sel); }\n.pc-hudwrap .d-card .d-sep { color: var(--faint); }\n.pc-hudwrap .d-more { margin-top: 0.35rem; background: none; border: 0; border-bottom: 1px dotted var(--bronze-dim);\n    color: var(--muted); font: inherit; font-size: 0.72rem; cursor: pointer; padding: 0 0 0.05rem; text-align: left; }\n.pc-hudwrap .d-more:hover { color: var(--ink-strong); }\n.pc-hudwrap .d-more[aria-expanded=\"true\"] { color: var(--ink-strong); }\n.pc-hudwrap .d-drawer { margin-top: 0.3rem; padding-inline-start: 0.6rem; border-inline-start: 1px solid var(--line); }\n.pc-hudwrap .d-drawer[hidden] { display: none; }\n/* Structure pills — how the form divides, and which block of it is open.\n     Quieter than a reading pill on purpose: the reading is the loud thing on\n     this card, and the structure is how you got to it. */\n  .pc-hudwrap .s-pills { display: flex; flex-wrap: wrap; gap: 0.32rem; direction: ltr; }\n/* the blocks of one division lay out in the word's own direction, so the\n     row reads as the form does and the word visibly reassembles */\n  .pc-hudwrap .s-pills[dir=\"rtl\"] { direction: rtl; }\n.pc-hudwrap .s-pills button { border: 1px solid var(--line); background: var(--bg); color: var(--muted);\n    border-radius: 0.4rem; padding: 0.18rem 0.6rem; font: inherit; font-size: 0.9rem; cursor: pointer;\n    max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n    font-family: \"Frank Ruehl CLM\", \"Frank Ruehl\", \"David Libre\", \"SBL Hebrew\", Georgia, serif; }\n.pc-hudwrap .s-pills button:hover { border-color:var(--bronze); color: var(--shesh); }\n.pc-hudwrap .s-pills button[aria-pressed=\"true\"] { color: var(--sel); font-weight: 700; border-color: var(--bronze); background: var(--press-wash); box-shadow: 0 0 0 1px var(--bronze); }\n.pc-hudwrap .s-pills button .none { font: 0.62rem/1 Georgia, serif; color:var(--argaman-dim); margin-inline-start: 0.35rem; }\n.pc-hudwrap .b-q { flex: 0 0 auto; min-height: 0; }\n.pc-hudwrap .b-q .q-role { font: 0.6rem/1 Georgia, serif; letter-spacing: 0.06em;\n    text-transform: uppercase; color: var(--faint); margin-inline-start: 0.4rem; }\n.pc-hudwrap .b-q button[aria-pressed=\"true\"] .q-role { color: var(--muted); }\n.pc-hudwrap .prov { color: var(--faint); font-size: 0.72rem; margin: 0.35rem 0 0; }\n.lic-chip { display: inline-block; margin-inline-start: 0.45rem; padding: 0.02rem 0.5rem;\n    border-radius: 999px; background: var(--cell-wash); border: 1px solid var(--chip-line);\n    color: var(--shesh); font-size: 0.72rem; }\n.pc-hudwrap .c-pills { display: flex; flex-wrap: wrap; gap: 0.35rem; direction: ltr; }\n.pc-hudwrap .c-pills button { border: 1px solid var(--line); background: var(--bg); color: var(--muted);\n    border-radius: 999px; padding: 0.22rem 0.7rem; font: inherit; font-size: 0.76rem; cursor: pointer;\n    max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.pc-hudwrap .c-pills button[aria-pressed=\"true\"] { color: var(--sel); border-color: var(--bronze); background: var(--press-wash); box-shadow: 0 0 0 1px var(--bronze); }\n.pc-hudwrap .c-card { margin-top: 0.55rem; border-top: 1px solid var(--line); padding-top: 0.45rem; }\n.pc-hudwrap .c-card .c-he { margin: 0.3rem 0; font-size: 1.05rem; line-height: 1.9; color: var(--ink-strong);\n    font-family: \"Frank Ruehl CLM\", \"Frank Ruehl\", \"David Libre\", \"SBL Hebrew\", Georgia, serif; }\n.pc-hudwrap .c-note { color: var(--faint); font-size: 0.72rem; margin: 0.2rem 0 0; }\n/* A commentary served from the chain is text, not decoration: its own words\n     carry their own routes, so they are word blocks like any others. */\n  .pc-hudwrap .c-he .wb { margin: 0 0.14rem 0.5rem; }\n.pc-hudwrap .c-he .w { font-size: 1.05rem; }\n.pc-hudwrap .c-he .g { font-size: 0.6rem; max-width: 8em; }\n.pc-hudwrap .c-back { background: none; border: 0; color: var(--link); font: inherit; font-size: 0.74rem;\n    cursor: pointer; padding: 0 0 0.25rem; letter-spacing: 0.04em; }\n.pc-hudwrap .c-back:hover { color: var(--ink-strong); }\n.pc-hudwrap { max-height: 94vh; }\n.pc-hudwrap .prov { display: none; }\n.pc-hudwrap .r-now { margin: 0 0 0.2rem; padding-bottom: 0.2rem; }\n.pc-hudwrap .d-slot { max-height: max(26vh, 9rem); }\n.pc-hudwrap .r-label { margin: 0.15rem 0 0.1rem; font-size: 0.66rem; }\n.pc-hudwrap .head b { font-size: 1.15rem; }\n.pc-hudwrap .head { padding-bottom: 0.2rem; margin-bottom: 0.15rem; }\n.pc-hudwrap .d-slot { max-height: max(27vh, 8.75rem); }\n.pc-hudwrap .s-pills button, .pc-hudwrap .r-pills button { padding-top: 0.08rem; padding-bottom: 0.08rem; }\n.pc-hudwrap { max-width: 34rem; width: min(34rem, 92vw); }\n/* The record, whole, on request. The capped card is the resting state —\n     nothing rests open — but the record is entitled to say what it says, and\n     on a short screen the only honest way to read a long D is to let it\n     stand at its full height while it is wanted. The control sits in the\n     foot beside the M, where the record's own furniture lives. */\n  .pc-hudwrap .d-slot.whole { max-height: min(72vh, 36rem); overflow-y: auto; }\n.pc-hudwrap .d-slot.whole .d-body { max-height: none; overflow-y: visible; }\n.pc-hudwrap .d-grow { margin-left: auto; border: 1px solid var(--line); background: var(--bg);\n    color: var(--muted); border-radius: 999px; font: inherit; font-size: 0.72rem;\n    padding: 0.02rem 0.55rem; cursor: pointer; white-space: nowrap; }\n.pc-hudwrap .d-foot { display: flex; align-items: baseline; gap: 0.4rem; flex-wrap: wrap; }\n.pc-hudwrap { box-shadow: var(--shadow-hud); }\n.pc-hudwrap .r-pills button[aria-pressed=\"true\"], .pc-hudwrap .s-pills button[aria-pressed=\"true\"] {\n    box-shadow: 0 0 0 1px var(--bronze); }\n  /* The reader's card is width: min(23rem, 92vw) because it FLOATS over the\n     page and answers to the window. Standing inside a column it has to answer\n     to the column instead, or it runs past the right edge and takes the close\n     button and the source line with it. */\n  .pc-hudwrap { margin: .5rem 0; width: 100%; max-width: 100%; }\n  .pc-hudwrap .head { display: flex; justify-content: space-between; align-items: baseline; gap: .5rem; }\n  .pc-hudwrap .card-key { margin: 0 0 .4rem; }\n  .pc-hudwrap .head b { font-size: 1.2rem; }\n  .pc-hudwrap .pc-x { font: inherit; background: none; border: 0; color: var(--faint); cursor: pointer; }\n  .pc-hudwrap .pc-d { margin: .2rem 0; font-size: .9rem; }\n  .pc-hudwrap .pc-noprov { font-style: italic; color: var(--faint); font-size: .68rem; }\n  #poc .pc-open { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; }\n  #poc .pc-open:hover { color: var(--ink-strong); }\n  #poc .pc-sitewords { border-bottom: 0; padding-bottom: 0; }\n  #poc .pc-word { border-bottom: 2px solid var(--bronze-dim); padding-bottom: .1rem; }\n  #poc .pc-word + .pc-word { border-inline-start: 1px solid var(--bronze); }\n  #poc .pc-word:hover { border-bottom-color:var(--bronze); }\n  #poc .pc-carried { margin: .15rem 0; font-size: .72rem; color: var(--muted); line-height: 1.5; overflow-wrap: anywhere; }\n  #poc .pc-credit { color: var(--faint); }\n  #poc .pc-credit a { color: var(--link); }\n  #poc .pc-press { margin: 0 0 .25rem; font-size: .72rem; color: var(--muted); }\n  .rd { border-top: 1px solid var(--line); padding: 1rem 0 .8rem; }\n  .rd-head { margin: 0 0 .35rem; display: flex; gap: .5rem; align-items: baseline; flex-wrap: wrap; }\n  .rd-n { font-size: .7rem; color: var(--faint); border: 1px solid var(--line); border-radius: 999px; padding: 0 .4rem; }\n  .rd-kind { font-variant: small-caps; letter-spacing: .1em; font-size: .95rem; color: var(--ink-strong); }\n  .rd-letter { font-size: .7rem; border: 1px solid var(--line); border-radius: 3px; padding: 0 .3rem; color: var(--faint); }\n  .rd-tier { font-size: .62rem; letter-spacing: .1em; text-transform: uppercase; border-radius: 3px; padding: 0 .35rem; }\n  .rd-carried { color: var(--shesh); border: 1px solid var(--chip-line); background: var(--cell-wash); }\n  .rd-typed { color: var(--faint); border: 1px dashed var(--line); }\n  .rd-part-typed { color: var(--muted); border: 1px dashed var(--bronze-dim); background: var(--cell-wash); }\n  .rd-law { margin: .1rem 0; font-size: .8rem; color: var(--muted); }\n  .rd-plain { margin: .3rem 0; font-size: .88rem; line-height: 1.6; }\n  .rd-src { margin: .3rem 0; font-size: .74rem; color: var(--faint); line-height: 1.55; }\n  .rd-open { margin: .45rem 0 0; font-size: .82rem; }\n  #poc .pc-dm { align-items: baseline; }\n  #poc .pc-m { font-size: .64rem; border: 1px solid var(--chip-line); border-radius: .5rem;\n    padding: .02rem .35rem; color: var(--muted); }\n  #poc .pc-m.pc-empty { border-style: dashed; color: var(--faint); }\n  #poc .pc-pill { border: 1px solid var(--line); border-radius: .4rem; padding: .05rem .4rem; }\n  #poc .pc-lrow { margin: .18rem 0; display: flex; gap: .55rem; align-items: baseline; }\n  #poc .pc-l { flex: 0 0 1.1rem; font-size: .72rem; color: var(--muted); }\n  #poc .pc-lwhat { flex: 0 0 11rem; font-size: .68rem; color: var(--faint); }\n  #poc .pc-lval { font-size: .84rem; }\n  #poc .pc-lval.pc-empty { color: var(--faint); }\n  #poc .pc-underline-gloss { margin: -.1rem 0 .3rem; font-size: .74rem; color: var(--muted); }\n  #poc .pc-hud { margin: .5rem 0 .3rem; padding: .6rem .75rem; border: 1px solid var(--line);\n    border-radius: .5rem; background: var(--bg); }\n  #poc .pc-hudword { margin: 0 0 .25rem; font-size: 1.2rem; }\n  #poc .pc-hudkey { margin: 0 0 .4rem; font-size: .7rem; color: var(--faint); line-height: 1.45; }\n  #poc .pc-hlab { margin: .3rem 0 .15rem; font-size: .66rem; letter-spacing: .06em; color: var(--muted); }\n  #poc .pc-route { margin: .1rem 0; font-size: .86rem; }\n  #poc .pc-slot { margin: .3rem 0 0; font-size: .64rem; color: var(--faint); font-style: italic; }\n  #poc .pc-cell.pc-dim { opacity: .45; }\n  #poc .pc-row { margin: .3rem 0; display: flex; gap: .5rem; align-items: baseline; flex-wrap: wrap; }\n  #poc .pc-role { font-size: .72rem; color: var(--faint); min-width: 5.5rem; }\n  #poc .pc-he { font-size: 1.25rem; line-height: 1.9; }\n  #poc .pc-en { font-size: .8rem; color: var(--faint); }\n  #poc .pc-cell { display: inline-flex; gap: .35rem; align-items: baseline; }\n  #poc .pc-plus { color: var(--faint); }\n  #poc .pc-state { font-size: .74rem; letter-spacing: .08em; border: 1px solid var(--line); border-radius: 3px; padding: 0 .3rem; }\n  #poc .pc-says { margin: .5rem 0 .3rem; font-size: .8rem; line-height: 1.55; }\n  #poc .pc-flags { margin: .2rem 0; font-size: .72rem; color: var(--faint); }\n  #poc .pc-block { margin: .35rem 0 0; font-size: .76rem; color: var(--faint); }\n  #census-demo { margin: 0 0 1.4rem; padding: .9rem 1rem 1rem; border: 1px solid var(--line);\n    border-radius: .5rem; }\n  #census-demo .demo-lab { margin: 0 0 .55rem; font-size: .7rem; letter-spacing: .12em;\n    text-transform: uppercase; color: var(--faint); }\n  #census-demo .cd-line { margin: 0; display: flex; align-items: center; flex-wrap: wrap; row-gap: .35rem; }\n  #census-demo .cd-name { font-size: 1.05rem; font-variant: small-caps; letter-spacing: .12em;\n    color: var(--ink-strong); text-decoration: none; }\n  #census-demo .cd-name:hover { text-decoration: underline; }\n  #census-demo .of { margin: .45rem 0 0; font-size: .78rem; color: var(--faint); }\n  details.fam > summary { list-style:none; cursor:pointer; padding:.3rem .15rem .45rem; }\n  details.fam > summary::-webkit-details-marker { display:none; }\n  details.fam > summary .row { display:flex; align-items:baseline; gap:.55rem; flex-wrap:wrap; }\n  details.fam > summary .lab { flex:0 0 auto; min-width:7rem; font-size:.6rem; letter-spacing:.18em;\n    text-transform:uppercase; color:var(--faint); }\n  details.fam > summary .en { font-size:1.15rem; font-variant:small-caps; letter-spacing:.14em; color:var(--ink-strong);\n    overflow-wrap:anywhere; min-width:0; }\n  details.fam > summary .he.none { font-family:Georgia,serif; font-size:.85rem; font-style:italic; color:var(--argaman-dim); }\n  /* the name slot's absence, said in words — same voice as the title slot's */\n  .en.none { font-family:Georgia,serif; font-size:.8rem; font-style:italic; color:var(--faint);\n    font-variant:normal; letter-spacing:normal; }\n    /* THE DOOR INVERTS THE READER, deliberately. Inside a book the Hebrew is\n     the text and the English hangs under it; on the door a reader is\n     looking for a book by the name they know, and the word records are\n     extra rather than the point. So the English leads and the Hebrew\n     stands small beside it — still the work's own name, still pressable,\n     still wearing the license of whatever record reads it. Owner's\n     ruling, 2026-09-06. */\n  /* the hover, in the page's colors: linen or panel by the reader's face,\n     a gold-dim edge, rounded like every other card here, and narrow\n     enough to read as a sentence rather than a banner */\n  .tip { position:fixed; z-index:60; max-width:min(26rem, calc(100vw - 1.4rem)); padding:.45rem .6rem;\n    background:var(--bg); color:var(--ink); border:1px solid var(--bronze-dim);\n    border-radius:.5rem; box-shadow:var(--shadow-card); font-size:.76rem;\n    line-height:1.45; pointer-events:none; }\n  .tip[hidden] { display:none; }\n  details.fam > summary .row .fam-he { margin-inline-start:.6rem; }\n  details.fam > summary .row .fam-he .he { font-size:1rem; }\n  details.fam > summary .row .fam-he .g { font-size:.62rem; }\n  /* The two columns. A shelf's heading and a book's row are the same\n     shape: what a reader is looking for on the left, the work's own\n     Hebrew on the right. On a phone the columns stack, because two\n     columns across 412 pixels is two columns of nothing. */\n  .colheads { display:grid;\n    grid-template-columns:minmax(0,7rem) minmax(0,1fr) minmax(0,7rem) minmax(0,1fr); gap:0 .9rem;\n    margin:.2rem 0 .5rem; padding-bottom:.3rem; border-bottom:1px solid var(--line); }\n  .colheads .ch { font-size:.6rem; letter-spacing:.14em; text-transform:uppercase;\n    color:var(--faint); }\n  /* the reading's head spans the row's last two tracks, as the reading does (.col-he) */\n  .colheads .ch:nth-child(3) { grid-column:3 / -1; }\n  details.fam > summary .row:first-child, .atlas-row.built, .bookcard .row {\n    display:grid; grid-template-columns:minmax(0,7rem) minmax(0,1fr) minmax(0,7rem) minmax(0,1fr);\n    gap:0 .9rem; align-items:baseline; }\n  .col-en, .col-he { min-width:0; display:flex; flex-wrap:wrap; align-items:baseline;\n    gap:.1rem .5rem; }\n  /* placed, not left to source order: the Hebrew column carries right-to-left\n     text and the grid was seating it first. Naming the track is the one\n     way this cannot drift. */\n  /* A ROW IS ONE THING, AND NOW IT LOOKS LIKE ONE. The owner drew a box\n     round the shelf head and round a book row, 2026-09-07. Four cells with\n     independent stacks read as four columns of loose parts until something\n     says where one book ends and the next begins — especially on a phone,\n     where a wrapped attestation can be taller than the name beside it. The\n     hairline is the page’s own line color and the ground is untouched, so\n     the shelf gains a grid and not a stack of cards. */\n  /* THE READING CARRIES TEKHELET, NOT THE CARD. This said the opposite until\n     2026-09-15 — a whole card on the door is one book's reading, so the card\n     took the wash — and it was wrong twice over.\n\n     Wrong in fact: a card holds a name, a Hebrew title, an attestation, a\n     license and a reading, and only the last of those is a reading. Four\n     things wore a channel that names none of them.\n\n     Wrong in effect: every atlas row on this door is built, all sixty-three\n     of them, so the fill separated nothing from nothing. Measured on a phone\n     it came to 6,253px of wash on a 6,101px page — the blue was not a mark on\n     the page, it was the page, and it turned linen in daylight blue-grey.\n\n     And the reader had the rule all along: a reading is tekhelet INK, on the\n     reading itself, with background:none (zone.html, .wb > .g). The wash is\n     defined there and used as a background exactly zero times. The door was\n     painting its readings argaman — this project's own prose — so tekhelet\n     had no element to sit on, and it went onto the card to get onto the page\n     at all. Put the channel back on the reading and the fill has no job.\n\n     The card keeps its border and radius: that is the shelf's grid, and it is\n     the page's own line color over untouched ground. */\n  .atlas-row.built, details.fam > summary .row:first-child {\n    border:1px solid var(--line); border-radius:.55rem; padding:.4rem .6rem; }\n  .atlas-row.built + .atlas-row.built { margin-top:.3rem; }\n  /* related books in one frame (the owner, 2026-10-03), each its own card */\n  .book-group { display:block; margin:.3rem 0; padding:.3rem; border:1.5px solid var(--bronze-dim); border-radius:1.15rem; }\n  .book-group > .atlas-row.built + .atlas-row.built { margin-top:.3rem; }\n  .atlas-row.built + .book-group, .book-group + .atlas-row.built { margin-top:.3rem; }\n  .book-group:not(:has(.atlas-row:not([hidden]))) { display:none; }\n  /* A commentary HANGS OFF the book it is read in. Drawn full width with a\n     rule across the top, it sat in the gap between two cards and read as\n     belonging to whichever one the eye landed on. Indented to the card's own\n     inset, with the rule turned down its leading edge and its type sized to\n     the rows around it, it says what it is: a second way into the book\n     above it. */\n  .atlas-row.built + .sub-book { margin:.16rem 0 0 1.1rem; padding:.34rem .6rem .34rem .8rem;\n    border-top:0; border-inline-start:2px solid var(--line); border-radius:0 .3rem .3rem 0; }\n  .atlas-row.built + .sub-book .en { font-size:.84rem; }\n  .atlas-row.built + .sub-book .of { font-size:.72rem; }\n  .sub-book + .atlas-row.built { margin-top:.3rem; }\n  .atlas-row.g24 { border-color:var(--bronze); }\n  /* the head of a shelf is the frame round its books, not another book; its edge is gold like every edge (the owner, 2026-10-03: \"i would keep all borders gold\") */\n  details.fam > summary .row:first-child { border-color:var(--bronze); background:var(--cell-wash); }\n  .pair { display:contents; }\n  .col-en { grid-column:1; }\n  /* A book sits under its corpus, and the eye should be able to see that\n     without reading anything: the name is indented, and only the name, so\n     the other three columns stay in the lines the heads named. */\n  .atlas-row.built .col-en { padding-inline-start:1.9rem; }\n  /* THE WHOLE CARD OPENS ITS BOOK (the owner, 2026-10-03: \"if i click\n     anywhere i highlighted red it should go into genesis\"). The book's own\n     link is stretched over its card; the card's own controls (the attested\n     chip, the license, anything pressable on the Hebrew side) stand above it\n     and keep their own presses. A card listing several files has more than\n     one place to go, so it is left as it is. */\n  .atlas-row.built:not(.g24) { position:relative; }\n  .atlas-row.built:not(.g24) .col-en a.aw::after { content:\"\"; position:absolute; inset:0; border-radius:inherit; }\n  /* a book's name breaks only between its words (30 November 2026: «Deuteronom / y» and «Lamentation / s» at\n     1280): the column holds the longest name whole */\n  .col-en a.aw { overflow-wrap:normal; }\n  .atlas-row.built:not(.g24) .chip, .atlas-row.built:not(.g24) .col-he a, .atlas-row.built:not(.g24) .col-he button,\n  .atlas-row.built:not(.g24) .col-he [role=\"button\"],\n  .atlas-row.built:not(.g24) .fam-he > .g { position:relative; z-index:1; }\n  /* the reading under the Hebrew opens the word's card, as the word does */\n  .fam-he > .g { cursor:pointer; }\n  .col-att { grid-column:2; }\n  .col-he { grid-column:3 / -1; }\n  /* THE FILING SWITCH. Two shapes of one shelf, and the reader says which.\n     Neither is default-by-nature: the page opens on the thirty-nine because\n     those are the addresses that serve, and remembers whichever the reader\n     last chose. The switch never touches [hidden] — that flag is the search\n     box's, and one flag written by two hands is a row that disappears for a\n     reason nobody can name. */\n  .filing-pick { display:flex; gap:.4rem; margin:.1rem 0 .55rem; }\n  .filing-pick .fp { font:inherit; font-size:.62rem; letter-spacing:.12em; text-transform:uppercase;\n    color:var(--faint); background:none; border:1px solid var(--line); border-radius:999px;\n    padding:.2rem .6rem; cursor:pointer; }\n  .filing-pick .fp:hover { color:var(--ink); border-color:var(--bronze); }\n  .filing-pick .fp.on { color:var(--sel); border-color:var(--bronze); background:var(--press-wash); box-shadow:0 0 0 1px var(--bronze); }\n  .filing-24 { display:none; }\n  body[data-filing=\"24\"] .filing-39 { display:none; }\n  body[data-filing=\"24\"] .filing-24 { display:block; }\n  /* a gathered book names itself and then every file it is shipped in */\n  .atlas-row.g24 .col-en .g24-name { color:var(--ink-strong); }\n  .atlas-row.g24 .col-en { align-items:flex-start; }\n  .atlas-row.g24 .g24-name { flex:0 0 100%; }\n  .atlas-row.g24 .g24-files { display:flex; flex-wrap:wrap; gap:.05rem .6rem; margin-top:.2rem;\n    padding:.25rem .55rem; border:1px solid var(--line); border-radius:.5rem;\n    background:var(--cell-wash); max-width:100%; min-width:0; }\n  .atlas-row.g24 .col-en .aw { font-size:.82rem; color:var(--muted); }\n  .atlas-row.g24 .col-en .aw:hover { color:var(--ink-strong); }\n  .col-att { min-width:0; display:flex; flex-wrap:wrap; align-items:baseline;\n    gap:.1rem .4rem; }\n  /* a chip that rides beside a reading is spaced off it; a chip that IS\n     the whole cell must start where its column starts, or the column is\n     strict everywhere except to the eye */\n  .col-att > .chip:first-child { margin-inline-start:0; }\n  .atlas-row .fam-he { margin-inline-start:0; }\n  /* THE PHONE KEEPS ITS COLUMNS. This block used to dissolve the four\n     cells into one wrapping flex line, and the result was that every\n     row broke in a different place: a book with no attestation put its\n     name, Hebrew and license on one line, and the book under it put\n     three on the first line and the license alone on the second.\n     Nothing lined up with anything. So the narrow screen folds the\n     four tracks into two rather than abandoning them: the name and\n     the work’s own Hebrew on the first line, and under each the\n     chip that answers for it — who attests the name, what the\n     reading is released under. Same four cells, same two columns,\n     every row, whether or not a cell has anything in it. */\n  @media (max-width:640px) {\n    .colheads { display:none; }\n    /* TWO COLUMNS THAT DO NOT SHARE ROWS. The wrappers stop being invisible\n       here and become the columns themselves: the name with its\n       attestation under it, the Hebrew with its reading and then the\n       license that reading is released under, each stack finding its own\n       height. Under one grid both stacks were forced onto shared rows, so\n       a license sat wherever the taller of the two names ended — lined up\n       with the other licenses and floating away from its own reading. */\n    details.fam > summary .row:first-child, .atlas-row.built, .bookcard .row {\n      display:flex; align-items:flex-start; gap:0 .7rem; }\n    .pair { display:flex; flex-direction:column; align-items:flex-start;\n      gap:.1rem; flex:1 1 0; min-width:0; }\n    .col-en, .col-he, .col-att { grid-column:auto; grid-row:auto; max-width:100%; }\n    /* the attestation sits under the name, so it carries the name’s\n       indent with it or the nesting reads as broken */\n    .atlas-row.built .col-att { padding-inline-start:1.9rem; }\n  }\n    .atlas-row .fam-he .he { font-size:.92rem; color:var(--shani); }\n  .col-he .fam-he, details.fam > summary .fam-he { display:inline-flex; flex-direction:column; align-items:flex-start; gap:.05rem; }\n  .col-he .fam-he .he, details.fam > summary .fam-he .he { font-family:\"Frank Ruehl CLM\",\"David Libre\",\"SBL Hebrew\",Georgia,serif;\n    font-size:1.3rem; color:var(--shani); }\n    /* a gloss the reader ruled, marked as theirs rather than the catalog's\n     first answer — the same underline the book pages use for a chosen\n     reading, so one gesture reads the same everywhere on the site */\n  /* (no mark: the owner, 2026-10-03, \"no special treatments\" — a ruled\n     reading reads like any other) */\n  .col-he .fam-he .g, details.fam > summary .fam-he .g { font-size:.7rem; color:var(--tekhelet-ink); }\n  /* the license rides beside every printed reading and every backed\n     force-read, in the same quiet chip the reader's card uses */\n  details.fam > summary .chip, .col-att .chip, .demo-he .g .chip, #bkcard .chip, #census-demo .chip {\n    display:inline-block; margin-inline-start:.45rem; font-size:.6rem; letter-spacing:.06em;\n    font-variant:normal; font-style:normal; color:var(--muted);\n    border:1px solid var(--line); border-radius:.6rem; padding:.06rem .45rem; white-space:nowrap;\n    /* an attestor's full descriptor is a sentence; the chip shows its head\n       and carries the whole of it on hover — a chip that printed the whole\n       descriptor pushed the door sideways off a phone */\n    max-width:11em; overflow:hidden; text-overflow:ellipsis; vertical-align:bottom; }\n  /* EXCEPT IN ITS OWN COLUMN. The attestation has a track of its own now, and\n     it was still being cut at eleven characters with the rest of that track\n     empty beside it — the ellipsis was solving a problem the columns had\n     already solved. In its cell it wraps to the width it was given. The\n     license chip keeps the short form: it rides beside readings elsewhere on\n     this page, where there is no column to fill. */\n  .col-att .chip, details.fam > summary .col-att .chip { max-width:100%; white-space:normal; overflow:visible; text-overflow:clip; }\n  /* THE ATTESTATION RESTS FOLDED (the owner, 2026-10-02: it took the row's room). The\n     chip says that a source attests the name; a press opens which one. The whole\n     sentence stays in the page, so a reader of the markup and every check still\n     meet it; only its second half waits behind the press. */\n  .chip.att { cursor:pointer; }\n  /* a work the owner has called in progress says so on its row (work-status-rule-v1-a-work-the-owner-calls-in-progress-says-so-on-the-door-and-on-every-page-of-it): this project's own voice, argaman, in the gold frame every chip wears; the words are the ruling file's */\n  .wip { display:inline-block; margin-inline-start:.45rem; padding:0 .4rem; border:1px solid var(--chip-line); border-radius:.6rem; font-size:.62rem; letter-spacing:.06em; line-height:1.5; color:var(--argaman); vertical-align:.1em; white-space:nowrap; cursor:help; }\n  .chip.att .att-v { display:none; }\n  .chip.att::after { content:\" \\25B8\"; color:var(--faint); }\n  .chip.att.open .att-v { display:inline; }\n  .chip.att.open::after { content:\"\"; }\n  /* WHAT IS NOT HERE DOES NOT SHOUT. The count of corpuses with nothing\n     readable in them was the largest, brightest thing on the page — gold\n     small-caps at 1.15rem, counting what a reader cannot open. It reads in\n     the register of an absence now, the same faint the empty slots use. */\n  details.fam.waiting-fams > summary .en, details.fam.commentary > summary .en { font-size:.72rem; font-variant:normal; letter-spacing:.1em; color:var(--faint); }\n  .commentary-list { gap:0; }\n  .commentary-list a.sub-book:first-child { border-top:0; }\n  details.fam > summary .of[title] { cursor:help; }\n  #wcard .w-open { display:flex; align-items:baseline; gap:.55rem; flex-wrap:wrap; margin:.1rem 0 .45rem;\n    padding-bottom:.4rem; border-bottom:1px solid var(--line); }\n  #wcard .w-open[hidden] { display:none; }\n  #wcard .w-open .lab { flex:0 0 auto; font-size:.6rem; letter-spacing:.18em; text-transform:uppercase; color:var(--faint); }\n  #wcard .w-open .wo-link { font-size:.92rem; font-variant:small-caps; letter-spacing:.1em; color:var(--ink-strong); }\n  /* the slot holds a name and then what is said about it, and the two are one\n     flex item of the row above — so the row’s gap never fell between them and\n     “Daniel” ran straight into “awaiting a named source” */\n  .w-open .slot { display:inline-flex; align-items:baseline; flex-wrap:wrap; gap:.1rem .5rem; min-width:0; }\n  .fam-he .fw { font:inherit; color:inherit; background:none; border:none; padding:0; cursor:pointer; }\n  .fam-he .fw:hover { color:var(--ink-strong); }\n  .fam-he .fw.inert { cursor:default; }\n  /* The word's own record, on this page — and it is the reader's card, not a\n     new one. The door had grown its own list-shaped thing for the same job the\n     HUD already does, which made the way in look like a different building\n     than the rooms for the second time. Every rule below is zone.html's, with\n     the same tokens: the head is the word, the reading stands under its own\n     label, the routes are pills with one lit, and the record beneath carries\n     the source and the license that never scroll away. */\n  #wcard { position:fixed; z-index:70; max-width:23rem; width:min(23rem,92vw); max-height:min(84vh,50rem);\n    left:50%; transform:translateX(-50%); bottom:1rem;\n    display:flex; flex-direction:column; overflow-y:auto; overflow-x:hidden;\n    background:var(--bg); border:1px solid var(--bronze-dim); border-radius:.7rem;\n    padding:.85rem 1.05rem; box-shadow:var(--shadow-card); }\n  #wcard[hidden] { display:none; }\n  #wcard .head { display:flex; justify-content:space-between; align-items:baseline; gap:.6rem;\n    border-bottom:1px solid var(--line); padding-bottom:.4rem; margin-bottom:.3rem; flex:0 0 auto; }\n  #wcard .head b { font-size:1.55rem; color:var(--ink-strong);\n    font-family:\"Frank Ruehl CLM\",\"Frank Ruehl\",\"David Libre\",\"SBL Hebrew\",Georgia,serif; }\n  #wcard .head button { background:none; border:0; color:var(--link); font-size:1.15rem; cursor:pointer; }\n  #wcard p { margin:.45rem 0; }\n  #wcard .r-now { flex:0 0 auto; margin:.1rem 0 .35rem; padding-bottom:.35rem;\n    border-bottom:1px solid var(--line); direction:ltr; }\n  #wcard .r-now .k { display:block; color:var(--faint); font-size:.68rem;\n    letter-spacing:.08em; text-transform:uppercase; }\n  #wcard .r-now .v { display:block; color:var(--ink-strong); font-size:.94rem; line-height:1.3;\n    overflow-wrap:anywhere; max-height:3.9em; overflow-y:auto; overflow-x:hidden; }\n  #wcard .r-now .v.none { color:var(--argaman-dim); font-style:italic; }\n  #wcard .r-label { margin:.5rem 0 .3rem; color:var(--faint); font-size:.74rem;\n    letter-spacing:.06em; text-transform:uppercase; }\n  /* the order row, one pill per position of DEF_POSITIONS. A position a book\n     cannot answer is dimmed and struck, never hidden — the question stands\n     even where the evidence has not arrived. */\n  .def-order { display:flex; flex-wrap:wrap; gap:.3rem; margin:0 0 .45rem; }\n  .def-order .dfp { font:inherit; font-size:.6rem; letter-spacing:.1em; text-transform:uppercase;\n    color:var(--faint); background:none; border:1px solid var(--line); border-radius:999px;\n    padding:.16rem .55rem; cursor:pointer; }\n  .def-order .dfp:hover:not(:disabled) { color:var(--ink); border-color:var(--bronze); }\n  .def-order \n  /* THE POSITION IN FORCE IS A READER'S SELECTION, so it wears the channel the\n     contract gives a reader's selection. It wore gold, then blue for a\n     single day, and now wears gold again at its amber value — because the\n     owner ruled on 2026-09-10 that gold is not a final color but the\n     in-process one, and a selection is the most in-process thing on the\n     page. Blue could not keep it: blue is the reading now, and a blue\n     selection would have left the page saying \"selected\" and \"English\" in\n     one color. It is told apart from the frame by behaving like a selection,\n     arriving under the reader's hand and leaving with it, which is the thing\n     the check asserts. */\n\n  .dfp.on { color:var(--sel); border-color:var(--bronze); background:var(--press-wash); box-shadow:0 0 0 1px var(--bronze); }\n  .def-order .dfp.waiting { opacity:.45; cursor:not-allowed;\n    text-decoration-thickness:1px; }\n  #wcard .r-pills { display:flex; flex-wrap:wrap; gap:.35rem; direction:ltr;\n    overflow-y:auto; overflow-x:hidden; min-height:4.6rem; max-height:34vh; }\n  /* A PILL IS A HANDLE, NOT THE READING. Some routes carry a paragraph — the\n     Daniel entry runs sixty words — and one of them filled the whole band, so\n     the band showed the middle of a single reading and the thirty others were\n     scrolled out of reach. A pill is clamped to two lines; the reading it\n     selects prints in full in the band above, which is what that band is for. */\n  #wcard .r-pills button { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;\n    overflow:hidden; }\n  #wcard .r-pills button { border:1px solid var(--line); background:var(--bg); color:var(--muted);\n    border-radius:.9rem; padding:.22rem .7rem; font:inherit; font-size:.76rem; cursor:pointer;\n    max-width:100%; text-align:left; white-space:normal; overflow-wrap:anywhere; }\n  /* a pressed cell, one rule everywhere (the owner, 2026-10-03): the gold\n     drawn twice as heavy, the linen a step darker, the letters bold in their\n     own ink, the regular blue, worn bold, for a reading (the owner, 2026-10-10:\n     \"i dont like our bold that much\": the bold is the weight, not a deeper\n     blue) */\n  #wcard .r-pills button[aria-pressed=\"true\"] { color:var(--tekhelet-ink); font-weight:bold; border-color:var(--bronze); background:var(--press-wash); box-shadow:0 0 0 1px var(--bronze); }\n  #wcard .d-card { margin-top:.55rem; border-top:1px solid var(--line); padding-top:.45rem;\n    flex:0 0 auto; display:flex; flex-direction:column; overflow:hidden; max-height:32vh; }\n  #wcard .d-body { flex:1 1 auto; min-height:1.2rem; overflow-y:auto; color:var(--ink); font-size:.86rem; }\n  #wcard .d-foot { flex:0 0 auto; padding-top:.15rem; color:var(--muted); font-size:.78rem; }\n  #wcard .d-foot a { color:var(--link); }\n  #wcard .lic-chip { display:inline-block; margin-inline-start:.45rem; padding:.02rem .5rem;\n    border-radius:999px; background:var(--cell-wash); border:1px solid var(--chip-line);\n    color:var(--shesh); font-size:.72rem; }\n  #wcard .prov { color:var(--faint); font-size:.72rem; margin:.35rem 0 0; }\n  /* P — the sources carrying the same record as the selected reading. Same\n     rules as the reader's card: a corroboration is not a louder kind of\n     source, so it wears the same chip at a smaller weight. */\n  #wcard .d-also { margin:.3rem 0 0; padding-top:.3rem; border-top:1px dotted var(--line);\n    display:flex; flex-wrap:wrap; align-items:baseline; gap:.3rem .45rem; }\n  #wcard .d-also-lab { flex:1 0 100%; color:var(--faint); font-size:.66rem;\n    letter-spacing:.08em; text-transform:uppercase; }\n  #wcard .d-also-m { font:inherit; font-size:.74rem; color:var(--muted); cursor:pointer;\n    background:var(--bg); border:1px solid var(--line); border-radius:.6rem;\n    padding:.16rem .55rem; text-align:left; max-width:100%; }\n  #wcard .d-also-m:hover { border-color:var(--bronze); color:var(--ink); }\n  #wcard .d-also-read { display:block; color:var(--faint); font-size:.68rem; }\n  #wcard .d-also-more { font:inherit; font-size:.72rem; color:var(--muted);\n    background:var(--bg); border:1px solid var(--line); border-radius:.5rem;\n    padding:.16rem .4rem; cursor:pointer; max-width:100%; }\n  #wshade { position:fixed; inset:0; background:var(--shade); z-index:69; }\n  #wshade[hidden] { display:none; }\n  details.fam > summary .of { color:var(--faint); font-size:.74rem; font-variant:normal; letter-spacing:normal; }\n  /* THE FOLD ARROW IS PART OF THE NAME, not a fifth column. It used to hang\n     off the row itself, and a row is a grid — so the arrow became a grid\n     item and got auto-placed: a whole row of its own above the four cells\n     on a wide screen, and a third row below them on a phone. Put on the\n     name cell instead it is simply the first thing in that cell, at every\n     width, and the four tracks stay four. */\n  details.fam > summary > .row:first-child .col-en::before { content:\"\\25B8\"; color:var(--muted); font-size:.8rem; }\n  details.fam[open] > summary > .row:first-child .col-en::before { content:\"\\25BE\"; }\n  details.fam > summary:hover .en { color:var(--shesh); }\n  .fgroups { display:flex; flex-direction:column; gap:.55rem; }\n  .fgroups > .fold-line { display:block; margin:0; padding:.05rem .35rem; color:var(--faint); font-size:.76rem; }\n  .fgroups > .fold-line.slots { font-style:italic; font-size:.7rem; }\n  /* A work not yet built: its recorded id and its measured size, quiet and\n     unlinked — nothing links to nothing. A built work seated elsewhere links\n     to its own page and says where it reads. */\n  .atlas-row { display:flex; align-items:baseline; gap:.6rem; padding:.16rem .35rem;\n    font-size:.8rem; color:var(--faint); text-decoration:none; flex-wrap:wrap; min-width:0; }\n  .atlas-row .aw { color:var(--muted); unicode-bidi:plaintext; flex:1 1 auto; min-width:0;\n    overflow-wrap:anywhere;\n    font-family:\"Frank Ruehl CLM\",\"David Libre\",\"SBL Hebrew\",Georgia,serif; }\n  .atlas-row .au { font-size:.68rem; white-space:nowrap; }\n  .atlas-row button.aw { font:inherit; font-family:\"Frank Ruehl CLM\",\"David Libre\",\"SBL Hebrew\",Georgia,serif;\n    text-align:start; background:none; border:0; padding:0; cursor:pointer; }\n  .atlas-row button.aw:hover, .atlas-row button.aw:focus-visible { color:var(--ink-strong); }\n  a.atlas-row.built .aw { color:var(--muted); }\n  a.atlas-row.built:hover .aw { color:var(--ink-strong); }\n  /* A built row is a book: the zone's own title words first (each opens its\n     record — the same global card as everywhere), then the name as the way\n     in, then the zone's counts. One law for the curated two and the fleet's\n     thousands alike. */\n  span.atlas-row.built { color:var(--faint); }\n  span.atlas-row.built .fam-he .he { font-family:\"Frank Ruehl CLM\",\"David Libre\",\"SBL Hebrew\",Georgia,serif;\n    font-size:.95rem; color:var(--shani); }\n  span.atlas-row.built .fam-he .fw { font:inherit; color:inherit; background:none; border:none;\n    padding:0; cursor:pointer; }\n  span.atlas-row.built .fam-he .fw:hover { color:var(--ink-strong); }\n  span.atlas-row.built .fam-he .fw.inert { cursor:default; }\n  span.atlas-row.built a.aw { color:var(--muted); text-decoration:none; }\n  span.atlas-row.built a.aw:hover { color:var(--ink-strong); }\n  /* The book's own record, on this page — the masthead's frame at book\n     grain. What a ledger records stands as itself; what none records says\n     so; the force-read is the bridge id read plainly, and the family line\n     is the family ledger's own, its Hebrew word a way into the word's\n     record like anywhere else on the door. */\n  #bkcard { position:fixed; z-index:70; max-width:26rem; width:min(26rem,92vw); max-height:min(84vh,40rem);\n    left:50%; transform:translateX(-50%); bottom:1rem;\n    display:flex; flex-direction:column; overflow-y:auto; overflow-x:hidden;\n    background:var(--bg); border:1px solid var(--line); border-radius:.7rem;\n    padding:.85rem 1.05rem; box-shadow:var(--shadow-card); }\n  #bkcard[hidden] { display:none; }\n  #bkcard .head { display:flex; justify-content:space-between; align-items:baseline; gap:.6rem; }\n  #bkcard .head b { font-size:.9rem; color:var(--muted); font-weight:normal; overflow-wrap:anywhere; }\n  #bkcard .head button { background:none; border:0; color:var(--link); font-size:1.15rem; cursor:pointer; }\n  #bkcard .row { display:flex; align-items:baseline; gap:.55rem; flex-wrap:wrap; margin:.3rem 0; }\n  #bkcard .lab { flex:0 0 auto; min-width:7rem; font-size:.6rem; letter-spacing:.18em;\n    text-transform:uppercase; color:var(--faint); }\n  #bkcard .en { font-size:1.05rem; font-variant:small-caps; letter-spacing:.12em; color:var(--muted);\n    overflow-wrap:anywhere; min-width:0; }\n  #bkcard .he.none { font-family:Georgia,serif; font-size:.85rem; font-style:italic; color:var(--argaman-dim); }\n  #bkcard .slot { display:inline-flex; flex-direction:column; align-items:flex-start; gap:.1rem; }\n  #bkcard .att-line { font-size:.7rem; line-height:1.5; overflow-wrap:anywhere; }\n  #bkcard .att-line a { color:var(--link); }\n  #bkcard .att-held { color:var(--faint); font-style:italic; }\n  #bkcard .slot .fam-he { display:inline-flex; flex-direction:column; align-items:flex-start; gap:.05rem; }\n  #bkcard .slot .fam-he .he { font-family:\"Frank Ruehl CLM\",\"David Libre\",\"SBL Hebrew\",Georgia,serif;\n    font-size:1.2rem; color:var(--shani); }\n  #bkcard .slot .fam-he .g { font-size:.7rem; color:var(--tekhelet-ink); }\n  #bkcard .slot .of .en { font-size:.85rem; }\n  #bkcard .of { color:var(--faint); font-size:.76rem; }\n  #bkcard .prov { color:var(--faint); font-size:.72rem; margin:.35rem 0 0; }\n  /* One quiet fold per group. Its face is the summary line built above —\n     each folded thing named with its count — so collapsed is shorter, never\n     blinder. Closed is the resting state; the search box opens it when a\n     match would otherwise be out of sight. */\n  .workgroup details.fold { border-top:1px solid var(--line); }\n  .workgroup details.fold > summary { list-style:none; cursor:pointer;\n    padding:.4rem .9rem; color:var(--faint); font-size:.72rem; font-style:italic;\n    display:flex; align-items:baseline; gap:.45rem; }\n  .workgroup details.fold > summary::-webkit-details-marker { display:none; }\n  .workgroup details.fold > summary::before { content:\"\\25B8\"; font-style:normal;\n    color:var(--muted); transition:transform 140ms; }\n  .workgroup details.fold[open] > summary::before { content:\"\\25BE\"; }\n  .workgroup details.fold > summary:hover { color:var(--ink); }\n  .workgroup details.fold .fold-line { display:block; margin:0; padding:.05rem .9rem .4rem; }\n  a.sub-book { display:block; padding:.6rem .9rem .6rem 1.7rem; border-top:1px solid var(--line);\n    text-decoration:none; color:var(--ink); }\n  a.sub-book:hover { background:var(--cell-wash); }\n  a.sub-book .en { display:block; font-size:.98rem; color:var(--muted); }\n  a.sub-book .of { display:block; margin-top:.2rem; color:var(--faint); font-size:.78rem; }\n  footer { margin-top:2.2rem; color:var(--faint); font-size:.78rem; }\n  footer .open-claim { margin-top:.9rem; padding-top:.7rem; border-top:1px solid var(--line); }\n  footer a { color:var(--muted); }\n  /* the polish layer — same as the reader's: motion that acknowledges a\n     press, focus a keyboard can see, selection in the reader's own gold tint */\n  * { -webkit-tap-highlight-color: transparent; scrollbar-width: thin; scrollbar-color: var(--line) transparent; }\n  ::selection { background: var(--sel-text); color: inherit; }\n  *::-webkit-scrollbar { width: 8px; height: 8px; }\n  *::-webkit-scrollbar-thumb { background: var(--line); border-radius: 999px; }\n  *::-webkit-scrollbar-thumb:hover { background: var(--bronze); }\n  a, summary, button, input { transition: color 120ms ease, border-color 120ms ease, background-color 120ms ease; }\n  :focus-visible { outline: 2px solid var(--sel); outline-offset: 2px; border-radius: 3px; }\n  @media (prefers-reduced-motion: reduce) { a, summary, button, input { transition: none; } }\n  .ways { display:flex; justify-content:center; flex-wrap:wrap; gap:1.4rem; margin:1.8rem 0 .9rem; }\n  .face { border:0; background:none; padding:0; color:var(--muted); font:inherit;\n    font-size:.85rem; letter-spacing:.04em; cursor:pointer; }\n  .face.is-here { color:var(--ink-strong); cursor:default; }\n  .face:hover { color:var(--ink-strong); }\n  /* the three addresses off the door stand in one quiet row at the foot of the\n     page; a sub-page wears the name at its head as its way home */\n  a.alt-face { text-decoration:none; }\n  /* the way to the bench. One quiet line above the footer: the order\n     switch governs every card on the site, and a reader who wants to know\n     what it is should not have to find a book first. */\n  .poc-link { margin:1.2em 0 .4em; font-size:.9em; }\n  .poc-link a { color:var(--muted); }\n\n  /* a rule that stands on the books: its kinds, what each does, and the\n     addresses where it fires — links into the book at the verse */\n  .rd-kindline { margin:.7em 0 .15em; display:flex; flex-wrap:wrap; gap:.5em; align-items:baseline; }\n  .rd-kv { color:var(--ink-strong); font-weight:600; }\n  .rd-kdrawn { color:var(--muted); font-size:.88em; }\n  .rd-kn { margin-left:auto; color:var(--faint); font-size:.82em; }\n  .rd-kat { margin:.1em 0 .5em; font-size:.92em; line-height:1.75; }\n  .rd-note { color:var(--muted); }\n  .rd-hide { margin:.9em 0 0; padding-top:.6em; border-top:1px solid var(--line);\n             color:var(--muted); font-size:.9em; }\n\n  .cc-sw { display:inline-block; width:1.1em; height:1.1em; border-radius:.25em;\n           border:1px solid var(--line); vertical-align:-.15em; }\n  /* THE CHANNELS, LAST WORD. Everything above this builds boxes; this says who\n     is speaking inside them, and it is last so no container's own color can\n     quietly take a channel back. Hebrew is the corpus. A gloss is a\n     dictionary's reading of it. \"none\" is this project saying the record\n     holds nothing here, which is our own voice and not an absence of one. */\n  .fam-he .he, .col-he .he, #bkcard .slot .fam-he .he,\n  .bookcard .he, a.sub-work .he, span.atlas-row .fam-he .he,\n  .pc-hudwrap .head b { color:var(--shani); background:none;\n    border-radius:.5em; padding:.02em .3em; }\n  .he.none, .en.none, .fam-he .he.none, #bkcard .he.none { color:var(--argaman-dim);\n    background:none; padding:0; font-style:italic; }\n  span.g, a.titleway .g, .bookcard .g, .atlas-row .g { color:var(--tekhelet-ink); }\n  /* a reading already standing on a tekhelet card is not washed a second time */\n  .atlas-row.built .g, details.fam > summary .row:first-child .g { background:none; padding:0; }\n  /* THE READINGS WEAR A STEADIER FACE. The owner, 2026-10-02: Georgia's hairline strokes at ten pixels let the soft blue fade toward gray and the letters wobble. Every rule that paints text tekhelet, and only those, sets it in Source Serif 4 at medium weight (SIL Open Font License 1.1, its license beside it at /fonts/); the purple, the Hebrew and the frame keep their faces. Two files: plain Latin always, accents and Greek only on a page that uses them. */\n  @font-face { font-family:'reading'; src:url('/fonts/reading-latin-500.woff2') format('woff2'); font-weight:500; font-style:normal; font-display:swap; unicode-range:U+0020-007E, U+00A0-00FF, U+2000-206F, U+FB01-FB02; }\n  @font-face { font-family:'reading'; src:url('/fonts/reading-ext-500.woff2') format('woff2'); font-weight:500; font-style:normal; font-display:swap; unicode-range:U+0100-024F, U+0370-03FF, U+1E00-1FFF, U+2100-22FF; }\n  a.titleway:hover .g, .col-he .fam-he .g, details.fam > summary .fam-he .g, #bkcard .slot .fam-he .g, span.g, a.titleway .g, .bookcard .g, .atlas-row .g { font-family:'reading', Georgia, serif; font-weight:500; }\n  /* a plain label in our own voice, before a name: lowercase, a colon, no weight (the owner, 2026-10-02) */\n  .kind { font-size:.66rem; letter-spacing:.03em; color:var(--muted); font-variant:normal; text-transform:none; margin-inline-end:.4rem; }\n  /* AN ATTESTED NAME IS BLUE (the owner, 2026-10-02): an English name stands on this site only because a licensed source attests it, so the name itself speaks in the reading's channel, tekhelet, in the reading's face. The attestation chip beside it keeps its own color; a name nothing attests stays in our own voice. */\n  details.fam > summary .en.attested, .bookcard .en.attested, span.atlas-row.built a.aw.attested { color:var(--tekhelet-ink); font-family:'reading', Georgia, serif; font-weight:500; }\n  span.atlas-row.built a.aw.attested:hover, details.fam > summary:hover .en.attested { color:var(--tekhelet-ink); text-decoration:underline; text-decoration-color:var(--bronze-dim); text-underline-offset:.18em; }\n  /* THE SEARCH HIDES A ROW BY ITS hidden FLAG, and a row's own display rule was\n     overriding the flag, so every query showed every book (found 2026-10-02).\n     hidden means hidden, whatever else the element is. */\n  [hidden] { display:none !important; }\n\n  /* THE SCROLL'S GROUND IS WOVEN LINEN, AND ONLY THAT (the owner, 2026-10-03:\n     \"if you go that watermark sparse should we just take it out\", \"idk about\n     the watermarks or burnt edges. i like woven though\"). Warp and weft drawn\n     by noise, so no two threads are spaced alike, a long slub and a faint\n     cloud under them; no tear, no scorch, no water mark, no rim. The bare\n     ground stays light enough that every ink clears 4.5:1 on it. Paint only:\n     no box moves. */\n  body {\n    background-color: var(--bg);\n    background-image:\n      url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.012 0.55' numOctaves='2' seed='21' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.42 0 0 0 0 0.32 0 0 0 0 0.17 1 0 0 0 0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='table' tableValues='0 0 0 0 0.01 0.03 0.05 0.07'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\"),\n      url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.55 0.012' numOctaves='2' seed='22' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.42 0 0 0 0 0.32 0 0 0 0 0.17 1 0 0 0 0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='table' tableValues='0 0 0 0 0.01 0.025 0.045 0.06'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\"),\n      url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='420'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.006 0.18' numOctaves='2' seed='4' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.42 0 0 0 0 0.32 0 0 0 0 0.17 1 0 0 0 0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='table' tableValues='0 0 0 0 0 0 0.02 0.04 0.06 0.08'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\"),\n      url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600'%3E%3Cfilter id='n' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.004' numOctaves='2' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.5 0 0 0 0 0.38 0 0 0 0 0.2 1 0 0 0 0'/%3E%3CfeComponentTransfer%3E%3CfeFuncA type='table' tableValues='0 0.03 0.05 0.03 0'/%3E%3C/feComponentTransfer%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\");\n    background-size: 300px 300px, 300px 300px, 420px 420px, 600px 600px;\n    background-position: 0 0, 0 0, 0 0, 0 0;\n    background-repeat: repeat, repeat, repeat, repeat;\n  }\n\n  /* the door's cards are woven like the page (the owner, 2026-10-03) */\n  #wcard, #bkcard { background-image: repeating-linear-gradient(0deg, rgba(110, 84, 46, 0.035) 0 1px, transparent 1px 3px),\n    repeating-linear-gradient(90deg, rgba(110, 84, 46, 0.03) 0 1px, transparent 1px 3px); }\n\n  /* a pressed control is purple worn bold (the owner, 2026-10-03) */\n  #wcard .r-pills button[aria-pressed=\"true\"], .filing-pick .fp.on, .pc-hudwrap .c-pills button[aria-pressed=\"true\"], .pc-hudwrap .d-card .d-sense.on, .pc-hudwrap .r-overflow select.on, .pc-hudwrap .r-pills button[aria-pressed=\"true\"] { font-weight: 700; }\n";
// HEBREW IS RED, EVERYWHERE (hebrew-is-red-rule-v1-every-hebrew-letter-the-site-prints-is-the-corpuss-red; the owner, 2026-11-09:
// "hebrew should never ever appear as anything but red anywhere"). On the
// census a work with no English name stands under its own Hebrew title, and
// that title wore our ink like the English names beside it. A title that
// holds Hebrew letters is marked where the row is written (class "he") and
// wears the corpus's red, at rest and under the hand alike.
const HEBREW_RED_CSS = "\n  .atlas-row .aw.he, .atlas-row button.aw.he:hover, .atlas-row button.aw.he:focus-visible, span.atlas-row.built a.aw.he, span.atlas-row.built a.aw.he:hover { color:var(--shani-ink); }\n";
const DOOR_CSS = DOOR_CSS_BASE + HEBREW_RED_CSS;
const HAS_HEBREW = /[\u05D0-\u05EA\uFB1D-\uFB4F]/u;
// THE STAMP'S OWN RULES: the same register as the book page's strip — gold
// where the figures agree, argaman where they differ, the linen of the page
// where nobody published a figure; the color reinforces the number and the
// glyph, never carries it. Differing wore scarlet until 2026-09-10, when
// tola'at shani became the corpus's own letters and nothing else: a gap
// between two counts is this project's arithmetic, not the source's ink.
const STAMP_CSS = `
  .bookcard .stamp, .atlas-row .stamp { display:flex; flex-direction:column; gap:.12rem; margin:.35rem 0 0; font-size:.72rem; font-variant-numeric:tabular-nums; max-width:100%; flex-basis:100%; }
  .atlas-row.stamped { flex-wrap:wrap; }
  .bookcard .srow, .atlas-row .srow { display:flex; gap:.5rem; align-items:baseline; flex-wrap:wrap; color:var(--faint); line-height:1.35; }
  .bookcard .srow .cls, .atlas-row .srow .cls { font-size:.56rem; letter-spacing:.1em; text-transform:uppercase; color:var(--faint); min-width:6.5rem; }
  .bookcard .srow .wit, .atlas-row .srow .wit { color:var(--muted); max-width:22rem; }
  .bookcard .srow .ax, .atlas-row .srow .ax { color:var(--muted); }
  .bookcard .srow .num, .atlas-row .srow .num { font-family:ui-monospace,Menlo,Consolas,monospace; color:var(--ink); }
  .bookcard .srow .why, .atlas-row .srow .why { font-style:italic; }
  .bookcard .srow.exact .delta, .bookcard .srow.exact .glyph, .atlas-row .srow.exact .delta, .atlas-row .srow.exact .glyph { color:var(--ink-strong); font-weight:600; }
  .bookcard .srow.differs .delta, .bookcard .srow.differs .glyph, .atlas-row .srow.differs .delta, .atlas-row .srow.differs .glyph { color:var(--argaman); font-weight:600; }
  .bookcard .srow.no_witness, .atlas-row .srow.no_witness { color:var(--faint); }
  #sectstamp { margin:.6rem 0 .4rem; padding:.35rem 0 .4rem; border-top:1px solid var(--bronze-dim); border-bottom:1px solid var(--bronze-dim); font-size:.78rem; overflow-x:auto; }
  #sectstamp .sh { font-variant:small-caps; letter-spacing:.12em; color:var(--ink-strong); margin:0 0 .25rem; }
  #sectstamp .sh .ours { color:var(--ink); font-variant:normal; letter-spacing:.02em; font-variant-numeric:tabular-nums; }
  #sectstamp table { border-collapse:collapse; font-variant-numeric:tabular-nums; }
  #sectstamp td { padding:.08rem .7rem .08rem 0; vertical-align:baseline; white-space:nowrap; color:var(--muted); }
  #sectstamp td.wit { white-space:normal; max-width:26rem; }
  #sectstamp td.num { text-align:right; font-family:ui-monospace,Menlo,Consolas,monospace; color:var(--ink); }
  #sectstamp .cls { font-size:.56rem; letter-spacing:.1em; text-transform:uppercase; color:var(--faint); margin-right:.4rem; }
  #sectstamp tr.exact td.delta, #sectstamp tr.exact td.glyph { color:var(--ink-strong); font-weight:600; }
  #sectstamp tr.differs td.delta, #sectstamp tr.differs td.glyph { color:var(--argaman); font-weight:600; }
  #sectstamp tr.no_witness td { color:var(--faint); }
  #sectstamp tr { animation: stamp-flash 1100ms ease-out both; }
  @keyframes stamp-flash { 0% { box-shadow: inset 0 0 0 1px var(--bronze); } 100% { box-shadow: inset 0 0 0 1px transparent; } }
  @media (prefers-reduced-motion: reduce) { #sectstamp tr { animation: none; } }
  #sectstamp .waits { color:var(--faint); font-style:italic; margin:.25rem 0 0; }
`;
// Where the site answers, read from the site's own declaration of it rather
// than typed here. A published address used to be a string in this file, and
// on the day the site moved it became a promise nobody had kept — the README
// still sent readers to an address the work had left. CNAME is the record: it
// is what the host serves under, and it is a build input like any other.
//
// THE REPOSITORY DOES NOT SEND ANYONE TO THE SITE. It used to: the README
// carried the address as its heading and a "Live site:" line under it. The
// owner's word, 2026-09-15 — the repository is not how this work is published
// and somebody who lands on it is not an audience we are courting, so there
// is nothing to link them to. The address is still read here, because the
// site has to know what to call itself on its own pages; it is simply not
// printed on the one face that points outward from somewhere else.
const SITE_HOST = (() => {
  const cname = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "CNAME");
  return existsSync(cname) ? readFileSync(cname, "utf8").trim().split(/\s+/)[0] : "";
})();
// What the house calls itself, in front of readers: its own address, once it
// has one of its own. Until then the working name stands. This is the only
// place either is decided, so the door, the work pages, the held addresses
// and the README cannot drift apart from one another.
const SITE_NAME = SITE_HOST || "The Tabernacle";
// THE SMALL PAGES' COLORS, NAMED ONCE. The pages this builder writes outside
// the door and the books (an address that is no file, a held address, a moved
// one, a traditional name's page) carry no stylesheet of the site's; each has
// a few lines of its own. They read the reader's own values from here (the
// owner, 2026-10-10: one linen, the purple regular and dim, the dim gold), so
// a change of palette reaches all of them. Until 10 November 2026 each typed
// its colors again, and the page for an address that is no file had been
// left on the palette of before 10 October.
const SMALL_PAGE = Object.freeze({ paper: "#ebdec3", ink: "#642460", dim: "#753c6d", bronze: "#7f6044" });
// The name's four parts, for the mark's four colors (the owner, 2026-10-02). Read
// off the name itself; a name this does not match stands whole.
// THE SITE'S DECLARATION, said once and printed wherever it is owed: the
// door's footer, and the end of every book (the owner, 2026-10-03: "there is
// one on the homepage you can reuse it"). The noncommercial terms and the date
// they were declared, that this is how the records released on noncommercial
// terms are honored, that a carried record keeps its own license (share-alike
// and no-derivatives terms included), and that what this site adds is CC0.
const OPEN_CLAIM = `<p class="open-claim">Noncommercial: nothing sold, no advertising, no payment taken — declared 2026-08-30, standing as long as this page serves. That is how the records here released on noncommercial terms are honored. Every carried text and reading keeps its own license, named with it; nothing here relicenses it. What this site adds of its own — its code, layout, receipts and the words it writes — is <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license">CC0 1.0</a>. Where it adapts a share-alike record (the Hebrew as laid out here, a reading cut or joined for display), the adaptation stays under that record’s license.</p>`;
const WORDMARK_PARTS = /^(fire)(and)(hail)(\..+)$/u.exec(SITE_NAME);
const WORDMARK = WORDMARK_PARTS
  ? WORDMARK_PARTS.slice(1).map((s, i) => `<span class="wm-${["fire", "and", "hail", "tld"][i]}">${s}</span>`).join("")
  : SITE_NAME;
// THE NAME DRAWN AS THE MARK, where it has been drawn (the owner, 2026-10-03:
// "lets do this one with the 2 stylized i dots" — the woven name, a flame and
// a hailstone for the dots of its i's, the dot of .com turning blue to purple).
// tools/build-wordmark-v1.py draws it from the face's outlines, named after
// the address it reads from CNAME. It stands on the door alone ("just our 1
// logo on the homepage alone"); every other page prints the name as text.
const MARK_FILE = `mark/${SITE_NAME}-woven-v1.svg`;
const MARK_WOVEN = SITE_HOST && existsSync(join(dirname(fileURLToPath(import.meta.url)), "..", "..", MARK_FILE)) ? `/${MARK_FILE}` : "";
const WORDMARK_DOOR = MARK_WOVEN ? `<img class="wm-mark" src="${MARK_WOVEN}" alt="${SITE_NAME}" width="710" height="88">` : WORDMARK;
// The same mark, small, wherever the door's other pages and the reader's book
// pages point home (the owner, 2026-10-08: the book pages' button was "still
// the old logo with that green sneaking in"). The reader learns of the mark
// through one meta, site-mark, and prints the name as text without one.
const WORDMARK_SMALL = MARK_WOVEN ? `<img class="wm-mark wm-mark-s" src="${MARK_WOVEN}" alt="${SITE_NAME}" width="710" height="88">` : WORDMARK;
// THE SITE'S WHOLE ADDRESS, for the one reader that cannot follow a relative
// one: a crawler. The owner verified the domain with Google (2026-09-27) and
// it would not crawl — the site offered it no sitemap, no robots file, one
// title on every work page, and a canonical that pointed at a redirect (Pages
// answers /amos with a 301 to /amos/). Every address the door writes is
// listed as it is written, and the list is emitted as the sitemap at the end.
const ORIGIN = SITE_HOST ? `https://${SITE_HOST}` : "";
const SITEMAP = [];
const listed = (path) => { SITEMAP.push(path); return path; };
const TEXT_PIN_PATHS = [
  "data/corpus-atlas-v1.json",
  "data/bezelal-front-door-counts-handoff-v1.json",
  "data/front-door-three-count-bindings-v1.json",
].map((rel) => `${ENGINE}/${rel}`);
const exactLfActual = (label, bytes) => {
  if (bytes.includes(0x0d))
    throw new Error(`${label} violates ${TEXT_PIN_RULE}: CR byte present; checkout must honor text eol=lf`);
  return { bytes: bytes.length, sha256: sha256(bytes), byte_hash_rule: TEXT_PIN_RULE };
};
const readPinnedJson = (label, path, pin) => {
  const bytes = readFileSync(path);
  if (pin.byte_hash_rule !== TEXT_PIN_RULE)
    throw new Error(`${label} has unsupported byte/hash rule ${pin.byte_hash_rule || "(missing)"}`);
  const actual = exactLfActual(label, bytes);
  if (actual.bytes !== pin.bytes || actual.sha256 !== pin.sha256)
    throw new Error(`${label} is not its pin: expected ${pin.bytes} bytes ${pin.sha256}, got ${actual.bytes} bytes ${actual.sha256}`);
  return { value: JSON.parse(bytes.toString("utf8")), actual };
};
const assertPinnedBytes = (label, bytes, pin) => {
  const actual = { bytes: bytes.length, sha256: sha256(bytes) };
  if (actual.bytes !== pin.bytes || actual.sha256 !== pin.sha256)
    throw new Error(`${label} is not its pin: expected ${pin.bytes} bytes ${pin.sha256}, got ${actual.bytes} bytes ${actual.sha256}`);
  return actual;
};
const requireCount = (name, value) => {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error(`${name} is not a non-negative safe integer`);
  return value;
};

// ---- what the zones carry ------------------------------------------------
//
// The books the door offers used to be a typed list of two, which is how the
// door and the build could disagree about what is published — the Targum was
// a published work a reader could open and the door never mentioned it as
// one. The list now comes from the same plan the build runs from, derived
// fresh so a stale build/ cannot vouch for itself, in the ledgers' own order.
// A work added by its ledger appears here without anyone editing a list.
//
// The byline is NOT among the things carried over. Each zone already carries
// its own, and an earlier build typed a trimmed copy of it into this list —
// two strings for one fact, and the copy is the one on the page. The zone's
// byline is printed whole, exactly as the zone carries it.
execFileSync("node", ["tools/plan-build-v1.mjs", "--out", PLAN, "--tsv", PLAN.replace(/\.json$/, ".tsv")], { stdio: "pipe" });
const plan = JSON.parse(readFileSync(PLAN, "utf8"));
// What each work's build stands on, and what the Y lane holds back from it —
// derived by tools/emit-work-basis-v1.mjs from the plan and the hold ledgers.
// The door prints incompleteness rather than presenting a typed-basis work
// with a sealed work's face; a door that cannot read the basis file would be
// choosing that face back, so it refuses instead.
execFileSync("node", ["tools/emit-work-basis-v1.mjs", "--plan", PLAN], { stdio: "pipe" });
// The frame is complete, or it is not a frame: every work the record names
// carries its standing — serving, held with its reason said, or awaiting
// its text — and the door says it on the work's own card. Derived fresh
// from the fleet plan (SERVE-LAW-2026-08-25.md §4).
const FLEET_PLAN = arg("fleet-plan", "build/fleet-plan-v1.json");
execFileSync("node", ["tools/emit-derived-work-ranges-v1.mjs"], { stdio: "pipe" });
execFileSync("node", ["tools/plan-fleet-v1.mjs", "--out", FLEET_PLAN], { stdio: "pipe" });
const FLEET = JSON.parse(readFileSync(FLEET_PLAN, "utf8"));
const FLEET_STATE = new Map(FLEET.works.map((w) => [w.id, w.state]));
const WB = JSON.parse(readFileSync(arg("basis", "data/work-basis-v1.json"), "utf8"));
// WORKS IN PROGRESS (work-status-rule-v1-a-work-the-owner-calls-in-progress-says-so-on-the-door-and-on-every-page-of-it). A work the owner has called in
// progress says so on its row here and under its title on every page of it,
// in the words of the owner's ruling file (data/work-status-v1.json); nothing
// about it is typed here, and a work leaves the file when the owner says it is
// done. The first, 2026-11-08: the Tikkunei Zohar.
const WORK_STATUS_FILE = arg("work-status", "data/work-status-v1.json");
const WORK_STATUS = recordAt(WORK_STATUS_FILE, "the owner's ruling on the works in progress");
const statusOf = (slug) => (WORK_STATUS.works || {})[slug] || null;
const statusWords = (s) => `${s.status.charAt(0).toUpperCase()}${s.status.slice(1)}: ${s.note}`;
const wipTag = (slug) => { const s = statusOf(slug); return s ? `<span class="wip" title="${esc(statusWords(s))}">${esc(s.status)}</span>` : ""; };
// A WORK THE OWNER HOLDS OFF THE SITE (status «held»; the owner, 29 November 2026, on the Tikkunei Zohar: «btw dont do
// tikkunei zohar its a waste of tokens throw it in /toggles/ take it off our live page entirely imo»). It is not served:
// the gate serves it under no verdict, so it has no reader page, no chapter page, no row on the door and no place in
// the sitemap; every address it was served at answers with the held page below (the record's note and its entry on
// /toggles/, nothing of its text, readings or cards); and the census keeps its row, saying so. Where it is listed on
// /toggles/ is the tabled record's entry under the same id (data/tabled-v1.json), read here and never typed.
const isHeld = (slug) => (statusOf(slug) || {}).status === "held";
const HELD_WORKS = Object.keys(WORK_STATUS.works || {}).filter(isHeld).sort(byCodePoint);
const TABLED_RECORD = recordAt(arg("tabled", "data/tabled-v1.json"), "the record of what is set aside and listed on /toggles/");
const listedOnToggles = (slug) => (TABLED_RECORD.tabled || []).some((t) => t && t.id === slug);
const TOGGLES_ENTRY = (slug) => `/toggles/#tabled-${slug}`;
// The same catalog the masthead asks at runtime, asked once at build time:
// does a record read this title's own form as the common name? Where one
// does, its license rides the force-read line, exactly as it does inside.
const STORE = openRouteStore(arg("store", "data/route-store"));
// THE TWO FILINGS. The corpus lane's grouping ledger (2026-09-07) says which
// of the thirty-nine files this edition ships belong to which of the twenty-
// four books the tradition counts, and states the law in its own words: both
// are claims about where a book divides, and neither is the text. Five of the
// twenty-four hold more than one file — Samuel, Kings, Chronicles, Ezra with
// Nehemiah, and the Twelve — so a reader looking for "kings" and a reader
// looking for "ii kings" are both right, and the door owes them both. It is
// read here, hashed here, and the receipt names the hash; nothing about the
// filing is typed into this file.
const GROUPING_PATH = arg("grouping", "data/book-grouping-v1.json");
const GROUPING = recordAt(GROUPING_PATH, "how the files are filed into the twenty-four books");
const GROUPING_SHA = GROUPING ? createHash("sha256").update(readFileSync(GROUPING_PATH)).digest("hex") : "";
const GROUPING_FILES = new Set(GROUPING ? GROUPING.groups.flatMap((g) => g.files) : []);
// THE ORDER THE DOOR FILES THE BOOKS IN is a record, data/book-order-v1.json,
// typed in the open on the owner's word (2026-10-02: genesis first of the 39).
// The chain's own sequence is alphabetical, because that is how the corpus
// lane sealed the Tanakh, and the door used to read it as it stood. A book
// the record does not name keeps the chain's order after the named ones;
// nothing is dropped and no name is typed here.
// book-order-rule-v1-the-door-files-the-books-in-the-order-the-record-names
const ORDER_PATH = arg("book-order", "data/book-order-v1.json");
const ORDER = recordAt(ORDER_PATH, "the order the door files the books in");
const ORDER_FILES = new Map(((ORDER && ORDER.files) || []).map((s, i) => [s, i]));
const ORDER_24 = new Map(((ORDER && ORDER.books_24) || []).map((s, i) => [s, i]));
const orderOf = (map, key, after) => (map.has(key) ? map.get(key) : map.size + after);
// X — the attestation for the B grouping. The frame's X is "attestations for
// B, Y, V and U", and the twenty-four filing is a B claim this edition does
// not itself perform, so it may not print on the edition's authority. The
// record names witnesses on this shelf and is bound to the ledger's own sha:
// if the ledger is re-issued, the binding no longer matches and the door
// stops printing the filing rather than carrying an attestation of something
// else forward.
const GROUP_X_PATH = arg("grouping-attestation", "data/grouping-attestation-v1.json");
const GROUP_X_RAW = recordAt(GROUP_X_PATH, "the attestation the filing is printed on");
const GROUP_X = (GROUP_X_RAW
  && GROUP_X_RAW.binds_to
  && GROUP_X_RAW.binds_to.grouping_ledger_sha256 === GROUPING_SHA
  && GROUP_X_RAW.attests
  && GROUP_X_RAW.attests.books_24
  && (GROUP_X_RAW.attests.books_24.witnesses || []).length)
  ? GROUP_X_RAW.attests.books_24
  : null;
const GROUP_X_SAYS = GROUP_X
  ? `${GROUP_X.witnesses.length} witness${GROUP_X.witnesses.length === 1 ? "" : "es"} on this shelf state the count \u2014 ${GROUP_X.witnesses.map((w) => `${w.work} \u00b7 ${w.at}`).join("; ")}. Not claimed: ${GROUP_X.not_claimed}`
  : "No witness on this shelf is cited for this grouping. It is offered as a way to arrange what is served, not as a claim about where the books divide.";
// A GATHERED NAME IS THE LEDGER'S WORD, AND ONLY WHERE THE STORE ATTESTS IT.
// The five gathered books are named in the ledger's own Hebrew, and four of
// those names are not any file's title \u2014 no file is called "the Twelve".
// So they are their own category on this page, and the narrowest one: a
// gathered name prints only if EVERY word of it is a form the route store
// already carries. Four of the five pass; the fifth is a phrase whose second
// word carries a conjunction no record here attests, and it takes the empty
// slot instead. Computed once, so the row that prints a name and the scrub
// that decides the page may print it can never disagree.
const group24Tokens = (g) => String(g.hebrew_name || "").split(/\s+/).filter(Boolean).map((sfc) => {
  const k = exactK(sfc);
  return { s: sfc, k: k && STORE.routesFor(k) ? k : null };
});
// THE NAME A BOOK IS CALLED, FROM A RECORD. What the door printed in its
// biggest column was the address: the URL slug with its hyphens turned to
// spaces and forced lowercase, so "i-chronicles" read "i chronicles" and
// nothing anywhere said the book is called that. It was the one thing in a
// row with nothing behind it \u2014 the Hebrew has its key and its license, the
// chip names who attests the English, the license names the terms, and the
// name itself was a string derived from a path. The corpus lane's grouping
// ledger names all thirty-nine in English, so the door reads the name from
// there and falls back to the address only where no record names the work.
// The owner's ruling, 2026-09-07.
const LEDGER_EN = new Map(GROUPING
  ? GROUPING.groups.flatMap((g) => (g.file_names || []).map((fn) => [fn.file, fn.en]).filter(([, en]) => en))
  : []);
const bookName = (slug) => LEDGER_EN.get(slug) || plainName(slug);
// THE CATALOG'S OWN CASE, BY THE RECORD THAT LISTS IT (the owner, 31 October
// 2026, on Tikkunei Zohar: "the edition door counts as that source"). An
// edition-route zone is served from the corpus lane's edition door, and the
// door's own row lists the work under a name (work_common_name). That row is
// a source on record naming the work, so the shelf prints the catalog's own
// spelling and case on the work's row — not the address read plainly — and
// the attestation cell names the record. The register does not move: the row
// stands in the catalog register, not the claim register (a licensed reading
// of a Hebrew title, which prints blue and is tried first; a zone with both
// keeps the claim). A row naming another work, or a name that is not plain
// Latin text, names nothing (the name slot never dresses a record as prose;
// plain is the slot's one standing law, plainName's: letters, digits and
// spaces). The masthead prints the same name by the same rule (zone.html).
const doorNameOf = (z) => {
  const walk = (z.emitted_from || {}).walk || {};
  const d = walk.door, row = d && d.row;
  if (!row) return null;
  const name = String(row.work_common_name || "").trim();
  if (!name || !/^[a-z0-9 ]+$/i.test(name) || !/[a-z]/i.test(name)) return null;
  const wid = walk.edition && walk.edition.work_id;
  if (wid && row.work_id && String(row.work_id) !== String(wid)) return null;
  return { name, file: String(d.file || ""), sha256: String(d.sha256 || "") };
};
// the record by its own file name, or by its fingerprint where it carries no
// file name — never a phrase standing in for one
const doorRecordName = (door) => door.file || (door.sha256 ? `${door.sha256.slice(0, 12)}\u2026` : "");
// WHAT THE SWITCH SAYS ON HOVER, in words a reader has. The ledger's own law
// was printed here verbatim \u2014 "two divisions nobody wrote in the ink (Y)" \u2014
// and (Y) is a letter of our frame, not of anybody's sentence. The ledger
// still says it its own way, where the ledger is read. Here it says the thing
// itself: the same books, counted two ways, and the counting is not the text.
// THE DEFINITION-ORDER TOGGLE'S OWN INPUT. A reader choosing "lexicons of the
// text's own era first" needs to know which source is which, and that is the
// corpus lane's classification, not ours: data/source-corpus-v1.json, emitted
// from its ledger and held to it by check-source-corpus-v1. Only the class
// travels to the page — one word per source id.
const CORPUS_CLASS = (() => {
  const rec = recordAt("data/source-corpus-v1.json", "the corpus lane's classification of each source");
  const out = {};
  for (const [m, v] of Object.entries(rec.witnesses || {})) if (v && v.corpus) out[m] = v.corpus;
  return out;
})();
const FILING_SAYS = GROUPING
  ? `The same books, counted two ways. The tradition counts ${GROUPING.books_24}; this edition ships ${GROUPING.files_39} files, splitting five of them. Neither count is part of the text \u2014 pick the one you read in.`
  : "";
const GROUP_HE_ATTESTED = GROUPING
  ? GROUPING.groups.filter((g) => g.files.length > 1).map((g) => group24Tokens(g))
      .filter((toks) => toks.length && toks.every((t) => t.k))
  : [];
// A posture's name comes from the declarations record — the same record the
// reader loads as data/license-postures-v1.json — never re-derived from the
// letters of the key. A posture the record does not declare is named by its
// key, verbatim: the visible cue that a declaration is missing.
const POSTURE_NAMES = Object.fromEntries(
  Object.entries(JSON.parse(readFileSync("tools/declarations-v1.json", "utf8")).export_postures)
    .map(([key, row]) => [key, row.name])
);
// and its terms: the deed the postures record gives a license, linked on a
// card whose source names no web address of its own (the owner, 2026-10-19,
// of the door's license chips going into the cards: a card names the
// reading's license "with its terms")
const POSTURE_DEEDS = Object.fromEntries(
  Object.entries(JSON.parse(readFileSync(arg("postures", "data/license-postures-v1.json"), "utf8")).postures)
    .filter(([, row]) => /^https?:[/][/]/u.test(row.deed || "")).map(([key, row]) => [key, row.deed])
);
const licenseName = (posture) => {
  const p = String(posture || "");
  if (!p) return "License unrecorded";
  return POSTURE_NAMES[p] || p;
};
// HOW OPEN A LICENCE IS, READ OFF THE RECORD THAT DECLARES IT. The owner's
// ordering, 2026-09-07: full license first, then merely attested, then none.
// "Full" is not this file's opinion — the declarations record gives every
// posture its own export flag, its obligations and whether attribution is
// required or a courtesy, so the order falls out of what each license itself
// says it demands. A posture the record does not declare sorts last, which is
// the visible cue that a declaration is missing.
const POSTURE_ROW = JSON.parse(readFileSync("tools/declarations-v1.json", "utf8")).export_postures;
const licenseRank = (posture) => {
  const row = POSTURE_ROW[String(posture || "")];
  if (!row) return [3, 9, 9];
  return [row.export ? 0 : 1, (row.obligations || []).length, row.attribution === "courtesy" ? 0 : 1];
};
// The store's no-year marker is a field value, never text for a reader; and a
// source's sourceYear is the year its EDITION prints of itself (year repair,
// store 3411c86e94e7), so the door labels it as that.
const hasYear = (y) => y !== undefined && y !== null && y !== "" && y !== "S_NO_SOURCE_YEAR";
// A NAME IS ATTESTED WHEN A RECORD READS IT, and the reading is found the same
// way every other reading on this page is found: through the store's own pack
// and sense split, case-insensitively. This used to compare the whole unsplit
// route text to the title with === , which asked a stricter question than the
// column's own head does — "who attests that name" — and answered no wherever
// the store happened to write the name in lower case or inside a multi-sense
// pack. Eighteen of the thirty-nine books showed a chip; thirty-two of them
// have a record reading the name. Nehemiah was one of the fourteen: the store
// reads it "nehemiah", the zone titles it "Nehemiah", and a case-sensitive
// equals called that nobody. The word was never unattested — twenty-one routes
// carry it, with their sources and their licenses. Only the test was wrong.
// A book's title read where it stands: each word of the title is found in the
// book's first verse, as the whole word or as the word's core piece, by the
// zone's own piece readings from STEP (pg, s "tahot"). Every word of the
// title must stand there, or there is no gloss (titleLineAt, below).
// A SOURCE IS NAMED AS ITS CARD NAMES IT (ONE NAME ON EVERY SURFACE, 30 November 2026): given the catalog's label,
// the place card's own name for that source, or the label where the card names it not (tools/resting-lines-v1.mjs)
const CARD_NAME = cardNameOf(".");
// THE READING UNDER A BOOK'S NAME IS THE LINE THE READER DRAWS THERE (30 November 2026; the review of ship 29: the
// column printed readings matched by spelling, «in/ beginning» under Genesis and «bee» under Deuteronomy, where the
// reader prints «in + beginning»). Each word of the title is found in the book's first verse, as above, and what
// prints is that word's line at rest, as the record of the reader's lines keeps it
// (data/resting-lines/, the record the chapter pages print), with who its chip credits, each source by the card's
// own name. A title that does not stand whole in the first verse prints nothing under it.
const titleLineAt = (slug, z) => {
  const keys = (z.work_he_tokens || []).map((t) => t.k).filter(Boolean);
  const first = (z.sections || [])[0];
  const lines = readRecord(recordPath(".", slug));
  if (!keys.length || !first || first.label !== "1:1" || !lines || !lines.sections || !lines.sections[0] || lines.sections[0][0] !== first.label) return null;
  const units = lines.sections[0][1], credit = creditedIn(lines, 0);
  const text = [], who = [];
  for (const k of keys) {
    const at = (first.words || []).findIndex((w) => { const pg = (w.pg || []).filter((p) => p.s === "tahot"); return pg.length > 0 && (w.k === k || pg.some((p) => p.r === "core" && p.k === k)); });
    const j = at < 0 ? -1 : units.findIndex(([f, c]) => f <= at && at < f + c);
    if (j < 0 || isGap(units[j][2]) || HAS_HEBREW.test(String(units[j][2]))) return null;
    text.push(String(units[j][2]));
    for (const w of credit[j]) if (w) who.push(`${CARD_NAME(w.label)} \u00b7 ${w.license}`);
  }
  return { text: text.join(" \u00b7 "), title: [...new Set(who)].join("; ") };
};
const titleReading = (tokens, en) => {
  const key = (tokens || []).map((t) => t.k).filter(Boolean)[0];
  if (!key) return null;
  const routes = STORE.routesFor(key);
  if (!routes) return null;
  if (!String(en || "").trim()) return null;
  // who reads the name: the store's own answer (carriersOf: every admitted
  // row whose readings print as the title prints, oldest wording first).
  // Until 10 November 2026 this matched the reading as written, so Strong's
  // «Amos.» did not attest «Amos» and the chip named a later source.
  const hits = STORE.carriersOf(routes, String(en).trim());
  if (!hits.length) return null;
  // fullest license first, and among equals the oldest wording (the order
  // the store handed them over in; the sort is stable)
  hits.sort((a, c) => {
    const ra = licenseRank((STORE.index.m_sources[a[3]] || {}).licensePosture);
    const rc = licenseRank((STORE.index.m_sources[c[3]] || {}).licensePosture);
    for (let i = 0; i < ra.length; i += 1) if (ra[i] !== rc[i]) return ra[i] - rc[i];
    return 0;
  });
  const m = STORE.index.m_sources[hits[0][3]];
  return { lic: licenseName(m.licensePosture), label: CARD_NAME(m.label || ""), year: hasYear(m.sourceYear) ? m.sourceYear : "", attests: hits.length };
};
// The M behind one printed reading: the oldest licensed route whose own text
// divides — under the store's own pack and reading rules — to that exact
// reading. A gloss printed without this beside it is a reading shown without
// its license, and no reading on the door may stand that way.
const glossSource = (key, text) => {
  if (!key || !text) return null;
  const routes = STORE.routesFor(key);
  if (!routes) return null;
  // the store's own answer (carriersOf), the rule the book's page credits by
  const hits = STORE.carriersOf(routes, text);
  if (!hits.length) return null;
  const m = STORE.index.m_sources[hits[0][3]];
  // and the record itself, for the card to open on: the row's reading is one
  // sense of it ("dove" of "dove, pigeon."), and a card opened on another
  // source's exact "dove" named that source's license, not the hover's
  return { lic: licenseName(m.licensePosture), label: m.label || "", year: hasYear(m.sourceYear) ? m.sourceYear : "", text: hits[0][1], mid: hits[0][3] };
};
// A zone's own licenses, read from its own per-occurrence receipt. Each
// rows-group's composite leads with its posture; the plain name comes from
// the declarations record and the whole composite rides the hover, so the
// machine register never prints. Shared, because every place that presents
// a work owes the same answer — the door's cards, the door's demonstration,
// and the reference pages that gather works under a traditional name.
const posturesOf = (z) => {
  const perOcc = String(((z.emitted_from || {}).license_receipts || {}).per_occurrence || "");
  const out = [];
  for (const m of perOcc.split(" \u2014 ")[0].matchAll(/[\d,]+ rows: ([^|]+?)(?= \| |$)/g)) {
    const full = m[1].trim();
    const name = licenseName(full.split(" \u00b7 ")[0].toLowerCase());
    if (!out.some((x) => x.name === name)) out.push({ name, full });
  }
  return out;
};
// THE LICENSE RIDES IN THE CARD (the owner, 2026-10-19: "on the splash page
// we still serve the CC BY 4.0 which could go into the huds"). A gloss under
// a name on the door prints alone, with no chip beside it; the card its word
// opens names the record the gloss is read from and that record's license,
// with its terms, as every card does. The gloss's own hover says the same in
// one line. A row had worn the license in a fourth cell of its own.
const glossTitle = (src) => src
  ? ` title="${esc(src.label)}${src.year ? ` · edition ${esc(String(src.year))}` : ""} · ${esc(src.lic)}"${src.mid ? ` data-m="${esc(src.mid)}" data-r="${esc(src.text)}"` : ""}`
  : "";
// A force-read in English is a claim about how to read the Hebrew, and a
// claim needs a record: the ledger's English prints only when a licensed
// record reads the form that way, with that record's license riding beside
// it. Until one does, the recorded id itself is read plainly — hyphens as
// spaces — which asserts nothing beyond the id, and the line says what it
// is waiting on.
const AWAITS_M = "its catalog entry read as plain words — a proper name will show once a source on record uses one; the entry stands on the door's pinned catalog record, fingerprinted in the counts receipt";
const plainId = (id) => String(id).split("/").pop().replace(/[-_]+/g, " ");
// The name slot never dresses a record as prose — the owner's ruling. plainId
// reads an id's separators as spaces, which is honest exactly when what is
// left is plain Latin text; the census found 2,933 bridge ids that are the
// works' own Hebrew titles with a catalog number tailed on, and hyphens read
// as spaces would have printed them in the English slot as neither a name
// nor a record. A name slot prints plainId only when the result is
// plain-letter text; anything else prints the absence, said in words, with
// the raw id riding in the title attribute where a hover still reads it.
// Records stay shown verbatim where records are shown — the atlas rows, the
// fold lines, the book card — that register never plainifies.
const NO_PLAIN_NAME = "none is recorded in plain letters";
const plainName = (id) => {
  const t = plainId(id).toLowerCase();
  return /^[a-z0-9 ]+$/.test(t) && /[a-z]/.test(t) ? t : null;
};
// The atlas: every family and every work the bridge records, built or not,
// emitted by tools/emit-corpus-atlas-v1.mjs with the bridge's sha as its
// receipt. The door refuses to run without it — a door listing only what
// happens to be built would silently shrink the library to this lane's
// output, and silent truncation reads as coverage.
const ATLAS_PATH = arg("atlas", "data/corpus-atlas-v1.json");
const PHYSICAL_HANDOFF_PATH = arg("physical-handoff", "data/bezelal-front-door-counts-handoff-v1.json");
const COUNT_BINDINGS_PATH = arg("count-bindings", "data/front-door-three-count-bindings-v1.json");
const BINDINGS_BYTES = readFileSync(COUNT_BINDINGS_PATH);
const BINDINGS_ACTUAL = exactLfActual("count bindings", BINDINGS_BYTES);
const BINDINGS = JSON.parse(BINDINGS_BYTES.toString("utf8"));
if (BINDINGS.schema !== "mishkan.bezalel.front_door_three_count_bindings.v1")
  throw new Error(`unexpected count binding schema ${BINDINGS.schema || "(missing)"}`);
if (BINDINGS.exact_text_input_policy?.rule !== TEXT_PIN_RULE ||
    BINDINGS.exact_text_input_policy?.gitattributes_path !== ".gitattributes" ||
    JSON.stringify(BINDINGS.exact_text_input_policy?.paths) !== JSON.stringify(TEXT_PIN_PATHS))
  throw new Error("count binding exact-text input policy moved or is incomplete");
const atlasPinned = readPinnedJson("logical atlas", ATLAS_PATH, BINDINGS.inputs.logical_atlas);
const handoffPinned = readPinnedJson("physical handoff", PHYSICAL_HANDOFF_PATH, BINDINGS.inputs.physical_handoff);
const ATLAS = atlasPinned.value;
const PHYSICAL = handoffPinned.value;
if (PHYSICAL.schema !== "mishkan.bezalel.front_door_three_count_handoff.v1")
  throw new Error(`unexpected physical handoff schema ${PHYSICAL.schema || "(missing)"}`);
const physicalRows = requireCount("physical_terminal_c0_rows", PHYSICAL.physical.physical_terminal_c0_rows);
const namedShelfRows = requireCount("physical_and_logically_mapped_rows", PHYSICAL.logical.physical_and_logically_mapped_rows);
const logicalPlanRows = requireCount("logical_plan_rows", PHYSICAL.logical.logical_plan_rows);
const logicalPlanNotPhysicalRows = requireCount("logical_plan_not_physical_rows", PHYSICAL.logical.logical_plan_not_physical_rows);
const physicalUnmappedRows = requireCount("physically_queryable_logical_shelf_unmapped_rows", PHYSICAL.logical.physically_queryable_logical_shelf_unmapped_rows);
if (logicalPlanRows !== namedShelfRows + logicalPlanNotPhysicalRows)
  throw new Error("logical plan partition does not close");
if (physicalRows !== namedShelfRows + physicalUnmappedRows)
  throw new Error("physical partition does not close");
if (ATLAS.totals.c0_rows !== logicalPlanRows)
  throw new Error(`logical atlas total ${ATLAS.totals.c0_rows} disagrees with pinned logical plan ${logicalPlanRows}`);
for (const [name, pin] of Object.entries({ physical_atlas: BINDINGS.inputs.physical_atlas, logical_overlay: BINDINGS.inputs.logical_overlay })) {
  if (!pin || !/^[0-9a-f]{64}$/.test(pin.sha256 || "")) throw new Error(`${name} has no exact SHA-256 pin`);
}
const GENESIS_V3 = BINDINGS.inputs.genesis_clean_successor_v3;
if (!GENESIS_V3 || GENESIS_V3.grain !== "ONE_RENDER_RECORD_PER_COMPSPAN")
  throw new Error("clean Genesis v3 binding is absent or has the wrong grain");
for (const [name, pin] of Object.entries({
  genesis_zone: GENESIS_V3.zone,
  genesis_front_door_handoff: GENESIS_V3.front_door_handoff,
  genesis_defect_provenance: GENESIS_V3.defect_provenance,
  genesis_validation: GENESIS_V3.validation,
  genesis_closed_world_seal: GENESIS_V3.closed_world_seal,
})) {
  if (!pin || !Number.isSafeInteger(pin.bytes) || pin.bytes <= 0 || !/^[0-9a-f]{64}$/.test(pin.sha256 || ""))
    throw new Error(`${name} has no exact byte/SHA-256 pin`);
}
// The family ledger: the synthesis lane's ruling over the bridge's family
// VALUES — authored on the owner's authorization, checked by
// check-family-ledger-v1, and dying the day a corpus-side family record
// lands. The door derives its sections from it; a bridge value the ledger
// does not rule surfaces verbatim in its own section, never swallowed.
const LEDGER = JSON.parse(readFileSync(arg("family-ledger", "data/family-ledger-v1.json"), "utf8"));
const BOOKS = plan.works.map((w) => ({
  slug: w.published_as, zone: `${w.published_as}.bin`,
  work_id: w.work_id, address_by_rule: w.address_by_rule, basis: w.basis,
  serve_state: w.serve_state || "SERVED",
  withheld_reason: w.withheld_reason || "",
  withheld_basis: w.withheld_basis || "",
  withheld_from: w.withheld_from || "",
  held: (WB.works[w.published_as] || {}).held_commentaries || 0,
}));
// Attachment is directional for presentation: the record's pair is
// [base, commentary], the same direction the Y schema's attachment_y_node_id
// points — from the commentary to what it stands on. A commentary work keeps
// its own page and its own address; the door seats it with its base, because
// a commentary is read where its base is read.
const commentaryOf = new Map();   // base slug -> [commentary slugs]
const seated = new Set();         // commentary slugs that sit with a base
const slugOfWork = new Map(plan.works.map((w) => [w.work_id, w.published_as]));
for (const a of plan.attachments || []) {
  const base = slugOfWork.get(a.pair[0]), comm = slugOfWork.get(a.pair[1]);
  if (!base || !comm) continue;
  if (!commentaryOf.has(base)) commentaryOf.set(base, []);
  commentaryOf.get(base).push(comm);
  seated.add(comm);
}

const books = [];
let cleanGenesisZonesSeen = 0;
let genesisPinState = { state: "ABSENT", says: "no Genesis zone on the shelf; the pin stands as recorded history" };
for (const b of BOOKS) {
  if (!has(b.zone)) continue;
  // the plan's tier is not a way around the gate: a planned work with a zone
  // on the shelf is served only when the gate serves it
  if (!gated(b.zone.replace(/\.bin$/u, ""))) continue;
  const zonePath = join(ZONES, b.zone);
  const zoneBytes = readFileSync(zonePath);
  assertJudgedBytes(b.zone.replace(/\.bin$/u, ""), zoneBytes);
  const z = JSON.parse(gunzipSync(zoneBytes).toString("utf8"));
  const sections = (z.sections || []).length;
  const words = (z.sections || []).reduce((t, s) => t + (s.words || []).length, 0);
  if (b.work_id === "tanakh/genesis") {
    cleanGenesisZonesSeen += 1;
    // THE PIN IS FOR THE PINNED BYTES. Bezalel's binding pins the clean
    // Genesis v3 zone — the sealed-chain successor — and while that zone was
    // the shelf's Genesis, the door held it to the pin byte for byte. Since
    // 2026-09-06 the shelf's Genesis is the restore-v5 build (under the
    // restore serve rule), a different artifact under a different oracle: the
    // pin then stands as recorded history, the door says so on its receipt,
    // and the restore build answers to its own checks (check-restore-serve-v1,
    // check-bookword-count-v1, the single-pass receipts).
    const onRestoreRoute = !!(((z.emitted_from || {}).walk || {}).restore_oracle);
    if (onRestoreRoute) {
      genesisPinState = { state: "SUPERSEDED", shelf_zone: { path: `${ZONES}/${b.zone}`, bytes: zoneBytes.length, sha256: sha256(zoneBytes), route: z.route },
        says: "the shelf's Genesis is the restore-v5 build under serve-from-restore-rule-v1; the pinned clean v3 bytes are not on the shelf and the pin stands as recorded history" };
    } else {
      genesisPinState = { state: "PINNED", says: "the shelf's Genesis is the pinned clean v3 zone, held to its pin byte for byte" };
      assertPinnedBytes("clean Genesis v3 zone", zoneBytes, GENESIS_V3.zone);
      const clean = z.clean_successor || {};
      const counts = GENESIS_V3.counts || {};
      const joinedRecords = (clean.presentation_join_groups || [])
        .reduce((total, group) => total + (group.canonical_successor_occurrence_ids || []).length, 0);
      // The pin must be the pin for the file being read. This compared the
      // binding's declared paths against two literals naming one work, which is
      // the same claim written twice and one of them typed here: if Bezalel ever
      // reissued the binding at a different path, the literal would refuse it
      // rather than follow it. The comparison is against what this loop actually
      // opened, which is derived from the zones directory.
      if (!String(GENESIS_V3.zone.path || "").endsWith(`/${b.zone}`) ||
          GENESIS_V3.zone.module_path !== `${ZONES}/${b.zone}`.replace(/^\.\//u, "") ||
          words !== counts.rendered_compspan_records ||
          z.counts?.words !== counts.rendered_compspan_records ||
          z.counts?.clean_compspan_successor_occurrences !== counts.canonical_compspan_records ||
          z.counts?.source_orthographic_records !== counts.folded_source_orthographic_records ||
          z.counts?.physical_c0_rows !== counts.physical_c0_rows ||
          clean.one_render_record_per_compspan !== true ||
          clean.canonical_compspan_successor_occurrences !== counts.canonical_compspan_records ||
          clean.rendered_records !== counts.rendered_compspan_records ||
          clean.source_orthographic_records !== counts.folded_source_orthographic_records ||
          clean.presentation_join_groups?.length !== counts.presentation_join_groups ||
          joinedRecords !== counts.presentation_join_records ||
          clean.raw_markup_rows !== counts.raw_markup_records ||
          clean.apparatus_rows_rendered_as_text !== counts.apparatus_records_rendered_as_text ||
          clean.mid_word_split_rows !== counts.mid_word_split_records)
        throw new Error("clean Genesis v3 zone semantics disagree with their pinned binding");
    }
  }
  // its commentary, if any zone carries some for it — one tally, shared with
  // every other row on this page that draws the same book
  const { units, onWord, onSection, heldLicense, noText, byCoordinate, noCloser, works: worksCount } = commentaryTally(b.slug);
  if (!z.byline) throw new Error(`${b.zone} carries no byline — the door prints the zone's and will not invent one`);
  // The title's own gloss, by the same rule every word in the reader is
  // glossed under: the store's oldest displayable reading for the form's
  // exact key. This is the answer to the title being unreadable — not the
  // force-read, the record.
  // THE TITLE IS READ AT ITS PLACE (28 November 2026). The store's oldest
  // reading of the title's letters anywhere gave «bee» under Deuteronomy's
  // title and a dictionary's definition of the book under Leviticus'. A
  // title is a word only where it stands in the text: many books are named
  // by their opening words, or by the prophet their first verse names, and
  // there the gloss is STEP's reading of that word at that place
  // (titleLineAt). A title that does not stand in the first verse carries no
  // gloss. Since 30 November 2026 the gloss is the word's line as the reader
  // draws it at rest, credited as its chip credits it (titleLineAt), as on
  // every book's row.
  const titleKey = (z.work_he_tokens || []).map((t) => t.k).filter(Boolean)[0] || null;
  const tl = titleLineAt(b.slug, z);
  books.push({ ...b, en: z.work || b.slug, byline: z.byline, sections, words, stamp: z.count_stamp || null,
    zoneBytes: zoneBytes.length, zoneSha256: sha256(zoneBytes),
    he: z.work_he || "", heGloss: tl ? tl.text : "", heGlossTitle: tl ? tl.title : "", defOpen: !!(titleKey && (STORE.glossFor(titleKey).text || "")),
    heTokens: z.work_he_tokens || [],
    reading: titleReading(z.work_he_tokens, z.work || b.slug),
    units, onWord, onSection, heldLicense, noText, byCoordinate, noCloser, works: worksCount });
}
// The curated tier can lawfully be empty — the owner's ruling, 2026-08-30:
// no hand-done books at all. The refusal that matters is a shelf with no
// zones behind it, judged by the zones directory itself.
if (!books.length && !readdirSync(ZONES).some((f) => f.endsWith(".bin") && !f.startsWith("fixture-") && !isSidecar(f)))
  throw new Error(`no zones found in ${ZONES} — refusing to write a door with nothing behind it`);
// Every place a book is referred to in English refers to it by the one name
// the law allows to print: the ledger's English when a licensed record backs
// it, the address read plainly when none does.
for (const b of books) b.disp = b.reading ? b.en : (plainName(b.slug) ?? b.slug);
// Genesis, when it is here, must be the exact sealed v3 bytes — that check runs
// above, inside the loop, and is untouched. What is relaxed is the requirement
// that Genesis be here at all. A door builder that cannot describe the site
// without one particular work in it cannot describe a withdrawal, and a
// withdrawal is precisely when the door most needs rebuilding: every count it
// prints was left standing at five works because this line refused to run.
if (cleanGenesisZonesSeen > 1) throw new Error(`expected at most one Genesis zone, found ${cleanGenesisZonesSeen}`);

// ---- the door ------------------------------------------------------------
// A typed-basis work and a sealed work do not wear the same face, and held
// commentary is counted where the book is offered rather than silently
// absent — but in the door's own quiet voice, never as an alarm. The frame
// is recorded as never being grounds to declare a work deficient; an open
// slot is simply named, and the line goes away when its record lands.
const incBits = (b) => {
  const bits = [];
  if (b.basis === "TYPED_AWAITING_LEDGER") bits.push("its place was entered by hand and is marked as such, until its record is issued");
  if (b.held) bits.push(`${n(b.held)} commentary slots open`);
  return bits;
};
// The card is the collapsed face, so it carries what must never fold away:
// both title rows — the book's own word first, the force-read below it — and
// the bare counts. Everything else about the group (its chain line, its open
// slots, the works seated with it, its commentary) stands behind one quiet
// fold whose summary names each thing it holds, with its count, so nothing
// is out of sight without being said.
// A book's title is words, and a word opens its own record — the same law
// the reader works by, brought onto the door. It used to be one link straight
// into the book, which made the title the only corpus word on this page a
// reader could not question: press it and you were somewhere else before you
// had read it. Now each word carries its key, and the book it titles rides on
// the word as another layer of the same card — the record first, the way in
// under it. A title of several words gives that layer to every one of them.
const titleWords = (b) => (b.heTokens || []).map((t) => t.k
  ? `<button type="button" class="fw" data-k="${esc(t.k)}" data-book="/${b.slug}" data-bookname="${esc(b.disp || b.slug)}"${b.reading
      ? ` data-bookatt="attested: ${esc(b.reading.label)}" data-bookatttitle="${esc(b.reading.label)}${b.reading.year ? ` \u00b7 ${esc(b.reading.year)}` : ""} \u2014 attests this usage; a name is an identification, not licensed expression"`
      : ""} title="open this word\u2019s own record, and the book it titles">${esc(t.s)}</button>`
  : `<span class="fw inert">${esc(t.s)}</span>`).join(" ");
const bookCard = (b) => `    <div class="bookcard">
      <!-- The pinned book stands in the same four columns as every row above
           it — name, who attests the name, the Hebrew, what its reading is
           released under — because it is one of those rows and not a
           different kind of thing. The owner, 2026-09-06: do genesis the
           same way. The name and its attestation stay inside the link that
           opens the book; the Hebrew stays outside it, because pressing the
           Hebrew opens a record and not a book. -->
      <span class="row">
        <span class="pair pair-l"><a class="book col-en" href="/${b.slug}">${b.reading
          ? `<span class="en">${esc(b.en)}</span>`
          : plainName(b.slug)
            ? `<span class="en">${esc(plainName(b.slug))}</span>`
            : `<span class="en none" title="${esc(b.slug)}">${NO_PLAIN_NAME}</span>`}</a><span class="col-att">${b.reading
          ? `<span class="chip att" role="button" tabindex="0" aria-expanded="false" title="commonly read as — ${esc(b.reading.label)}${b.reading.year ? ` \u00b7 ${esc(b.reading.year)}` : ""} attests this usage. A name is an identification, not licensed expression; who says so, not who permits it.">attested<span class="att-v">: ${esc(b.reading.label)}</span></span>`
          : `<span class="of" title="${esc(AWAITS_M)}">awaiting a named source</span>`}</span></span><span class="pair pair-r"><span class="col-he">${b.he
          ? (titleWords(b)
            ? `<span class="fam-he"><span class="he" lang="he" dir="rtl">${titleWords(b)}</span>${b.heGloss ? `<span class="g" title="${esc(b.heGlossTitle)}">${esc(b.heGloss)}</span>` : ""}</span>`
            : `<span class="he" lang="he" dir="rtl">${esc(b.he)}</span>`)
          : `<span class="he none">no name is on record</span>`}</span></span>
      </span>

    </div>`;

// A commentary entry is its own way in, so it opens one. ?c=open tells the
// reader to press the first mark the book carries and the first work behind it
// — the same path a finger takes — rather than landing at the top of the book
// with everything shut. The book's own entry above still opens the book.
// Where each one stands, and how many this page holds rather than prints. A
// count with a bound inside it that nobody prints reads as a total.
const whereLine = (b) => {
  const parts = [];
  if (b.onWord) parts.push(`${n(b.onWord)} on the word it opens by quoting`);
  if (b.byCoordinate) parts.push(`${n(b.byCoordinate)} on the section by coordinate`);
  if (b.noCloser) parts.push(`${n(b.noCloser)} on the section, nothing places them closer`);
  if (b.heldLicense) parts.push(`${n(b.heldLicense)} kept off by a license`);
  if (b.noText) parts.push(`${n(b.noText)} named, with no text in the record`);
  return parts.join(" · ");
};
// THE NAME SLOT'S LAW HOLDS HERE TOO. `b.name` is the markup the row above
// already drew for this book — plain letters where a name is recorded, and
// where none is, the absence said in words with the recorded id on the hover.
// Passing a string instead let the entry print a Hebrew title or a raw id as a
// name the day a book without a plain name carried a commentary.
const commentaryLine = (b) => (b.units
  ? `      <a class="sub-book" href="/${b.slug}?c=open"><span class="en">Commentary on ${b.name || esc(b.disp)}</span><span class="of">${n(b.units)} carried${b.works ? ` from ${n(b.works)} work${b.works === 1 ? "" : "s"}` : ""} — ${whereLine(b)}</span></a>`
  : null);

// THE COMMENTARY STANDS IN ONE FOLD AT THE FOOT OF THE SHELF, shut, rather
// than under every book that carries one. The owner, 2026-10-02: a reader can
// open commentary on the book's own page, so the door can be cleaner. Each
// entry is collected where its row is drawn and printed once, in the shelf's
// own order, and still opens the book with its commentary open. The set the
// door offers is the set the zones carry, as before; only where it stands
// has moved.
const COMMENTARY_ENTRIES = new Map();  // slug -> { html, units }
const offerCommentary = (b) => {
  const cl = commentaryLine(b);
  if (cl && !COMMENTARY_ENTRIES.has(b.slug)) COMMENTARY_ENTRIES.set(b.slug, { html: cl, units: b.units || 0 });
  return "";
};
const totalUnits = books.reduce((t, b) => t + b.units, 0);
const bySlug = new Map(books.map((b) => [b.slug, b]));
// One group per base work: its card, the works seated with it, and every way
// its commentary opens. A seated work is still its own book — the row says so
// and goes to it — it is just found where it is read.
const groupFor = (b) => {
  const subs = [];
  let seatedCount = 0;
  for (const cslug of commentaryOf.get(b.slug) || []) {
    const c = bySlug.get(cslug);
    if (!c) continue;
    seatedCount += 1;
    subs.push(`      <a class="sub-work" href="/${c.slug}">${c.he
        ? `<span class="he" lang="he" dir="rtl">${esc(c.he)}</span>`
        : `<span class="he none">no name is on record</span>`}<span class="en">${esc(c.en)}</span><span class="of">its own book · ${n(c.sections)} sections · ${n(c.words)} words · ${esc(c.byline)}</span>${incBits(c).length ? `<span class="of slots">${esc(incBits(c).join(" · "))}</span>` : ""}</a>`);
    offerCommentary(c);
  }
  offerCommentary(b);
  // What the fold holds, said on its face with the counts it holds it at.
  // A fold that says "more" hides; a fold that says "1 work seated with it ·
  // commentary · 612 carried · 11 commentary slots open" only shortens.
  const bits = [];
  if (seatedCount) bits.push(`${n(seatedCount)} work${seatedCount === 1 ? "" : "s"} seated with it`);
  if (b.units) bits.push(`commentary · ${n(b.units)} carried`);
  if (b.basis === "TYPED_AWAITING_LEDGER") bits.push("awaiting its navigation record");
  if (b.held) bits.push(`${n(b.held)} commentary slots open`);
  const foldRows = [`      <span class="of fold-line">${esc(b.byline)}</span>`];
  if (incBits(b).length) foldRows.push(`      <span class="of slots fold-line">${esc(incBits(b).join(" · "))}</span>`);
  return `    <div class="workgroup">
${bookCard(b)}
      <details class="fold">
      <summary>${esc(bits.join(" · ") || "its record line")}</summary>
${foldRows.join("\n")}
${subs.join("\n")}
      </details>
    </div>`;
};
// ---- the library, whole, on the ledger's shelves --------------------------
// The atlas says what exists; the ledger says where it stands and what each
// shelf is called. A canonical family pools every bridge value the ledger
// folds into it, renders its Hebrew name where the ledger gives one (each
// keyed token verified against the store; the gloss under it is the store's
// oldest displayable reading, the same rule as every title), keeps the open
// slot where it does not, and says on the fold's inside which bridge values
// it holds — the receipt of the fold. The two review values the corpus lane
// left open stand together in their own held section, and any bridge value
// the ledger has not ruled surfaces verbatim in a section of its own.
const byWorkId = new Map(books.map((b) => [b.work_id, b]));
for (const b of books) {
  let found = false;
  for (const f of Object.values(ATLAS.families)) if (f.works.some((w) => w.id === b.work_id)) { found = true; break; }
  if (!found) throw new Error(`${b.work_id} is published but the atlas does not know it — the bridge and the zones disagree; refusing output`);
}
const seatedBaseOf = new Map();   // seated slug -> base book
for (const [base, comms] of commentaryOf) for (const c of comms) seatedBaseOf.set(c, bySlug.get(base));

const valueOwner = new Map();     // bridge value -> ledger family id | "(awaiting)"
for (const f of LEDGER.families) for (const m of f.members) valueOwner.set(m, f.id);
for (const m of LEDGER.awaiting.members) valueOwner.set(m, "(awaiting)");

const poolOf = (values) => {
  const rows = [];
  for (const v of values) {
    const af = ATLAS.families[v];
    if (!af) continue;
    for (const w of af.works) rows.push({ atlas: w, book: byWorkId.get(w.id) || null, value: v });
  }
  // the record names files by their own slug, the last segment of the atlas id; addressOf is defined later and is not needed here
  const fileOf = (id) => String(id).split("/").pop();
  rows.sort((a, b) => orderOf(ORDER_FILES, fileOf(a.atlas.id), a.atlas.c0_first) - orderOf(ORDER_FILES, fileOf(b.atlas.id), b.atlas.c0_first));
  return rows;
};
const sums = (rows) => ({
  works: rows.length,
  built: rows.filter((r) => r.book || has(`${addressOf(r.atlas.id)}.bin`)).length,
  units: rows.reduce((t, r) => t + r.atlas.units, 0),
});
const families = LEDGER.families.map((lf) => {
  const present = lf.members.filter((m) => ATLAS.families[m]);
  return { ledger: lf, members: present, rows: poolOf(present) };
}).filter((f) => f.rows.length);
const unruled = Object.keys(ATLAS.families).filter((v) => !valueOwner.has(v));
const awaitingRows = poolOf(LEDGER.awaiting.members.filter((m) => ATLAS.families[m]));

// Every zone on the shelf, read once — the tally pins it, the rows draw
// from it. One law, no tiers: a zone on the shelf is a book, and its card
// derives from its own receipts, the curated two included among the rest.
const ZONE_INFO = new Map();
for (const f of shelfZoneFiles()) {
  const bytes = readFileSync(join(ZONES, f));
  assertJudgedBytes(f.replace(/\.bin$/u, ""), bytes);
  const z = JSON.parse(gunzipSync(bytes).toString("utf8"));
  const words = (z.sections || []).reduce((t, s) => t + (s.words || []).length, 0);
  const wr = typeof z.work_receipts === "string" ? z.work_receipts : ((z.work_receipts || {}).b_n || "");
  const m = wr.match(/work_id=([^\s·]+)/);
  const slug = f.replace(/\.bin$/, "");
  ZONE_INFO.set(slug, {
    slug,
    work_id: m ? m[1] : slug,
    words,
    sections: (z.sections || []).length,
    bytes: bytes.length,
    sha256: sha256(bytes),
    heTokens: z.work_he_tokens || [],
    postures: posturesOf(z),
    // the count stamped beside the witnesses, when the builder stamped one
    stamp: z.count_stamp || null,
    workEn: z.work || slug,
    // the force-read claim, by the same evidence law as everywhere: a
    // licensed record reading the title's own form as this English, or null
    reading: titleReading(z.work_he_tokens, z.work || slug),
    // the record that lists the work under its own name, where the zone carries one
    door: doorNameOf(z),
    // the line the reader draws at rest under the title's words, where they stand in the first verse (titleLineAt)
    titleLine: titleLineAt(slug, z),
  });
}
// a status in the ruling file names a work the shelf serves, under its own work id, with words to say; a work the
// owner holds off the site is served by nothing, so a gate's receipt that still serves it is older than the hold and
// is refused (the round's records step writes the gate's receipt before its door step), and the held work is held to
// the catalog and to /toggles/ once the address rule stands, below
for (const [slug, s] of Object.entries(WORK_STATUS.works || {})) {
  if (isHeld(slug)) {
    if (GATE_PASSED.has(slug) || ZONE_INFO.has(slug)) throw new Error(`${WORK_STATUS_FILE} holds ${slug} off the site, and the gate's receipt (${GATE}) still serves it; run tools/check-c0-refusals-v1.mjs --write; refusing output`);
    if (!s.work_id || !s.note) throw new Error(`${WORK_STATUS_FILE}: ${slug} is held and names no work id or no note; refusing output`);
    continue;
  }
  const zi = ZONE_INFO.get(slug);
  if (!zi) throw new Error(`${WORK_STATUS_FILE} marks ${slug}, which the shelf does not serve; refusing output`);
  if (s.work_id && zi.work_id !== s.work_id) throw new Error(`${WORK_STATUS_FILE} marks ${slug} as ${s.work_id}, and its zone is ${zi.work_id}; refusing output`);
  if (!s.status || !s.note) throw new Error(`${WORK_STATUS_FILE}: ${slug} names no status or no note; refusing output`);
}

// A book's name is a record too. The row stays two columns — the bridge's
// name and the unit count — and the name itself opens the book's own card:
// the masthead's frame at book grain, in a card so the rows stay uncluttered.
// The address rule, same as the fleet runner's: the last id segment — the
// published rule since the cutover — unless another work in the atlas shares
// it, and only then the segments after the family joined. A blanket join
// here once moved 844 published addresses; the collision set is 4 works.
const LAST_SEG_COUNT = new Map();
for (const fam of Object.values(ATLAS.families)) for (const w of fam.works) {
  const l = String(w.id).split("/").pop();
  LAST_SEG_COUNT.set(l, (LAST_SEG_COUNT.get(l) || 0) + 1);
}
const addressOf = (id) => {
  const segs = String(id).split("/");
  const last = segs[segs.length - 1];
  return LAST_SEG_COUNT.get(last) > 1 ? segs.slice(1).join("-") : last;
};
// a held work is a work of the catalog at the address it holds, and /toggles/ lists it: the census keeps its row and
// its held page points to that entry, so a hold the catalog or /toggles/ does not know is a page pointing nowhere
for (const slug of HELD_WORKS) {
  const s = statusOf(slug);
  const inAtlas = Object.values(ATLAS.families).some((fam) => fam.works.some((w) => w.id === s.work_id && addressOf(w.id) === slug));
  if (!inAtlas) throw new Error(`${WORK_STATUS_FILE} holds ${slug} as ${s.work_id}, and the catalog lists no such work at that address; refusing output`);
  if (!listedOnToggles(slug)) throw new Error(`${WORK_STATUS_FILE} holds ${slug} off the site, and data/tabled-v1.json lists no entry ${slug} for its held page to point to on /toggles/; refusing output`);
}
const atlasRow = (w) => {
  const segs = w.id.split("/");
  const name = addressOf(w.id);
  const pre = segs.slice(0, -1).join("/");
  const fam = valueOwner.get(pre);
  const famAttr = fam && fam !== "(awaiting)" ? ` data-fam="${esc(fam)}"` : "";
  const st = FLEET_STATE.get(w.id) || "AWAITING_SHARDS";
  // A work whose zone stands on the shelf is served, and a served work is a
  // book — the same two-treatment card the curated books get, derived from
  // the zone's own receipts. The title words the zone claims from its own C0
  // open their records (the door's card machinery is global); the name is
  // the way in; the counts are the zone's. A zone claiming no title keeps
  // the recorded id as its name, read plainly, dir=auto because most of
  // this shelf's ids are the works' own Hebrew opening words.
  const zi = ZONE_INFO.get(name);
  if (zi) {
    const tw = titleWords({ heTokens: zi.heTokens, slug: name, disp: bookName(name) || zi.workEn, reading: zi.reading });
    // the same four facts a shelf's heading carries, for a book: who attests
    // the English name, and the license the Hebrew's own reading is released
    // under. Absent where the record is absent, and silent about it — a book
    // row is not the place to argue, and the card inside says what is missing.
    const att = zi.reading
      ? `<span class="chip att" role="button" tabindex="0" aria-expanded="false" title="commonly read as — ${esc(zi.reading.label)}${zi.reading.year ? ` · ${esc(zi.reading.year)}` : ""} attests this usage. A name is an identification, not licensed expression; who says so, not who permits it.">attested<span class="att-v">: ${esc(zi.reading.label)}</span></span>`
      : zi.door
        ? `<span class="chip att" role="button" tabindex="0" aria-expanded="false" title="listed in the catalog as \u2014 ${esc(doorRecordName(zi.door) || "the edition door")}${zi.door.file && zi.door.sha256 ? ` (${esc(zi.door.sha256.slice(0, 12))}\u2026)` : ""}, the corpus lane's edition door, lists this work under this name; the door is the source on record for the catalog's own spelling (the owner's ruling, 31 October 2026). A name is an identification, not licensed expression; who says so, not who permits it.">attested<span class="att-v">: the edition door${doorRecordName(zi.door) ? `, ${esc(doorRecordName(zi.door))}` : ""}</span></span>`
        : "";
    // THE READING RIDES UNDER THE NAME, on a book's row as on a shelf's head.
    // The shelf head had it and the books under it did not, so the one Hebrew
    // on the page that said what it meant was the one nobody came for. It is
    // the line the reader draws at rest under the title's words (titleLineAt,
    // 30 November 2026; it was the store's oldest reading of the title's
    // letters, matched by spelling), and it wears the same .g inside the same
    // .fam-he the door's card machinery repaints. Its hover names who the
    // line credits and the license.
    const tl = zi.titleLine;
    const he = zi.heTokens.some((t) => t.k)
      ? `<span class="fam-he"><span class="he" lang="he" dir="rtl">${tw}</span>${tl ? `<span class="g" title="${esc(tl.title)}">${esc(tl.text)}</span>` : ""}</span>`
      : "";
    // the name slot's law, everywhere: plain letters, or the absence said
    // in words with the recorded id riding on the hover — never a raw id
    // dressed as a name
    // the claim register first, as the chip above and the masthead: the
    // door's name stands only where no licensed reading backs a claim
    const pn = (!zi.reading && zi.door && zi.door.name) || bookName(name);
    const label = pn ? esc(pn) : `<span class="none" title="${esc(name)}">${NO_PLAIN_NAME}</span>`;
    // a stamped book says its count on the row, on the read axis, with the
    // scribes' marks apart, and the witness rows follow — the same stamp the
    // book's own page carries under its masthead
    const au = zi.stamp
      ? `${n(zi.stamp.ours.verses)} verses · ${n(zi.stamp.ours.words)} words read · ${n(zi.stamp.ours.letters)} letters · ${n(zi.stamp.ours.c0_off)} scribal marks`
      : `${n(zi.sections)} section${zi.sections === 1 ? "" : "s"} · ${n(w.units)} unit${w.units === 1 ? "" : "s"}`;
    // A row on the door is a way into a book: its name, and what it holds. The
    // count stamp hung here too — five witness rows per book, each wrapping to
    // two lines, so opening the one family that has books unrolled ten
    // thousand pixels of arithmetic. A count is proof ABOUT a book and it
    // stands on that book's own page, where all thirty-nine carry it beside
    // the figures other men reached. The door still marks which books are
    // stamped, because that is a fact about the row.
    // THE PAIRS ARE WRAPPED, and on a wide screen the wrappers are not there:
    // display:contents hands the three cells straight to the row's tracks (the
    // reading spans the last two, where the license cell stood until 2026-10-19),
    // so nothing about the desktop columns changes. On a phone the wrappers
    // become the two columns themselves, each stacking its own two cells. That
    // is the whole point \u2014 one grid gives both columns the same row heights,
    // so a license sat wherever the taller of the two first cells ended
    // instead of under the reading it releases. The owner, 2026-09-07: line it
    // up by English to Hebrew and glue the license closer under it, rather
    // than lining up licenses too.
    // A book that carries a commentary says so on its own row, and the entry
    // opens the commentary rather than the top of the book. The shelf is the
    // only list of what is carried, so this asks the shelf and not a plan.
    offerCommentary({ slug: name, name: label, ...commentaryTally(name) });
    return `      <span class="atlas-row built${zi.stamp ? " stamped" : ""}"><span class="pair pair-l"><span class="col-en"><a class="aw${zi.reading ? " attested" : ""}" href="/${name}" title="open this book">${label}</a>${wipTag(name)}</span><span class="col-att">${att}</span></span><span class="pair pair-r"><span class="col-he">${he}</span></span></span>`;
  }
  return `      <span class="atlas-row" data-p="${esc(pre)}"><button type="button" class="aw${HAS_HEBREW.test(name) ? " he" : ""}" dir="auto" data-w="${esc(w.id)}" data-u="${w.units}" data-cr="${w.c0_rows}" data-cf="${w.c0_first}" data-st="${esc(st)}"${famAttr} title="open this book&#8217;s own record">${esc(name)}</button><span class="au">${n(w.units)} unit${w.units === 1 ? "" : "s"}</span></span>`;
};
const seatedRow = (b) => {
  const base = seatedBaseOf.get(b.slug);
  return `      <a class="atlas-row built" href="/${b.slug}"><span class="aw">${esc(b.disp)}</span><span class="au">its own book · seated with ${esc(base ? base.disp : "its base")} — reads there · ${n(b.sections)} sections</span></a>`;
};
// RELATED BOOKS, FRAMED TOGETHER (the owner, 2026-10-03: "we can still draw a
// border around related books because if you have 6 books in 1 pill its too
// hard to click"). The files of one book of the twenty-four, as the grouping
// ledger gathers them, stand in one frame where they stand next to each other
// on the shelf; each is still its own card that opens its own book.
const GROUP_OF = new Map(GROUPING ? GROUPING.groups.filter((g) => (g.files || []).length > 1).flatMap((g) => g.files.map((f) => [f, g.book24])) : []);
const rowsFramed = (rows) => {
  const html = rowsHtml(rows);
  const out = [];
  let open = null;
  rows.forEach((r, i) => {
    const g = GROUP_OF.get(addressOf(r.atlas.id)) || null;
    if (g !== open) {
      if (open) out.push("      </span>");
      if (g) out.push(`      <span class="book-group" data-group="${esc(g)}">`);
      open = g;
    }
    out.push(html[i]);
  });
  if (open) out.push("      </span>");
  return out;
};
// A HELD WORK KEEPS ITS ROW IN THE CENSUS, SAYING SO (29 November 2026). Under the tabling the row was drawn as
// nothing, and the census went on counting the work in its family («53 works not yet served») over 52 rows: a count
// with a silent hole in it. The row stands in the census's own register, the recorded id, with its units, the
// record's note, and the way to its entry on /toggles/; it opens no record card, whose standing line can link a
// work's page, and it links no page of the work. rowServes keeps it off the door.
const heldRow = (w) => {
  const slug = addressOf(w.id), s = statusOf(slug);
  return `      <span class="atlas-row held" data-held="${esc(slug)}"><span class="aw" title="${esc(w.id)}">${esc(slug)}</span><span class="au">${n(w.units)} unit${w.units === 1 ? "" : "s"} · ${esc(s.note)} Listed on <a href="${esc(TOGGLES_ENTRY(slug))}">/toggles/</a>.</span></span>`;
};
const rowsHtml = (rows) => rows.map((r) => {
  if (isHeld(addressOf(r.atlas.id))) return heldRow(r.atlas);
  // A TABLED WORK HAS NO ROW (the tabling, 29 November 2026; the owner: «even put tikkunei zohar over there for now
  // imo, we want our real website to be served accurately right now then add slowly»): its pages stand at their
  // address and /toggles/ lists it; the door offers only what is served as checked
  if ((statusOf(addressOf(r.atlas.id)) || {}).status === "tabled") return "";
  if (!r.book) return atlasRow(r.atlas);
  if (seated.has(r.book.slug)) return seatedRow(r.book);
  // GENESIS GOES THROUGH THE SAME PIPELINE AS THE OTHER THIRTY-EIGHT. It was
  // pinned before there was a fleet, so it kept a bordered card of its own
  // while every book beside it was a row — and a card that renders by a
  // different path is a path nothing else proves. A served book with no
  // commentary of its own has nothing a row cannot say, so it is a row: same
  // builder, same three cells, same measurements. A book with works seated
  // with it still gets the card, because the card is where the seated rows
  // hang; its commentary entry stands in the fold at the foot of the shelf
  // since 2026-10-02.
  const carries = (commentaryOf.get(r.book.slug) || []).length;
  if (!carries && ZONE_INFO.has(addressOf(r.atlas.id))) return atlasRow(r.atlas);
  return groupFor(r.book);
});
// A family's name is words of the ledger, and a word answers for itself:
// each keyed token is a real control that opens the word's own record — the
// store's readings, oldest source first, each with its license — in a card
// on this page, separately from the fold it happens to sit in. A token the
// store is silent on prints and opens nothing, the numeral rule's law.
const famHeadHe = (lf) => {
  if (!lf.he) return `<span class="he none">no name is on record</span>`;
  // NO READING MATCHED BY SPELLING UNDER THE NAME (30 November 2026): a shelf's name is no word of a book's
  // text, so the reader draws no line for it, and the store's reading of its letters is a reading matched by
  // spelling (tabled, data/tabled-v1.json «spelling-card»); the name's words still open their card
  const words = (lf.he_tokens || []).map((t) => t.k
    ? `<button type="button" class="fw" data-k="${esc(t.k)}" title="open this word’s own record — readings oldest source first">${esc(t.s)}</button>`
    : `<span class="fw inert">${esc(t.s)}</span>`).join(" ");
  // the third cell: the Hebrew. It had a fourth cell of its own.
  return `<span class="col-he"><span class="fam-he" data-named-by="family-ledger-v1#${esc(lf.id)}"><span class="he" lang="he" dir="rtl">${words}</span></span></span>`;
};
// A GROUP OF THE TWENTY-FOUR, as a row of the same three cells. The name is not
// a link, because the tradition's book is not an address here — this edition
// ships it as two files or as twelve, and those are the addresses. So the name
// cell carries the book and then every file it is shipped in, each opening
// its own page. The attestation cell says who says the filing \u2014 and until
// 2026-09-09 it said the corpus lane's ledger, which is where the filing was
// recorded and not who attests it. A record of a claim is not a witness to
// it. The hover now names the witnesses on this shelf that state the count,
// then the ledger's law, then the ledger and its hash. The Hebrew is the ledger's own,
// keyed by the same rule every title on this site is keyed by, and only what
// the store already attests becomes a control; the license cell carries the
// license of whatever reading answers that Hebrew.
const group24Row = (g) => {
  // ALL OF IT OR NONE OF IT. The door may print no character of the text past
  // the titles its records carry, and its own emitter refuses the build when
  // it does \u2014 which is how "\u05e2\u05d6\u05e8\u05d0 \u05d5..." was caught: four of the five gathered
  // names are plain forms the store attests, and the fifth is a phrase whose
  // second word carries a conjunction the store has no record of. So a name
  // prints when every one of its words is attested and otherwise takes the
  // same empty slot every unnamed thing on this door takes. Nothing is
  // trimmed to fit and nothing half-attested is shown.
  const tokens = group24Tokens(g);
  const named = tokens.length > 0 && tokens.every((t) => t.k);
  // no reading matched by spelling under it, as under a shelf's name (famHeadHe)
  const words = named
    ? tokens.map((t) => `<button type="button" class="fw" data-k="${esc(t.k)}" title="open this word\u2019s own record \u2014 readings oldest source first">${esc(t.s)}</button>`).join(" ")
    : "";
  // THE FILES A GATHERED BOOK IS SHIPPED IN GET A BOX. Run inline after the
  // name they read as more names on the shelf, and the Twelve especially \u2014
  // twelve links wrapping over four lines with nothing saying where the group
  // begins or ends. Boxed, the row says one book, and inside it the files this
  // edition ships it as. The box holds addresses only; the name beside it is
  // not one, which is the whole difference the twenty-four filing makes.
  const ways = `<span class="g24-files">${g.files.map((f) => `<a class="aw" href="/${f}" title="open this book">${esc(bookName(f) || f)}</a>`).join("")}</span>`;
  return `      <span class="atlas-row built g24"><span class="pair pair-l"><span class="col-en"><span class="g24-name">${esc(g.book24.replace(/-/gu, " "))}</span>${ways}</span>` +
    `<span class="col-att"><span class="chip" title="${esc(GROUP_X_SAYS)} \u2014 ${GROUPING.law} \u2014 ${GROUPING_PATH.split("/").pop()} ${GROUPING_SHA.slice(0, 12)}\u2026">filed as one of the ${GROUPING.books_24}</span></span></span><span class="pair pair-r">` +
    `<span class="col-he">${named
      ? `<span class="fam-he"><span class="he" lang="he" dir="rtl">${words}</span></span>`
      : `<span class="he none" title="the ledger names this book in Hebrew; no record on this shelf attests every word of that name">no name is on record</span>`}</span></span></span>`;
};
// The shelf shows what serves; the census keeps every record — the owner's
// ruling, 2026-08-29: "why not just show the ones we can serve on home page
// for now, corpus stays it can be empty i know we are missing torah but can
// keep torah section." A family's shelf lists only books a reader can open
// today. The family keeps its head even when nothing under it serves — an
// empty shelf with its counts is the honest state, not a hidden one — and
// every unserved record stands below in the census, unchanged in every
// column it always carried.
// A TABLED WORK DOES NOT SERVE ON THE DOOR (the tabling, 29 November 2026): it has no row, so a family whose only
// book is tabled holds nothing a reader can open here and rests shut in the fold with the others; the work stays in
// the census and at its own address. A HELD WORK IS NOT SERVED AT ALL (29 November 2026): the gate does not serve
// it, so it is in no ZONE_INFO, and it is named here as well, so that no other road (a plan's tier) seats it on the door
const rowServes = (r) => (!!r.book || ZONE_INFO.has(addressOf(r.atlas.id))) && !["tabled", "held"].includes((statusOf(addressOf(r.atlas.id)) || {}).status);
const familySection = (fam) => {
  const lf = fam.ledger;
  const s = sums(fam.rows);
  const shelfRows = fam.rows.filter(rowServes);
  const censusCount = fam.rows.length - shelfRows.length;
  const bits = [`${n(s.works)} work${s.works === 1 ? "" : "s"}`];
  if (s.built) bits.push(`${n(s.built)} built`);
  bits.push(`${n(s.units)} units`);
  const reading = titleReading(lf.he_tokens || [], lf.en);
  // The ledger's English shows only when a licensed record reads the family's
  // own Hebrew that way; until then the bridge's recorded values are read
  // plainly, and the row says what it is waiting on.
  // The label is a claim and follows the evidence — the owner's ruling, made
  // the day "liturgy" stood under "commonly read as" with no D card and
  // no M anywhere behind it. The id was honest; the label was not. A claim
  // prints only with its ATTESTATION riding beside it — who attests the
  // usage, never who permits it: a common name is an identification, not
  // licensed expression, and a license chip on a name cited the database the
  // name was found in as if the name were reproduced expression (the
  // category error FRAME v2.7 retired). An unbacked row is the bridge's
  // value read plainly, and says so in the register the awaiting shelf
  // already uses.
  // THE REGISTER RIDES THE CHIP, NOT A LABEL IN FRONT OF THE NAME. Every row
  // wore its register spelled out — "commonly read as", "listed in the
  // catalog as" — six or seven words ahead of a one-word name, on every shelf
  // and every book. The ruling those labels serve does not change: English
  // standing at a shelf's head must say which register it stands in, and a
  // claim prints only with its attestation beside it. What changes is where
  // it is said. A row carrying an "attested:" chip IS the claim register and
  // the chip names who attests; a row carrying "awaiting a named source" IS
  // the catalog register and says what it waits on. The register is in the
  // chip's own words on hover, and the name gets the room.
  // FOUR CELLS, and each is one fact: the name, what attests the name, the
  // Hebrew, and the license the Hebrew's reading is released under. The owner's
  // ruling of 2026-09-06. Naming the cells rather than letting the row's
  // children fall where they may is what keeps every row of the door in the
  // same four columns, whatever a particular row happens to hold.
  const enName = reading
    ? `<span class="en attested">${esc(lf.en)}</span>`
    : (() => {
        const readable = fam.members.map(plainName).filter(Boolean);
        return readable.length
          ? `<span class="en" title="${esc(fam.members.join(" · "))}">${esc(readable.join(" · "))}</span>`
          : `<span class="en none" title="${esc(fam.members.join(" · "))}">${NO_PLAIN_NAME}</span>`;
      })();
  const enAtt = reading
    ? `<span class="chip att" role="button" tabindex="0" aria-expanded="false" title="commonly read as — ${esc(reading.label)}${reading.year ? ` · ${esc(reading.year)}` : ""} attests this usage. A name is an identification, not licensed expression; who says so, not who permits it.">attested<span class="att-v">: ${esc(reading.label)}</span></span>`
    : `<span class="of" title="${esc(`listed in the catalog as — ${AWAITS_M}`)}">awaiting a named source</span>`;
  // Two lines stood at the head of every shelf and the owner struck both
  // (2026-09-06): the family's own description of itself, and the ledger's
  // housekeeping note naming which record folded the shelf and when that
  // record dies. Neither told a reader looking for a book anything they
  // could use, and the second was the pipeline talking to itself in public.
  // The family ledger still says both, and still says them where they are
  // read — in the record, not on the door.
  const foldLines = [];
  // The home page rests fully collapsed into the grouping: every family
  // folded to its two-row head, the built ones included — a tap opens a
  // shelf, the search box opens whatever matches. Nothing rests open.
  // TWO FILINGS, WHERE THE LEDGER COVERS THE SHELF. This shelf's rows are the
  // thirty-nine files; the same books filed as twenty-four are the same rows
  // with five of them gathered. Both are emitted and a switch shows one, so
  // neither filing is the built-in one and a reader can put the door in the
  // shape they count in. The switch rides a body attribute and CSS, never the
  // hidden property \u2014 hidden belongs to the search box, and two mechanisms
  // writing one flag is how a row vanishes for a reason nobody can name.
  const shelfSlugs = new Set(shelfRows.map((r) => addressOf(r.atlas.id)));
  // THE TWENTY-FOUR FILING PRINTS ONLY WHERE A WITNESS ATTESTS IT, 2026-09-09.
  //
  // Every reading on this page carries the witness that published it, and
  // every book name is either attested or blank. The twenty-four was the one
  // claim here standing on nobody: the grouping ledger's law says "the
  // tradition counts 24" and names no one — no attestation, no witness, no
  // citation in the record. X is the frame's letter for precisely that
  // (attestations for B, Y, V and U), and this claim had none.
  //
  // It has one now, from this shelf rather than from memory: every one of the
  // 3,488 zones was read and searched for the phrase, and Sefer Mitzvot Gadol
  // states the count and names it as Torah, Prophets and Writings. The record
  // is data/grouping-attestation-v1.json. It cites addresses and copies no
  // words: the witness's text stays in the zone that holds it.
  //
  // AND THE ATTESTATION IS NOT A GATE ON THE VIEW (owner, 2026-09-09: "the
  // entire point of the toggles is to be able to keep exploring").
  //
  // For a few hours this file made the filing conditional on the attestation,
  // which was a category error worth recording rather than quietly undoing. A
  // second filing asserts nothing. It rearranges rows already served, and the
  // reader picks it up or does not — the grouping ledger's own law says so:
  // "Neither count is part of the text \u2014 pick the one you read in." The
  // attestation standard governs what a witness SAID, and a control says
  // nothing.
  //
  // What did need a witness is the SENTENCE the chip states. So the witness
  // rides the chip, and the view stands either way. A gate here would have
  // read, in effect, "no toggle without a witness", and almost no toggle will
  // ever have one.
  // THE DOOR FILES THE THIRTY-NINE ONLY, while tools/door-filing-v1.mjs says
  // so (the owner, 2026-10-03)
  const filed24 = FILE_24_ON_THE_DOOR && !!(GROUPING && GROUPING_FILES.size && [...GROUPING_FILES].every((f) => shelfSlugs.has(f)));
  const rows24 = filed24
    ? [...GROUPING.groups].sort((x, y) => orderOf(ORDER_24, x.book24, 0) - orderOf(ORDER_24, y.book24, 0) || byCodePoint(x.book24, y.book24)).map((g) => (g.files.length > 1
        ? group24Row(g)
        : rowsHtml(shelfRows.filter((r) => addressOf(r.atlas.id) === g.files[0])).join("\n"))).join("\n")
    : "";
  const shelfBody = shelfRows.length
    ? (filed24
        ? `      <div class="filing filing-39">\n${rowsHtml(shelfRows).join("\n")}\n      </div>\n      <div class="filing filing-24">\n${rows24}\n      </div>`
        : rowsFramed(shelfRows).join("\n"))
    : `      <span class="of fold-line">${n(s.works)} work${s.works === 1 ? "" : "s"} in <a href="/census/">the census</a></span>`;
  const censusNote = shelfRows.length && censusCount
    ? `\n      <span class="of fold-line">${n(censusCount)} more in <a href="/census/">the census</a></span>`
    : "";
  // A family holding something a reader can open arrives open. The door exists
  // to offer books; a shelf that has them and shows a closed fold is offering
  // a press, not a book. A family with nothing readable stays shut, inside the
  // fold that gathers all of them.
  return `    <section class="family">
      <details class="fam"${shelfRows.length ? " open data-rest-open" : ""}>
      <summary>
        <span class="row"><span class="pair pair-l"><span class="col-en"><span class="kind">corpus:</span>${enName}</span><span class="col-att">${enAtt}</span></span><span class="pair pair-r">${famHeadHe(lf)}</span></span>
        ${shelfRows.length ? `<span class="row n-row">${nLine(shelfRows.map((r) => addressOf(r.atlas.id)))}</span>` : ""}
      </summary>
      <div class="fgroups">
${foldLines.join("\n")}
${filed24 ? `      <div class="filing-pick" role="group" aria-label="how this shelf is filed"><button type="button" class="fp on" data-filing="39" aria-pressed="true" title="${esc(FILING_SAYS)}">${GROUPING.files_39} files</button><button type="button" class="fp" data-filing="24" aria-pressed="false" title="${esc(FILING_SAYS)}">${GROUPING.books_24} books</button></div>\n` : ""}${shelfBody}${censusNote}
      </div>
      </details>
    </section>`;
};
// The census: the same records, in the same columns, standing apart from
// the shelf so a reader who opens a family meets books first. No family
// head repeats its Hebrew here — the ledger's words already stand once
// above, and the census speaks in the bridge's own register: recorded ids,
// plain letters where they read as a name, and what each work awaits.
const censusFamily = (fam) => {
  const rows = fam.rows.filter((r) => !rowServes(r));
  if (!rows.length) return "";
  // A HELD WORK IS COUNTED APART (30 November 2026): it is not a work waiting to be served, so the family's count of
  // those leaves it out and says it once (data/work-status-v1.json gives the status); its row stands below
  const held = rows.filter((r) => isHeld(addressOf(r.atlas.id))).length;
  const s = sums(rows.filter((r) => !isHeld(addressOf(r.atlas.id))));
  const readable = fam.members.map(plainName).filter(Boolean);
  const label = readable.length ? esc(readable.join(" · ")) : NO_PLAIN_NAME;
  return `    <section class="family">
      <details class="fam">
      <summary>
        <span class="row"><span class="lab">listed in the catalog as</span><span class="en${readable.length ? "" : " none"}" title="${esc(fam.members.join(" · "))}">${label}</span></span>
        <span class="row"><span class="of">${n(s.works)} work${s.works === 1 ? "" : "s"} not yet served · ${n(s.units)} units${held ? ` · ${n(held)} held` : ""}</span></span>
      </summary>
      <div class="fgroups">
${rowsHtml(rows).join("\n")}
      </div>
      </details>
    </section>`;
};
// Both registers split like the families do: a row whose zone stands on the
// shelf is a book and belongs on the door, whichever register its family
// waits in — the census move (2026-08-30) first carried these sections off
// whole and took 14 built books' door links with them.
const awaitingSection = (rows = awaitingRows) => {
  if (!rows.length) return "";
  const s = sums(rows);
  return `    <section class="family">
      <details class="fam">
      <summary>
        <span class="row"><span class="lab">held for review</span><span class="he none">the corpus lane&#8217;s own review markers, standing open</span></span>
        <span class="row"><span class="lab">listed in the catalog as</span><span class="en" title="${esc(LEDGER.awaiting.members.join(" · "))}">${esc(LEDGER.awaiting.members.map((m) => plainName(m) ?? NO_PLAIN_NAME).join(" · "))}</span><span class="of">${n(s.works)} works · ${n(s.units)} units</span></span>
      </summary>
      <div class="fgroups">
      <span class="of fold-line">${esc(LEDGER.awaiting.why)}</span>
${rowsHtml(rows).join("\n")}
      </div>
      </details>
    </section>`;
};
const unruledSection = (v, keep = () => true) => {
  const rows = poolOf([v]).filter(keep);
  if (!rows.length) return "";
  const s = sums(rows);
  return `    <section class="family">
      <details class="fam">
      <summary>
        <span class="row"><span class="lab">family</span><span class="he none">no name is on record</span></span>
        <span class="row"><span class="lab">listed in the catalog as</span><span class="en" title="${esc(v)}">${esc(plainName(v) ?? NO_PLAIN_NAME)}</span><span class="of">${n(s.works)} works · ${n(s.units)} units · the family ledger has not ruled this value</span></span>
      </summary>
      <div class="fgroups">
${rowsHtml(rows).join("\n")}
      </div>
      </details>
    </section>`;
};
// The reader count is a different grain from C0. It is the exact number of
// COMPspan records the built zones carry now, recomputed from those zone bytes on
// every run. A future zone successor therefore changes this snapshot without
// anyone editing a typed count.
// The set the receipt pins is exactly the set the directory carries — the
// fleet's zones included, not only the curated books. A receipt that pinned
// two zones while two thousand served would be a snapshot of a shelf that
// no longer exists.
const zoneTallyRows = [...ZONE_INFO.values()].map((zi) => ({
  path: `${ZONES}/${zi.slug}.bin`.replace(/\\/g, "/"),
  work_id: zi.work_id,
  rendered_compspan_records: zi.words,
  bytes: zi.bytes,
  sha256: zi.sha256,
}));
const renderedTally = {
  compspan_records: zoneTallyRows.reduce((total, r) => total + r.rendered_compspan_records, 0),
  built_zones: zoneTallyRows.length,
  zones: zoneTallyRows,
};
renderedTally.zone_manifest_sha256 = sha256(Buffer.from(JSON.stringify(renderedTally.zones)));

const countReceipt = {
  schema: "mishkan.bezalel.front_door_three_count_receipt.v1",
  status: "PASS_PINNED_INPUTS__CURRENT_ZONE_SNAPSHOT__DYNAMIC_RENDER_GRAIN",
  exact_text_input_policy: BINDINGS.exact_text_input_policy,
  grains: {
    physical_c0_rows: "C0_ROWS",
    named_shelf_c0_rows: "C0_ROWS",
    rendered_compspan_records: "ONE_RECORD_PER_COMPSPAN__NOT_C0_ROWS",
  },
  snapshot: {
    kind: "CURRENT_BUILT_ZONE_BYTES_AT_BUILD_TIME",
    recomputed_from_zone_bytes_on_every_build: true,
    future_zone_successor_behavior: "RECOMPUTE_RENDERED_COMPSPAN_RECORDS_WITHOUT_TYPED_COUNT_EDIT",
    zone_manifest_sha256: renderedTally.zone_manifest_sha256,
  },
  counts: {
    current_physical_c0_rows: physicalRows,
    physically_backed_c0_rows_on_named_work_unit_shelves: namedShelfRows,
    rendered_compspan_records: renderedTally.compspan_records,
    logical_plan_c0_rows: logicalPlanRows,
    logical_plan_c0_rows_not_physical: logicalPlanNotPhysicalRows,
    physical_c0_rows_not_yet_mapped_to_named_shelf: physicalUnmappedRows,
  },
  equations: {
    logical_plan_partition: logicalPlanRows === namedShelfRows + logicalPlanNotPhysicalRows ? "PASS" : "FAIL",
    physical_partition: physicalRows === namedShelfRows + physicalUnmappedRows ? "PASS" : "FAIL",
  },
  inputs: {
    logical_atlas: { path: ATLAS_PATH, ...atlasPinned.actual },
    physical_handoff: { path: PHYSICAL_HANDOFF_PATH, ...handoffPinned.actual },
    count_bindings: { path: COUNT_BINDINGS_PATH, ...BINDINGS_ACTUAL },
    physical_atlas: BINDINGS.inputs.physical_atlas,
    logical_overlay: BINDINGS.inputs.logical_overlay,
    genesis_clean_successor_v3: GENESIS_V3,
    genesis_v3_pin_state: genesisPinState,
  },
  rendered: renderedTally,
  // the works the owner holds off the site, counted apart (29 November 2026): not served, so not rendered and in none
  // of the rendered figures; the C0 counts are the handoff's, of the whole library, and a hold does not move them
  ...(HELD_WORKS.length ? { held_by_the_owner: {
    says: "works the owner holds off the site (data/work-status-v1.json, status \u00abheld\u00bb): not served, so not rendered, and counted in none of the rendered figures; the C0 counts are the handoff's, of the whole library, and a hold does not move them",
    works: HELD_WORKS.map((slug) => ({ address: slug, work_id: statusOf(slug).work_id })),
  } } : {}),
};
const countReceiptJson = JSON.stringify(countReceipt, null, 2) + "\n";
// The reader, working — the owner's home-page ruling: demonstration first.
// One verse stands on the door with the machinery live, and it is DERIVED,
// never picked (demo-verse-rule-v1): the opening words of the first book on
// the shelf in shelf order, the first ten of its first section — the same
// rule check-nothing-hand-typed and check-clean-address re-derive
// independently, so a hand-swapped verse fails the gates. Every keyed word
// is the same .fw control as every other word on this page; its reading is
// the store's oldest displayable with its license beside it, the door's
// standing gloss law.
// N ON THE DOOR. The door said who attests a book's NAME and never said where
// its TEXT came from, which is the wrong half to print on a page whose whole
// claim is that every reading traces to a record. The fact is in each zone's
// own byline, so it is read from there and never typed. If the shelf ever
// stops agreeing, every distinct statement is printed rather than one: a
// collapsed disagreement is the failure this project exists to catch.
// N PER CORPUS. The statement is read per zone: a restore-route zone names its
// edition and license in its byline (Version:, License:); an edition-route
// zone (served from the edition door's built stream, 31 October 2026) names
// its edition in its walk and its rights family in the door's own row. A zone
// that names neither is counted as "no text named" rather than skipped: a
// skipped zone let one corpus wear another's text, the shelf's one statement
// printed under every corpus, which is the collapse this line exists to
// catch. The chip is built from each corpus's own served works.
const N_STATEMENT = new Map();
const POSTURES_RECORD = recordAt(arg("postures", "data/license-postures-v1.json"), "the names of the license postures");
const POSTURE_NAME_OF = (() => { const p = POSTURES_RECORD.postures || {}; return (k) => (p[k] && p[k].name) || k; })();
// THE TEXT'S LICENSE AS THE READER NAMES IT (30 November 2026): a byline's «License: CC-BY-SA» is the provider's
// metadata; the postures record's base_texts holds the edition under its posture, and the chip names that posture as
// a human reads it («CC BY-SA 4.0»), the name the reader's own masthead prints
const BASE_TEXT_LICENSE = (edition, says) => { const b = (POSTURES_RECORD.base_texts || {})[edition]; return b && b.posture ? POSTURE_NAME_OF(b.posture) : says; };
const nStatementOf = (slug) => {
  if (N_STATEMENT.has(slug)) return N_STATEMENT.get(slug);
  let out = "no text named";
  try {
    const z = JSON.parse(gunzipSync(readFileSync(join(ZONES, `${slug}.bin`))).toString("utf8"));
    const walk = (z.emitted_from || {}).walk || {};
    const b = String(z.byline || "");
    const version = (b.match(/Version: ([^|]+)/u) || [])[1];
    const license = (b.match(/License: ([^\u00b7|]+)/u) || [])[1];
    if (version) out = `${version.trim()} \u00b7 ${BASE_TEXT_LICENSE(version.trim(), (license || "").trim()) || "no license named"}`;
    else if (walk.edition && walk.edition.edition_key) {
      const fam = String((walk.rights || {}).licence_family || "");
      out = `${String(walk.edition.edition_key).trim()} \u00b7 ${fam ? POSTURE_NAME_OF(fam.toLowerCase()) : "no license named"}`;
    }
  } catch { /* an unreadable zone names no text */ }
  N_STATEMENT.set(slug, out);
  return out;
};
const nLine = (slugs) => {
  const seen = new Map();
  for (const slug of slugs) { const t = nStatementOf(slug); seen.set(t, (seen.get(t) || 0) + 1); }
  const list = [...seen.entries()].map(([text, books]) => ({ text, books }));
  if (!list.length) return "";
  const total = list.reduce((a, x) => a + x.books, 0);
  const one = list.length === 1;
  const body = one
    ? esc(list[0].text)
    : list.map((x) => `${esc(x.text)} (${x.books})`).join(" \u00b7 ");
  const title = one
    ? `the edition every one of these ${total} files was set from, read from each file's own byline — or, where the byline names none, from its walk's edition and the door row it is served by — and not typed here`
    : `these files were NOT all set from one edition; every edition on the shelf is named rather than one of them standing for the rest`;
  return `<span class="chip n-chip" title="${esc(title)}">text: ${body}</span>`;
};
const DEMO_N = 10;
const demo = (() => {
  const first = [...ZONE_INFO.keys()][0];
  if (!first) return null;
  const z = JSON.parse(gunzipSync(readFileSync(join(ZONES, `${first}.bin`))).toString("utf8"));
  const sec = (z.sections || [])[0];
  if (!sec || !(sec.words || []).length) return null;
  const words = sec.words.slice(0, DEMO_N).map((w) => {
    const k = w.k || (Array.isArray(w.w) && w.w[0] && w.w[0].k) || null;
    const g = k ? (STORE.glossFor(k).text || "") : "";
    return { s: w.s, k, g, src: g ? glossSource(k, g) : null };
  });
  // the same zone's census facts, read from its own receipts for the
  // census-in-the-title demonstration below — nothing typed, nothing chosen
  const perOcc = String(((z.emitted_from || {}).license_receipts || {}).per_occurrence || "");
  // each rows-group's composite leads with its license posture; the chip
  // says that posture in the declarations record's plain words and carries
  // the whole composite on the hover — machine register never prints
  const postures = [];
  for (const m of perOcc.split(" — ")[0].matchAll(/[\d,]+ rows: ([^|]+?)(?= \| |$)/g)) {
    const full = m[1].trim();
    // the composite's head is the posture in the rights lane's uppercase
    // register; the declarations record keys it lowercase
    const name = licenseName(full.split(" · ")[0].toLowerCase());
    if (!postures.some((p) => p.name === name)) postures.push({ name, full });
  }
  const zi = ZONE_INFO.get(first);
  return { slug: first, label: plainName(first), words, postures, zi };
})();
// THE DEMONSTRATIONS — hand-authored, fenced, never served.
//
// THE DRAWINGS ARE RETIRED (2026-09-03). For a year this file also built
// a page that imitated the reader's card in its own markup, with typed
// Hebrew inside it, because the books carrying the frame's marks were all
// held. A drawing of a card demonstrates a drawing. The rules of the frame now
// stand on real zones the reader itself opens, built by the builder every
// served book goes through — data/rule-demonstrations-v1.json names them
// and tools/build-demonstrations-v1.mjs builds them — so the imitation
// card, its record and its fence are gone rather than kept beside the
// thing they were standing in for.

// THE EIGHT RULES, EACH AT ITS OWN ADDRESS. The record names them, says what
// each does in plain English, and says for each whether its passage is
// carried from a named source or typed because no source we hold carries the
// mark. This file turns that into one index and eight reader pages; it
// invents no sentence of its own about any rule.
const RD_PATH = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "rule-demonstrations-v1.json");
// THE ROLES, ON THE SAME PAGE AS THE RULES. A rule says what the page does
// about a mark; a channel says who is speaking. Both are the frame speaking,
// and both are checkable \u2014 so the demonstrations page shows the contract's
// five channels and what wears each. The values are read out of the emitted
// stylesheet, never typed here: if the page and the record ever disagree, the
// page is what a reader gets and the swatch says so.
const CC_PATH = join(dirname(fileURLToPath(import.meta.url)), "..", "data", "color-contract-v1.json");
const CC = recordAt(CC_PATH, "the color contract");
// A channel's token and what actually carries it. v1 had three roles and this
// map had three entries; v2 had five channels, and the two that were added are
// the two a reader looks at most — the corpus's own letters and the reading
// offered for them. v3 (2026-11-15) has seven: the metals divide what gold
// held, the frame to bronze, our layering to silver, gold kept for the signs. commentary_attachment is gone: under v2 a commentary's
// Hebrew is text_as_written like any other work's, and the handle you press to
// open it is frame.
const CC_TOKEN = {
  text_as_written: "--shani",
  reading_as_shown: "--tekhelet",
  our_own_voice: "--argaman",
  masoretic_marks: "--gold",
  structure: "--bronze-dim",
  our_layering: "--silver-dim",
  reader_selection: "--sel",
};
const CC_WEARS = {
  text_as_written: "every Hebrew word of the corpus, its titles among them",
  reading_as_shown: "the English under a word, and every reading on its card",
  our_own_voice: "what this page says about itself: titles and values in the regular; counting notes, rule statements, labels, and every line saying a record holds nothing here, in the dim",
  masoretic_marks: "the vowel points and the accents over the Hebrew, in the real gold, and nothing else",
  structure: "verse numbers, the frame of a card and its lines to a held word, the edges of buttons, pills and switches, the rules between parts: the dim bronze at rest, the regular under the hand",
  our_layering: "the line of every blob and of every frame drawn round words joined into one card, in the dim silver; the card numbers, in the regular",
  reader_selection: "whatever the reader is holding, and only while they hold it",
};
// THE DEMONSTRATIONS PAGE IS RETIRED. It showed one rule per passage, apart
// from the shelf so nothing on it could be mistaken for a work — and it was
// the right thing while nothing was readable. On 2026-09-06 all thirty-nine
// books went live and every rule it demonstrated is now visible on real text
// a reader can open at its own address, so the owner retired the page: the
// owner is going through the live books one by one and only wants those.
//
// What is retired is the PUBLISHING. The record, the builder, the eight zones
// and every guard that holds them stay on disk and stay green, because they
// hold the builder honest whether or not a page is served from them. Turning
// the page back on is this one word.
const RD_PUBLISH = true;
const RD = RD_PUBLISH ? recordAt(RD_PATH, "the rule demonstrations") : null;

// The line that pointed at the demonstrations. The page is retired, so the
// line is dead; it is kept as one string rather than deleted so that turning
// RD_PUBLISH back on restores the door's way in with it.
// THE DEMONSTRATION PAGES ARE NOT PUBLISHED. The owner retired the page on
// 2026-09-06 and, on 2026-10-02, said the site carries no internal language: a
// reader meets books, not the frame's own vocabulary. The record still loads,
// because the palette page prints the color contract from it, and the
// fixtures and their check stay; what stops is the publishing.
// The owner, later the same day: keep serving them, with no link from the door.
// So they are built and stand at their addresses, and nothing on the door
// points there; a reader reaches them only by the address.
const DEMO_PAGES_PUBLISH = true;
const DEMO_PAGES_LINKED = false;
const pocLink = RD && DEMO_PAGES_PUBLISH && DEMO_PAGES_LINKED ? `  <p class="poc-link"><a href="/demonstrations/">what each part of the frame looks like when it works</a></p>` : "";

const demoHtml = demo ? `  <section id="demo" aria-label="The reader, working">
    <p class="demo-lab">the reader, working — press any word</p>
    <p class="d-verse"><span class="demo-he"><span class="he" dir="rtl">${demo.words.map((w) => w.k
      ? `<span class="dw"><button type="button" class="fw" lang="he" data-k="${esc(w.k)}" title="open this word&#8217;s own record — readings oldest source first">${esc(w.s)}</button>${w.g ? `<span class="g"${glossTitle(w.src)}>${esc(w.g)}</span>` : ""}</span>`
      : `<span class="dw"><span class="fw inert" lang="he">${esc(w.s)}</span></span>`).join(" ")}</span></p>
    <p class="of">the opening words of <a href="/${demo.slug}">${demo.label ? esc(demo.label) : `<span class="none" title="${esc(demo.slug)}">${NO_PLAIN_NAME}</span>`}</a>, cut from its own record — derived by rule, the first book on the shelf, never chosen. Each reading above is the store&#8217;s oldest displayable witness with its license; the whole book reads the same way, with its component lattice live on every word.</p>
  </section>` : "";
const censusSections = [
  ...families.map(censusFamily),
  awaitingSection(awaitingRows.filter((r) => !rowServes(r))),
  ...unruled.map((v) => unruledSection(v, (r) => !rowServes(r))),
].filter(Boolean);
// The census stands at its own address (/census/), linked from the door's
// top corner — the owner's ask, 2026-08-30: not forgotten at the bottom of
// the home page, and informationally whole where it stands. The door keeps
// one line saying the census exists and what it holds.
const censusHead = censusSections.length
  ? (() => {
      // the state of the library, said in fractions the data owes: how
      // many served titles are witnessed, and how many read plainly by their
      // recorded ids, where any do (30 November 2026: the titles are the
      // catalog's, not the works' own opening words; a count of none, the
      // held work the row below says, and the empty registers are not said)
      const witnessed = [...ZONE_INFO.values()].filter((zi) => (zi.heTokens || []).some((t) => t.k)).length;
      // a book the corpus lane's edition door names reads by that name, in
      // the catalog's own case (the owner, 31 October 2026), not plainly
      const doorNamed = [...ZONE_INFO.values()].filter((zi) => !(zi.heTokens || []).some((t) => t.k) && zi.door).length;
      const plain = ZONE_INFO.size - witnessed - doorNamed;
      return `    <section class="family census-head">
      <p class="of">The state of the library: of the ${n(ZONE_INFO.size)} books serving, ${n(witnessed)} carry witnessed Hebrew titles${doorNamed ? `, ${n(doorNamed)} ${doorNamed === 1 ? "carries" : "carry"} the name the corpus lane's edition door lists ${doorNamed === 1 ? "it" : "them"} under, in the catalog's own case` : ""}${plain ? `, ${n(plain)} read plainly by their recorded ids` : ""}.</p>
    </section>`;
    })()
  : "";
const censusPageSections = [censusHead, ...censusSections].filter(Boolean);
// A corpus with nothing readable in it is a promise, not a shelf. Seventeen of
// the eighteen families on this door held no book a reader could open, and each
// wore a full row — Hebrew name, forced reading, attestation chip, three counts
// — between a reader and the one family that had books. They are kept, whole
// and unchanged, inside one fold that opens closed. What is on the door is what
// can be read; what is coming stands behind one press that says how much of it
// there is.
const familyHasABook = (f) => f.rows.some(rowServes);
const shelved = families.filter(familyHasABook);
const waiting = families.filter((f) => !familyHasABook(f));
const waitingWorks = waiting.reduce((t, f) => t + sums(f.rows).works, 0);
// THE COMMENTARY FOLD IS OFF THE DOOR (30 November 2026). It stood at the foot
// of the shelf, each entry opening its book with the commentary open
// (?c=open); the commentary waits on /toggles/ until it is checked, and
// nothing at rest links to what is tabled there.
const waitingFold = waiting.length
  ? `    <details class="fam waiting-fams">
      <summary><span class="row"><span class="lab">corpuses with nothing readable yet</span><span class="en">${n(waiting.length)} groups \u00b7 ${n(waitingWorks)} works</span></span></summary>
${waiting.map(familySection).join("\n")}
    </details>`
  : "";
// TWO COLUMNS, AND EACH SAYS ITS OWN JOB ONCE. The owner's grouping,
// 2026-09-06: the left column is the English and pressing it opens a thing —
// a corpus while it is shut, a book once it is open. The right column is the
// Hebrew and pressing it opens that word's own record. Said at the head of the
// columns, so no row has to carry an instruction, and every row is then just
// a name beside a name.
// THE POSITIONS, in one place because two surfaces read them: the pill row a
// reader presses, and the bench at /toggles/ that says what each one is. They
// were a literal inside the page's script, which meant the bench could only
// have been a second copy — and a second copy of a list is a list that drifts.
//
// `live` is whether the evidence a position needs is on this disk. `from` is
// where that evidence is read, named exactly, so a position that claims to
// sort by something can be checked against the thing it sorts by. `kind` is
// order for all seven, meaning exactly one of them is in force at a time and
// "off" is not a state any of them has; a position that admits or refuses
// rather than sorts would be a different kind and would need its own word.
const DEF_POSITIONS = [
  { id: "corpus", lab: "corpus", live: true, kind: "order", shown: true,
    from: "data/source-corpus-v1.json \u00b7 declared_corpus",
    say: "Lexicons of the text\u2019s own era answer first \u2014 the corpus lane\u2019s classification of each source, not ours. The rest keep their own order under them." },
  { id: "masoretic", lab: "masoretic", live: true, kind: "order", shown: true,
    from: "the lattice v12 \u00b7 VOWEL_MATCH \u00b7 projected into <book>.lattice.bin by tools/project-lattice-v12-v1.mjs",
    say: "Readings whose source points the word the way this text points it answer first \u2014 the lattice\u2019s vowel match, the corpus lane\u2019s grade and not ours. The rest keep their own order under them." },
  { id: "cites", lab: "cites here", live: true, kind: "order", shown: true,
    from: "the lattice v12 \u00b7 names_this_verse \u00b7 projected into <book>.lattice.bin",
    say: "Readings whose source names this verse answer first \u2014 the lattice\u2019s own citation list for this position. The rest keep their own order under them." },
  { id: "characters", lab: "characters", live: true, kind: "order", shown: true,
    from: "data/route-store \u00b7 the key itself",
    say: "Letters match exactly, pointing ignored \u2014 which is how every key on this shelf is made, so this is the catalog\u2019s own order, undisturbed." },
  { id: "vowels-differ", lab: "vowels differ", live: true, kind: "order", shown: true,
    from: "the lattice v12 \u00b7 VOWEL_MISMATCH \u00b7 projected into <book>.lattice.bin",
    say: "Readings whose source points the word differently while the letters agree answer first, to watch the sense move \u2014 the lattice\u2019s vowel mismatch. The rest keep their own order under them." },
  { id: "outside-era", lab: "outside the era", live: true, kind: "order", shown: true,
    from: "data/source-corpus-v1.json \u00b7 declared_corpus, where it is explicitly not the text\u2019s own",
    say: "Lexicons the corpus lane classifies as explicitly NOT of the text\u2019s own era answer first, to let a reader watch the sense move. Unknown is not later: a source with no classification keeps its place." },
  { id: "oldest", lab: "oldest first", live: true, kind: "order", shown: true,
    from: "data/route-store \u00b7 the row\u2019s source year",
    say: "The oldest source answers first. The order this page has always used, and the one it returns to." }
];

const columnHeads = `    <div class="colheads" aria-hidden="true">
      <span class="ch">book</span>
      <span class="ch">attested by</span>
      <span class="ch">definition</span>
    </div>`;
const sectionsHtml = [
  columnHeads,
  ...shelved.map(familySection),
  awaitingSection(awaitingRows.filter(rowServes)),
  ...unruled.map((v) => unruledSection(v, rowServes)),
  waitingFold,
  // The census stood here in a sentence and the references in another. The
  // census keeps its press in the corner; the references were a traditional
  // name gathering books that are their own works, which the owner retired as
  // an artifact on 2026-09-06 — if a grouping is ever wanted it is a toggle,
  // not a row on the door.
].filter(Boolean);

// One shell, two pages. The door and the census share every style, every
// card, and every script — the census is the same publication standing at
// its own address (/census/), per the owner's ask (2026-08-30): the census
// must not sit forgotten at the bottom of the home page, and must lose
// nothing by moving. `page` picks the parts: the door carries the shelf,
// the demonstrations and the counts; the census carries the register.
const pageDoc = (page) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${page.title}</title>
<link rel="canonical" href="${ORIGIN}${page.canonical}">
<meta name="description" content="${page.description || "A Hebrew reader built on a sealed chain: every reading traceable to the record that carries it, and every record to the license it was released under."}">
<script>
// One face since 2026-09-10, so there is nothing to decide and nothing to
// remember. A device's own dark preference is answered by color-scheme in the
// stylesheet, not by a second palette. Anything a device kept from the
// two-faced version is let go of once, so no reader holds a preference for a
// face that no longer exists.
(() => {
  try { localStorage.removeItem("scheme"); } catch { /* a device that remembers nothing still reads */ }
})();
</script>
<style>
${DOOR_CSS}${STAMP_CSS}
</style>
</head>
<body>
<script>
// The button it names now stands inside the page rather than fixed over it,
// so this waits for the page instead of assuming the button is already there.

</script>
<main
    data-text-input-byte-rule="${TEXT_PIN_RULE}"
    data-logical-atlas-sha256="${atlasPinned.actual.sha256}"
    data-physical-handoff-sha256="${handoffPinned.actual.sha256}"
    data-physical-atlas-sha256="${BINDINGS.inputs.physical_atlas.sha256}"
    data-logical-overlay-sha256="${BINDINGS.inputs.logical_overlay.sha256}"
    data-genesis-clean-zone-sha256="${GENESIS_V3.zone.sha256}"
    data-genesis-clean-handoff-sha256="${GENESIS_V3.front_door_handoff.sha256}"
    data-genesis-clean-validation-sha256="${GENESIS_V3.validation.sha256}"
    data-genesis-clean-seal-sha256="${GENESIS_V3.closed_world_seal.sha256}"
    data-rendered-zone-manifest-sha256="${renderedTally.zone_manifest_sha256}">
  <!-- Built by tools/build-front-door-v1.mjs from pinned physical/logical
       authorities and the zones. These attributes are the door naming what it
       was built from; they carried on the counts block until that block came
       off the page, and they are provenance rather than display, so they moved
       here rather than going with it. -->
  <!-- THE TWO CONTROLS SIT IN THE PAGE, not over it. They were fixed to the
       viewport's top right corner, which meant they crossed whatever happened
       to scroll under them: at 320px forty-six elements shared their band,
       including the site's own name, and on a phone the license chips and
       Hebrew of the rows passed beneath them all the way down. A control that
       covers the thing it is offered beside is not offered, it is in the way.
       In flow they cross nothing, and a book page's own way home already
       works this way \u2014 so the two faces of the site now agree. -->
  <div class="masthead">${page.h1 === SITE_NAME ? `<h1 class="wordmark">${WORDMARK_DOOR}</h1>` : `<a class="wordmark" href="/">${WORDMARK_SMALL}</a>`}</div>
${page.h1 === SITE_NAME ? "" : `  <h1>${page.h1}</h1>\n`}${page.sub ? `  <p class="sub">${page.sub}</p>` : ""}
  <!-- The door names itself and offers the books. Two lines stood here — how
       many are readable against how many are listed, and the gate's figures
       for served, refused and awaiting the stamp — and the owner struck both
       (2026-09-06). Neither is lost: the census carries every listed work and
       what each awaits, at its own address in the corner, and the gate's
       receipt carries every refusal line by line. A front door says what this
       is and shows what is here; the accounting stands where it is read. -->
${page.counts ? `  <script id="front-door-counts-receipt" type="application/json">${JSON.stringify(countReceipt).replace(/</g, "\\u003c")}</script>` : ""}
${page.demo ? demoHtml : ""}
  <form id="find" role="search" onsubmit="return go(event)"${page.counts ? " data-whole" : ""}>
    <input id="q" type="search" autocomplete="off" spellcheck="false"
      placeholder="find a book"
      title="i kings and 1 kings both land"
      aria-label="find a book" oninput="sift()">
  </form>
  <nav class="books">
${page.sections.join("\n")}
  </nav>
  <!-- The section counts are not here. They were the first thing on the door,
       then the last; the owner struck them on 2026-09-06 and the reason is
       right: a count is proof about a book and it stands on that book's own
       page, where every one of the thirty-nine carries its own beside the
       figures other men reached for it. A door is not where a reader checks
       arithmetic. The builder still computes them, and the count receipt is
       still linked in the footer. -->
  <div id="wshade" hidden></div>
  <div id="bkcard" role="dialog" aria-label="the book&#8217;s own record" hidden>
    <div class="head"><b></b><button type="button" aria-label="Close">&#215;</button></div>
    <p class="row bk-he"><span class="lab">hebrew title</span><span class="he none">no name is on record</span></p>
    <p class="row bk-en"><span class="lab">listed in the catalog as</span><span class="en"></span><span class="of" title="its catalog entry read as plain words &#8212; a proper name will show once a source on record uses one">awaiting a named source</span></p>
    <p class="row bk-fam"><span class="lab">family</span><span class="slot"></span></p>
    <p class="row bk-n"><span class="lab">recorded</span><span class="of"></span></p>
    <p class="row bk-st"><span class="lab">standing</span><span class="of"></span></p>
    <p class="row bk-att" hidden><span class="lab">attribution</span><span class="of att-line"></span></p>
    <p class="prov">named by the bridge, hyphens read as spaces &#183; counted by ${esc(ATLAS.schema_version || "corpus-atlas-v1")} &#183; the Hebrew title row waits on a work ledger</p>
  </div>
  <div id="wcard" role="dialog" aria-label="the word&#8217;s own record" hidden>
    <div class="head"><b dir="rtl"></b><button type="button" aria-label="Close">&#215;</button></div>
    <p class="w-open" hidden><span class="lab">commonly read as</span><span class="slot"></span></p>
    <p class="r-now"><span class="k">reading</span><span class="v"></span></p>
    <p class="r-label">Readings</p>
    <!-- NO SWITCHES IN A CARD. The order row stood here (seven positions, the
         owner's) and a reader who pressed one on the door had set the whole
         reader's order without knowing it: every book then read "oldest
         first" under its words (the owner, 2026-10-08, I Chronicles: "how did
         these get into a hud?"). The card reads under the order the reader
         set in the reader's own rail; the bench at /toggles/ still
         describes every position. -->
    <div class="r-pills"></div>
    <div class="d-card"><div class="d-body"></div><div class="d-foot"></div></div>
  </div>
  <script>
  // Finding is the search box's job, not a record's. A book has one name row
  // inside; here a reader may type that name any way hands actually type it —
  // "1 kings", "1-kings", "i-kings" — and reach the same address. The loose
  // matching is ours and lives only in this box.
  //
  // A Hebrew name is found by its letters (the owner, 2026-10-18: "for books
  // also by exact hebrew or english answers"; "the splash page one would more
  // be like ezekiel"): the name and the box are both read by their letters,
  // so a name typed with its points or without, or pasted with its accents,
  // lands on the same book.
  // A final letter is its letter at a word's end, so the box reads the five
  // finals as their letters, as the reader's own search does.
  var norm = function (t) {
    t = String(t).normalize("NFD").toLowerCase();
    t = t.replace(/\\b(iii)\\b/g, "3").replace(/\\b(ii)\\b/g, "2").replace(/\\b(i)\\b/g, "1");
    t = t.replace(/[\\u05DA\\u05DD\\u05DF\\u05E3\\u05E5]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 1); });
    return t.replace(/[^a-z0-9\\u05D0-\\u05EA]+/g, "");
  };
  // THE FILING THE READER COUNTS IN, remembered on this device. The shelf ships
  // both shapes; this only says which one is shown, and it says it on the body
  // so the search box's own [hidden] flag stays the search box's alone.
  var FILING_KEY = "fh.door.filing";
  (function () {
    var picks = [].slice.call(document.querySelectorAll(".filing-pick .fp"));
    if (!picks.length) return;
    function show(v) {
      if (v === "24") document.body.setAttribute("data-filing", "24");
      else document.body.removeAttribute("data-filing");
      picks.forEach(function (b) {
        var on = b.getAttribute("data-filing") === (v === "24" ? "24" : "39");
        b.classList.toggle("on", on);
        b.setAttribute("aria-pressed", String(on));
      });
    }
    var held = null;
    try { held = localStorage.getItem(FILING_KEY); } catch (e) { /* a device that remembers nothing still reads */ }
    if (held === "24") show("24");
    picks.forEach(function (b) {
      b.addEventListener("click", function () {
        var v = b.getAttribute("data-filing");
        show(v);
        try { localStorage.setItem(FILING_KEY, v); } catch (e) { /* the choice still stands on this page */ }
      });
    });
  })();
  var atlasRows = [].slice.call(document.querySelectorAll(".atlas-row")).map(function (r) {
    var aw = r.querySelector(".aw");
    // a row is found by its English name, its address and its Hebrew title; the
    // way in is the row's own link, which Enter follows
    var he = r.querySelector(".he:not(.none)");
    var link = r.querySelector("a.aw") || (r.matches("a[href]") ? r : null);
    // each of its names apart, so a part of one is never found across the
    // join of two; its family's key is a name to find it by in part, never
    // a whole name of its own
    var names = [aw ? aw.textContent : "", link ? (link.getAttribute("href") || "").replace(/^\\//, "").replace(/\\?.*$/, "") : "", he ? he.textContent : ""].map(norm).filter(Boolean);
    return { el: r, link: link, names: names, parts: names.concat([norm(r.getAttribute("data-p") || "")]).filter(Boolean),
      // what the Hebrew name is read as, printed under it (a ruling repaints it)
      g: r.querySelector(".fam-he .g") };
  });
  // a family is found by its own name, English or Hebrew, as its heading prints it
  var families = [].slice.call(document.querySelectorAll("section.family")).map(function (fs) {
    var sum = fs.querySelector("details.fam > summary");
    return { el: fs, names: sum ? [].slice.call(sum.querySelectorAll(".en, .he:not(.none)")).map(function (e) { return norm(e.textContent); }).filter(Boolean) : [] };
  });
  atlasRows.forEach(function (r) { r.fam = -1; families.forEach(function (f, i) { if (f.el.contains(r.el)) r.fam = i; }); });
  var groups = [].slice.call(document.querySelectorAll(".workgroup")).map(function (g) {
    var names = [].slice.call(g.querySelectorAll(".en")).map(function (e) { return e.textContent; });
    [].slice.call(g.querySelectorAll(".he:not(.none)")).forEach(function (e) { names.push(e.textContent); });
    [].slice.call(g.querySelectorAll("a[href]")).forEach(function (a) {
      names.push(a.getAttribute("href").replace(/^\\//, "").replace(/\\?.*$/, ""));
    });
    return { el: g, keys: names.map(norm), first: g.querySelector("a.book") };
  });
  function sift() {
    var q = norm(document.getElementById("q").value);
    // A NAME TYPED WHOLE IS THAT BOOK (the owner, 2026-10-18: "exact hebrew
    // or english answers"): where the box holds some book's whole name, in
    // either language, the books whose names only hold it inside step back,
    // as Joshua's Hebrew name holds Hosea's whole. A part of a name still
    // finds every book it is part of. The door's books only (data-whole): on
    // the census a work's name stands inside its commentaries' names, and a
    // reader who types it is after them too.
    // A BOOK IS FOUND BY WHAT ITS NAME MEANS TOO (the owner, 2026-10-18: "or
    // 'beginning' could bring up genesis"): the reading its row prints under
    // the Hebrew name, as it stands now, a reading the reader ruled included,
    // typed whole, or one of its words typed from its start (four letters at
    // least, so "the" is no meaning).
    var meant = atlasRows.map(function (r) {
      if (!r.g) return null;
      var t = r.g.textContent;
      return { whole: norm(t), words: t.toLowerCase().split(/[\\s\\/+,;:()\\[\\]]+/).map(norm).filter(Boolean) };
    });
    var means = function (m) { return !!m && (m.whole === q || (q.length >= 4 && m.words.some(function (w) { return w.indexOf(q) === 0; }))); };
    var inPart = function (ns) { return ns.some(function (n) { return n.indexOf(q) >= 0; }); };
    // a family's name typed, or its start (three letters at least), shows
    // the family whole
    var famHit = families.map(function (f) { return !!q && f.names.some(function (n) { return n === q || (q.length >= 3 && n.indexOf(q) === 0); }); });
    var whole = !!q && document.getElementById("find").hasAttribute("data-whole") && (atlasRows.some(function (r, i) { return r.names.indexOf(q) >= 0 || (!!meant[i] && meant[i].whole === q); }) || groups.some(function (g) { return g.keys.indexOf(q) >= 0; }));
    groups.forEach(function (g) {
      g.el.hidden = !!q && (whole ? g.keys.indexOf(q) < 0 : !g.keys.some(function (k) { return k.indexOf(q) >= 0; }));
      // A live search opens the fold: the row that matched may stand behind
      // it, and a hit the reader cannot see is a miss. An emptied box folds
      // the groups back to rest.
      var d = g.el.querySelector("details.fold");
      if (d) d.open = !!q && !g.el.hidden;
    });
    // The atlas rows sift like the groups do: a row is hidden when it does
    // not match, so an opened family shows the matches and not the thousands
    // around them.
    atlasRows.forEach(function (r, i) {
      var fam = r.fam >= 0 && famHit[r.fam];
      r.el.hidden = !!q && !fam && (whole ? r.names.indexOf(q) < 0 && !(meant[i] && meant[i].whole === q) : !inPart(r.parts) && !means(meant[i]));
    });
    // The family frame follows its contents: hidden when everything inside
    // is, opened by a live match, restored to its resting state — carried on
    // the element itself — when the box empties.
    families.forEach(function (f, i) {
      var fs = f.el;
      if (famHit[i]) [].slice.call(fs.querySelectorAll(".workgroup")).forEach(function (g) { g.hidden = false; });
      var any = famHit[i] || [].slice.call(fs.querySelectorAll(".workgroup, .atlas-row")).some(function (g) { return !g.hidden; });
      fs.hidden = !!q && !any;
      var d = fs.querySelector("details.fam");
      if (d) d.open = q ? any : d.hasAttribute("data-rest-open");
    });
  }
  // ---- the word's own record, on the door ------------------------------
  // A family name's word opens the store's card for its exact key: readings
  // oldest source first, each with the license of the record that carries
  // it — the same law as the reader's HUD, fetched from the same store,
  // shard by shard as words are pressed. Pressing the word never toggles
  // the fold it sits in; the fold is the summary's, the word is its own.
  var STORE_BASE = "/${ENGINE}/data/route-store/";
  var storeIndex = null, shardCache = {};
  // THE SEVEN POSITIONS, and what each can be answered from today. A position
  // is live when the evidence it needs is on this disk; the four that are not
  // are still listed, dead, with what they wait on written on them. A toggle
  // that silently drops what it cannot do teaches the reader those questions
  // were never asked. (Owner, 2026-09-07: get up as many as you can, even if
  // it starts as binary — it gives us a starting point and a way to remember.)
  var CORPUS = ${JSON.stringify(CORPUS_CLASS)};
  var DEF_KEY = "fh.def.order";
  var DEF_POS = ${JSON.stringify(DEF_POSITIONS)};
  var defOrder = (function () {
    var held = null;
    // NO KEPT CHOICE IS READ AT REST (29 November 2026; the owner, of a card that read a choice their own device had
    // kept: «we want our real website to be served accurately right now then add slowly»). The reader's «reads first»
    // stands under its rail's fold and the door offers no switch of it, so the door reads none kept on this device
    for (var i = 0; i < DEF_POS.length; i++) if (DEF_POS[i].id === held && DEF_POS[i].live) return held;
    return "oldest";
  })();
  var byYear = function (a, b) {
    var ya = parseInt(a[4], 10), yb = parseInt(b[4], 10);
    ya = isNaN(ya) ? 9e9 : ya; yb = isNaN(yb) ? 9e9 : yb;
    return (ya - yb) || (a[0] - b[0]);
  };
  // Every position is a STABLE re-order of the same rows. Nothing is filtered:
  // a reader who asks for the era's own lexicons still sees every reading the
  // catalogue holds, in a different order. Hiding a reading because it sorted
  // late would be the page deciding what the reader may weigh.
  function sortRows(rows) {
    var r = rows.slice();
    if (defOrder === "characters") return r.sort(function (a, b) { return a[0] - b[0]; });
    if (defOrder === "corpus") {
      return r.sort(function (a, b) {
        var ca = CORPUS[a[3]] === "BIBLICAL" ? 0 : 1, cb = CORPUS[b[3]] === "BIBLICAL" ? 0 : 1;
        return (ca - cb) || byYear(a, b);
      });
    }
    return r.sort(byYear);
  }
  // The names are the declarations record's, embedded at build time — the
  // same record the reader fetches. An unknown posture prints verbatim.
  var POSTURE_NAMES = ${JSON.stringify(POSTURE_NAMES)};
  var POSTURE_DEEDS = ${JSON.stringify(POSTURE_DEEDS)};
  // A SOURCE IS NAMED AS ITS CARD NAMES IT (ONE NAME ON EVERY SURFACE, 30 November 2026): the place card's own name
  // for each catalog label it names (tools/resting-lines-v1.mjs cardNameOf); a source it does not name keeps its label
  var CARD_NAMES = ${JSON.stringify(Object.fromEntries(Object.values(STORE.index.m_sources || {}).map((m) => [m && m.label, m && m.label ? CARD_NAME(m.label) : ""]).filter(([l, nm]) => l && nm && nm !== l))).replace(/</g, "\\u003c")};
  function srcName(m, id) { return (m.label && CARD_NAMES[m.label]) || m.label || id; }
  function licName(p) {
    p = String(p || "");
    if (!p) return "License unrecorded";
    return POSTURE_NAMES[p] || p;
  }
  function shardOf(k) {
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(k)).then(function (buf) {
      var b = new Uint8Array(buf)[0];
      return (b < 16 ? "0" : "") + b.toString(16);
    });
  }
  var wcard = document.getElementById("wcard"), wshade = document.getElementById("wshade");
  var bkcard = document.getElementById("bkcard");
  function closeCard() { wcard.hidden = true; bkcard.hidden = true; wshade.hidden = true; }
  wshade.addEventListener("click", closeCard);
  wcard.querySelector(".head button").addEventListener("click", closeCard);
  bkcard.querySelector(".head button").addEventListener("click", closeCard);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCard(); });
  // The book's own card: every field of it is a record already on this page —
  // the bridge id and the atlas counts ride on the row's own button, the
  // family frame is the family ledger's, and the one thing no ledger records
  // yet is said to be unrecorded rather than invented. The family's Hebrew
  // word inside the card opens the word's own record, the same way it does
  // from the family head.
  var FAM_FRAMES = ${JSON.stringify(Object.fromEntries(families.map((f) => {
    const r = titleReading(f.ledger.he_tokens || [], f.ledger.en);
    return [f.ledger.id, {
      he: famHeadHe(f.ledger),
      en: r ? f.ledger.en : f.members.map(plainId).join(" · "),
      att: r ? `attested: ${r.label}` : null,
      attTitle: r ? `${r.label}${r.year ? ` · ${r.year}` : ""} — attests this usage; a name is an identification, not licensed expression` : AWAITS_M,
    }];
  }))).replace(/</g, "\\u003c")};
  // The attribution table, lazily: the cleared v3 candidate, fetched once
  // on first card open — nothing rides the door's static bytes, and a
  // table that cannot be read leaves the band absent rather than wrong.
  var ATT_P = null;
  function loadAtt() {
    if (!ATT_P) ATT_P = fetch("/reader/data/work-attribution-display-v3.json")
      .then(function (r) { if (!r.ok) throw new Error("no table"); return r.json(); })
      .then(function (j) {
        if (j.schema !== "mishkan.oholiab.elijah_remote_work_attribution_display.v3") throw new Error("wrong schema");
        var m = {}; (j.rows || []).forEach(function (row) { m[row.work_id] = row; });
        return m;
      });
    return ATT_P;
  }
  function openBook(btn) {
    bkcard.querySelector(".head b").textContent = btn.getAttribute("data-w");
    bkcard.querySelector(".bk-en .en").textContent = btn.textContent.replace(/-/g, " ");
    var slot = bkcard.querySelector(".bk-fam .slot");
    var famId = btn.getAttribute("data-fam"), fam = famId ? FAM_FRAMES[famId] : null;
    if (fam) {
      // the register is the claim's, only when a record backs the claim
      slot.innerHTML = fam.he +
        '<span class="of"><span class="fr-lab"></span> <span class="en"></span><span class="chip"></span></span>';
      slot.querySelector(".of .fr-lab").textContent = fam.att ? "commonly read as" : "listed in the catalog as";
      slot.querySelector(".of .en").textContent = fam.en;
      var famChip = slot.querySelector(".of .chip");
      if (fam.att) { famChip.textContent = fam.att; famChip.title = fam.attTitle; }
      else { famChip.textContent = "awaiting a named source"; famChip.title = fam.attTitle; }
    } else {
      slot.innerHTML = '<span class="he none">no name is on record</span>';
    }
    var num = function (x) { var v = Number(x); return isFinite(v) ? v.toLocaleString("en-US") : String(x); };
    bkcard.querySelector(".bk-n .of").textContent =
      num(btn.getAttribute("data-u")) + " units · " + num(btn.getAttribute("data-cr")) +
      " C0 rows · first row " + num(btn.getAttribute("data-cf"));
    // The work's standing in the frame — every book has one, always: it
    // serves, or it is held with its reason said where it stands, or it
    // awaits its text. No book is outside the system; a state is not an
    // absence.
    var ST = {
      PLANNED: "in the build plan — its page says whether it serves or is held, and why",
      SHARDS_STAGED: "its text is staged; the gates decide next, and a hold would be said here",
      AWAITING_SHARDS: "awaiting its text from custody — nothing is withheld; it has not arrived",
    };
    var stEl = bkcard.querySelector(".bk-st .of");
    var st = btn.getAttribute("data-st");
    stEl.textContent = ST[st] || ST.AWAITING_SHARDS;
    // a planned work's page is one tap away — the standing line is the way
    // in, not a description of a door somewhere else
    if (st === "PLANNED") {
      var a = document.createElement("a");
      a.href = "/" + btn.getAttribute("data-w").split("/").pop();
      a.textContent = "open its page";
      stEl.append(" · ", a);
    }
    // The attribution band — the cleared v3 candidate, root cards only,
    // exactly the payload's own display scope (no README, no work page, no
    // zone, no HUD). A display-ready row shows its credit line; the license
    // link rides only where the distribution row is ready too — a held link
    // says its held state in words; a display-held work shows nothing, fail
    // closed; serve is untouched, as the seal's boundary demands.
    var att = bkcard.querySelector(".bk-att");
    att.hidden = true;
    var attLine = att.querySelector(".att-line");
    attLine.textContent = "";
    var wid = btn.getAttribute("data-w");
    loadAtt().then(function (rows) {
      if (bkcard.hidden || bkcard.querySelector(".head b").textContent !== wid) return;
      var r = rows[wid];
      if (!r || String(r.display_state).indexOf("READY") !== 0) return;
      attLine.textContent = r.credit_line || "";
      if (String(r.distribution_state).indexOf("READY") === 0 && r.license_link) {
        attLine.appendChild(document.createTextNode(" \u00b7 "));
        var a = document.createElement("a"); a.href = r.license_link; a.target = "_blank"; a.rel = "noreferrer";
        a.textContent = "License terms"; attLine.appendChild(a);
      } else {
        var h = document.createElement("span"); h.className = "att-held";
        h.textContent = " \u00b7 license link held: " + String(r.distribution_state).toLowerCase().replace(/_/g, " ");
        attLine.appendChild(h);
      }
      att.hidden = false;
    }).catch(function () { /* an unreadable table leaves the band absent, never wrong */ });
    wcard.hidden = true;
    bkcard.hidden = false; wshade.hidden = false;
  }
  document.addEventListener("click", function (e) {
    var w = e.target.closest ? e.target.closest("button.aw[data-w]") : null;
    if (!w) return;
    e.preventDefault();          // the fold's toggle is the summary's default — cancelled
    e.stopPropagation();
    openBook(w);
  }, true);
  // A PRESS ON THE DOOR RULES THE FORM, the same as it does inside a book.
  // It did not: the card repainted its own body and the gloss on the page
  // behind it never moved, so a reader who chose a reading watched the card
  // close and the old word come back. The reader's choice is the law of the
  // page — that is the rule everywhere else here — and a door that offers a
  // choice it then discards is offering nothing.
  //
  // What is kept is the reading and the record under it, never one without the
  // other: the page's own law is that a reading and its terms are shown
  // together or not at all, so a ruling carries its witness, its year and its
  // license and repaints all three. It is kept per reader, in this browser,
  // and it is a display order and not a claim about the text — the catalogue's
  // own order stands underneath it, unchanged, for anyone who has ruled
  // nothing.
  // A SPACE OUR OWN BUILD MADE CLOSES WHERE A TEXT PRINTS (made-spaces-rule-v1:
  // the places a row names in row[9], for its route text and for its
  // definition text). The reader's page and tools/gloss-store-v1.mjs carry
  // the same three functions under the same names.
  function closed(text, places) {
    var out = "", at = 0, i;
    for (i = 0; places && i < places.length; i += 1) { out += text.slice(at, places[i]); at = places[i] + 1; }
    return out + text.slice(at);
  }
  function routePrinted(row) { return closed(String(row[1] == null ? "" : row[1]), row[9] ? row[9][0] : null); }
  function recordPrinted(row) { return row[2] ? closed(String(row[2]), row[9] ? row[9][1] : null) : routePrinted(row); }
  // NO KEPT CHOICE IS READ AT REST (30 November 2026, as for the order above): the reading under a name is the line
  // the reader draws there, so a ruling made in a card stands on this page while it is open and is not kept
  var RULED = {};
  function glossesFor(key) {
    var out = [];
    var btns = document.querySelectorAll('.fw[data-k]');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].getAttribute("data-k") !== key) continue;
      // only a name's first keyed word stands under the row's reading: a
      // ruling on its second word repainted the first word's reading
      var host = btns[i].closest(".fam-he");
      if (!host || host.querySelector(".fw[data-k]") !== btns[i]) continue;
      var g = host.querySelector(":scope > .g");
      if (g) out.push(g);
    }
    return out;
  }
  // A RULED READING CARRIES ITS TERMS IN THE CARD (the owner, 2026-10-19:
  // "on the splash page we still serve the CC BY 4.0 which could go into the
  // huds"). The row prints the reading alone; the card it was ruled in names
  // its record and license, and the reading's hover says both in one line.
  // The law is unchanged: the reading and its terms move together. Only where
  // the terms are written changed: a chip in a fourth cell of the row, until
  // this day.
  function paintGloss(key, r) {
    var gs = glossesFor(key);
    for (var i = 0; i < gs.length; i++) {
      gs[i].replaceChildren(r.text);
      gs[i].title = (r.m || r.text) + (r.year ? " \u00b7 wording " + r.year + " AD" : "") + (r.lic ? " \u00b7 " + r.lic : "");
      gs[i].classList.add("ruled");
    }
    return gs.length;
  }
  function rule(key, row) {
    var m = (storeIndex && storeIndex.m_sources ? storeIndex.m_sources : {})[row[3]] || {};
    var r = { text: routePrinted(row), lic: licName(m.licensePosture), m: srcName(m, row[3]), mid: row[3],
              year: row[4] && row[4] !== "S_NO_SOURCE_YEAR" ? row[4] : "" };
    RULED[key] = r;
    paintGloss(key, r);
  }
  // and on arrival, every ruling this reader has already made
  function applyRulings() {
    for (var key in RULED) if (Object.prototype.hasOwnProperty.call(RULED, key)) paintGloss(key, RULED[key]);
  }

  // One selected reading at a time, and the record under it is the record of
  // that reading — the reader's law, the reader's card. A pill press moves the
  // selection and repaints the record; nothing else on the door moves.
  function paint(rows, idx, idx0) {
    var r = rows[idx], m = (storeIndex.m_sources || {})[r[3]] || {};
    wcard.querySelector(".r-now").hidden = false;
    wcard.querySelector(".r-now .v").textContent = routePrinted(r);
    [].slice.call(wcard.querySelectorAll(".r-pills button")).forEach(function (b, i) {
      b.setAttribute("aria-pressed", i === idx ? "true" : "false");
    });
    var body = wcard.querySelector(".d-body");
    body.textContent = recordPrinted(r);
    var foot = wcard.querySelector(".d-foot");
    foot.replaceChildren();
    foot.append(srcName(m, r[3]) + (r[4] && r[4] !== "S_NO_SOURCE_YEAR" ? " \u00b7 wording " + r[4] + " AD" : ""));
    var chip = document.createElement("span"); chip.className = "lic-chip";
    chip.textContent = licName(m.licensePosture); foot.append(chip);
    // a ledger path is the audit's, not a reader's: only a web address links,
    // the source's own or else its license's deed
    var terms = /^https?:[/][/]/.test(m.licensePointer || "") ? m.licensePointer : POSTURE_DEEDS[m.licensePosture];
    if (terms) {
      var a = document.createElement("a"); a.href = terms; a.target = "_blank";
      a.rel = "noreferrer"; a.textContent = "License terms";
      foot.append(" ", a);
    }
    // P · the grouper for M, when two M report the exact same D. One reading
    // stands on one record; when another source carries that same record it
    // is corroboration, and a card that shows one source for a definition two
    // sources carry is quietly under-reporting what the store holds. Pressing
    // a corroborating source goes to how that source read it.
    // P counts M, not rows. One provider's entry can separate into many
    // readings on the declaration's own marks — Strong's alone splits into
    // nineteen for one form — and every piece carries that provider's single
    // record. Counting rows called one source eighteen; the grouper is M.
    var D = recordPrinted(r);
    var also = [], seenM = {};
    seenM[r[3]] = 1;
    for (var j = 0; j < rows.length; j += 1) {
      if (j === idx) continue;
      if (recordPrinted(rows[j]) !== D) continue;
      if (seenM[rows[j][3]]) continue;
      seenM[rows[j][3]] = 1;
      also.push(j);
    }
    if (!also.length) return;
    var P_INLINE = 3;
    var line = document.createElement("p"); line.className = "d-also";
    var lab = document.createElement("span"); lab.className = "d-also-lab";
    lab.textContent = "also given by " + also.length + " more source" + (also.length === 1 ? "" : "s");
    line.append(lab);
    var srcBtn = function (j) {
      var mj = (storeIndex.m_sources || {})[rows[j][3]] || {};
      var btn = document.createElement("button"); btn.type = "button"; btn.className = "d-also-m";
      btn.append(srcName(mj, rows[j][3]) + (rows[j][4] && rows[j][4] !== "S_NO_SOURCE_YEAR" ? " · wording " + rows[j][4] + " AD" : ""));
      var c2 = document.createElement("span"); c2.className = "lic-chip";
      c2.textContent = licName(mj.licensePosture); btn.append(c2);
      var rd = document.createElement("span"); rd.className = "d-also-read";
      rd.textContent = "reads it \u201c" + routePrinted(rows[j]) + "\u201d";
      btn.append(rd);
      btn.addEventListener("click", function (ev) { ev.stopPropagation(); paint(rows, j); });
      return btn;
    };
    also.slice(0, P_INLINE).forEach(function (j) { line.append(srcBtn(j)); });
    if (also.length > P_INLINE) {
      var restJ = also.slice(P_INLINE);
      var sel = document.createElement("select"); sel.className = "d-also-more";
      var o0 = document.createElement("option"); o0.value = "";
      o0.textContent = restJ.length + " more source" + (restJ.length === 1 ? "" : "s") + "\u2026";
      sel.append(o0);
      restJ.forEach(function (j, i2) {
        var mj = (storeIndex.m_sources || {})[rows[j][3]] || {};
        var o = document.createElement("option"); o.value = String(i2);
        o.textContent = srcName(mj, rows[j][3]) + (rows[j][4] && rows[j][4] !== "S_NO_SOURCE_YEAR" ? " \u00b7 wording " + rows[j][4] + " AD" : "") + " \u00b7 reads it \u201c" + routePrinted(rows[j]) + "\u201d";
        sel.append(o);
      });
      sel.addEventListener("change", function (ev) {
        ev.stopPropagation();
        var j = restJ[Number(sel.value)];
        if (j !== undefined) paint(rows, j);
      });
      line.append(sel);
    }
    // the body scrolls, the foot is pinned — corroboration goes in the part
    // that can yield, so the source line beneath it never can
    body.append(line);
  }
  // the reading the row shows, said in the card with whom its hover credits («STEP Bible · CC BY 4.0»), no pill pressed
  function rowReading(w) {
    var said = !!(w && w.text);
    wcard.querySelector(".r-now").hidden = !said;
    wcard.querySelector(".r-now .v").textContent = said ? w.text : "";
    wcard.querySelector(".d-body").textContent = "";
    var foot = wcard.querySelector(".d-foot");
    foot.replaceChildren();
    if (!said || !w.title) return;
    w.title.split("; ").forEach(function (c, i) {
      var at = c.lastIndexOf(" \u00b7 ");
      foot.append((i ? " " : "") + (at < 0 ? c : c.slice(0, at)));
      if (at < 0) return;
      var lic = c.slice(at + 3), deed = "";
      var chip = document.createElement("span"); chip.className = "lic-chip";
      chip.textContent = lic; foot.append(chip);
      // its terms, the license's deed as the postures record gives it, as on every source line of the card
      for (var p in POSTURE_NAMES) if (POSTURE_NAMES[p] === lic && POSTURE_DEEDS[p]) { deed = POSTURE_DEEDS[p]; break; }
      if (!deed) return;
      var a = document.createElement("a"); a.href = deed; a.target = "_blank";
      a.rel = "noreferrer"; a.textContent = "License terms";
      foot.append(" ", a);
    });
  }
  function openCard(surface, key, book, bookName, bookAtt, bookAttTitle, shown) {
    wcard.querySelector(".head b").textContent = surface;
    wcard.querySelector(".head b").setAttribute("lang", "he");
    // The book layer, by the owner's ruling: a title's words are corpus text
    // and open their records; the force-read English is a separate function
    // entirely — press it and you are in the book. The same split every
    // hierarchically higher text keeps: Hebrew opens the record, the
    // force-read name is the door. So the band wears the site's one label
    // for an English name, and the name itself is the link. Built here
    // rather than sitting in the page as an empty anchor: the door's links
    // are checked, and a link to nowhere is a link.
    var wo = wcard.querySelector(".w-open"), woSlot = wo.querySelector(".slot");
    woSlot.replaceChildren();
    if (book) {
      // the register follows the evidence: the claim label only with the
      // record's force license riding beside the name, the bridge register
      // and the awaiting note when nothing backs it
      wo.querySelector(".lab").textContent = bookAtt ? "commonly read as" : "listed in the catalog as";
      var a = document.createElement("a");
      a.href = book; a.className = "wo-link";
      a.textContent = bookName || book.slice(1).replace(/-/g, " ");
      a.title = "opens the book itself \u2014 a separate act from reading this word\u2019s record";
      woSlot.append(a);
      var mark = document.createElement("span");
      if (bookAtt) { mark.className = "chip"; mark.textContent = bookAtt; mark.title = bookAttTitle || ""; }
      else { mark.className = "of"; mark.textContent = "awaiting a named source"; mark.title = "the recorded id read plainly \u2014 an English name waits on an attested usage"; }
      woSlot.append(mark);
    }
    wo.hidden = !book;
    var pills = wcard.querySelector(".r-pills");
    wcard.querySelector(".r-now").hidden = false;
    wcard.querySelector(".r-now .v").textContent = "reading the records\u2026";
    wcard.querySelector(".r-now .v").className = "v none";
    pills.replaceChildren();
    wcard.querySelector(".d-body").textContent = "";
    wcard.querySelector(".d-foot").replaceChildren();
    wcard.hidden = false; wshade.hidden = false;
    var idxP = storeIndex ? Promise.resolve(storeIndex)
      : fetch(STORE_BASE + "index.json").then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { storeIndex = j; return j; });
    Promise.all([idxP, shardOf(key)]).then(function (pair) {
      var idx = pair[0], sh = pair[1];
      if (!idx) { wcard.querySelector(".r-now .v").textContent = "the store\u2019s index could not be read"; return null; }
      var url = STORE_BASE + "shards/" + sh + ".bin" + (idx.store_version ? "?v=" + idx.store_version : "");
      var shP = shardCache[sh] ? Promise.resolve(shardCache[sh])
        : fetch(url).then(function (r) { return r.ok ? r.body.pipeThrough(new DecompressionStream("gzip")) : null; })
          .then(function (s) { return s ? new Response(s).json() : null; })
          .then(function (j) { shardCache[sh] = j; return j; });
      return shP.then(function (shard) {
        var rows = (shard && shard[key]) || [];
        if (!rows.length) {
          wcard.querySelector(".r-now .v").textContent = "no reading in the catalog for this form";
          return;
        }
        wcard.querySelector(".r-now .v").className = "v";
        var raw = rows;
        // Drawn once per position: a press on the order row re-sorts the same
        // rows and redraws, and the reading the reader had selected stays
        // selected — it moved in the list, it did not change.
        function draw() {
          var ordered = sortRows(raw);
          pills.replaceChildren();
          ordered.forEach(function (r, i) {
            var m = (idx.m_sources || {})[r[3]] || {};
            var b = document.createElement("button");
            b.type = "button"; b.textContent = routePrinted(r);
            b.setAttribute("aria-pressed", "false");
            b.title = (r[4] && r[4] !== "S_NO_SOURCE_YEAR" ? "wording " + r[4] + " AD \u00b7 " : "") + srcName(m, r[3]);
            b.addEventListener("click", function () { paint(ordered, i); rule(key, ordered[i]); });
            pills.append(b);
          });
          // the reading this reader ruled opens selected, so the card agrees
          // with the page instead of arguing with it
          // and otherwise the reading the row shows under its name, from the
          // record its hover names: the card opened on the order's first
          // reading, another source's, and named that one's license where the
          // row's hover had named the row's own
          var start = -1, want = RULED[key] ? { text: RULED[key].text, mid: RULED[key].mid || "" } : shown;
          if (want && want.text && want.mid) {
            var hit = -1;
            for (var q = 0; q < ordered.length; q++) {
              if (ordered[q][1] !== want.text) continue;
              if (hit < 0) hit = q;
              if (want.mid && ordered[q][3] === want.mid) { hit = q; break; }
            }
            if (hit >= 0) start = hit;
          }
          // NO PILL IS PRESSED FOR A READING NO PILL GIVES (30 November 2026): under a book's name the row shows the
          // line the reader draws at rest, which a reading of the name's letters elsewhere may not stand for (it opened
          // on «bee» under Deuteronomy); the card says the row's reading and whom it credits, and a press shows a pill's
          // record. A name with no reading under it opens with none pressed and none said.
          if (start >= 0) paint(ordered, start);
          else rowReading(want);
        }
        // NO STAMP UNDER THE CARD (30 November 2026): it printed the count of the readings, the order and the store's
        // rule id («13 readings · oldest first · route-store-rule-v3-declared-reading»), our words and a machine value
        draw();
      });
    }).catch(function () { wcard.querySelector(".r-now .v").textContent = "the store could not be reached"; });
  }
  document.addEventListener("click", function (e) {
    var w = e.target.closest ? e.target.closest(".fw[data-k]") : null;
    // the reading under a title word opens the word's own card, as the word
    // does (the owner, 2026-10-03: "id even make the blue english click into hud")
    if (!w && e.target.closest) {
      var gl = e.target.closest(".fam-he > .g");
      w = gl && gl.parentElement ? gl.parentElement.querySelector(".fw[data-k]") : null;
    }
    if (!w) return;
    e.preventDefault();          // the fold's toggle is the summary's default — cancelled
    e.stopPropagation();
    // the reading the row shows, and the record its hover names, for the card
    // to open on: only a name's first word stands under the row's reading
    var fam = w.closest ? w.closest(".fam-he") : null;
    var row = fam ? fam.querySelector(":scope > .g") : null;
    var shown = row && fam.querySelector(".fw[data-k]") === w
      ? { text: row.getAttribute("data-r") || row.textContent.trim(), mid: row.getAttribute("data-m") || "", title: row.getAttribute("title") || "" } : null;
    openCard(w.textContent, w.getAttribute("data-k"),
      w.getAttribute("data-book"), w.getAttribute("data-bookname"),
      w.getAttribute("data-bookatt"), w.getAttribute("data-bookatttitle"), shown);
  }, true);
  // THE HOVER SPEAKS IN THE PAGE'S OWN VOICE. What a chip or a name says on
  // hover is the browser's tooltip: a white box with square corners and a
  // system font, in a page that allows neither. It is also the only place a
  // reader meets a witness's terms without pressing anything, so it is not
  // decoration to leave to the platform. The title is taken off the element,
  // kept on it under another name so nothing is lost, and drawn in the linen
  // and the gold the rest of the page is drawn in.
  // the attestation opens and shuts under a press, and the press is the chip's
  // own: the fold it may sit in (a shelf's head) does not also turn
  function flipAtt(c) { var o = c.classList.toggle("open"); c.setAttribute("aria-expanded", o ? "true" : "false"); }
  document.addEventListener("click", function (e) {
    var c = e.target.closest ? e.target.closest(".chip.att") : null;
    if (!c) return;
    e.preventDefault(); e.stopPropagation(); flipAtt(c);
  }, true);
  document.addEventListener("keydown", function (e) {
    var c = e.target.closest ? e.target.closest(".chip.att") : null;
    if (!c || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault(); flipAtt(c);
  });
  var tip = document.createElement("div");
  tip.className = "tip"; tip.hidden = true; document.body.appendChild(tip);
  function tipFor(el) {
    var t = el.getAttribute("title");
    if (t) { el.setAttribute("data-tip", t); el.removeAttribute("title"); }
    return el.getAttribute("data-tip");
  }
  function showTip(el) {
    var t = tipFor(el);
    if (!t) return;
    tip.textContent = t; tip.hidden = false;
    var r = el.getBoundingClientRect(), tr = tip.getBoundingClientRect();
    // the right-edge clamp can go negative when the box is wider than the
    // screen, and a Math.min then chooses the negative and puts the note off
    // the left edge \u2014 which is how a phone got a hover it could only read
    // half of. Eight pixels is the floor, both sides.
    var x = Math.max(8, Math.min(Math.max(8, r.left), window.innerWidth - tr.width - 8));
    var y = r.bottom + 8 + tr.height > window.innerHeight ? r.top - tr.height - 8 : r.bottom + 8;
    tip.style.left = Math.round(x) + "px"; tip.style.top = Math.round(Math.max(8, y)) + "px";
  }
  function hideTip() { tip.hidden = true; }
  document.addEventListener("mouseover", function (e) {
    var el = e.target.closest ? e.target.closest("[title],[data-tip]") : null;
    if (el) showTip(el); else hideTip();
  });
  document.addEventListener("mouseout", function (e) {
    if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest("[data-tip]")) hideTip();
  });
  document.addEventListener("scroll", hideTip, true);
  window.addEventListener("blur", hideTip);
  // a keyboard reader gets it too, on focus, and loses it on escape
  document.addEventListener("focusin", function (e) {
    var el = e.target.closest ? e.target.closest("[title],[data-tip]") : null;
    if (el) showTip(el);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") hideTip(); });
  applyRulings();
  // ENTER OPENS THE FIRST BOOK THE BOX STILL SHOWS, in the filing the reader is
  // looking at. It asked only the bordered cards, and since every book became a
  // row (2026-10-02) there were none, so Enter did nothing.
  function go(e) {
    e.preventDefault();
    if (!document.getElementById("q").value.trim()) return false;
    var row = atlasRows.filter(function (r) { return r.link && !r.el.hidden && r.el.offsetParent !== null; })[0];
    if (row) { location.href = row.link.getAttribute("href"); return false; }
    var live = groups.filter(function (g) { return !g.el.hidden && g.first; });
    if (live.length) location.href = live[0].first.getAttribute("href");
    return false;
  }
  </script>
  <!-- A book's own title is corpus text and is not printed here. This page
       carries no records, so it can cite nothing; it says only how each book is
       commonly named, and the title itself waits inside, where it opens. -->
  <!-- THE COUNTS LEFT THE DOOR. The owner, 2026-09-07: leave count info for
       book pages. A figure about a book belongs beside that book, where the
       stamp already prints it against every witness who published one. The
       receipt is still built, still recomputed from the books\u2019 own bytes,
       and still embedded above for anything that reads this page; it just
       does not lecture a reader who came for a book.
       AND THE DECLARATION SAYS ITS JOB IN ITS OWN LENGTH. Every operative
       clause stands \u2014 the noncommercial terms and the date they were
       declared, that this is how the NC records here are honored, that a
       carried record keeps its own license, and that what this site adds is
       CC0. What went was the second telling of each. -->
${pocLink ? pocLink + "\n" : ""}  <nav class="ways" aria-label="the other addresses">${page.altLink}</nav>
  <footer>${OPEN_CLAIM}</footer>
</main>
</body>
</html>
`;
// THE WAYS OFF THE DOOR stand in one quiet row at the foot of the page. They
// were three bordered tabs in the corner, each wearing a sentence on hover,
// and the owner's ruling (2026-10-02) is that a door says its name and offers
// the books; each address explains itself where it stands. The third tab,
// opensourcing, came off the same day: it was a placeholder about a question
// not yet answered, and nothing is said about it until something is served.
const DOOR_WAYS = [["/census/", "census"], ["/chain/", "chain"]];
const doorLinks = (here) => DOOR_WAYS.map(([href, name]) =>
  href === here ? `<span class="face is-here">${name}</span>` : `<a class="face alt-face" href="${href}">${name}</a>`).join("");

const doc = pageDoc({
  title: SITE_NAME,
  canonical: "/",
  h1: SITE_NAME,
  sub: "",
  counts: true,
  // THE READER PANEL IS OFF. It printed the opening words of whichever book
  // sorts first, each with its gloss and its license, as a live sample of the
  // reader — and the owner, looking at the site's own door, could not tell what it
  // was (2026-09-06). A panel that has to be explained is not a demonstration,
  // it is a delay: it stood between a reader and the books, and the page that
  // shows the frame working properly, with a caption per rule, is linked two
  // lines below it. The builder still derives it, so turning this back on is
  // one word.
  demo: false,
  altLink: doorLinks("/"),
  sections: sectionsHtml,
});

const censusPageDoc = pageDoc({
  title: `census · ${SITE_NAME}`,
  canonical: "/census/",
  h1: "census",
  sub: "Every work the catalog lists that does not serve yet.",
  // its own line for a search engine (30 November 2026): it wore the door's
  description: "Every work the catalog lists that does not serve yet.",
  counts: false,
  demo: false,
  altLink: doorLinks("/census/"),
  sections: censusPageSections,
});

// ---- the other face of the door ------------------------------------------
//
// The README described a proof slice of two verses with two commentators on it,
// months after the two books and their commentary had shipped whole. Nobody
// lied; it was written once and never had a reason to change. So it is written
// from the same counts as the page.
// A work is withheld because the record says so, not because no zone happened
// to answer for it. This list used to be derived from the absence of a file,
// which meant a zone deleted by accident printed the same honest-looking page
// as a work deliberately held, and nothing anywhere could tell the two apart.
// So the plan carries the state, this reads it, and the two ways they can
// disagree are both errors rather than pages.
const withheldBooks = BOOKS.filter((b) => b.serve_state === "WITHHELD");
const servedWithNoZone = BOOKS.filter((b) => b.serve_state !== "WITHHELD" && !books.some((x) => x.slug === b.slug));
if (servedWithNoZone.length) {
  console.error("A_SERVED_WORK_HAS_NO_ZONE — refusing to build the door.");
  for (const b of servedWithNoZone)
    console.error(`  ${b.work_id} is not withheld in the record and ${join(ZONES, b.zone)} does not answer for it`);
  console.error("  Either the zone build did not run, or the work is being held — and a holding is declared in the record, never left to an absent file.");
  process.exit(2);
}
const heldWithAZone = withheldBooks.filter((b) => books.some((x) => x.slug === b.slug));
if (heldWithAZone.length) {
  console.error("A_WITHHELD_WORK_BUILT_A_ZONE — refusing to build the door.");
  for (const b of heldWithAZone)
    console.error(`  ${b.work_id} is withheld in the record and ${b.zone} was built anyway`);
  process.exit(2);
}

// The README is for somebody arriving at the repository, and what they need is
// the rules this code is held to — not a snapshot of the corpus. Counts moved
// out entirely: they were three copies of numbers the receipt already carries,
// they went stale on every build, and a rendered-records figure tells
// a reader nothing they could act on. Grain vocabulary went with them. What is
// left is what stays true between builds, so this file changes when the design
// changes and not when a work lands.
const readme = `# A Hebrew reader on a sealed chain

Every reading printed under a word traces to the record that carries it, and
every record to the license it was released under. No English is forced: a word
offers every reading its sources attest, one at a time, and the reader chooses.

## What is served, and how much of it

The front page lists every work and counts what it holds. Exact figures, per-work
byte hashes and the inputs they were computed from are in
\`front-door-counts-receipt-v1.json\`, regenerated by every build. Those are the
authority; nothing here restates them.

A work whose address answers but whose text is not served says so at that
address, and returns when what it is waiting on is settled.

## Openness and the noncommercial declaration

This site is noncommercial: nothing is sold, no advertising runs, and no
payment is taken — declared 2026-08-30, standing as long as the site serves.
Some dictionary records carried here were released under noncommercial terms,
and this declaration is how those terms are honored.

What this site adds of its own — its code, layout, receipts and the prose it
writes — is dedicated to the public domain under CC0 1.0
(https://creativecommons.org/publicdomain/zero/1.0/). That dedication covers
none of the carried texts and readings: each keeps its own license, named with
it on the page and carried into every export, and what a record allows is that
record's own license to say. Where this site adapts a share-alike record (the
Hebrew text as laid out here, a reading cut or joined for display), the
adaptation is shared under that record's license, not CC0.

## The rules this code is held to

Read these before changing anything. Each is enforced by a check named in
\`${ENGINE}/PIPELINE-MANIFEST.md\`, which is generated and lists
every rule the code declares along with the check that guards it — and, at the
end of a run, what the checks do not cover.

- **Nothing is typed that the record can say.** No page and no tool supplies a
  character of the text, a work's name, a count, or a license. Where you find a
  literal standing in for a record, that is the bug.
- **One reader.** A per-book page would be a second place for the standard not
  to apply, so there is not one.
- **A license travels with the text it covers**, is named on the page the text
  is read from and in anything exported from it, and is never inherited from
  the book a work sits in.
- **A key keeps what the source wrote.** Points and cantillation come off; the
  boundary maqaf stays, in place. A word written with one keys with it and is
  never fused.
- **The reader may not draw finer than the record proves.** Where a record
  scopes a claim to a verse, the page draws it at the verse.
- **A refusal is printed, not swallowed.** A reading that cannot be traced is
  named as untraceable rather than quietly dropped.

## Building and checking

\`\`\`
cd ${ENGINE}
tools/round-v1.sh --stamp <YYYY-MM-DD> [--lattice <folder> --stems <folder>]
tools/run-all-checks.sh
\`\`\`

A work's text is built once, by its route builder, from the corpus lane's
sealed text; that step needs the corpus lane's files. Everything a page says
about the text is projected from the records in this repository by the round,
which is re-runnable: the same inputs and the same date give the same bytes.
The checks run against the rendered page rather than the source.
They sweep every work that is served, they name what they skipped and why, and
a run that could not reach its inputs is counted apart from one that passed —
an empty run must never read as a clean one.

## Two lanes

The corpus lane acquires, verifies and seals the text, the definition records
and the identity ledgers. Nothing in this repository reaches past what that lane
has sealed. The synthesis lane — this repository — builds the reader from those
artifacts and may not add a character to them.

## Licensing

There is no single license. Every work carries its own, computed from its own
records. Nothing here is licensed as a whole, and nothing inherits a license
from what it sits beside.

Served from the \`main\` branch.

`;

// The work's address serves the reader itself. There is no second hop, no
// ?b=&clean= handshake, and no redirect: the address a reader arrives at is
// the address the page is served from. Once the reader is reading, the
// engine may replace the bar in place with another address this build
// writes, a chapter address of the same book (the reading place, the owner,
// 2026-10-09; zone.html states the rule in full). zone.html stays the one
// hand-written reader; this emits it with two generated lines in its head —
// which work this page is, and where the reader's own files live — both
// derived at build time, neither typed. The bare instrument zone.html still
// answers ?b= for the checks, and with neither meta nor query it names no
// book and says so.
const ZONE_HTML = readFileSync(arg("reader", "zone.html"), "utf8");

// THE ENGINE IS ONE FILE, NOT THREE THOUSAND COPIES OF ONE FILE.
//
// An address page is zone.html verbatim, and zone.html carries its whole
// reader inline: 71,734 bytes of CSS in the head and 244,582 bytes of script
// in the body. Emitted into every address that is 0.91 GB of the same bytes
// written 3,074 times, and it took the published tree to 1.08 GB against
// GitHub Pages' 1 GB limit. The site was over the line it is served from.
//
// The cut is made HERE and not in zone.html. zone.html stays the one
// hand-written reader with everything inline, because it is the bare
// instrument every check opens at ?b=, and moving its own blocks out would
// change what those checks read and hard-wire the engine's directory into a
// file that should not know it. The build knows the directory. So the build
// does the replacement, and only for the pages it emits.
//
// The filenames carry the content hash, which the corpus lane asked for and
// is right: the file is immutable, it can be cached forever, and a page that
// asks for an engine that is no longer there gets a loud 404 instead of
// quietly running a stale copy that still answers to its old name.
//
// The script tag stands exactly where the inline block stood — in the body,
// with no defer and no async. An external script at that position executes
// at that point in document order, which is what the inline block did. Adding
// defer would move it after parsing and change the reader's behavior, so it
// is not added.
const engineBlocks = (() => {
  // Every block of each kind, then the largest one. NOT a single regex with a
  // minimum length: "at least 20,000 characters, lazily, up to </script>"
  // starts at the FIRST script — the 865-byte theme setter — runs straight
  // past its own closing tag to reach the minimum, and then stops at the next
  // one. That captured 320,410 bytes spanning all three blocks, wrote the
  // stylesheet into the .js file, and left the real engine inline. A pattern
  // that can cross a closing tag is a pattern that will.
  const all = (tag) => [...ZONE_HTML.matchAll(new RegExp(`<${tag}([^>]*)>([\\s\\S]*?)</${tag}>`, "g"))];
  const largest = (tag) => all(tag).sort((a, b) => b[2].length - a[2].length)[0];
  const style = largest("style"), script = largest("script");
  if (!style || !script || style[2].length < 20000 || script[2].length < 20000)
    throw new Error("zone.html no longer carries the inline engine blocks this build extracts — refusing to emit pages that would silently keep them inline");
  // and they must be disjoint, which is the thing the old pattern got wrong
  const sEnd = style.index + style[0].length, jEnd = script.index + script[0].length;
  if (style.index < jEnd && script.index < sEnd)
    throw new Error("the style and script blocks this build extracts overlap — refusing to emit");
  return {
    css: { whole: style[0], body: style[2], name: `engine-${sha256(Buffer.from(style[2])).slice(0, 12)}.css` },
    js: { whole: script[0], body: script[2], name: `engine-${sha256(Buffer.from(script[2])).slice(0, 12)}.js` },
  };
})();

// Written beside zone.html, which is the served engine directory. Older
// engines are removed first: a hash-named file nothing references is a file
// that will be served forever because nothing ever asks whether it is still
// needed.
{
  const here = dirname(fileURLToPath(import.meta.url));
  const engineDir = join(here, "..");
  for (const f of readdirSync(engineDir))
    if (/^engine-[0-9a-f]{12}\.(js|css)$/.test(f) && f !== engineBlocks.css.name && f !== engineBlocks.js.name)
      unlinkSync(join(engineDir, f));
  writeFileSync(join(engineDir, engineBlocks.css.name), engineBlocks.css.body);
  writeFileSync(join(engineDir, engineBlocks.js.name), engineBlocks.js.body);
}

// THE BOOK'S OWN RECORDS RIDE IN ITS PAGE (the rebuild, 2026-10-23: "same
// product, lighter weight"). A chapter page fetched the whole shelf's pin
// record (3,594 pins, 517 KB) to seal one book's bins, and every book's
// overlay counts (110 KB) to draw one book's chips. The page carries its own
// book's pins and counts in two metas, read before any fetch; the records on
// disk stay the source, and zone.html without the metas (the reader opened by
// address) still fetches them whole.
const PIN_RECORD = JSON.parse(readFileSync(arg("pins", "data/zone-store-v1.json"), "utf8"));
const OVERLAY_COUNTS = recordAt(arg("overlay-counts", "data/overlay-book-counts-v1.json"), "each book's overlay counts");
const pinsFor = (slug) => {
  const pins = {};
  for (const [name, pin] of Object.entries(PIN_RECORD.pins || {})) if (name === `${slug}.bin` || name.startsWith(`${slug}.`)) pins[name] = pin;
  return Object.keys(pins).length ? { rule: PIN_RECORD.rule, base: PIN_RECORD.base === undefined ? null : PIN_RECORD.base, pins } : null;
};
const overlaysFor = (slug) => (OVERLAY_COUNTS && OVERLAY_COUNTS.books && OVERLAY_COUNTS.books[slug]) || null;
// JSON in an attribute: the quote that closes it and the ampersand escaped,
// nothing else touched, so the page parses it back byte for byte
const attrJson = (o) => JSON.stringify(o).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const readerPage = (b) => {
  const anchor = "<title>";
  if (!ZONE_HTML.includes(anchor))
    throw new Error("zone.html lost its <title> anchor — refusing to emit a work page");
  // A DEMONSTRATION IS THE READER, AT ITS OWN ADDRESS. Same page, same card,
  // same everything; two extra metas say which address it stands at and
  // which rule it demonstrates. The rule's plain English is written once, in
  // the demonstration record, and rides in here — the page never re-words it.
  // The canonical is the address Pages actually answers at — the directory,
  // with its slash — and whole, so a crawler is not sent through the 301
  // that the bare form draws. The page's own title and description are the
  // work's, where the work has a name: a crawler reads the head, not the
  // masthead the engine paints, and thirty-nine pages under one title read
  // as one page thirty-nine times.
  // A CHAPTER'S ADDRESS IS THE READER TOO (chapter-page-rule-v3): the same
  // page with one more meta naming the chapter it opens at, its own title
  // and description, and under the text slot the porch — the chapter's
  // readings in plain text, which the engine hides once the text is drawn.
  const canonical = `${(b.canonical || `/${b.slug}`).replace(/\/?$/, "/")}`;
  if (!b.unlisted) listed(canonical);
  const metas =
    `<meta name="reader-book" content="${b.slug}">\n` +
    `<meta name="reader-home" content="/${ENGINE}/">\n` +
    `<meta name="site-name" content="${SITE_NAME}">\n` +
    (MARK_WOVEN ? `<meta name="site-mark" content="${MARK_WOVEN}">\n` : "") +
    (b.at ? `<meta name="reader-at" content="${esc(b.at)}">\n` : "") +
    (b.demonstration ? `<meta name="reader-demonstration" content="${esc(b.demonstration)}">\n` : "") +
    (statusOf(b.slug) ? `<meta name="reader-status" content="${esc(statusOf(b.slug).status)}">\n<meta name="reader-status-note" content="${esc(statusOf(b.slug).note)}">\n` : "") +
    (pinsFor(b.slug) ? `<meta name="reader-zone-pins" content="${attrJson(pinsFor(b.slug))}">\n` : "") +
    (overlaysFor(b.slug) ? `<meta name="reader-overlay-counts" content="${attrJson(overlaysFor(b.slug))}">\n` : "") +
    (b.description ? `<meta name="description" content="${esc(b.description)}">\n`
      : b.en ? `<meta name="description" content="${esc(b.en)}, read word by word in Hebrew: every reading traced to the record that carries it, and every record to its license.">\n` : "") +
    `<link rel="canonical" href="${ORIGIN}${canonical}">\n`;
  const title = b.title || (b.en ? `${b.en} · ${SITE_NAME}` : "");
  // every replacement below is a function: a string handed to replace as the
  // replacement is read for "$&", "$'" and "$1", and what is laid in here is
  // page data (a title, the page's records, a chapter's readings)
  const titled = (title
    ? ZONE_HTML.replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    : ZONE_HTML).replace(/<p id="cc0Line"[^>]*>[\s\S]*?<\/p>/, () => OPEN_CLAIM.replace('<p class="open-claim">', '<p id="cc0Line" class="open-claim">'));
  const slot = `<main id="text"></main>`;
  if (b.porch && !titled.includes(slot))
    throw new Error("zone.html lost its text slot — refusing to emit a page with a porch and nowhere to stand it");
  // THE WAY HOME IS THE MARK FROM THE FIRST PAINT (the owner, 24 November
  // 2026, on Genesis while it loaded: «wrong home page logo on genesis»).
  // zone.html stands alone with the working name as text and its script lays
  // the mark in from the site-mark meta; on the door's pages the text showed
  // until the script ran. Where the door has a mark, the page is written with
  // it already in place (the script then lays the same mark in again).
  const homeText = '<a href="/" class="home">The Tabernacle</a>';
  if (MARK_WOVEN && titled.split(homeText).length !== 2)
    throw new Error("zone.html's way home is not the one text link the door expects — refusing to write a page whose home is not the mark");
  // THE BOOK'S OWN NAME FROM THE FIRST PAINT (the owner, 25 November 2026, on
  // what is sour on the page: our working names leaking to a reader). zone.html
  // stands alone as «Zone reader»; a book's page is written with its book's name
  // there, which the engine then sets again as it draws.
  // the work's English name as the zone carries it (the same test the work's own page title passes)
  const zEn = ZONE_INFO.get(b.slug) && ZONE_INFO.get(b.slug).workEn;
  const bookEn = zEn && zEn !== b.slug && !HEBREW.test(zEn) ? zEn : (books.find((x) => x.slug === b.slug) || {}).en;
  // a page whose zone carries no English name (a demonstration) leaves the slot empty until the engine names it
  const namedTitled = titled.replace('<span class="en-t">Zone reader</span>', () => `<span class="en-t">${bookEn ? esc(bookEn) : ""}</span>`);
  return (MARK_WOVEN ? namedTitled.replace(homeText, () => `<a href="/" class="home"><img class="wm-mark-s" src="${MARK_WOVEN}" alt="${SITE_NAME}" width="710" height="88"></a>`) : namedTitled)
    .replace(anchor, () => metas + anchor)
    .replace(engineBlocks.css.whole, () => `<link rel="stylesheet" href="/${ENGINE}/${engineBlocks.css.name}">`)
    .replace(engineBlocks.js.whole, () => `<script src="/${ENGINE}/${engineBlocks.js.name}"></script>`)
    .replace(slot, () => (b.porch ? `${slot}\n${b.porch}` : slot));
};

// The only Hebrew this page may print is a title carried from a zone — the
// ledger's own word, shown in the masthead's frame. Scrub every carried title
// out and no Hebrew may remain: anything left is a character this page cannot
// stand behind. Checked here rather than trusted, because this file is
// generated and a generator can drift too.
const HEBREW = /[\u0590-\u05FF]/;
const scrubTitles = (text) => {
  // Two kinds of Hebrew stand on this page and both are records: the carried
  // zone titles, and the atlas rows' recorded ids (some ids hold the work's
  // own Hebrew title). One list, longest first — a carried title can sit
  // inside a recorded id (Genesis inside a Ben-Yehuda essay named for it),
  // and scrubbing the short one first would cut it out of the long one's
  // middle and orphan the remainder as Hebrew nobody owns.
  const known = [];
  for (const b of books) if (b.he) known.push(b.he);
  for (const lf of LEDGER.families) if (lf.he) for (const t of lf.he_tokens) known.push(t.s);
  // the gathered books' own names, from the grouping ledger, and only those
  // whose every word the route store attests \u2014 the same narrowing the row
  // itself applies, computed from the same function, so this list cannot
  // allow a character the page does not actually stand behind
  for (const toks of GROUP_HE_ATTESTED) for (const t of toks) { known.push(t.s); known.push(esc(t.s)); if (t.k) known.push(t.k); }
  // the titles the zones themselves claim from their own C0 — carried
  // records, the exact category this scrub exists to allow
  for (const zi of ZONE_INFO.values()) for (const t of zi.heTokens) known.push(esc(t.s));
  // the working verse (demo-verse-rule-v1): the first zone's opening words,
  // records cut from its own serve — the same rule the gates re-derive. The
  // keys ride too: a vocalized surface folds to a consonantal key, and the
  // key is as much the record's as the surface it folds from.
  if (demo) for (const w of demo.words) { known.push(esc(w.s)); if (w.k) known.push(esc(w.k)); }
  for (const f of Object.values(ATLAS.families))
    for (const w of f.works) if (HEBREW.test(w.id)) known.push(esc(w.id.split("/").pop()));
  known.sort((a, b) => b.length - a.length);
  let t = text;
  for (const nm of known) t = t.split(nm).join("");
  return t;
};
{
  const residue = scrubTitles(doc);
  const hit = residue.search(HEBREW);
  if (hit >= 0) throw new Error("the front door printed a character of the text beyond the carried titles — refusing output · at: "
    + JSON.stringify(residue.slice(Math.max(0, hit - 80), hit + 40)));
}

if (HEBREW.test(readme)) throw new Error("the README printed a character of the text — refusing output");

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "index.html"), doc); listed("/");
// THE WORD'S SHORT ADDRESS (the owner, 2026-10-17: "id make it just
// genesis/1:1:2"). Pages serves 404.html, at the address asked for, for any
// path that is no file; so /genesis/1:1:2 and /genesis/1:1 arrive here and
// are sent on to the chapter's page, which lands on the verse and opens the
// card on the word. The clean address stays the chapter's. Any other missing
// path gets a plain page that says so, with one way home; nothing external.
const notFound = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Not here · ${SITE_NAME}</title>
<style>:root{color-scheme:light}body{margin:0;padding:2rem 1rem;font:1rem/1.6 Georgia,serif;color:${SMALL_PAGE.ink};background:${SMALL_PAGE.paper};max-width:34rem}a{color:${SMALL_PAGE.dim}}code{font-size:.95em}</style>
<script>
(function () {
  var m = /^\\/([a-z0-9-]+)\\/(\\d+):(\\d+)(?::(\\d+(?:[-\\u2013]\\d+)?))?\\/?$/.exec(location.pathname);
  if (m) location.replace("/" + m[1] + "/" + m[2] + (m[4] ? "#" + m[2] + ":" + m[3] + ":" + m[4] : "#v" + m[2] + "-" + m[3]));
})();
</script></head>
<body><p><b>Nothing stands at this address.</b></p>
<p>A word's address is the book, chapter, verse and word, as in <code>/genesis/1:1:2</code>; a verse's is <code>/genesis/1:1</code>; a chapter's is <code>/genesis/1</code>.</p>
<p><a href="/">${SITE_NAME}</a></p></body></html>
`;
writeFileSync(join(OUT, "404.html"), notFound);
mkdirSync(join(OUT, "census"), { recursive: true });
writeFileSync(join(OUT, "census", "index.html"), censusPageDoc); listed("/census/");
// The demonstrations, at their own address.
//
// They were going to sit on the front door and the door refused to emit them:
// "printed a character of the text beyond the carried titles." That refusal was
// right and is the reason this page exists separately. On the door, a typed
// string sits beside strings the chain carried and a reader cannot tell which
// is which. Here, the page says what it is before it says anything else.
if (RD) {
  // The index says the rules of the frame and links each to its passage. It prints
  // no Hebrew at all: every character of every passage is in the zone the
  // link opens, where the reader's own card answers for it.
  // THREE POSTURES, NOT TWO, AND THE BADGE SAYS WHICH. A passage can be
  // carried whole, carried with one mark typed into it because no source we
  // hold writes that mark there, or typed outright. The middle case is the one
  // a badge reading "carried" would quietly flatter, so it gets its own words
  // and its own sentence naming the reason. The tier comes from the record.
  const TIER_WORD = {
    CARRIED_FROM_A_NAMED_SOURCE: ["carried", "carried"],
    CARRIED_WITH_THE_MARK_TYPED: ["carried, mark typed", "part-typed"],
    TYPED_BECAUSE_NO_SOURCE_WE_HOLD_CARRIES_IT: ["typed", "typed"],
  };
  const tierWord = (r) => (TIER_WORD[r.tier] || [r.carried_from ? "carried" : "typed", r.carried_from ? "carried" : "typed"]);
  const rulePage = (r) => {
    const c = r.carried_from;
    const [word, cls] = tierWord(r);
    // A RULE THAT STANDS ON THE BOOKS THEMSELVES. The rules of the frame written
    // first each got a short passage built into a zone of its own, because
    // when they were written no book was readable. Thirty-nine are now, and
    // a rule that fires inside them needs no passage of its own \u2014 it needs
    // the addresses where it fires. Those links open the book at the verse.
    if ((r.kinds || []).length) {
      return `    <article class="rd" data-id="${esc(r.id)}">
      <p class="rd-head"><span class="rd-n">${esc(r.n)}</span><span class="rd-kind">${esc(r.name_en)}</span><span class="rd-letter">${esc(r.letter)}</span><span class="rd-tier rd-${cls}">${esc(word)}</span></p>
      <p class="rd-law">${esc(r.the_c0_law)}</p>
      <p class="rd-plain">${esc(r.plainly)}</p>
      <p class="rd-src">${c ? `Carried from ${esc(c.source)}${c.vocabulary ? `, in the source's own vocabulary: ${esc(c.vocabulary)}` : ""}.${c.receipt_note ? ` ${esc(c.receipt_note)}.` : ""}` : ""}</p>
      ${(r.kinds || []).map((k) => `<p class="rd-kindline"><span class="rd-kv">${esc(k.kind.toLowerCase())}</span><span class="rd-kdrawn">${esc(k.drawn)}</span><span class="rd-kn">${esc(k.sites)} sites in ${esc(k.books)} books</span></p>
      <p class="rd-kat">${(k.at || []).map((a) => `<a href="/${esc(a.book)}/?at=${encodeURIComponent(a.label)}">${esc(a.book)} ${esc(a.label)}</a>${a.note ? ` <span class="rd-note">\u2014 ${esc(a.note)}</span>` : ""}`).join("<br>")}</p>`).join("\n      ")}
      ${r.where_two_rules_meet ? `<p class="rd-hide">${esc(r.where_two_rules_meet)}</p>` : ""}
      ${r.may_not_be_hidden ? `<p class="rd-hide">${esc(r.may_not_be_hidden)}</p>` : ""}
    </article>`;
    }
    return `    <article class="rd" data-id="${esc(r.id)}">
      <p class="rd-head"><span class="rd-n">${esc(r.n)}</span><span class="rd-kind">${esc(r.name_en)}</span><span class="rd-letter">${esc(r.letter)}</span><span class="rd-tier rd-${cls}">${esc(word)}</span></p>
      <p class="rd-law">${esc(r.the_c0_law)}</p>
      <p class="rd-plain">${esc(r.plainly)}</p>
      <p class="rd-src">${c
        ? `The passage is ${esc(c.work_id)} ${esc(c.unit_id)}, printed as ${esc(c.source)} wrote it${c.receipt_note ? ` \u2014 ${esc(c.receipt_note)}` : ""}.`
        : `No source this project holds carries this mark, so the passage is typed: ${esc((r.typed || {}).why || "")}${(r.typed || {}).where_the_wire_goes ? ` When the record lands it arrives at ${esc(r.typed.where_the_wire_goes)}, and this passage is replaced by the book.` : ""}`}${
        r.typed_rows_why ? ` The mark itself is typed, and the page says so on the word it is typed on: ${esc(r.typed_rows_why)}.` : ""}</p>
      ${(r.kinds || []).map((k) => `<p class="rd-kindline"><span class="rd-kv">${esc(k.kind.toLowerCase())}</span><span class="rd-kdrawn">${esc(k.drawn)}</span><span class="rd-kn">${esc(k.sites)} sites in ${esc(k.books)} books</span></p>
      <p class="rd-kat">${(k.at || []).map((a) => `<a href="/${esc(a.book)}/?at=${encodeURIComponent(a.label)}">${esc(a.book)} ${esc(a.label)}</a>${a.note ? ` <span class="rd-note">\u2014 ${esc(a.note)}</span>` : ""}`).join("<br>")}</p>`).join("\n      ")}
      ${r.may_not_be_hidden ? `<p class="rd-hide">${esc(r.may_not_be_hidden)}</p>` : ""}
      ${(r.kinds || []).length
        ? ""
        : `<p class="rd-open"><a href="/demonstrations/${esc(r.id)}/">open the passage and press ${esc(r.press || "a word")}</a></p>`}
    </article>`;
  };
  // THE COLOR CHANNELS LEAVE THE DEMONSTRATIONS PAGE. The owner approved the
// palette and it is in use, so it is no longer a design awaiting a decision
// and has no business on a page whose job is to put undecided designs in
// front of him. It keeps a page of its own at /palette/, because the record
// still has to be printed somewhere a reader can check it against the page,
// and check-page-agrees-with-its-record-v1 reads it there now.
const ccArticle = CC ? `  <article class="rd" data-id="color-channels">
      <p class="rd-head"><span class="rd-n">\u00b7</span><span class="rd-kind">the color channels</span><span class="rd-letter">${esc(CC.channels.rule)}</span><span class="rd-tier rd-carried">ruled</span></p>
      <p class="rd-law">${esc(CC.who_decided_what.the_ledger)}</p>
      <p class="rd-plain">${esc(CC.who_decided_what.the_owner)}</p>
      ${Object.entries(CC.channels).filter(([k]) => k !== "rule").map(([ch, d]) => `<p class="rd-kindline"><span class="cc-sw" style="background:var(${CC_TOKEN[ch] || "--ink"})"></span><span class="rd-kv">${esc(d.material)}</span><span class="rd-kdrawn">${esc(d.reads_as || (d.final ? "a final color" : "in process, never where a reader's eye comes to rest"))}</span><span class="rd-kn">${esc(CC_TOKEN[ch] || "")}</span></p>
      <p class="rd-kat">${esc(CC_WEARS[ch] || d.carries)}</p>`).join("\n      ")}
      <p class="rd-plain">${esc(CC.faces.rule)}</p>
      <p class="rd-hide">${esc(CC.basis)} \u00b7 decided ${esc(CC.decided_on)} \u00b7 supersedes ${esc(CC.supersedes)}. ${esc(CC.who_decided_what.this_page)} The swatches above are painted with the page's own tokens, so they cannot drift from what a reader is shown \u2014 if the record and the stylesheet ever disagree, these squares show the stylesheet.</p>
    </article>` : "";
// A DEMONSTRATION THE OWNER HAS APPROVED FOLDS AWAY. The page is an approval
// queue: what is decided collapses to one line with its date, so what is
// still open is what stands open. `approved` is a date on the rule's record.
const fold = (r, html) => r.approved
  ? `    <details class="rd-fold"><summary style="cursor:pointer;color:var(--muted);font-size:.85rem;padding:.35rem 0">${esc(r.n)} \u00b7 ${esc(r.name_en)} \u00b7 approved ${esc(r.approved)}</summary>\n${html}\n    </details>`
  : html;
const idx = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The rules of the frame \u00b7 ${SITE_NAME}</title>
<link rel="canonical" href="/demonstrations/">
<meta name="robots" content="noindex">
<style>${DOOR_CSS}${STAMP_CSS}</style>
</head><body><main>
  <p class="poc-back"><a href="/">${SITE_NAME}</a></p>
  <h1>The rules of the frame</h1>
  <p class="sub">${esc(RD.what)}</p>
  <p class="pc-law">${esc(RD.the_law_every_card_obeys)}</p>
${RD.rules.map((r) => fold(r, rulePage(r))).join("\n")}

  <footer>${esc(RD.the_fence)} Recorded in data/rule-demonstrations-v1.json; the passages are built into zones by tools/build-demonstrations-v1.mjs and opened by the reader itself, so what answers a press here is the card that answers on every book.</footer>
</main></body></html>`;
  // Its own directory, made here rather than assumed: every other page in
  // this builder makes the folder it writes into, and this one relied on a
  // previous build having left one behind. That held until the first build
  // into a clean tree, which is exactly the build that has to work.
  if (DEMO_PAGES_PUBLISH) {
    mkdirSync(join(OUT, "demonstrations"), { recursive: true });
    // NOT IN THE SITEMAP (30 November 2026): the passages are read by the older card's lines, matched by spelling,
    // which are tabled, and a page the sitemap lists shows nothing tabled at rest; the pages still answer
    writeFileSync(join(OUT, "demonstrations", "index.html"), idx);
  }
  if (ccArticle) {
    // its own title, for what it shows (30 November 2026: it wore the demonstrations' «The rules of the frame»)
    const head = idx.split("<body>")[0].replace(/<title>[^<]*<\/title>/u, () => `<title>The Color Channels \u00b7 ${SITE_NAME}</title>`);
    const pal = `${head}<body><main>
  <p class="poc-back"><a href="/">${SITE_NAME}</a></p>
  <h1>The color channels</h1>
  <p class="sub">Approved and in use. This page prints the record so it can be checked against what the page paints; it is not a design awaiting a decision.</p>
${ccArticle}
</main></body></html>`;
    mkdirSync(join(OUT, "palette"), { recursive: true });
    // not listed: its canonical is /demonstrations/, and a sitemap lists the
    // addresses a crawler should keep, not their alternates (Search Console,
    // 2026-10-08: "Alternate page with proper canonical tag")
    writeFileSync(join(OUT, "palette", "index.html"), pal);
  }
  let rdPages = 0;
  for (const r of DEMO_PAGES_PUBLISH ? RD.rules : []) {
    const slug = `fixture-rule-${r.id}`;
    if (!existsSync(join(ZONES, `${slug}.bin`))) continue;
    mkdirSync(join(OUT, "demonstrations", r.id), { recursive: true });
    writeFileSync(join(OUT, "demonstrations", r.id, "index.html"),
      readerPage({ slug, canonical: `/demonstrations/${r.id}`, demonstration: r.plainly, unlisted: true, title: r.title_en ? `${r.title_en} \u00b7 ${SITE_NAME}` : "" }));
    rdPages += 1;
  }
  console.log(`  demonstrations: 1 index + ${rdPages} rule page(s) of ${RD.rules.length}`);
}

// THE SWITCHES PAGE IS NOT THIS BUILD'S ANY MORE. It was, and the page it
// wrote described "The order switch" — singular — from DEF_POSITIONS, a typed
// list. Eight more switches were built and the page never learned of one of
// them, because a typed copy of what the reader says goes stale the day after
// it is typed. tools/build-toggle-design-v1.mjs replaces it: it parses the
// rail's own TOGGLES out of zone.html and photographs the live reader, so it
// cannot fall behind, and it draws this lane's proposed wording beside what
// the rail says today so the language can be ruled on rather than described.
//
// Emitting the old bench here would overwrite that page on the next publish,
// because deploy-root is copied over the site. So it is not emitted, and the
// bench's own prose survives as DEF_POSITIONS above, which the order switch
// still reads for each position's provenance.
console.log(`  toggles: /toggles/ is built by tools/build-toggle-design-v1.mjs and is not emitted here`);

writeFileSync(join(OUT, "README.md"), readme);
writeFileSync(join(OUT, "front-door-counts-receipt-v1.json"), countReceiptJson);
// One page, used at a withheld work's own address and at any historical address
// that pointed to it. A withdrawal does not release a published address; it
// changes what the address has to say. The build after the work returns writes
// the ordinary stub over this one, because both are derived from the zones on
// disk and neither is typed into a list.
// The reason a work is held is a fact in the record, so the page prints the
// record's sentence rather than one typed here. A page that says the same
// thing about every held work is a page that stops being read.
// A withholding carries its own provenance onto the page, the same as every
// other claim here. A sentence this lane wrote and a status a ledger issued
// are different kinds of thing, and a reader is entitled to know which one is
// keeping a book from them.
const heldFrom = (b) => {
  if (!b || b.serve_state !== "WITHHELD") return "";
  if (b.withheld_basis === "SEALED_HOLD_LEDGER") return `Held by the record: ${b.withheld_from}`;
  return `Held by this lane, not yet by a record: ${b.withheld_from}`;
};
// One shell for every page that holds an address: its title, what its head carries besides, and what it says, with
// the one way home under it. A withheld work's page is written by it byte for byte as it was written before the
// owner's hold of 29 November 2026 gave the shell a second page.
const heldShell = (title, head, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · ${SITE_NAME}</title>
<link rel="canonical" href="/">
${head}<script>
// One face since 2026-09-10, so there is nothing to decide and nothing to
// remember. A device's own dark preference is answered by color-scheme in the
// stylesheet, not by a second palette. Anything a device kept from the
// two-faced version is let go of once, so no reader holds a preference for a
// face that no longer exists.
(() => {
  try { localStorage.removeItem("scheme"); } catch { /* a device that remembers nothing still reads */ }
})();
</script>
<style>:root{color-scheme:light}
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:${SMALL_PAGE.paper};
  color:${SMALL_PAGE.dim};font:16px/1.6 Georgia,serif;padding:2rem;text-align:center}
  a{color:${SMALL_PAGE.dim}} p{max-width:34rem} .prov{font-size:.82em;color:${SMALL_PAGE.dim}}</style>
</head>
<body><p>${body}<a href="/">${SITE_NAME}</a></p>
</body>
</html>
`;
const heldPage = (reason = "", from = "") => heldShell("Withheld", "", `This address is kept, and the work behind it is not being served.<br><br>
${reason ? esc(reason) + "<br><br>" : ""}Nothing is shown in the meantime, and the
address returns here when the holding ends.<br><br>
${from ? `<span class="prov">${esc(from)}</span><br><br>` : ""}`);
// THE HELD PAGE (the owner, 29 November 2026: «throw it in /toggles/ take it off our live page entirely»). At every
// address a work the owner holds off the site was served at, two sentences: the record's note, and where the work is
// listed on /toggles/. Nothing of its text, its readings or its cards, and no reader: no engine, no zone asked for.
// Its head names the work it holds and the status, as a reader page's does, so a check can tell the two apart, and
// asks not to be indexed: the sitemap lists no held address, as it lists no withheld one.
const ownerHeldPage = (slug) => {
  const s = statusOf(slug);
  return heldShell("Held",
    `<meta name="robots" content="noindex">\n<meta name="reader-held" content="${esc(slug)}">\n<meta name="reader-status" content="${esc(s.status)}">\n<meta name="reader-status-note" content="${esc(s.note)}">\n`,
    `${esc(s.note)}<br><br>\nIt is listed on <a href="${esc(TOGGLES_ENTRY(slug))}">/toggles/</a>, with everything else the site has set aside.<br><br>\n`);
};
for (const b of withheldBooks) {
  mkdirSync(join(OUT, b.slug), { recursive: true });
  writeFileSync(join(OUT, b.slug, "index.html"), heldPage(b.withheld_reason, heldFrom(b)));
}
// THE CHAPTER PAGES (chapter-page-rule-v3). A search for "Amos 3:7" cannot
// land on a reader that is one address per book with the text arriving
// sealed: the crawler sees one page called Amos, if its render finishes,
// and nothing called Amos 3:7. So every stamped book — the count stamp is
// what marks a served book, 39 on this shelf — answers at an address per
// chapter, and THAT ADDRESS IS THE READER: the same page as the book's own,
// told in its head which chapter it opens at, titled for the chapter, and
// carrying under its text slot a porch — every verse a heading, under each
// the lines the reader draws under its words as it first opens, each
// credited to its source and license — in plain text a crawler reads before
// any script runs. The engine hides the porch once the text is drawn,
// because the same lines then stand under the words; on a page the book never reaches
// (no script, a refused bin) the porch stays and still says what the
// chapter reads. Its verse headings are anchors the engine lands on
// (#v3-7). No page carries a character of the Hebrew: the ink lives only in
// the sealed bin, as on every work page, and that is asserted here as it is
// there. The first cut of this rule (v1) wrote a separate plain page per
// chapter with a link into the reader; the owner, 2026-09-28: "its not our
// book page anymore" — so the porch moved into the book page itself.
//
// V3 (12 November 2026): THE LIST IS THE READER'S OWN LINES. Under v2 the
// list was built here from the zone's baked table, oldest witness first,
// which was also what the reader drew until 6 November. That day the
// reader's resting line became the reading of the place's own source, then
// the pointing's leader, and the list went on printing the table: God was
// "judges" in the list and "God" on the line above it, and the list is the
// part a search engine reads. An outside reader set the two side by side on
// 12 November. The list is now a recording: tools/bake-resting-lines-v1.mjs
// opens the reader as a first visit does, reads the lines it drew and keeps
// them beside the zones (data/resting-lines/), and this door prints that
// record line by line. It refuses a record that names another page, or a
// file that has moved since the lines were read, so a list that is not the
// line cannot be built (resting-lines-rule-v1, tools/resting-lines-v1.mjs).
const CHAPTER_PAGE_RULE = "chapter-page-rule-v3-the-chapters-address-is-the-reader-opened-at-the-chapter-and-the-lines-it-draws-stand-under-it-in-plain-text-credited-and-no-ink";
const CHAPTER_PAGES = [];          // { slug, ch, page } — written after the book pages, listed after them
const CHAPTER_LISTS = new Map();   // slug → [ch, ...] for the book page's own porch
const CHAPTER_EN = new Map();      // slug → the name the chapter pages print
const chapterReceipt = { rule: CHAPTER_PAGE_RULE,
  emitted_by: "tools/build-front-door-v1.mjs", letter: "Y",
  what: "an address per chapter of every stamped book that serves the reader itself, opened at the chapter (meta reader-at), titled for the chapter, with a porch under the text slot: every verse a heading, the lines the reader draws under its words as it first opens (read off the page and kept in data/resting-lines/) credited by source, hidden by the engine once the text is drawn; the book's own page carries a porch listing its chapters; no character of the Hebrew",
  books: {} };
{
  const stamped = [...ZONE_INFO.values()].filter((zi) => zi.stamp);
  // the page this door is built from, and each file a record names, fingerprinted once for every book
  const PAGE_SHA = sha256Of(arg("reader", "zone.html"));
  const FILE_SHA = new Map();
  const cardName = CARD_NAME;
  let versesOn = 0;
  for (const zi of stamped) {
    const bytes = readFileSync(join(ZONES, `${zi.slug}.bin`));
    const z = JSON.parse(gunzipSync(bytes).toString("utf8"));
    const en = z.work || zi.workEn || zi.slug;
    if (HEBREW.test(en)) continue;
    // THE LINES THE READER DREW, AND ONLY IF THEY ARE THIS TREE'S. The record
    // names the page it was read off and every file that page asked for; a
    // record of another page, or over a file that has since moved, is a
    // recording of something else and is not printed.
    const lines = readRecord(recordPath(".", zi.slug));
    const stale = whyNotOfThisTree(".", lines, FILE_SHA);
    if (lines && lines.read_off && lines.read_off.files && lines.read_off.files["zone.html"] !== PAGE_SHA) stale.push("it was read off another zone.html than the one this door is built from");
    if (!stale.length && lines.sections.length !== (z.sections || []).length) stale.push(`it holds ${lines.sections.length} sections and the zone ${(z.sections || []).length}`);
    if (stale.length) throw new Error(`${zi.slug}: the resting lines kept for it are not the lines this tree draws (${stale.slice(0, 3).join("; ")}${stale.length > 3 ? `; and ${stale.length - 3} more` : ""}). Read them again with tools/bake-resting-lines-v1.mjs — refusing output`);
    // chapters in the order the sections come; a label with no colon is
    // its own chapter (one section on the page)
    const chapters = new Map();
    (z.sections || []).forEach((sec, at) => {
      const label = String(sec.label || "");
      if (!label) return;
      if (lines.sections[at][0] !== label) throw new Error(`${zi.slug}: the resting lines call section ${at} "${lines.sections[at][0]}" and the zone "${label}" — refusing output`);
      const ch = label.includes(":") ? label.split(":")[0] : label;
      if (!chapters.has(ch)) chapters.set(ch, []);
      chapters.get(ch).push({ sec, at });
    });
    const chs = [...chapters.keys()];
    CHAPTER_LISTS.set(zi.slug, chs); CHAPTER_EN.set(zi.slug, en);
    const tally = { work: en, chapters: chs.length, verses: 0, readings: 0, readings_quoting_hebrew_held: 0 };
    chs.forEach((ch, ci) => {
      const secs = chapters.get(ch);
      // the sources of this chapter, numbered in order of first appearance:
      // each reading carries its number, the legend at the foot names the
      // source and its license once. A reading that itself quotes Hebrew
      // letters (Strong's Aramaic "corresponding to …", 260 across the
      // shelf) is not printed here — the page carries no ink — and says so.
      const sources = new Map();
      const numOf = (who, lic) => { if (!sources.has(who)) sources.set(who, { n: sources.size + 1, lic }); return sources.get(who).n; };
      let quotesHebrew = 0;
      const verses = secs.map(({ sec, at }) => {
        const label = String(sec.label);
        const parts = [];
        // one entry for each line the reader drew: under a word, or once over
        // the words one card joins; the text is the line's own, as drawn
        const credit = creditedIn(lines, at);
        lines.sections[at][1].forEach(([, , text], j) => {
          const who = credit[j];
          if (HEBREW.test(String(text)) || who.some((w) => HEBREW.test(w.label))) { quotesHebrew += 1; parts.push(`<i>a reading that quotes Hebrew letters, in the reader</i>`); return; }
          // A WORD WITH NO READING PRINTS NOTHING (30 November 2026): its line is only the gap the reader leaves
          // for a source's sign, and a gap here was a bare footnote number (6,584 of them)
          if (isGap(text)) return;
          // each source by the card's own name (ONE NAME ON EVERY SURFACE), not the catalog's label
          const sup = who.length ? `<sup>${who.map((w) => numOf(cardName(w.label), w.license)).join(",")}</sup>` : "";
          parts.push(`<span>${esc(text)}${sup}</span>`);
        });
        if (parts.length) versesOn += 1;
        tally.verses += 1; tally.readings += parts.filter((x) => x.startsWith("<span>")).length;
        const id = `v${label.replace(/[^0-9a-z]+/gi, "-")}`;
        return `  <article class="pv"><h3 id="${id}">${esc(en)} ${esc(label)}</h3>
  <p class="r">${parts.length ? parts.join(" · ") : "<i>no reading on the shelf for the words of this verse</i>"}</p></article>`;
      });
      const prev = ci > 0 ? `<a href="/${zi.slug}/${chs[ci - 1]}/" rel="prev">${esc(en)} ${esc(chs[ci - 1])}</a>` : "";
      const next = ci + 1 < chs.length ? `<a href="/${zi.slug}/${chs[ci + 1]}/" rel="next">${esc(en)} ${esc(chs[ci + 1])}</a>` : "";
      const srcList = [...sources.entries()].map(([who, s]) => `<li value="${s.n}">${esc(who)}${s.lic ? ` · ${esc(s.lic)}` : ""}</li>`).join("\n    ");
      const quotesNote = quotesHebrew ? ` ${quotesHebrew} reading${quotesHebrew === 1 ? "" : "s"} of this chapter quote${quotesHebrew === 1 ? "s" : ""} Hebrew letters and print${quotesHebrew === 1 ? "s" : ""} only under the words.` : "";
      const porch = `<section id="porch" lang="en" dir="ltr">
  <h2>${esc(en)} ${esc(ch)}</h2>
  <p class="porch-sub">Hebrew, word by word: press any word to see its readings. Under each verse, the English the reader shows first, each reading numbered to its source at the foot.</p>
${verses.join("\n")}
  <nav class="porch-nav">${prev}<a href="/${zi.slug}/">${esc(en)}, from the beginning</a>${next}</nav>
  <footer>Sources, by the number beside each reading:
    <ol>
    ${srcList || "<li>no source</li>"}
    </ol>
    Each carried reading keeps its own license. A reading is printed here as the reader prints it: its "/" pieces joined by " + ", a closing period dropped, and a piece that is only a source's own sign left as a gap. Those are our changes, not the source's, and the record on each word's own card carries the source's bytes whole.${quotesNote} Noncommercial: nothing sold, no advertising, no payment taken. What this page adds of its own is <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="license">CC0 1.0</a>; where it adapts a share-alike reading, the adaptation stays under that reading's license. The Hebrew text is shown only in the reader.</footer>
</section>`;
      const page = readerPage({ slug: zi.slug, en, canonical: `/${zi.slug}/${ch}`, at: ch,
        title: `${en} ${ch} · Hebrew, word by word · ${SITE_NAME}`,
        description: `${en} ${ch} in Hebrew, word by word: the reader open at the chapter, and the English reading the reader draws under every word of every verse, each credited to the source that gives it and to its license.`,
        porch });
      if (HEBREW.test(page)) throw new Error(`${zi.slug} ${ch}: the chapter page printed a character of the text — refusing output`);
      CHAPTER_PAGES.push({ slug: zi.slug, ch, page });
      tally.readings_quoting_hebrew_held += quotesHebrew;
    });
    tally.lines_read_off_the_page = { record: `data/resting-lines/${zi.slug}.json.gz`, sha256: sha256Of(recordPath(".", zi.slug)), lines: lines.counts.lines };
    chapterReceipt.books[zi.slug] = tally;
  }
  console.log(`  chapter pages: ${n(CHAPTER_PAGES.length)} across ${stamped.length} stamped books · ${n(versesOn)} verses with a reading`);
}
// the book's own page carries the porch that names its chapters, so a
// crawler reading the book's address finds every chapter's from it; the
// engine hides it once the text is drawn, as it hides the chapter porch
const bookPorch = (slug) => {
  const chs = CHAPTER_LISTS.get(slug), en = CHAPTER_EN.get(slug);
  if (!chs || !chs.length || !en) return "";
  return `<section id="porch" lang="en" dir="ltr">
  <h2>${esc(en)}, by chapter</h2>
  <p class="porch-sub">Each chapter has an address of its own: this reader, open at the chapter, with every verse's readings in plain text beneath the words.</p>
  <nav class="porch-chs">${chs.map((ch) => `<a href="/${slug}/${ch}/" aria-label="${esc(en)} ${esc(ch)}">${esc(ch)}</a>`).join("")}</nav>
</section>`;
};
for (const b of books) {
  mkdirSync(join(OUT, b.slug), { recursive: true });
  const r = readerPage({ ...b, porch: bookPorch(b.slug) });
  // The reader supplies no character of the text; a work page is the reader.
  if (HEBREW.test(r)) throw new Error(`${b.slug}: the work page printed a character of the text — refusing output`);
  writeFileSync(join(OUT, b.slug, "index.html"), r);
}
// Every zone on the shelf answers at its own address — the fleet's works
// included. The page is the reader, stamped with the bin's own name; the
// only Hebrew such a page may carry is that name, which is the recorded id
// (a record, the same standing as the atlas rows' ids) — so the base reader
// is asserted Hebrew-free once, and the emitted page is asserted to carry
// no Hebrew beyond the id's own occurrences.
if (HEBREW.test(ZONE_HTML)) throw new Error("zone.html itself carries Hebrew — refusing to emit any work page");
{
  const covered = new Set([...books.map((b) => b.slug), ...withheldBooks.map((b) => b.slug)]);
  let fleetPages = 0;
  for (const f of shelfZoneFiles()) {
    const slug = f.replace(/\.bin$/, "");
    if (covered.has(slug)) continue;
    // the work's English name titles the page where the zone carries one
    // without a character of the text in it; a name the page could not
    // stand behind leaves the reader's own title in place
    const zi = ZONE_INFO.get(slug);
    const en = zi && zi.workEn && zi.workEn !== slug && !HEBREW.test(zi.workEn) ? zi.workEn : undefined;
    // a stamped book's page carries the porch naming its chapters, the
    // same as a plan book's (chapter-page-rule-v3)
    const page = readerPage({ slug, en, porch: bookPorch(slug) });
    const stripped = page.split(slug).join("");
    if (HEBREW.test(stripped)) throw new Error(`${slug}: the work page carries Hebrew beyond the recorded id — refusing output`);
    mkdirSync(join(OUT, slug), { recursive: true });
    writeFileSync(join(OUT, slug, "index.html"), page);
    fleetPages += 1;
  }
  console.log(`  ${n(fleetPages)} fleet work addresses emitted beside the ${books.length} book page${books.length === 1 ? "" : "s"}`);
}
for (const { slug, ch, page } of CHAPTER_PAGES) {
  mkdirSync(join(OUT, slug, ch), { recursive: true });
  writeFileSync(join(OUT, slug, ch, "index.html"), page);
  listed(`/${slug}/${ch}/`);
}
// EVERY ADDRESS A HELD WORK WAS SERVED AT ANSWERS WITH THE HELD PAGE (29 November 2026). A hold does not release a
// published address any more than a withdrawal does: the work's own address and each chapter address it had are
// written again with the held page, and none is listed in the sitemap. The chapters are the ones its zone names,
// where its bin stands on this disk (a held bin is kept off the published tree, so a checkout has none), and every
// address the site has published under the work's own, read off the site's tree: the build that took the reader off
// an address writes the held page there, and every build after it keeps doing so. Nothing here is typed.
{
  const SITE_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
  const plainSegment = (x) => /^[A-Za-z0-9][A-Za-z0-9._-]*$/u.test(x) && !x.includes("..");
  chapterReceipt.held_by_the_owner = {};
  for (const slug of HELD_WORKS) {
    const at = new Set();
    const bin = join(ZONES, `${slug}.bin`);
    if (existsSync(bin)) for (const sec of (read(bin).sections || [])) {
      const label = String(sec.label || "");
      if (label) at.add(label.includes(":") ? label.split(":")[0] : label);
    }
    const published = join(SITE_ROOT, slug);
    if (existsSync(published)) for (const e of readdirSync(published, { withFileTypes: true }))
      if (e.isDirectory() && existsSync(join(published, e.name, "index.html"))) at.add(e.name);
    const chapters = [...at].filter(plainSegment).sort(byCodePoint);
    const page = ownerHeldPage(slug);
    if (HEBREW.test(page)) throw new Error(`${slug}: the held page printed a character of the text — refusing output`);
    mkdirSync(join(OUT, slug), { recursive: true });
    writeFileSync(join(OUT, slug, "index.html"), page);
    for (const ch of chapters) {
      mkdirSync(join(OUT, slug, ch), { recursive: true });
      writeFileSync(join(OUT, slug, ch, "index.html"), page);
    }
    chapterReceipt.held_by_the_owner[slug] = {
      work_id: statusOf(slug).work_id,
      addresses: 1 + chapters.length,
      what: "held off the site by the owner (data/work-status-v1.json): its own address and every chapter address it had (the chapters its zone names where its bin stands on the builder's disk, and every address the site published under its own) answer with the held page, the record's note and its entry on /toggles/, and nothing of its text, readings or cards; no chapter page, and none of them in the sitemap",
    };
    console.log(`  ${slug}: held by the owner · the held page at ${n(1 + chapters.length)} address${chapters.length ? "es" : ""}, none in the sitemap`);
  }
  if (!HELD_WORKS.length) delete chapterReceipt.held_by_the_owner;
}
writeFileSync(join(OUT, "chapter-pages-receipt-v1.json"), JSON.stringify(chapterReceipt, null, 1));
// THE SITEMAP AND THE ROBOTS FILE: every address written above, whole, in
// the order it was written; and a robots file that allows every crawler and
// names the sitemap. Withheld addresses are not listed — they answer, but
// there is nothing at them to index. Only when the site has an address of
// its own: a sitemap of relative paths is not one.
if (ORIGIN) {
  const urls = [...new Set(SITEMAP)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`
    + urls.map((u) => `  <url><loc>${esc(ORIGIN + u)}</loc></url>`).join("\n") + `\n</urlset>\n`;
  writeFileSync(join(OUT, "sitemap.xml"), xml);
  writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);
  console.log(`  sitemap.xml: ${n(urls.length)} addresses · robots.txt allows every crawler`);
}

// ---- reference groups: the owner's naming ruling, 2026-08-30 --------------
// A traditional book the chain records in pieces may be referred to — whole,
// or by any piece — under its traditional name. The ruling and each group
// are typed in the open in data/reference-groups-v1.json (a reference
// record, not a text record); this page is derived from that record and
// from the shelf's own state, and carries no words of any text.
const REF_GROUPS_PATH = arg("reference-groups", "data/reference-groups-v1.json");
{
  const RG = recordAt(REF_GROUPS_PATH, "the reference groups");
  for (const g of RG.groups || []) {
    // A gathering page presents several works at once, and works do not
    // share a license because a name gathers them. Each member carries its
    // own, read from its own zone's receipts — the same answer the door's
    // cards give. A member that does not serve presents no text and so owes
    // no license; it says what it awaits instead.
    const rows = g.members.map((id) => {
      const addr = addressOf(id);
      const zi = ZONE_INFO.get(addr);
      if (!zi) return `<p>${esc(plainId(id))} \u2014 not yet served; its card in <a href="/census/">the census</a> says what it awaits.</p>`;
      const lic = (zi.postures || []).map((x) =>
        `<span class="lic" title="${esc(x.full)}">${esc(x.name)}</span>`).join("");
      return `<p><a href="/${addr}">${esc(plainId(id))}</a> \u2014 serving; every word opens its own record.${lic
        ? ` <span class="lics">under ${lic}</span>` : ""}</p>`;
    }).join("\n");
    // The group's own English name is typed in the reference record, and a
    // typed English name waits on a source on record exactly like every
    // other name on this site. The ruling honors the TRADITIONAL name; the
    // English standing here until an attested one arrives is this record's,
    // and says so rather than borrowing the ruling's authority.
    const nameNote = `<p class="prov">This English name is typed in the reference record under the ruling below, and stands only until a source on record uses one \u2014 the same wait every other name on this site is under. The ruling honors the traditional name; the English here is this record\u2019s own.</p>`;
    const page = `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(g.name_en)} \u00b7 ${SITE_NAME}</title>
<style>:root{color-scheme:light}
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:${SMALL_PAGE.paper};
  color:${SMALL_PAGE.ink};font:16px/1.6 Georgia,serif;padding:2rem}
  a{color:${SMALL_PAGE.dim}} main{max-width:36rem} h1{font-size:1.3rem;letter-spacing:.08em;font-variant:small-caps;color:${SMALL_PAGE.ink}}
  .prov{font-size:.82em;color:${SMALL_PAGE.dim}}
  .lics{font-size:.82em;color:${SMALL_PAGE.dim}}
  .lic{display:inline-block;margin-left:.35em;padding:0 .4em;border:1px solid ${SMALL_PAGE.bronze};
    border-radius:.6em;font-size:.92em;white-space:nowrap}</style>
</head>
<body><main><h1>${esc(g.name_en)}</h1>
${nameNote}
<p>${esc(g.note)}</p>
${rows}
<p class="prov">${esc(RG.ruling)} \u2014 ruled by ${esc(RG.ruled_by)}.</p>
<p><a href="/">${SITE_NAME}</a></p>
</main></body></html>\n`;
    mkdirSync(join(OUT, g.slug), { recursive: true });
    writeFileSync(join(OUT, g.slug, "index.html"), page);
  }
}

// A published address is a promise. Where a work has been republished under
// the address rule, the old address keeps answering — as a plain redirect to
// where the work now lives — driven by the recorded events in
// data/address-history-v1.json, never by a list typed here.
const HISTORY = arg("history", "data/address-history-v1.json");
const SEALED_WORKS = new Set(zonesSealed(ZONES));
{
  const hist = recordAt(HISTORY, "the recorded moves of an address");
  for (const row of hist.republished || []) {
    // the plan's tier can be empty now; a redirect's target is the work at
    // its derived address, wherever it stands: served from the shelf (a zone
    // the gate serves, in ZONE_INFO), or held off the door with its seal
    // kept. A row whose target the shelf's records do not know at all is a
    // redirect to nowhere and stops the build.
    const derived = addressOf(row.to_work_id);
    const target = slugOfWork.get(row.to_work_id)
      || (ZONE_INFO.has(derived) || SEALED_WORKS.has(derived) ? derived : null);
    if (!target) throw new Error(`address history points at ${row.to_work_id}, which nothing publishes — refusing a redirect to nowhere`);
    // SERVED IS SERVED, WHICHEVER TIER SERVES IT. Until 10 November 2026 this
    // looked for the target in the plan's tier alone, which has been empty
    // since the fleet shelf took over: a work served from the shelf was not
    // found, and its old address said "the work behind it is not being
    // served" over a book a reader could open one address away.
    const b = books.find((x) => x.slug === target)
      || (ZONE_INFO.has(target) ? { slug: target, disp: ZONE_INFO.get(target).workEn } : null);
    mkdirSync(join(OUT, row.from), { recursive: true });
    // A published address is a promise, and a withdrawal does not release it.
    // When the work an address points at is not currently served, the address
    // still answers — and says so, rather than forwarding a reader into a
    // reader with nothing in it. It stops saying so on the build after the
    // work comes back, because this is derived from the zones on disk and
    // never from a list typed here.
    if (!b) {
      const held = BOOKS.find((x) => x.slug === target);
      writeFileSync(join(OUT, row.from, "index.html"), heldPage(held ? held.withheld_reason : "", heldFrom(held)));
      continue;
    }
    const moved = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(b.disp)} · ${SITE_NAME}</title>
<link rel="canonical" href="/${target}">
<!-- This address was published on this site and later republished at
     /${target}, when its address was rederived from the work id by the
     address rule (${esc(row.on)}). A reader who kept this address still
     arrives; the bar is rewritten to where the work lives now. -->
<script>var q=location.search.replace(/^[?]/,"");location.replace("/${target}"+(q?"?"+q:""));</script>
<meta http-equiv="refresh" content="0; url=/${target}">
<script>
// One face since 2026-09-10, so there is nothing to decide and nothing to
// remember. A device's own dark preference is answered by color-scheme in the
// stylesheet, not by a second palette. Anything a device kept from the
// two-faced version is let go of once, so no reader holds a preference for a
// face that no longer exists.
(() => {
  try { localStorage.removeItem("scheme"); } catch { /* a device that remembers nothing still reads */ }
})();
</script>
<style>:root{color-scheme:light}
  body{margin:0;min-height:100vh;display:grid;place-items:center;background:${SMALL_PAGE.paper};
  color:${SMALL_PAGE.dim};font:16px Georgia,serif} a{color:${SMALL_PAGE.dim}}</style>
</head>
<body><p>${esc(b.disp)} now lives at <a href="/${target}">/${target}</a></p>
</body>
</html>
`;
    if (HEBREW.test(moved)) throw new Error(`${row.from}: the redirect page printed a character of the text — refusing output`);
    writeFileSync(join(OUT, row.from, "index.html"), moved);
  }
}

console.log(`${OUT}/index.html + README.md · ${books.length} books · ${n(totalUnits)} commentary units`);
for (const b of books)
  console.log(`  ${b.slug.padEnd(9)} ${n(b.sections)} sections · ${n(b.words)} rendered COMPspan records` +
    (b.units ? ` · ${n(b.units)} commentary from ${b.works} work${b.works === 1 ? "" : "s"} · ${whereLine(b)}` : " · no commentary"));
