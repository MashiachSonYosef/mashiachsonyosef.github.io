# Ship 26: where it stands (29 November 2026)

**Applied in the ship tree** (scratch s13, uncommitted, on main 9b0ca3b2d2): `divided-word.patch` (zone.html only, 36+/6−).
- A divided word's card at rest asks its whole cell of the place answers (`setAsk`, `pp.dicts`) and offers STEP's whole-word pill plus each dictionary's pills under the root's numbers. Exodus 2:23 word 2: «in the + days», «during + the + days», «days», «time», «period», «season», «life», «day», «day of Yahweh».
- A press shows only the pill's sources' cards. The helper measured the resting lines unchanged at Genesis 1 and Exodus 2; `check-place-card-one-place-v1` passes.
- **Left out on purpose:** UBS's prefix senses found by MACULA's form («in», «on», «at», «when»). The ruling names the root only.

**Still to do for ship 26:**
1. `showPlaceCards` never shows every card by default. Bring back `placeSrcOfM`, so a pill whose records carry no place pill maps to its record's source.
2. The Tikkunei Zohar: an entry in `data/tabled-v1.json`, and off the live site (its address and pages, the served zones, resting lines, search, chain); checks count 39 works.
3. No notes at the top of cards (the letters-only note, the maqaf note).
4. No kept browser choice of a lifted or tabled state is read at rest (Leviticus 1:1 word 3, «pull out»).
5. The lexicon's title «Unlocked Hebrew and Aramaic Lexicon», printed through a name map from the key `unfoldingword_uhal`; the label stays.

Then the round (lines, chain, door; zones too if the Zohar's served list changes), the comparison, the gate, the suite (rerun reds alone with the reader served on 8899), and the ship: copy `s25w/ship25.sh` to s26w with BASE 9b0ca3b2d2.

## 29 November, afternoon: items 1, 3, 4 and 5 built (see ship26-changes.md); the run launched at 13:14
- The helper's diff is `s26w/ship26.diff`.
- The run: `s26w/rebuild-and-verify.sh` runs the round's lines, chain and door, then `run-ship-26.sh` (switches, linesdiff, compare, gate, suite26rest). The old tree is `S/old`, a detached worktree at 9b0ca3b2d2, recreated after I removed it by mistake.
- Expect checks that seed kept choices in localStorage to go red. They need `&rail=all` or the live lane (`s26w/variant.py`). Triage them as owed by item 4, or teach them.
- **Item 2 (the Zohar) waits.** It is a coordinated change (gate c0-refusals, work status, door, zone store, unpublishing the pages), then a round. The owner decides first: the 296 published pages each become a "held" page pointing to /toggles/, or are deleted.
- **Owner questions:** print the new title in the export and rail chips too? Keep the other head lines (the ketiv/qere role, «looked up by its headword», the variant site)?

## The owner left three calls to the page lane («sounds good your call», 29 November). Decided, for ship 27:
1. **The Tikkunei Zohar's 296 published pages:** each becomes a held page pointing to /toggles/ (the house law; old links land somewhere that explains). Ship 27 does this with the coordinated removal (gate c0-refusals, work status, door, zone store) and the checks to teach.
2. **The lexicon's title:** «Unlocked Hebrew and Aramaic Lexicon» everywhere the page prints the name: the card, the credits, the d-slot foot, and also the export and the source chips. One name on every surface; the data label stays.
3. **The card head:** «looked up by its headword» and the variant-site line come off as commentary. The ketiv/qere buttons stay, because they are a control, not a note.

The ship-26 run, relaunched from the chain step: the chain builder's lifted state now opens on `?rail=all` (`tools/card-readings-v1.mjs`), since kept choices are read only on the rail.

## Ship 26's run, 29 November afternoon: built and checked, NOT shipped
- **Round:** exit 0 (chain and door rebuilt after the lifted-state fix). Lines: 0 of 403,507 moved. Comparison: ok (14 words).
- **Gate at rest:** only S2. 14 cards differ, each a divided word gaining its dictionaries' pills (and MACULA's whole reading); none loses a pill, and the pressed pill is the same on every one. That is the owed change.
- **Suite at rest:** 148 of 210 (ship 25: 155). 12 new reds against suite25rest.
  - Six pass when rerun alone, with the reader served on 8899: they were the lanes' port clash.
  - **Six are real**, and all test switch positions a seeded kept choice sets. Since item 4 (no kept choice read at rest), they need `&rail=all` in their page URLs, or their lane:
    - check-hebrew-is-red-v1 H2 (the pointing positions);
    - check-hud-runs-v1 H1;
    - check-hud-toggles-v1 G2;
    - check-line-reads-the-place-v1 P5 («TAHOT switched off»);
    - check-run-cards-v1 R2 («numbers»);
    - one other: the rerun logs are in `s26w/ship26/rerun-*.log`.
- **Next:**
  1. Teach those six to open their seeded states on `&rail=all` (as `tools/card-readings-v1.mjs` now does), and rerun them alone.
  2. Ship with `s26w/ship26.sh`: copy `s25w/ship25.sh` with BASE 9b0ca3b2d2, write the commit from `ship26-changes.md` and this file, and have gh-pages follow main.

## SHIPPED, 29 November: main dcd53f991c, gh-pages 11d5722657 (Pages run 1396 queued at 17:07)
- Ship 25 is confirmed live: Pages run 1395 succeeded, and live check 93 succeeded on 9b0ca3b2d2.
- The five checks that seeded kept choices were taught to open those states on `&rail=all` (hebrew-is-red H2, hud-runs, hud-toggles, line-reads-the-place P5/P6, run-cards), and each passes alone. The engine file is renamed to `engine-463492d26448.js`, and every chapter page names it. The chain books grow with the divided words' dictionary pills (Obadiah: 1,373 → 2,391 links at rest).
- To do: confirm Pages run 1396 and live check 94.
- **Next is ship 27:** the Zohar off the site as held pages; the title in the export and chips; the last head lines.

## The owner on the phone, Leviticus 1:1 word 5 (יהוה): «the also given by more sources part is too squished and we are still serving every M/D apparently concurrently regardless of which R is selected?»
Measured on the ship-26 tree: the filter works.
- «Yahweh» shows STEP's card and both BDB files' (the three sources that give it).
- «LORD» shows MACULA's and STEP's brief lexicon's.
- «YHWH» shows UBS's alone.

But each pressed pill shows its sources twice: first the record box (`.d-slot` / `renderDCard`, the record plus «ALSO GIVEN BY N MORE SOURCES», in a cramped scroll box), then the same sources' cards in the listing.

**Ship 27, the page lane's call:** on the place card, drop the separate record box. The listing's cards are the pressed pill's D, so a card reads head, line, pills, and then the pressed pill's cards, once each and unsquished. Before doing it, find every check and the export that read `.d-slot` / the d-card (the credits and «the record, whole» move to the listing's card, or stay reachable there).
