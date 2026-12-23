# Ship 45 review, lens: the page's code (reviewer; read only)
Status: started; diff of zone.html vs S/s13 read whole. Findings follow as confirmed.
- 19:1x: diff read whole; suspicions being tested: source strokes on lattice/license/headword/default lines, key shift, title card, pool speed
- CONFIRMED (draft): with a source off (?rail=all), pressing a word whose line is read live turns its line into "—" though its card presses that very reading. Live does it too in the place card (Amos, STEP off: 35 of 35; s45 34 of 34), but on card=spelling + STEP,MACULA off + oldest first: s13 3 live lines, 0 blanked; s45 32 live lines, 20 blanked (off4.mjs).
- CONFIRMED by data (draft): lookup headword / lattice leads: "/" of STEP's lexicon ("servant/slave") on 3,950 words' hg not in WHOLE_WORDS until a card opens.
- cause of the blanked line: zone.html textOfCell `if (led) return led.text ? ... : "—"` with led.why "sources-bare"; the live branch just under it is never reached.
- title card: works (Song of Songs 2 words open at place; Ruth says no card); page scrolls 0 -> 699 on the press.
- CONFIRMED (draft) speed, card=spelling, Genesis, 4x, median of 3 back to back: pressing the BDB pill 1:2:6 (39,969 chars) s13 126 ms, s45 1,234 ms; 2:6:3 83 -> 780; 18:16:9 119 -> 537; warm open 3:1:2 228 -> 865, 2:6:3 104 -> 484; cold open 3:1:2 2,637 -> 8,730, 2:6:3 2,566 -> 5,113 (speed-sp.log). Profiling next.
