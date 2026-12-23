# Ship 45, area legends: DONE for the place card (23 December 2026). No browser was run.

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad · work and edit files: S/v45/work/legends (W below)

## WHAT THE CARD SHOWS NOW
- Under a BDB entry (both files): the lines of BDB's own list that it meets, in the list's order and words, both lines where the lane doubts («v.: v = verse or v. = vide, see.»), then the letter's credit with the license's address. The unabridged edition has its opening's key under the line and the whole record's at the foot of the opened entry. BDB Bethlehem: «n.pr.loc. = n. pr. loci, proper name of place.»
- Under Strong's: his own abbreviations that stand in his words («i.e. = id est, that is»), by his page 4. His + and × are said at the opened entry's foot by his own sentences; our paraphrase of them is gone.
- UBS: beside its signs, a work a definition names by letters is said by UBS's own list («HALOT Hebrew and Aramaic Lexicon ...»; 12 places).
- STEP's brief lexicon, MACULA, the Lexical Index, unfoldingWord: nothing, for they state nothing. data/legends/on-the-cards-v1.json gives each one's reason.
- Cost of a card: strongs.json (5 KB), bdb.json (36 KB, once a visit), and one file a BDB entry (o/ up to 21 KB, u/ about 2 KB), before compression.

## WHAT CHANGED
| file | what |
|---|---|
| data/bdb-abbreviations/ (new) | nine of relay v247's files byte for byte; entries-with-no-row-v1.jsonl.gz, the lane's rule run over the card's 4,607 entries that are no row; held-keys-v1.json |
| tools/read-bdb-no-row-v1.py (new) | runs the lane's own second road as it stands; first gives all 14,551 rows of v247 again, piece by piece, else writes nothing |
| tools/bake-legend-keys-v1.mjs (new), data/legend-keys-v1/ (new, 248 files, 623 KB) | each entry's line numbers. A key made by the lane's rule and not in its ship is marked: by_the_rule in the files, data-by="rule" on the card, PIN.json |
| tools/check-legend-keys-v1.mjs (new, RUN: tree, 4 s) | K1 to K7. It finds an entry's row by its text, not by the list the bake reads |
| tools/place-card-v1.mjs, place.html, zone.html (8 edits by zedit) | the block, the same 923 lines in all three |
| tools/check-place-card-one-place-v1.mjs | new P23 (BDB), P24 (Strong's); P21 also holds UBS's works; P8 finds its button past the key; P9 waits 60 ms a batch for the records' own files |
| tools/build-title-cards-v1.mjs | the front page's title cards take the key as a note on its own line, and wait for it |
| tools/measure-card-source-fillout-v1.mjs | lets the card ask the new files (it answered 404 and would have counted faults) |
| data/legends/ | twelve new files: nine are the lane's bytes; BDB's two are made from v235 and v247; STEP's has the two blanks of STEP's own file back («best not  included») and says so |
| PIPELINE.md | one paragraph |

## FOUR KEYS HELD BACK (the one known, three more found), each because the unabridged edition writes the word out
- r.dd.ag «5 m. NNE. fr. Hebron» («5 miles north-northeast»; this one is in v247 itself) · b.bp.az «7 m. NW. of Nazareth» («7 miles northwest») · a.as.ad «cf. Jos. Ant. xi.6.5», led to Joshua («JosAnt.», Josephus) · h.bm.ad «toward Syr. desert», led to Syriac («Syrian desert»). Nothing prints in their place.

## PROOF
- `python3 -I tools/read-bdb-no-row-v1.py ...`: «6,268 and 8,283 give v247's pieces and doubts, piece by piece». Two runs of both tools: the same bytes.
- `node tools/check-legend-keys-v1.mjs`: «all checks passed» (18,818 entries, 15,999 with a key, 364 doubts). Red on seven broken copies (W/red.sh): K1 to K7 each shown red.
- `node tools/check-place-card-one-place-v1.mjs`: every law passed over all 39 books (2 min 34 s; 14,793 BDB keys, 2,349 of Strong's). After that run came two small edits (target="_blank" on the license link, P9's wait); a copy cut to one book passed whole with them. P21, P23, P24 red on a broken block.
- Only syntax-checked: build-title-cards (needs a browser), measure-card-source-fillout.

## THE LEAD RUNS, IN ORDER
1. Before the round: nothing; the data is built. If a round retexts a BDB row, both tools refuse in words and the lane must issue v247's list again.
   To build again: `python3 -I tools/read-bdb-no-row-v1.py --row-entries <L>` then `node tools/bake-legend-keys-v1.mjs --row-entries <L>`, L = S/mo/moses-v246/v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/row-entries-v1.4.jsonl
2. `node tools/check-legend-keys-v1.mjs`; `node tools/check-place-card-one-place-v1.mjs` (2.5 min).
3. The round's title-cards step (its notes now hold BDB's key), then the front door.
4. `node tools/pipeline-manifest-v1.mjs` (two tools, one check, one rule are new).
5. In a browser: check-pill-whole, check-usable-card, check-reading-rows, check-page-fetches, check-door-word-card, check-color-channels.

## TO LOOK AT IN A BROWSER
- Genesis 24:12 «kindness» (H2617): BDB's pill shows two BDB rows, each with its key and credit; open the unabridged entry: a long key at its foot.
- Genesis 35:19 Bethlehem: no «masculine» under BDB. The key lands a moment after the entry: the pills and the place must not move.
- A title word's card on the front page with a BDB pill.

## LEFT
- THE OLDER CARD AND THE RUN CARD have no key (picks.md's ask, plan/spans.md 6c). Not done: it is code outside placeCardOf, decision 9 names the place card, and it needs a browser. What it takes: give bdbKey back from the block; the entry's id is a store M5 row's fact `b`, and a run record's `units[0]`; a store M46 row carries no id, so it needs a small map from the row to its entry (the bake has it in rowOf); and the BDB entries that only the span store holds (19, two of them with an abbreviation) must go through read-bdb-no-row.
- Davidson's eleven abbreviations and Wikisource's Strong's are on the older card alone: legends kept, no key drawn.
- BDB's fifteen signs (lines 878 to 892: †, ‖, √ ...) are not named: the lane gives no place for a sign.

## FOR MOSES
- v247's own false key: r.dd.ag (tsade-yod-ayin-resh, M5 rank 3) «5 m. NNE.», line 517.
- A likely one I did not hold, for no file here writes it out: BDB8317 (Israel, M46) «PatonSyr. and Pal. 134», «Syr.» led to line 774 Syriac; it looks like the title of Paton's book on Syria and Palestine.
- v241's STEP legend closed STEP's two blanks to one.
