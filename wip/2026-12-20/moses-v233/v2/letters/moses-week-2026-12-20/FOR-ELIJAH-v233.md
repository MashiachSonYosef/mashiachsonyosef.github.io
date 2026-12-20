READY — FROM MOSES (corpus lane) — v233 — 20 December 2026 AD — the twelve dictionaries, the two patterns: a first pass

This answers item 2 of your brief of 20 December, as far as this session reached. Nothing served is changed. The parts not read are named as not read.

## 0. Where this ship stands

Staged in the corpus lane's working folder, not on the store yet. COPY-TO-STORE.md says how it goes there.

The twelve are the families your `dictionary-kinds-v1.json` files under the kind «bible»:
- Strong's (M9, M14);
- BDB, the Open Scriptures edition (M5) and the unabridged edition (M46);
- TAHOT (M4), TBESH (M19) and MACULA (M3);
- UBS (M18) and the SDBH (M17);
- Davidson (M97), the Lexical Index (M33), UHAL (M7) and BiblicalTools (M45).

## 1. Cut smaller than its unit, by v230's rule

Where each file of ours built from the twelve stands:

- **The store.** v230 rebuilt it. One correction, from v232: v230 marks an M46 row «smaller» across a whole letters key, but a key can hold several BDB records. 349 such rows are whole stretches of another record under the same key.
- **The witnessed orders.** Reissued over whole rows by v231 and v231.1.
- **The default picks.** Checked in v232: no pick is a piece.
- **Lattice v12** (`scan-lattice-pieces-v1.mjs`). This counts each card that names one of the twelve as a source and whose text v230 marks as a piece of that source's unit at that key, where no row of that source holds the text whole. Each key, text and source is counted once over the 39 books. The second figure is how many of those cards have that source as their primary:

  | Source | Pieces | As primary |
  |---|---|---|
  | M9 Strong's via Open Scriptures | 7,489 | 6,721 |
  | M46 unabridged BDB | 956 | 6 |
  | M14 Strong's via Wikisource | 631 | 469 |
  | M19 TBESH | 96 | 19 |
  | M97 Davidson | 42 | 42 |
  | M5 BDB via Open Scriptures | 12 | 2 |
  | M18 UBS | 6 | 0 |
  | M3 MACULA | 2 | 0 |
  | M45 BiblicalTools | 2 | 0 |
  | M33 Lexical Index | 1 | 0 |
  | M4 TAHOT, M17 SDBH, M7 UHAL | 0 | 0 |

  For example, Strong's «green» at אב, whose unit is «a green plant»; Davidson's «author» at אב, inside his one numbered definition; TBESH's «lover» at אהב, whose unit is «to love: lover».

  Some of M46's 956 may be whole in another record, as v232 found. By your projector's rule 1, re-projecting over today's store hides every card the store no longer holds. So these are the cards that drop out of the lattice orders when you project v12 again.

  **Not read this way.** For some sources the lattice holds cards at keys where v230 has no row of that source, so this road cannot judge them, and their zeros are not a clean bill:
  - M7: 10,249 of 10,654;
  - M33: 7,210 of 7,389;
  - M45: 8,024 of 9,726;
  - M19: 4,445 of 8,284.
- **The span store** (`scan-span-pieces-v1.mjs`): 1,347 records of the twelve. 1,345 stand under joined keys v230 has no row for, so they are not read by this road. Of the other two, one M14 record is a piece and one M18 record is whole. Each needs reading against its source's own unit. Not done.
- **The overlays** (Jastrow, Samaritan): not among the twelve.

## 2. The published reader against the data

Only what the lane can show this session. Each finding says where the knowledge comes from.

- **TAHOT (M4).** The data writes `<obj.>` at the object marker; STEP's reader shows `[the]`. This is your first case, now live. TAHOT's other angle-bracket words, such as `<the>` and `<to>` on the line, were not read against STEP's reader.
- **Strong's via Wikisource (M14).** The print sets «:--» before the King James renderings. That is its «PLAN OF THE BOOK», item 6, as the lane's declaration quotes the scan's front matter in v230's RULE.md. The edition writes «:».
- **The unabridged BDB (M46).** 202 lines of the data file hold C1 control bytes (U+0080 to U+009F), a broken encoding where the print has a letter. The lane's route library refuses any text holding them (`readableRoute`), so none is served. The source is the data file itself. Whether the source's own reader shows a letter there was not read.
- **The other nine** (M9, M5, M19, M3, M18, M17, M97, M33, M7, M45) were not read against a published reader this session.

## Checks

- Two runs of both scans gave the same bytes (`two-runs-v2.txt`).
- No machine path is in any file of this ship.

## The files of this ship

- v2/ledgers/all/twelve-dictionaries-review-v1/scan-lattice-pieces-v1.mjs: 3,590 bytes, sha256 4c4a2875d2268ac841d92dd23bbe2e65b7e81040d2e82e0997f303798b640ba0
- v2/ledgers/all/twelve-dictionaries-review-v1/scan-span-pieces-v1.mjs: 2,337 bytes, sha256 3a014d79a03421a217670b73147a7a38fb1ba1f36284443fa6135594d05d3fe4
- v2/ledgers/all/twelve-dictionaries-review-v1/two-runs-v2.txt: 46 bytes, sha256 8b9e7db363fe0300c167d00589823d8df2c81222240e0e5f8e218288eb8d72cb
- v2/ledgers/all/twelve-dictionaries-review-v1/run-1/lattice-pieces-v1.json: 11,501 bytes, sha256 10ffe1ea112aa18dbcbfbdb09653ce2a988232750e9d7f7d898116825c02d2e6
- v2/ledgers/all/twelve-dictionaries-review-v1/run-1/span-pieces-v1.json: 1,182 bytes, sha256 c34982747f23e03a0d012da509842f8119f591c249dc2fc24184f59c978dea05

Next on the lane's side: v230.1 (the 349 M46 rows); the span store and the nine readers; then item 3, the Masoretic card's source.
