# Review of ship 45, lens: the corpus lane's letters (v246 to v251)

No finding blocks the ship. Five findings, worst first; then every ask of the letters and how it stands; then what was not checked.
Scripts and outputs: S/v45/review/letters-work/ (m7.py, c3.mjs, also.py, x3.py, ship.py, look.mjs, cards.mjs).

## Findings

### 1. unfoldingWord's meaning of ANOTHER word now leads lines: «arm» reads «Ethan the Ezrahite, and Heman, and Calcol, and Darda, the sons of Mahol»
- **Severity: should fix before.**
- **Where:** tools/gloss-store-v1.mjs (readingPool reads no `bdb_word`; it is only named in FACTS_OF_THE_REISSUE, line 234), and the page's sortPool the same. Seen under ?c=open / ?commentary=on (Targum lines) and in the older card's table under ?rail=all.
- **The letter:** v246 section 3: «`bdb_word` | M7 210 | the word BDB's entry opens with, where it is another word». The same letter dates M7's rows 1906, so they moved up in «oldest first». The fact that says the words are of another word is read by nothing.
- **Evidence, data:** 399 lines (319 in the books' tables, 80 in the commentary tables) are led by an M7 row alone that carries `bdb_word`. On the live page every one of the 399 is led by another source. In the commentaries at least 190 written words stand on one (my count by the words' cuts; it misses some, such as Judges 16:30 below). Examples, live => ship:
  - dalet-resh-ayin (21 words; Deuteronomy 9:29 word 7, 11:2 word 22): «arm» [BDB, Strong] => «Ethan the Ezrahite, and Heman, and Calcol, and Darda, the sons of Mahol» (bdb_word: Darda)
  - het-samekh-dalet (Deuteronomy 5:10 word 2): «be kind» => «son of mercy» (bdb_word: Ben-Hesed)
  - ayin-lamed-vav-he (151 words; Amos 3:14 word 6): «Alvah» => «injustice; unrighteousness; wrong» (both wrong for «upon him»)
  - mem-dalet-yod: «Madai» => «according to the sufficiency; abundance; of»
  - in Amos' own table: pe-resh-he «mole; digger», mem-lamed-aleph «setting; installation»
- **Evidence, page:** zone.html?b=judges&c=open#16:30 prints «according to the sufficiency; abundance; of» under the Targum's word; the live tree prints it nowhere there.
- **It is not the order question put to the owner:** whatever order he picks, such a row is of another word. On the place card he already ruled it out (credits text: where its entry is another word «the card says so and does not show it»).
- **Fix:** a row with `bdb_word` follows every other gloss in the pool (store reader and page alike), then gloss the zones again. It can ride the commentary re-gloss if the owner says yes there. If that waits, this needs its own small pass.

### 2. A witnessed entry is named by [rank, M] without the letter's hash, and the card opens on the wrong one of two rows
- **Severity: should fix before if the three witnessed positions are offered; else can follow** (only under ?rail=all, one of them pressed).
- **The letter:** v249: «Every entry names its row now, as `[rank, M, hash]`»; section 3: «v246 has them as two rows at one rank, the entry and the list».
- **Where:** tools/zone-orders-v1.mjs line 20 (`entries: { order: { key: [rank, M] } }`); zone.html 15007-15008 takes the first pill holding a row of that rank and M.
- **Evidence** (c3.mjs, run again on today's tree): 13,882 of 33,530 named entries name two rows. At 9,075 the first pill holds the OTHER row: 9,039 of the 16,012 of «entry and lists», 18 and 18 in the other two. Exodus, pe-yod: witnessed «accord(-ing as, -ing to), after, appointment ...», the card opens on «from pa'ah; the mouth ...». Daniel, bet-nun-yod: witnessed «child, son, young.», opens on «(Aramaic) corresponding to ben». So the page presses a reading as witnessed that the lane did not say is.
- **Being mended as I write (unstaged edits of 18:46 UTC in zone-orders-v1.mjs, bake-witnessed-order-v1.mjs and zone.html name such a row by its number in the key).** The sidecars on disk still have the old two-part names (33530 of length 2), so the bake and the records step must run again.
- **Fix:** carry the hash (or the row's index in its key) in the sidecar and match on it; make check-witnessed-order ask for the row's text.

### 3. `also` is read by the Experimental card alone: agreement is undercounted, and a source switched off takes away what another still says
- **Severity: can follow** (nothing is worse than live, but the ship's own rule is «counts everywhere go by work»).
- **The letters:** v246: «`also` ... that source reads these words here and has no row of its own»; v249: `by` is «every source that says these words at the key, and also every source that such a row names in `also`».
- **Where:** carriersOf, tools/gloss-store-v1.mjs:515, and so gloss_m's `by`; zone.html 15338 («also given by N more sources»), 8738-8741 (the export's other witnesses), and the switches (secondNow, carriersOff). The one reader is zone.html 12119.
- **Evidence:** 9,977 `also` statements on 7,587 rows; 9,681 name another work than the row's own. In the zones 32,725 of 168,706 lines have a `by` that misses a work `also` names; 12,747 of those say one work where there are two or more. In the witnessed sidecars 128 lines lost a witness the letter gives (Amos, aleph-shin-resh «who»: shipped `by` [M3, M4], ours [M4]). Example: Amos, aleph-dalet-mem «person» is `by` [M3] though its row says STEP reads it too; with MACULA off the line goes to «to be red, to be ruddy».
- **Fix:** carriersOf adds the row's `also`; the page's count, export and switches the same.

### 4. The default card prints «Joseph. Compare», «Isaac. Compare», «Peor. See also»
- **Severity: can follow** (live prints them too; decision 9 kept the place card still).
- **The letter:** v246: `shown`, «the text without what its source says to leave out», 80 rows of M33 and 15 of M45; RULE.md: «or without a pointing word that lost its reference». The ship applied it to lines and the older card (shownReading), not to placeCardOf, the card readers get.
- **Evidence:** 80 entries of the Lexical Index on the place card, under 134 numbers that stand at 884 places (Joseph 208, Isaac 108, Jehoshaphat 75). Page: Joshua 22:17 word 5 has the pills «Peor» and «Peor. See also» side by side.
- **Fix:** the same rule in the three placeCardOf copies, by the lane's `shown`.

### 5. Strong's own words, which the owner asked to stand beside the damaged ones, are printed nowhere
- **Severity: can follow** (live is the same).
- **The letter:** v246 section 3: «The owner asked that Strong's own bytes stay as published, with the notes beside them. `plus` and `strongs_definition` are those notes.» Neither is read by any page or card code (grep: only FACTS_OF_THE_REISSUE).
- **Evidence:** Job 30:13 word 3, default card, Strong's pill reads «by implication, of falling); desire; also ruin» with no note; the row's note has «... by implication, of falling); desire; also ruin» whole, from «in the sense of eagerly coveting». Joshua 22:17 word 5: «Peör, a mountain East of Jordan; Baal Peor, (for a deity worshipped there»; the note has «Peor, a mountain East of Jordan; also (for Baal Peor) a deity worshipped there». The third is H8628. The three stand at 90 places (16, 5, 69). Of the 221 lists that lost a +, the place card notes 183 its own way, 32 have no entry there, and 6 have no note: H1242 («( ) day»), H2428, H3284, H3384, H3820, H6635. The older card notes none of the 221.
- **Fix:** a small line under the entry, as the lost + already has, from `strongs_definition`; the 6 from `plus`.

## What each letter asks, and how it stands
| letter | ask | state |
|---|---|---|
| v246 | the store whole, 256 shards and struck ranks | done: shards byte for byte the letter's; index keeps our keys and the lane's |
| v246 | round 28, names v4 (24,156), row entries v1.4, map v1.6, v236's lists | done: 24,156 name marks counted in the store |
| v246 | the two pointers print the ruled words (Huram, Benjaminite) | done: both in form-of-pills-v1.json |
| v246 | do not run apply-ledger-divisions | done; the tool now refuses |
| v246 | `respelled` is ours: never printed as STEP's | done: read by nothing |
| v246 | count witnesses by `work` | done by work; `also` left out (finding 3) |
| v246 | `shown`, `plus`, `strongs_definition`, `bdb_word` | findings 1, 4, 5 |
| v246 | `witness` (160 STEP rows are variant readings), `moved`, `whose`, `repeats` | carried, said nowhere; 73 lines are led by a variant's row alone with nothing saying so. The letter asks no print |
| v247 | `reading` before `line`, `id_is` for «Id.» | done; «Cuche» keeps its «Id.», as the list does not say |
| v247 | a doubt: both lines or nothing | done: both, joined by «or» |
| v247 | the credit in its words, a link to the license, the changes named | done: credit and link under each key; the changes in the credits in full |
| v247 | our fields not passed off as BDB's | done; keys made here are marked data-by="rule" |
| v248 | one ledger, no mends, no follower | done |
| v248 | the credit goes by the pick's source, not the row's M | done: dfltM(source, kind) |
| v248 | picks with no row keep their words | held one for one by the bake |
| v249 | rows named with their hash; second readings by source and by work | finding 2; second readings done |
| v250 | copy, do not bake; `folded` ids open their record; `held` made again | done: 2,392 records; the 39 books equal the letter's but for `held` |
| v250 | `order_kind` is stale on 137 names, `facts.name` is the word | no reader or running tool uses order_kind |
| v251 | cards by index and hash; delta, its pin and the lost tag dropped; spans' cards from the span store | tool reads v13 only; the delta folder is gone; the lost tag's step still stands (Genesis 14:17, one line in read-words/PIN.json) but writes only where the piece lacks TAHOT's words, so nothing false is laid; it can be retired |
| v246, v248 | UBS v0.9.2 ids never joined to v0.9.4 | no join found in zone.html, place.html or the tools (grep of the id fields); v252's crosswalk is used by nothing |

## Not checked
The rows inside v251's lattice (left to its own checks), the 535 parts with no card, the four STEP picks at Psalms 44:15 and its fellows, the four keys the legends builder held back, Davidson's year, the run card on the page. The browser was used for Judges 16:30 (both trees), Song of Songs 1:14 (nothing found there), Job 30:13 and Joshua 22:17.
