# Ship 45, area v250: the span store v3 and the span grade v2

STATUS: plan complete (23 December 2026). Every edit is written as a draft and was run on a trial tree, except the page in a browser (no browser runs were allowed here).

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
R = S/s45/reader (the ship-45 reader). Line numbers are R as it stood on 23 December (zone.html of 23,650 lines); after another area's edits, find the quoted text, not the number.
D = S/v45/plan/drafts-spans (drafts, all made for this plan). W = S/mo/moses-v250/v2/ledgers/all/span-whole-v3 (the lane's files, read only).

## 0. In one screen

- **Copy 39 book files + the index, then make `held` again. Nothing is baked.** Two commands, about 6 seconds: `land-span-store-v3.mjs` (new, drafted), `apply-span-grade-v1.mjs` (two lines changed).
- **One page line is the key:** zone.html:7317 cuts each span row at nine slots, so v3's facts (slot 10) and label (slot 11) never reach the card. It must take the row whole.
- **At rest nothing on the page moves.** A run card is drawn only on the older card (`?card=spelling`, or the pill «readings matched by spelling»): zone.html:6572 sets every place aside otherwise, and at 0 of 2,858 places does the page draw a joined line (measured). What moves at rest: the search index's run rows, and 195 KB more gzip over all 39 book files (222 -> 417 KB; the largest, Joshua, 20 -> 42 KB).
- **Without the UBS rule the run card gets worse.** The joined rung opens on the first row of the key; in v3 that row is UBS's definition at 195 of 472 keys where it was a gloss («Bethlehem» -> «town; ◄ territory of Judah; ► ancestral town of King David»). So this area needs the page area's rule that a UBS row's pill is its glosses (section 6).
- **Three checks go red if the data lands without the tool edits:** check-span-store S1, check-span-grade G1, check-ledger-divisions D8. All three are mended in the draft patch and pass over the trial tree, over today's route store and over v246's.
- **Four tools the brief named do not read the span store and are not touched:** project-hud-runs, project-run-cards, span-slice, apply-span-ledger (section 3).

## 1. What was measured (each by a script in D, over all 39 books)

| what | v2.1, served now | v3 |
|---|---|---|
| places | 2,845 | 2,858: 0 lost, 13 new |
| records (row_ids) / rows under keys | 1,698 / 3,873 | 2,392 / 5,165 |
| old ids gone | | 173, every one named once in `folded`, under the same key |
| records outside the twelve | 538 | the same, letter for letter but slot 0 (652 key-rows compared, 0 differ) |
| rows whose ledger divides them / print a part | 308 / 31 | 210 / 24 (all M13, M60, M197) |
| `held` | 473 rows at 351 places | **539 rows at 363 places** (260 otherwise, 279 silent; 305 places hold every row) |
| cards with a reading / pills on them | 754 / 2,378 | 777 / 5,015 as the code stands; 4,509 with UBS by its glosses |
| most pills on one card / pills over 200 characters | 7 / 0 | 11 / 376 (352) |
| cards with two BDB pills | 47 | 238 |
| years to move (data/source-years-v1) | 0 | 0 (unfoldingWord's rows bring 1906 themselves) |
| texts that a made-spaces list closes | 0 | 0 |

New places: Ezekiel 25:9 (12-13), Genesis 5:4 (3-4), I Samuel 13:18 (5-6), 15:16 (15-16), 25:36 (21-22), II Samuel 17:20 (15-16), Isaiah 19:18 (14-15), Joshua 18:14 (12-13), 19:13 (7-8), Nehemiah 3:31 (11-12), Proverbs 28:23 (2-3), Psalms 9:1 (2-3), 48:15 (9-10). One old place gains an overlap: Psalms 9:1 (3-4).

Scripts: D/measure-lines.mjs, D/measure-cards.mjs, D/card-at.mjs, D/legend-reach.py. Run node ones from R.

## 2. The shape, old and new

A row under `keys[<ink key>]` of data/span-store/<book>.json:

| | v2.1 | v3 |
|---|---|---|
| members | row_id, keys, slots, gap, order_kind, kind, (form_of) | the same, and on the twelve `units` (always) and `folded` (where a record took others in) |
| slots[0..6] | rank, text, record text, M, year, 0, headwords | the same places |
| slots[7], [8] | the marks our ledger divides at, the texts it prints | **null on the twelve**; as served on the others |
| slots[9] | never | null (always) |
| slots[10] | never | the facts, an object, on every row of the twelve: `n`, `name`, `work`, `senses`, `t`, `ubs`, `read_at`, `whose`, `sense`, `b`, `bdb_word`, `shown`, `repeats` |
| slots[11] | never | the label, on M14, M9, M5, M46 only, e.g. «the entry, whole», «King James usage list (<usage>), not a definition» |
| lengths | 7, 8, 9 | 7 (1,336), 8 (210), 9 (24) outside the twelve; 11 (1,835), 12 (1,760) on the twelve |

- **`units` is the mark of a whole record.** Every rule below asks `Array.isArray(r.units)`; it is on all 3,595 rows of the twelve and on none of the others.
- M17 is gone from the span rows: both UBS sources are M18, and `read_at` says which had it.
- A place (`placesList[]`) is the same shape and has no `held` until our tool writes it.
- **index.json**: `counts` is plain numbers now (`{places, keys, runs, records}`), where v2.1 had `{places: {value, axis}, books: {value}, ...}`. `books[<book>]` gains `bytes` and `sha256`. `rule` is a list. The page's own records (`ledgers`, `source_years`, `span_grade`) are not in it: the lane's `was_index` names them. `m_sources` (M197, M199) is the same.

## 3. Every reader of slots 7 to 11 on a span record

| where | reads | what to do |
|---|---|---|
| zone.html:7317 | cuts the row at 9 | **take it whole** (edit Z5) |
| zone.html:5958, 11131 `restsOff(row)` through factsOf (3148) | 10 | nothing: no v3 row carries `collocations`, M13 carries no facts |
| zone.html:3275-3300 readingsOfRow, 3142-3143 routePrinted/recordPrinted, 4283 fileNoteOf | 7, 8, 9 | nothing: null reads as «whole» |
| zone.html:3244 senseOpened | 10 | nothing: no `opens` in v3 |
| zone.html:4259 hedgesOf (Strong's own doubts under his record) | 10 `n` | nothing: with Z5 it begins to work on the run card (22 records of M9 name an entry it holds; H1035 is not one) |
| zone.html:11529, 14682 readingsOfRow(row.slots) | 7, 8, 9, 10 | nothing |
| zone.html:13526, 16090 print `row.slots[1]` | 1 | **print the row's pill** (edits Z6, Z7) |
| tools/bake-search-index-v1.mjs:287-293 | 7, 8, 9, 10 through the page's own functions | nothing here; follows the page's readingsOfRow |
| tools/check-search-v1.mjs:283-300 and piecesOf (118) | 7, 8, 9, 10 | the page area's: piecesOf must learn the UBS pill with the page |
| tools/check-ledger-divisions-v1.mjs:245-268 (D8) | 7, 8, and refuses a length over 9 | **edit V1-V3** |
| tools/apply-ledger-divisions-v1.mjs:296-318 | writes 7, 8 | **must skip a whole record** (edit L1); must not be run on this ship anyway |
| tools/check-span-store-v1.mjs:143 slotsOk; 235-320 | 7, 8, 10 | **edits P1-P9** |
| tools/check-span-grade-v1.mjs | 7, 8, 10 through readingsOf/restsOff | nothing |
| tools/apply-source-years, check-source-years, apply-made-spaces, check-made-spaces, check-words-stand-alone | 1 to 4 only | nothing |

**Not readers of the span store, checked line by line:** project-hud-runs-v1.mjs (reads the lane's HUD record and the zones), project-run-cards-v1.mjs (a run-card ledger and the zones), check-run-cards-v1.mjs and check-hud-runs-v1.mjs (those files and the page), span-slice-v1.mjs (the COMPspan template), apply-span-ledger-v1.mjs (the zones' span layer, relay v59: another thing with a like name). data/hud-runs, data/run-cards and data/hud-toggles stay as they are.

**No saved link carries a row id today.** `rg` over S/s45 for all 1,698 old ids finds none outside data/span-store and data/span-grade, and the page reads none from the address (its QUERY and hash readers: zone.html 3004-5535, 21239-21290). So `folded` is met by a lookup, `window.__spanRow(id)`, held by a law (S8), and no address is invented.

## 4. The steps, in order

Steps 1 to 6 can be done on R at any time; they were proved over today's route store and over v246's.

### Step 1. The code edits
`python3 -I D/patch-tree.py R --check` must say `23 edits over 7 files, 0 not applied`; then run it without `--check`. Every edit is an exact old text and new text in that file; a text that does not stand exactly once stops the whole patch. If the page area has moved a line first, take that one edit by hand from the script.

| id | file | old -> new |
|---|---|---|
| Z1 | zone.html:5953 | adds `SPAN_BY_ID`; the comment «no facts» is put right |
| Z2 | zone.html:5997 | adds `spanSays(row)`: the row's one reading, else its text; adds `window.__spanRow(id)` |
| Z3 | zone.html:6535-6536 | fills SPAN_BY_ID with each row_id and each id in `folded` |
| Z4 | zone.html:7263 | comment: every slot, not seven |
| Z5 | zone.html:7313-7317 | `r.slots.slice(0, 9)` -> `[...r.slots]` |
| Z6 | zone.html:13526 | `spanJoin(row.slots[1])` -> `spanSays(row)` |
| Z7 | zone.html:16090 | the same |
| G1 | tools/apply-span-grade-v1.mjs (after `laneVerify` is read) | the lane's receipt may name its list in `output` and hold its second count in `verifier` |
| C1 | tools/check-span-grade-v1.mjs (G1) | the same |
| P1-P9 | tools/check-span-store-v1.mjs | slotsOk knows a whole record; S1 reads the lane's plain counts, counts the records, and holds every file, `held` set aside, to the sha256 the lane's index and our pin name; S7 (new): the 173 folded ids; S8 (new, on the page): every row_id and folded id finds its record; S3 compares the record as the page prints it (one closing period dropped) |
| V1-V3 | tools/check-ledger-divisions-v1.mjs (D8) | a record with `units` carries no division slot and is counted whole |
| L1 | tools/apply-ledger-divisions-v1.mjs:296 | skips a record with `units` |
| B1 | tools/bake-span-store-v2.mjs | refuses to write over a store it did not write |

Leave as they are: zone.html:11527 and 14680 also read `row.slots[1]`, but only to ask whether a pill reads it whole, and fall to the row's first reading when none does. That is right for UBS.

Proof: `node --check` on the six tools; the page's script parses (done on the trial tree: 1,443,003 characters, no fault).

### Step 2. The new files
- `cp D/new-tools/land-span-store-v3.mjs R/tools/`
- `cp D/data/span-store-pin-v1.json R/data/` (the 40 files by bytes and sha256, the letter's sha256, the counts)
- `mkdir R/data/span-grade/span-grade-v2`; copy `W/span-grade-v2.jsonl` (1,279,792 bytes, 68253311...) and `W/span-grade-v2-receipt.json` (3,145, 08a906c2...) into it; `git mv R/data/span-grade/span-grade-v1/RULE.md R/data/span-grade/span-grade-v2/RULE.md` (v169's rule, 8,966 bytes, 35bcf6a0..., the file v2's receipt names)
- `cp D/data/span-grade/PIN.json R/data/span-grade/PIN.json` (relay v250, the same four named cards, the owner's words kept, `was` names v169's list)
- `git rm -r R/data/span-grade/span-grade-v1` (the old list, its receipts; 1.1 MB)

### Step 3. Land the store
From R: `node tools/land-span-store-v3.mjs --from W --on <moment> --dry`, then without `--dry`.
It refuses, writing nothing, if a byte is not the pin's, if a served record or place is neither in v3 nor folded, if a record outside the twelve moved, or if a whole record carries a mark. It writes the 39 files byte for byte and the lane's index with `landed`, `ledgers` (recounted) and `source_years` (carried) after the lane's own fields.
Must print: `39 books · 2,858 places (13 new) · 2,392 records, 5,165 rows under keys (3,595 whole, 210 dividing, 24 printing a part) · 173 old records folded, each named once · nothing lost`.

### Step 4. Make `held` again
`node tools/apply-span-grade-v1.mjs --on <moment>`. Must print: 2,858 places, 11,611 rows, same 10,270, same word 457, silent 279, otherwise 605; held back 539 rows at 363 places; `the store is the one the lane read`; 28 book files move. Writes data/span-grade-receipt-v1.json and the index's `span_grade`.

### Step 5. The node laws (seconds, no browser)
- `node tools/check-span-grade-v1.mjs --node`: G1 to G6 (the cards) ok.
- `node tools/check-ledger-divisions-v1.mjs --only D8`: ok, 5,165 span rows, 3,595 whole, 1,570 re-classified, 210 divided, 24 print a part.
- `node tools/check-source-years-v1.mjs`: Y2 ok.
- S1, S7, S4 of check-span-store stand before its page part: `sed '/^\/\/ S2, S3 on the page/,$d' tools/check-span-store-v1.mjs > build/s1.mjs` run from a file in tools/, then removed.
All five were run on the trial tree (D/trial-reader) and passed; D8, S1, S7, S4 and G1-G6 also over v246's route store.

### Step 6. The other areas' runs that touch these files
- **The store area's run of apply-source-years** (if it runs one) comes after step 3, so one run counts both stores. It moves no span year.
- **apply-ledger-divisions is not run** (the letter of v246: «Please do not run apply-ledger-divisions on this store»). bake-span-store-v1/v2 are not run.
- apply-made-spaces only reads the span store and meets no listed text in it.

### Step 7. The round
- `held` reads STEP's tags off the zones. **After the round's `zones` step, run `node tools/check-span-grade-v1.mjs --node` again.** If G4 is red, a tag moved with the v13 lattice: run step 4 again before going on. (The lattice area found the tags byte-equal at Ruth; the other books are not measured.)
- Steps 1 to 4 must stand before `search` (the index reads the span rows) and before `lines` (each record names data/span-store/<book>.json among the files its page read, so every book is read again).
- PIPELINE.md, after line 428, add:
  > Since ship 45 (relay v250, 22 December 2026) the span store is v3: whole entries, copied and never baked. `tools/land-span-store-v3.mjs`, run once, writes the lane's 39 book files byte for byte from the pin `data/span-store-pin-v1.json` and refuses where a served record is neither there nor folded; `tools/apply-span-grade-v1.mjs` runs after it over the lane's grade v2 (`data/span-grade/span-grade-v2/`). A record that names its `units` is its source's own unit, whole, and no ledger divides it. `tools/bake-span-store-v2.mjs` stays for the record of v2.1 and refuses to write over v3.
- PIPELINE-MANIFEST.md is made by the round's door step.

### Step 8. The page, in a browser (not run here)
`node D/look-span-card.mjs ezra 2:21 2` from R: opens `?b=ezra&card=spelling#2:21:2`, presses the joined rung, then every pill, and prints pill, carriers, record, credit and the box's text; it must match table 5b. `__spanRow("6bc7ff1ddb66d2cc")` must answer `2f1ee65cd805f07d`. Look at the picture: the sixth pill is 961 characters long.
Do the same at Amos 1:4 (7), Genesis 21:31 (6), and at Judges 11:9 (2), where every row is held and the words must stand as words.

## 5. Ezra 2:21, words 2-3 (Bethlehem), before and after

At rest: a press on either word opens that word's place card, as today. The run card needs `?card=spelling`; there every word reads its own, so the card opens on the word pressed and the joined reading is one press away (run-reads-its-words, zone.html:8213). This is that joined rung. Nothing is held here (all 16 rows are graded «same word» or «same»). Two records rest shut, as today: English Wiktionary's Hebrew and Aramaic entries (M13, M60).

### 5a. Now: 3 pills
«Beth-Lechem» (Strong's, 1890) · «in Judah» (BDB unabridged, 1906) · «Bethlehem» (UBS twice, STEP's lexicon, STEP's frame twice, Lexical Index, ETCBC). Opens on «Bethlehem».

### 5b. After, entry by entry (16 records)

| rank | source | unit | its pill | the record under it |
|---|---|---|---|---|
| 1 | UBS (M18, 2023) | 000961001001000 | «Bethlehem» (its gloss) | «town; ◄ territory of Judah; ► ancestral town of King David» whole; signs under it: ◄ Source · ► Function |
| 2 | STEP's brief lexicon (M19) | line:1456, 1457 | joins «Bethlehem» | «Bethlehem» |
| 3, 4 | STEP's TAHOT frame (M197) | as served | join «Bethlehem» | «Bethlehem»Bethlehem@Gen.35.16-Jhn», «...@Jos.19.15» |
| 5 | Lexical Index (M33) | bpe | joins «Bethlehem» | «Bethlehem» |
| 6 | Strong's (M9, 1890) | H1035 | «Beth-Lechem, a place in Palestine» | the same, whole |
| 7 | ETCBC (M199) | as served | joins «Bethlehem» | «Bethlehem» |
| 8, 9 | English Wiktionary (M13, M60) | as served | none at rest | rest shut, counted |
| 10 | BDB, Open Scriptures (M5, 1906) | b.bp.az | «n.pr.loc. in Judah, 2 hours south of Jerusalem; birth-place of David in Zeb., 7 m. NW. of Nazareth» | the same, whole; key: n.pr.loc. = n. pr. loci, proper name of place |
| 11 | Strong's (M9, 1890) | H1035 King James | «Bethlehem.», joins «Bethlehem» | «Bethlehem.», labeled «King James usage list, not a definition» |
| 12 | Strong's by Wikisource (M14, 1890) | H1035 | «from (Hebrew) and (Hebrew); house of bread; Beth- Lechem, a place in Palestine» | the entry whole, with its list after the colon |
| 13 | Strong's by Wikisource (M14, 1890) | H1035 King James | «Beth-lehem» | the same whole entry |
| 14 | UBS (M18, 2023) | 000961001002000 | «Bethlehem», joins | «town; ◄ territory of Zebulun, ► where the judge Ibzan was born and died» |
| 15 | biblicaltools (M45) | H1035 | joins «Bethlehem» | «Bethlehem» |
| 16 | BDB, unabridged (M46, 1906) | BDB1069 | the whole entry, 961 characters («proper name, of a location 1. in Judah (place of bread. ...) ... Surveyi. 301») | the same; key: Bäd^{Pal.}, Guérin, Rob^{BR}, Survey, t. |

**Six pills, in this order**, with the page area's line rule (a row whose label says entry, definition or list follows every gloss): «Bethlehem» (9 records, UBS's Judah meaning first) · Strong's meaning · Strong's by Wikisource · its list «Beth-lehem» · BDB Open Scriptures · BDB unabridged. It opens on «Bethlehem».
**Without that rule and with the UBS glosses:** the same six, but the first record under «Bethlehem» is Strong's King James list (1890 leads), a list its own source says is no definition. That is so at 242 places.
**With today's code untouched:** eight pills, the two UBS definitions as pills, and the card opens on «town; ◄ territory of Judah; ► ancestral town of King David».

## 6. Does the run card handle whole entries as the word card does? Not yet

The run card is the older card (poolFor 10797, renderDCard 14782). The word card at rest is the place card (placeCardOf). Point by point:

| the word card (ships 42, 43) | the run card with this area's edits | what is still needed, and whose |
|---|---|---|
| an entry is one pill, never cut | yes: v3 has no marks, one record is one pill | nothing |
| UBS: the glosses are the pill, the definition whole under it | no: the definition is the pill | **page area**, in the one function both cards and the search index use (6a) |
| UBS's signs named under the definition | no | page area, under the record (6b) |
| BDB's key under the entry, only what stands in it | no | legends area: its files are keyed by entry id, and a span record's `units[0]` IS that id (b.bp.az, BDB1069). 204 of the 244 BDB records of the span store have a key in its draft. Of the other 40, 19 are entries the place card does not hold, so that draft leaves them out: nearly all say only «v.» and a Hebrew word, but b.bp.be («n.pr.loc. Abel of Beth Maacah») and b.bp.bf («possibly n.pr.loc. house or settlement ...») do hold an abbreviation, a gap for the legends area to close (6c) |
| Strong's is one pill, his whole meaning; no King James list | no: 2 to 4 pills (meaning, list, Wikisource's entry, its list) | open question 1 |
| the two BDB files are one pill | no: two pills, at 238 places | open question 1 |
| a long pill has room | not looked at | step 8 |

### 6a. The UBS pill (page area; without it this area should not ship)
In zone.html readingsOfRow, right after the senseOpened line (3277), and the same lines in tools/gloss-store-v1.mjs readingsWith (after line 399):
```js
    // UBS's unit is the lexical meaning: its pill is the meaning's glosses on one line, and its definition is the record under it
    { const u = (factsOf(row) || {}).ubs; if (Array.isArray(u) && u.length) return [...new Set(u.map(([, g]) => (g || []).join(", ")).filter(Boolean))]; }
```
Every one of the 191 span records of UBS has exactly one meaning and at least one gloss (172 one, 18 two, 1 three; none holds a slash).
Then zone.html:14835 (cutNote) would call such a pill «a piece cut out of the record above», which it is not: add `&& !(leadRow && (factsOf(leadRow) || {}).ubs)` to the comparison with routePrinted.
Search follows by itself (it runs the page's function); check-search's own piecesOf (118) needs the same line.

### 6b. The signs of a UBS record on this card
The labels are the place card's UBS_SIGNS, and for a meaning whose one domain is «Names of People» two of them differ. v3's facts carry no domain. The v0.9.2 file has it (S/mo-earlier/moses-v239/.../ubs-meanings-v0.9.2.jsonl.gz, `domains`; v0.9.2 to v0.9.2, so ruling 5 holds): 181 of the 191 span meanings carry a sign, 50 of them people. Without that list, name no sign rather than a wrong one.

### 6c. BDB's key
`SPAN_SERVED.get(row).units[0]` -> the legends area's `o/` (M5) or `u/` (M46) file, drawn where the word card draws it, after `body.append(dText(...))` in renderDCard. Do not join to v247's own lines: they are keyed by the store's key and rank, which a span record has not, and by the hash of the text only 13 of the 244 meet one.
**A wrong line to stop before it prints:** in b.bp.az, «7 m. NW. of Nazareth», the piece «m.» is read as line 517, «masculine». It is miles. v247 itself has one like it (tsade-yod-ayin-resh, M5 rank 3, «5 m. NNE. fr. Hebron»). For the legends area and for Moses.

### 6d. If the page area takes the line rule
Three places of this area's checks order the pills by tier, year, rank and must learn «a pill whose every row has a label follows the others»: check-span-store-v1.mjs S6 (`storeOrder`), check-span-grade-v1.mjs G9 (`order`), and the rule's own sentence (span-order-rule-v1). In both, before `tier(a) - tier(b)`: `(a.gloss ? 0 : 1) - (b.gloss ? 0 : 1)`, with `g.gloss ||= !r.slots[11]` set where the group is built.

## 7. What the checks will say, law by law (against S/s32w/suite44/logs)

| check | live now | after |
|---|---|---|
| check-span-store | S1, S4, S6 ok; S2 x2, S3 x2, S5 FAIL (no cell at rest since 29 November) | S1, S4, S6, S7, S8 ok; S2, S3, S5 as before until the backlog area opens it with card=spelling |
| check-span-grade | G1-G5, G6 (cards), G7, G8 ok; G6, G9 FAIL (same cause) | the same |
| check-ledger-divisions | D5 FAIL; D8 ok | D8 ok; D5 is the store area's |
| check-run-cards, check-hud-runs, check-hud-toggles, check-run-line-follows-division | ok | ok, untouched |
| check-words-stand-alone, check-word-address W2 | FAIL, no cell at rest | the same laws |
| check-search | ok | ok once the index is baked again and piecesOf knows the UBS pill |
| check-source-years, check-made-spaces M3 | ok | ok |

## 8. Risks

1. The run card without 6a opens on a UBS definition at 195 keys. Land them together.
2. `held` hangs on STEP's tags in the zones; re-check after the round's zones step (step 7).
3. The page area edits the same lines (Z5-Z7). Whoever goes second runs patch-tree.py --check first.
4. M46's own bytes show on this card and no other: 2 records hold a control character (U+0099 in 455e1052382da0f9, U+0098 in 851a76a8b0153d82) and 3 hold stray backslashes, which the place card hides. The page area has the same fault on 869 store rows; one mend serves both.
5. Pills of up to 1,336 characters on a phone: 352 over 200. Not looked at in a browser.

## 9. Open questions

1. **Strong's and BDB on the older card: one pill each, as on the word card, or one pill an entry?** The ruling says one pill each. The run card would have 2 to 4 of Strong's and two of BDB. The facts allow the fold (`work` the same, `n` shared, the list row by its label). My advice: the page area folds them for words and runs in one function, or leaves both for the ship that brings the older card back. It is off at rest.
2. **`folded` and saved links:** is a lookup held by a check enough, since no link of ours ever carried a row id? I took it so.
3. **To ask of Moses:** the domain of each UBS meaning in the facts (6b); the «m.» of miles (6c); whether his entries that stand «nowhere» behind a prefix (493) are to be offered some other way.

## 10. The drafts

D/patch-tree.py (every code edit) · D/new-tools/land-span-store-v3.mjs · D/data/span-store-pin-v1.json · D/data/span-grade/ (PIN.json and the v2 folder) · D/data/span-store/ (the 39 files with `held`, for comparison: step 4 must give these bytes) · D/trial-reader/ (the trial tree: links to R's data; safe to delete) · D/look-span-card.mjs (step 8) · the measuring scripts of section 1 · D/spans-raw-notes.md.
