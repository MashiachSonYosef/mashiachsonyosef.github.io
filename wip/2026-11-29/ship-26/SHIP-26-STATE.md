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
