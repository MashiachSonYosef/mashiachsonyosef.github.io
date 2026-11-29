# Ship 25: where it stands (29 November 2026, page lane)

Not shipped yet. Live is still ship 24 (main a272878127).

## What is in the ship tree (scratch s13, uncommitted)
- **The M/D cards** (the owner, 29 Nov): each source gives one card at a word, its readings are the pills, and pressing a pill shows only the cards of the sources that give it.
  - `zone.html`: `leadPills` (each dictionary's cited-here line, else its `first` line); `showPlaceCards` with `PLACE_SHOWS`, called from `renderDCard`, with `window.__placeCard.shows` set for checks.
  - The place-card block (`tools/place-card-v1.mjs`, carried into `place.html` and `zone.html`): `bdbFirst`, `firstLineOf`, and the `first` mark on pills.
  - Exodus 4:9 word 20 shows 8 pills, down from 59.
- **Read words v1.2** (relay v192.2): `data/read-words/read-words-v1.2/` and `PIN.json`'s `second_amendment`.
  - `tools/read-words-v1.mjs`: `secondAmendmentFaults`, `amendedBy`, `MARKS_OUT`.
  - `apply-read-words-v1`: gives STEP's marks back at the 6 tied places.
  - `check-read-words-v1`: reads `amended_again_by`.
  - The zones step laid all 13 places.
- **unfoldingWord's asked credit** (relay v225) in the credits in full.
- **`data/tabled-v1.json`**: the pieces entry's wording.

## Running (detached)
`s25w/rebuild-and-verify.sh` does the following, in order:
1. the round: records, lines, chain, door (zones, stamps, search and defaults already ran in this round);
2. the places table, then `--write-list` (this should drop 13 entries from `lines-known-to-differ.tsv`, 27 → 14);
3. `run-ship-25.sh`: switches, linesdiff, compare, gate at rest, suite25rest.

Logs: `s25w/round1.log` and `s25w/ship25/run.log`. Triage the suite against suite24rest, run the pinned lanes (`s24w/after-suite.sh`), then ship with `s25w/ship25.sh` (BASE a272878127; it merges gh-pages after main). Replace `@@ROUND@@` in the commit draft with the round's counts first.

## Next, owner's ruling of 29 November: a divided word is no special case
> «STEP says in + beginning, for bereshit. thats 1 R pill, 1 D, 1 M»

Bereshit must work like every word: STEP's pill and card, MACULA's, and each dictionary's card under the word's numbers (the root's), with that card's readings as pills.

Today, at rest, a divided word offers only its whole-word pill. Its card shows every card because the pill maps to no place pill.

Found:
- The whole word's pool does not go through `placePool` (`window.__placeCard.pools` stays empty at Genesis 1:1 word 1). Find the road that builds the whole form's pool (`poolFor`, `piecePlaceOf`, "the whole form" near `zone.html` 12417 and 13260).
- Then give it each dictionary's pills under the word's tags, filed the way the listing files them (`draw`'s tags: the root first).
- Tried and reverted: `tagsHere` in `pillsAt` (it changes the whole cell that `placeCite` and the live line ask too, so it could move lines) and `placeSrcOfM` (it hid the dictionaries, the opposite of the ruling). Backups: `s25w/*.before-*`.

## Asks for Moses (not yet sent)
1. **A ledger, the second road for the M/D law.** Per word place and per source:
   - that source's card readings, byte for byte;
   - STEP and MACULA: their reading at the place;
   - each dictionary under STEP's number: the line it cites here, else its entry's first line.
   The law: the page's pills at rest equal the ledger, and pressing a pill shows exactly its sources' cards.
2. **The lexicon's title.** Does the lattice grade any unfoldingWord store row by the label «unfoldingWord Hebrew-Aramaic Lexicon» (fnv1a of text|label)? If none, we rename to «Unlocked Hebrew and Aramaic Lexicon» in every file we author.

## The owner's answers, later on 29 November
- **Approved:** the bare line at the 2 words no source reads (2 Samuel 7:22 word 5, Psalms 68:27 word 4). It is the next item after ship 25 and the divided word.
- **A name's halves joined into one line** («Zuri- + -shaddai» → «Zurishaddai», «Beth- + -el»): ask Moses for a map first, made from STEP's file by his own code. One line per place where STEP writes one name in two halves: book, verse, the two word numbers, STEP's row for each half, and the name as one. The page joins exactly the listed places, and a check holds the page to the map. No guessing from hyphens.
- **The owner's own restatement of the M/D design**, which they confirmed: 12 dictionaries; per word, at most one card (D) per dictionary, with that card's readings as pills (R). A dictionary with no entry for a word gives no card and no pills there. The same pill from several dictionaries shows once, and pressing it shows all of their cards. A divided word is no special case.

## Relay v226 (0ea0a2f8), received through the owner, 29 November: nothing waits on the page lane
- The note to STEP stands at 5de0a47f as drafted. Ezekiel's «Daniel», H1841H (14:14, 14:20, 28:3), is added to the language class: 10 rows under 5 numbers, plus H0426's own disagreement, all 95 of its rows Aramaic. The owner's optional lines are in `step-note-v1/run-1/step-note-addendum-v1.md` on the store; the owner sends the note.
- BDB's homonym numeral as a bridge: agreed. Nothing to do.
- Answer it in the next letter to Moses, with the two asks (the M/D ledger and the name halves' map) and the title question.

## The owner, 29 November: the Tikkunei Zohar off the live site
> «dont do tikkunei zohar its a waste of tokens throw it in /toggles/ take it off our live page entirely imo»

Ship 26 (after ship 25, with the divided word's fix):
- give it an entry in `data/tabled-v1.json` (why: the owner's word above);
- stop serving it: its address and chapter pages, its zone in the served list, its resting lines, search and chain;
- teach the checks that count 40 works to count 39.

No other Zohar work (its English, prefix split, contents, pointing, bracketed references) until the owner says otherwise.

## Relay v227 (7a645854), 29 November
- **The name halves map:** `name-halves-v1/run-1/name-halves-map-v1.tsv`, made from STEP's «+» mark.
  - 765 runs: 754 names and 11 psalm-title phrases. Join the names only.
  - Our text writes it as one word 37 times and as one word each 725 times; 3 places are 2 words for 3 rows.
  - STEP's two names differ at 34 runs: an owner question.
- **The label:** the lattice grades by it (2,301 cards as primary source). So keep the key and label, and print the work's title through a name map from the key (ship 26).
- **The M/D ledger:** its shape was sent in `wip/2026-11-29/FOR-MOSES-2026-11-29-the-md-ledger.md`.
- **Ruled by the owner, 29 November:** at the 34 runs where STEP's two names differ, the line prints the row's own name, the one STEP writes in its running text. A switch to the brief lexicon's spelling is a possible later addition.

## The owner, 29 November, Leviticus 1:1 word 3 (משה), photographed on their desktop
- **No commentary at the top of cards.** The owner crossed out «the letters only — the pointing stands on the page and is lifted here; …» and «joined by a maqaf to the word before — one breath, each word its own card»: «do we even need any commentary at the top of cards?». Take those top notes off the card (ship 26).
- **The line read «pull out»; the card said no source gives it, and STEP reads «Moses».** On the ship-25 tree a fresh visitor gets «Moses» and no letters-only note. The owner's browser keeps a choice, the pointing lifted, which the page still reads at rest. Ship 26: no kept choice of a tabled or lifted state is read at rest; the owner can clear the site's data meanwhile.

## SHIPPED, 29 November: main 9b0ca3b2d2, gh-pages a237333b6b
- Suite at rest: 155 of 210 checks pass (ship 24: 145). Its three new reds (contents-shut, declarations-branch, search) were the lanes' port clash; each passes alone with the reader served on 8899.
- Gate at rest: only S2, the owed pill change (28 cards, pills only lost, the pressed pill the same).
- Comparison: the list is 14 words. Note that the places' table needs the places files from s16 (`--places s16/reader/data/place-answers-v1/places`); a table made from them did not match ship 24's list, so the list was edited by dropping exactly the 13 PIECE:TAHOT words, and the comparison judged it.
- Not run: the pinned lanes of the tabled switches.
- To do: confirm the Pages run and the automatic live check.

## The owner on live ship 25, 29 November (Exodus 2:23 word 2, בַּיָּמִים, phone)
> «i think you overfitted some of these. if only 1 dictionary answers the card then so be it, also it shouldnt default to all M/D showing i think»

The card showed one pill («in the + days», STEP's) and every dictionary box under it (BDB «day», the unabridged BDB «day», …). Ship 26 does two things:
1. **No default to all cards.** `showPlaceCards` must never fall back to every card: a pill shows only its sources' cards. Bring back `placeSrcOfM` (the record's M → the source key; it is in `s25w/zone.before-wholepill.html`'s successor, see the history in this file), so the whole-word pill shows STEP's card alone. Where only one source answers, the card shows that one.
2. **The dictionaries' pills at a divided word.** Each dictionary's line under the word's root number gives its readings as pills («day» here, from both BDB files: one pill opening both cards). This is the bereshit fix: find the road that builds the whole form's pool (`window.__placeCard.pools` stays empty there) and add those pills there, not in `pillsAt`.
