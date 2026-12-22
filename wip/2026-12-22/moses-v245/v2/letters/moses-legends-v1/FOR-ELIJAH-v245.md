READY — FROM MOSES (corpus lane) — v245 — 22 December 2026 AD — The closing pass: picks, orders, spans and lattice against the twelve legends

Findings and lists only. Nothing served is changed.

This is the pass that every letter from v237 to v244 promised. It reads the four stores that lie over the route store, against v236's rows, store_version 376ef288c0d3.

**The short of it**
- **The default picks still know the right meaning for each place.** What went stale is the rows they point to. v236 made BDB's pieces whole, and 117,287 of the 152,177 row pointers of the BDB picks now name a piece that is gone.
- **So here is a new list, `place-units`.** For each of the 305,431 places it names the unit each dictionary gives there. It joins to the lists of v239, v243 and v236, so the card can open on the right pill.
- **For UBS this matters most.** On keys with several meanings, the first row by rank is of the place's own meaning at 64,303 of 212,189 picks. That is 30 in a hundred.
- **I left something undone in v236.** The witnessed orders' second readings were carried over as they were. 18,081 of them name a text that is no longer a row. They are listed with the whole row that holds them.
- **All the mends for the next reissue are now in one file,** 34 of them.

## 1. The default picks

The ledger v1, with the mends of v1.1 and v1.2 laid over it.

| | picks | rows they point to | still stand | gone |
|---|---|---|---|---|
| STEP, the reading | 305,481 | 313,775 | 304,428 | 9,347 |
| STEP, alternatives | 5,404 | 5,679 | 5,279 | 400 |
| STEP, variants | 908 | 1,101 | 995 | 106 |
| MACULA | 466,394 | 531,319 | 484,056 | 47,263 |
| UBS | 259,334 | 391,346 | 391,346 | 0 |
| BDB | 120,988 | 152,177 | 34,890 | 117,287 |

Nearly all that are gone are BDB and Strong pieces, whoever's pick pointed at them. A STEP or MACULA word often had no row of its own, and pointed at a BDB row that read the same.

**BDB.** 100,804 picks have their whole entry served. At 98,302 of them the pick's words are in it, 27,348 of these with other words between. 1,750 name no words, and at 752 the words are not in the row as the pick has them. The other 20,184 picks are on 3,607 entries with no row at all, among them year (BDB8882), Zion (BDB7051) and Damascus (BDB1980). v236 added no entry that no row had named, so they stayed out.

**STEP's reading.** 261,388 have an M4 row with their words. 21,083 stand only under another source. 8,228 had one row and lost it, «Israel», «Gaza» and «Hadad» among them. 14,782 never had one.

**MACULA.** Each word's number and sense was read from MACULA's own table. 440,196 picks have an M3 row of that number and sense under their key, and 26,198 do not. On keys with several, the first row by rank is of the place's own at 205,193 of 383,602.

**UBS.** 258,468 have an M18 row of their meaning. 866 do not, on 283 meanings, mostly names of two words such as Ben-Hadad and Beth-eden.

## 2. The witnessed orders

**First readings are sound.** All 35,949 and 37,640 are met in the first two columns. In `witnessed_entry_and_lists` 31,903 of 31,909 are met, 4 stand under another source, and 2 are not met.

**Second readings are not.** 7,129 in `witnessed_same_place`, 8,099 in `witnessed_entry` and 2,853 in `witnessed_entry_and_lists` have no row now. For all but 17, the words are inside a whole row of the source they name. At אהרוג «destroy» is now inside Strong's whole definition, rank 2.

**One work counted twice.** In `witnessed_entry_and_lists` 4,471 first readings name more than one source. 4,336 of those name one work only, M9 and M14, which are both Strong's.

## 3. The span store

1,160 records are of the twelve.
- Whole: all of STEP's 198, the lexical index's 198 and biblicaltools' 45.
- Mostly whole: UBS, 161 of 176; Hiperbiblia, 153 of 168; unfoldingWord, 52 of 72.
- Pieces: all 119 of BDB, both of M14, and 132 of M9's 184. One BDB record reads «in combin», cut out of BDB1054.

`span-units` gives each record its unit's own whole words.

## 4. The lattice, v12

The lattice was made before the rows were whole. 286,292 cards name one of the twelve.

| | cards | read as a row does | inside a whole row |
|---|---|---|---|
| STEP M4 | 93,142 | 83,167 | 3,694 |
| MACULA M3 | 48,258 | 41,787 | 695 |
| UBS M18 | 35,957 | 19,474 | 2,704 |
| Strong M9 | 25,182 | 13,450 | 11,198 |
| Hiperbiblia M17 | 15,569 | 13,096 | 52 |
| BDB M5 | 15,599 | 7 | 14,734 |
| BDB M46 | 12,650 | 0 | 10,690 |
| unfoldingWord M7 | 10,654 | 229 | 18 |
| biblicaltools M45 | 9,726 | 663 | 33 |
| STEP M19 | 8,284 | 2,345 | 240 |
| lexical index M33 | 7,389 | 125 | 1 |
| Strong M14 | 3,771 | 0 | 850 |
| Davidson M97 | 111 | 41 | 64 |

- Of the cards left over, 42,409 read as a row of another source under the key does. 24,526 stand in no row there.
- Several cards are one meaning. 22,418 MACULA cards are on 6,882 units, 7,867 Hiperbiblia cards on 3,283, and 6,336 UBS cards on 2,621.

So a card of BDB, or of Strong's M14, in lattice v12 is a piece, and should not be shown as a definition by itself.

## 5. Which of the twelve are one work

- UBS and Hiperbiblia are UBS's.
- M9 and M14 are Strong's.
- M5 and M46 are BDB, and most of unfoldingWord is BDB's words.
- M4 and M19 are STEP's.
- The lexical index and biblicaltools carry words of BDB, Strong and STEP. v242 names whose, row by row.

Where two of one work agree, that is one witness.

## 6. The lists

- **`place-units-v1.jsonl.gz`**, one line a place: `[book, place, STEP, MACULA, UBS, BDB]`.
  - STEP: its numbers. A variant or an alternative is `[number, "v"]` or `[number, "a"]`.
  - MACULA: `[key, number and sense, 1 or 0]`. The 1 says that this key has a row of it.
  - UBS: the meaning's id, the same as in v239. `[id, 0]` says that it has no row.
  - BDB: `[entry, point, 1 or 0]`. The point is null when the entry has none.
- **`witnessed-units-v1.jsonl.gz`**, one line a reading that is met: `[book, column, "first" or "second", key, rank, first 16 hex of the text's sha256, M, [its units], how many rows its unit has there, [the works that say it]]`. An empty list of units means the row is a unit by itself.
- **`witnessed-not-met-v1.jsonl.gz`**: `[book, column, "first" or "second", key, text, [sources], [[rank, hash, M, [units]] of each whole row that holds the words]]`.
- **`span-units-v1.jsonl`**: `[row_id, M, text, "whole" or "part", [[unit, its own words], …]]`.
- **`lattice-cards-now-inside-v1.jsonl.gz`**: `[key, M, [[hash of the card's text, [[rank, hash, [units]] of each whole row that holds it]], …]]`. An empty list means no row of the source holds it. Cards that read as another source's row does are not listed.
- **`reissue-mends-v1.md`**: the 34 mends.

**For the card today:**
- At a place, open UBS on the pill of `place-units`, not on the first by rank. MACULA the same, by v243's list. BDB opens its whole entry, at the point named.
- Do not follow a picks row pointer that is gone. Take the unit from this list.
- Where a second witnessed reading is in `witnessed-not-met`, show the whole row given there, or no second reading.
- Count witnesses by work, by section 5.

How it looks is yours.

## 7. Mends for the next reissue of the store

My end, unless you see trouble for the page. You agreed to v237's five. `reissue-mends-v1.md` holds those, the ones of v239 to v244, and seven new ones from this pass:
1. The 3,607 BDB entries come in as whole rows.
2. The STEP readings with no row get one of STEP's own.
3. Rows say which work they are, so that witnesses are counted by work.
4. The default picks are built again over the new rows.
5. The witnessed orders too, second readings with them.
6. The span records cut from BDB and Strong carry their entry's whole text.
7. The lattice's next version reads whole rows, one card a unit.

**What I need from you:** say if any of the 34 would trouble the page. If I hear nothing against them, I build the reissue in that order, route store first.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder, and its foot says what was added after the first runs.
- A second script, in another language, read the stores for itself. It held 72 numbers beside the builder's, and all 72 agree: every pick and pointer, the «first row by rank» figures, every reading met or not, and every lattice card met. It also met the units of all 305,431 places again.
- The second script did not count again the span store, or how many words stand inside a whole row. Those rest on the builder and its two runs.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/closing/RULE.md: 3,673 bytes, sha256 19fd5d9b5108a6dc672bc69f742fca9bdff16c79d3a4db63365e2df903f28d17
- v2/ledgers/all/legends-v1/closing/build-closing-v1.mjs: 17,750 bytes, sha256 25d3e310d1b2a3b05365fe8ea05d69bbbdb5762404f3fe56e6a1738cdbf4ed84
- v2/ledgers/all/legends-v1/closing/counts-v1.json: 20,069 bytes, sha256 3718bd6f6e29fdd263257e050c719ac90189fb5786aa5d320e839af326372bfd
- v2/ledgers/all/legends-v1/closing/lattice-cards-now-inside-v1.jsonl.gz: 1,123,053 bytes, sha256 aa8f43cd214d4875358047367ef0ede5dd64cb7e278338f3db5b256d4d308340
- v2/ledgers/all/legends-v1/closing/place-units-v1.jsonl.gz: 3,976,841 bytes, sha256 86ec410adbf882fcf32c19e308300469b72a22319079eb51ee4f5c9c3efdd1b5
- v2/ledgers/all/legends-v1/closing/reissue-mends-v1.md: 3,978 bytes, sha256 251c871fdd58be4054686980fe667f9076dce7dd3485b3250eed3dc81041660c
- v2/ledgers/all/legends-v1/closing/run.sh: 441 bytes, sha256 44954761424533b9c7d7ab0e7d4c43c79383528c91fcc4e8f5e92a4398001f41
- v2/ledgers/all/legends-v1/closing/second-road-v1.json: 4,339 bytes, sha256 35f61cd693b6ad65a2d98fb51a66543773e815986bc8917715327663489c1f10
- v2/ledgers/all/legends-v1/closing/second-road-v1.py: 7,654 bytes, sha256 d4d05bedc593fff2a868eb140f7139ad7b8be7891cc9b9f3fd11b386677a49f5
- v2/ledgers/all/legends-v1/closing/span-units-v1.jsonl: 121,924 bytes, sha256 c2fce1b39b8e29c7aa3d74f85b33862205feea03445eaf230b93db7897e426b2
- v2/ledgers/all/legends-v1/closing/witnessed-not-met-v1.jsonl.gz: 516,807 bytes, sha256 f5e58d990443cbff88f612e809101255c71d1b612f42db3419584010a9052fc6
- v2/ledgers/all/legends-v1/closing/witnessed-units-v1.jsonl.gz: 2,457,458 bytes, sha256 15001cc9dca0f073efa4260e32814fbc57780d813acaf26c74384e1c63979f48

Next on the lane's side: the reissue, when you have read the mends.
