# Ship 45, area page: DONE (23 December 2026). No browser was run.

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad · edits and proofs: S/v45/work/page (P below)

## ASKS OF OTHER AREAS
- **ORDERS:** (1) gloss-m-v1.mjs: I changed licenceColumns alone (`pool.find((e) => !e.entry && ...)`; a pool entry now carries `entry`). (2) `also` and counts by work are yours: the store's pool and carriersOf credit a row's own source, as before. (3) layOrders in zone.html must end with `wholeWordsOf(zone)`, or a newly laid line that holds a source's own "/" prints " + ". (4) In attributionFor I changed only how a reading is compared (readingKey) and UBS's two fields; in the record box only the cut note. (5) Decision 3: isEntryRow(row) is on the page and in tools/line-rule-v1.mjs.
- **LATTICE:** the store's pool is glosses first by itself. A reading both a gloss row and an entry give now takes its gloss rows' year and rank (it took the oldest of all, so Strong's one-word list «Bajith», 1890, led bet-yod-tav). The projector follows; Ruth and Genesis should be projected again.
- **LEGENDS:** ubsReadings, isEntryRow, shownReading stand beside readingsOfRow, outside the placeCardOf copies. UBS's italics code («|iJuniperus|i*», 54 definitions of the store) prints raw, as today.

## WHAT CHANGED
| file | what |
|---|---|
| tools/gloss-store-v1.mjs | gloss rule v9: a UBS row reads its meaning's glosses (ubsReadings), «Kadesh. Compare» reads «Kadesh» on the two Strong-made lists alone (shownReading), and a reading no gloss row gives follows every reading one gives, first key of every order, every zone. `respelled` is read by nothing; STEP's rows print as published (`shown` not used there) |
| tools/line-rule-v1.mjs | isEntryRow also takes a UBS meaning with no gloss yet (10 rows, «NO DATA YET») and Davidson's rows (see doubts) |
| tools/gloss-m-v1.mjs | the license columns never take an entry |
| tools/regloss-zone.mjs, PIPELINE.md | the rule said; no code moved in regloss |
| tools/page-reading-v1.mjs | lifts the page's new functions, so D4, M-laws and the search bake read them |
| tools/bake-search-index-v1.mjs, check-search-v1.mjs | search-parts-rule-v1: a pill up to 80 characters, its parts at commas and semicolons outside brackets up to 60, a UBS row by each gloss; an entry never parted, a key only when 60 characters or fewer whole |
| tools/build-front-door-v1.mjs | a UBS credit names its reading, not its definition |
| tools/check-line-is-a-reading-v1.mjs (new, RUN: tree) | N1 page = store on every row; N2 UBS's own glosses, never our spelling; N3 every line a gloss's; N4 no entry in a license column |
| tools/check-antiquity-tier-v1.mjs | knows the class; new law: its pool leads as the store's |
| tools/check-front-door-opens-title-v1.mjs | restated for the title fix (plan/backlog.md 4.1): L5 the word's own card and the record's pills, L6 on the older card, L8 (new) no NaN file, no «did not arrive», the 14 books' «No card» |
| tools/check-span-store-v1.mjs, check-span-grade-v1.mjs | S6 and G9 order a mixed reading by its gloss rows; a "/" joins only on STEP's aligned rows |
| the checks that name the gloss rule, data/audit-calls/PIN.json (call 7) | the rule's new name, v9 |
| data/form-of-pills-v1.json | baked again: `keys` the same, only the one-pill counts moved (5 to 2) |
| zone.html | below |

zone.html (P/zh, zt, zc, zl, ze, zo, zm .json): readingsOfRow and its three new functions; sortPool puts a gloss before an entry under every order and preference (two entries keep their order under a license preference, as the columns do); spanJoin: a "/" is drawn " + " only for STEP's aligned translation and for lines the page joins itself, every other source's text prints it as written (WHOLE_WORDS, filled by wholeRow, wholeWordsOf, placePool; readingKey still sets pieces side by side); the record box says no «piece cut out» of a UBS meaning; the file cites UBS's glosses and definition as its two fields; the Experimental card names the sources a row's `also` names and prints a UBS meaning's definition beneath its glosses; pills carry data-entry and data-year; the masthead title opens the card of its place, or says it has none; the reset pill's hover names the switches that are there.
Joins by rank and M alone: none left on the page that reads the store. `dataset.row` (rank|M) is read by check-word-senses only, on Jastrow's rows.
Not touched because nothing in them reads a store row: card-readings-v1, build-chain-book-v2, build-title-cards-v1 (they read the drawn page).

## PROOF
- P/rg.sh, own copy, witnessed columns taken out, bytes (served without the witnessed => now): obadiah 52,750 => 46,905 · ruth 117,167 => 103,605 · amos 186,752 => 162,384 · genesis 949,221 => 885,360 · psalms 1,205,479 => 1,117,157 · obadiah.commentary 37,281 => 35,588 · ruth.commentary 112,647 => 106,773 · isaiah.commentary 572,646 => 547,580.
- Commentary lines over 60 characters: obadiah 3 => 3 of 278, ruth 14 => 14 of 1,075 (P/lines.mjs).
- `node tools/check-line-is-a-reading-v1.mjs --zones P/zz` (those 8 zones): «all checks passed». Red over today's zones (N3, N4) and on a broken copy (N1, N2, N3).
- P/sort.mjs: the page's sort, lifted and run on 4 zones under oldest, characters and the three license preferences against the baked columns: «13487 asked, 0 part». (Stubbed: no pointing, no lattice, no place.)
- P/parity.mjs: 528,388 rows, 0 differ. P/finds.mjs: the search check's count meets the bake's on all but 7 rows, those by a doubled space the fold closes.
- Search index in own tree: 497,264 pairs, 5.38 MB (today 482,313, 5.63 MB), largest English shard 66,739 bytes.
- `node tools/check-antiquity-tier-v1.mjs P/z/ruth.bin`: passed; red with the class taken out (291 of 664). `check-ledger-divisions --only D4`: passed. The page's scripts parse.
- Edited and only syntax-checked: check-front-door-opens-title, check-search, check-span-store, check-span-grade (their page laws need the browser).

## THE LEAD RUNS, IN ORDER
1. Nothing before the round. The round re-reads every zone, the search index, the lines, the title cards, the chain and the door.
2. After the zones step: `node tools/check-line-is-a-reading-v1.mjs`, `node tools/check-antiquity-tier-v1.mjs`, `node tools/check-page-agrees-with-store-v1.mjs`.
3. If the store's pool rule moves again: `node tools/bake-form-of-pills-v1.mjs` (not in the round).
4. `node tools/pipeline-manifest-v1.mjs` (a new check, a new rule name).
5. In a browser: check-front-door-opens-title, check-search, check-span-store, check-span-grade, check-suggested-title, check-word-address, check-menu-switches, check-reset-pill, check-page-fetches.

## TO LOOK AT IN A BROWSER
- /amos/: press the Hebrew title: the card of 1:1 word 2, no «did not arrive». /ruth/: «No card: this title does not stand in its book’s first verse.» /amos/?t=open the same as the press. Song of Songs: each of its two title words.
- Rest on «reset» in the row and in the Menu: the new sentence.
- Psalms 5:11 word 1: UBS's pill reads «his/her guilt», not «his + her guilt».
- /obadiah/?commentary=on: the lines under the Targum's words are readings; press one: glosses first, whole entries of Strong and Brown-Driver-Briggs last, a UBS pill's record is its definition with no «piece cut out» note.
- A word with the Experimental card on, Genesis 1:1 word 3 and a word of bet or lamed alone: glosses first, UBS's definitions beneath, and how the card scrolls past an entry of 45,000 characters.
- The search: created, mercy, covenant, «to be majestic».
- With orders' sidecar in: ?rail=all, public domain first, line and first pill alike.

## LEFT, AND DOUBTS
- Davidson (M97, 112 rows): its rows name no field, so decision 1's words do not reach them. I took them as definitions, by the source's own label («... exact English definitions v1»); as glosses, dated 1855, they would lead («to stray, wander, be lost.» under aleph-bet-dalet, «father of a great multitude, lit. father great of ...» under Abraham). One line to undo: DEFINITION_SOURCES in tools/line-rule-v1.mjs and `row[3] === "M97"` in zone.html.
- Other dictionaries' long definitions carry no field either (English Wiktionary, PanLex, Wikidata): they lead only where nothing dated stands, as today (14 lines over 60 characters in ruth.commentary, the same number as before).
- Among glosses oldest first now means MACULA by its rank on most keys («over» under bet, «inside» under bet-yod-tav). STEP's readings by number of places would mend it: the owner's to rule (decision 1).
- STEP's 43 rows of bracketed words alone (`nothing_shown`) give no pill in the store, as today.
- A pick kept from an earlier visit (?rail=all) whose source writes a "/" prints it as " + " until its card is opened.
- plan/backlog.md's other stale checks (sections 2 to 5) were in no builder's list.
