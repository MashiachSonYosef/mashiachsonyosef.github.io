# Ship 45 review, lens: the page's code
Scripts and logs: v45/review/page-work/. Line numbers: S/s45/reader/zone.html as it stood at about 20:10 UTC, 23 December. "Live" is S/s13.

## The question asked: the slow opens on the spelling card (3:1:2, 2:6:3)
**No slow open is left to fix.** The first figures (speed-sp.log: 3:1:2 cold 8,730 ms against 2,637; warm 865 against 228; 2:6:3 warm 484 against 104) did not hold.
- Cold 3:1:2 alone, 4x, four runs each, alternated: live 3,666 to 4,327 ms, s45 3,816 to 4,135 (cold.mjs).
- Warm: that script pressed the longest pill and closed before each reopening, so "warm" measured the 26,000 to 40,000 characters laid under the word. That is what the lead has since fixed (my inference from the figures below, not a separate trial).
- Warm on the tree with that fix, 4x, median of 5: 3:1:2 live 295 / s45 293; 2:6:3 live 135 / s45 189; 1:2:6 live 315 / s45 297. With the long pill pressed before each reopening (s45 only): 303, 210, 383 (fix.mjs).
- Where the remaining time goes (warm.mjs, JS profile of one open, 3:1:2): `fitBandsBare` (9457) 493 ms, of it `rowsOf` (9429) 456, called by `handOut` (9583), of it getBoundingClientRect 325; live 336 / 306 / 186. handOut reads every pill's rectangle up to four times, each after a write.
- An optional trim, tried by patching the served page: give rowsOf a limit (stop at a row starting below window.innerHeight) from handOut only, and leave handOut's pass loop when room and heights repeat. Same band and card heights at the three words; 3:1:2 303 -> 310, 2:6:3 210 -> 201, 1:2:6 383 -> 278 (one page each, so within noise but for the last). Not worth holding the ship.
- The place card, which readers get at rest, is at parity at 4x at 11 of 12 openings (speed-pl.log); 2:6:3 warm read 584 against 308 and was not repeated.

## Findings
### 1. With a source switched off, pressing a word turns its line into a dash, or into another reading
**Should fix before** (small, proved fix). Reached under ?rail=all only.
Where: textOfCell, 13795: `if (led) return led.text ? spanJoin(led.text) : "—"`. lineUnder answers "sources-bare" (no text) or its baked second reading, so the line repaintLive already read is painted over; the branch beneath, written for exactly this, is not reached.
Evidence (off4.mjs), lines read live and then pressed:
- Amos, spelling card, STEP and MACULA off, oldest first: live 3 such lines, 0 blanked; s45 32 lines, **20 blanked**. 1:1:9 reads "forasmuch as", is pressed, reads "—", while its card presses "forasmuch as".
- Ruth, the same: live 5, 0 blanked; s45 23, 4 blanked and 2 changed: 1:1:9 "person, someone, man" becomes "each".
- Amos, place card, STEP off: live 35 of 35 blanked, s45 34 of 34. So the fault is older; ship 45 brings it to the spelling card.
Fix: before `if (led)`, where sourcesOff.size, bin === zone, surface === region.k, glossEl.dataset.live === "sources" and the line is not bare, return the line's own words (glossEl without .g-lic). Tried on a patched page (off5.mjs): 0 of 32 and 0 of 34 blanked or changed, and the pressed pill is the line. readingsOfCell (13832) has the same order and should answer null there, so the line's own chip stands; I did not test that half.

### 2. A dictionary's own "/" still prints as " + " under the headword lookup, until some card is opened
**Can follow**, small. ?rail=all only. The live page prints the "+" too.
Where: wholeWordsOf reads gloss and the order columns, not words[].hg or the lattice's leads. 3,950 words of the shelf have such an hg, 40 distinct texts, all in slash2.py's count; 106 lattice leads, 28 texts.
Evidence (slash3.mjs, Amos, fh.lookup=headword, after two cards): three lines read "son: descendant + people" where STEP's lexicon writes "son: descendant/people", while words whose cards had been opened read "servant/slave" and "land: country/planet". The print depends on which cards were opened.
Fix: at load call sayWhole on each word's hg whose hm names a source that packs no pieces, and in latticeReady on each lead likewise. (The lattice half is from the data and the code, not seen on the page.)

### 3. The orders sidecar fails and the page says nothing
**Can follow.**
Where: ordersReady, ordersThen. Evidence (orders.mjs, Amos, orders.bin aborted, then 404): "witnessed here" is lit and pressed; 110 lines move, but to the order without the column (115 with the file here); no sentence I found on the page says so. After an aborted fetch the next press asks again and works; after a 404 it is not asked again in that visit.
Fix: when ordersReady answers null, say it where the row says what it did.

### 4. Changing "reads first" with a card open leaves the card's old pill pressed
**Can follow**, older than this ship. Amos 1:5:13, spelling card (seq.mjs): under masoretic the line reads "army" and the card presses "soldiers", 26th; live does the same at most orders. A card opened under the order agrees with its line. Fix: where the reader has pressed no pill on the open card, choose again from the line on redraw.

## Suspected and dropped, with what was run
- Line against pressed pill on opening: Ruth, 65 words at rest in the place card, 0 apart; Amos, 56 words under each of 13 states of the spelling card (orders, headword, three license classes, names, pointing). Apart only under the three witnessed orders, as decided. In three states 5:6:13 had no pills; with sources off live has none there either.
- The line's chip against the pill's lead source: Amos, 81 one-source lines, 1 apart (8:11:17) on both trees.
- The keys under entries: with the key files 1.5 s late they landed while the dictionary cards were hidden and no pill moved; with 150 ms a file no button moved after a press. A key landing while its entry is shown would push the button down (49 px at Genesis 1:1:1, by the key's height); not seen happening. Key files aborted: the card stands without them, the fault goes to window.__placeCard.faults only.
- Every unabridged BDB file has its key file; every sidecar of the lattice is V2, over store 3f355ab8a0d0, with no fingerprints.
- Two texts of one pill that print differently by the "/": none in the store.
- Title words (before the lead's later change): Song of Songs opens both at their places where live said "did not arrive"; Ruth says there is no card. The page scrolls 0 to 699 px on the first press.
- placeCardOf's three copies: not compared line for line by me.

## Not checked
- The lead's edits after about 20:10, and the long-pill fix beyond the timings above.
- Ship 44's reading place in a browser: only read. s45's zone.html is ship 44's page plus the diff, and no hunk touches the reading place's code.
- Exports, commentary, Hebrew-by-Hebrew panels, runs and pairs (ketiv and qere), search, place.html, license pills switch, the English reader.
- The build tools beyond reading gloss-store, line-rule, zone-orders, lattice-lib and gloss-m; project-lattice-v13 was not read.
- Books other than Genesis, Amos, Ruth and Song of Songs in the browser; screens other than 412 x 915; browsers other than Chromium.
- The sweep with many sources off was stopped, not finished.
