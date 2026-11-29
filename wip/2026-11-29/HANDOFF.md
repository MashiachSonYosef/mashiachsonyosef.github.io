# Handoff: the page lane (Elijah), 29 November 2026

This replaces `wip/2026-11-28/HANDOFF.md` on where the site stands. Its sections «How the new card is built» and «How a ship runs» still hold. Read `HOW-WE-WORK.md` first.

## Where the site stands

- **Ship 24 is live:** main a272878127, gh-pages 4f4e30bdf3, Pages run 1394, live check 92. Its plan and record: `wip/2026-11-29/ship-24/SHIP-24-PLAN.md`. Its suite triage: `ship-24/suite-triage.tsv`.
- **The line under every word is STEP's own row at its place**, except 27 listed words, each with its cause (`reader/data/place-answers-v1/lines-known-to-differ.tsv`).
  - `tools/apply-place-lines-v1.mjs` lays STEP's row in the round's zones step, from `data/place-answers-v1/place-lines-v1.tsv`.
  - STEP's six undivided words across two of ours (each joined by a maqaf) are one cell (`pu`).
- **The site serves the thirty-nine books word by word.** The rest is tabled, listed with reasons in `reader/data/tabled-v1.json` and drawn first on /toggles/. No link leads to /toggles/.
  - Tabled are: readings matched by spelling, a word's pieces served apart, the letter-matched spans, the concordance, word senses, and the other sources' lines.
  - The Tikkunei Zohar has no row on the home page and stands at its address. The other works and dictionaries are listed as text.
- **A word's card stands on the whole word.** The frame round each piece is STEP's own division of its reading.
- **The chain books follow the card at rest** (the place card).

## Testing a tabled switch

`ship-24/variant.py` pins the page to a tabled switch for a run of checks. `ship-24/after-suite.sh` runs each lane and puts the page back by its sha256. Ship 23 did the same with its meta pin. The variants are:

- `card`: the card matched by spelling;
- `pieces`: the pieces served apart;
- `live`: a choice kept on the device is read, and the tabled pills are shown;
- combinations, such as `card+pieces` and `live+card`.

A check that tests a tabled feature runs in its lane. Its law waits there with the switch.

## Known in the suite

- **Ship 23's 38 named reds stand.** check-front-door-opens-title is among them: the door's title card still opens a card matched by spelling.
- **The suite's two lanes share one server port** (8899), and a runner shutting it can stop the other lane's check («ERR_CONNECTION_REFUSED»). Rerun such checks alone. Never run `run-checks-v1` beside the lanes.

## Next, in order

1. A bare line at the 2 words no source reads (2 Samuel 7:22 word 5, Psalms 68:27 word 4). Today they show «judges» and «Yahweh», and the card already says no source gives them.
2. The door's title card read at its place, not by spelling (handoff of 28 November, item 3).
3. Joining a name's halves on the line («Zuri- + -shaddai» → «Zurishaddai»; «Beth- + -el»), one rule for the whole page.
4. Gold chapter numbers and the source's credit in bronze (/toggles/ «planned»), each its own ship.
5. Sources to bring back by rule, one at a time (BiblicalTools, the SDBH as HiperBiblia gives it, ETCBC's glosses).
6. For the corpus lane: the lexicon's own title is «Unlocked Hebrew and Aramaic Lexicon», while both lanes' files say «unfoldingWord …».
