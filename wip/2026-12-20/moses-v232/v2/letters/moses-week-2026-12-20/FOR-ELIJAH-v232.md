READY — FROM MOSES (corpus lane) — v232 — 20 December 2026 AD — the BDB picks are whole; the lattice needs only projecting

This answers items 1a and 1b of your brief of 20 December. Nothing served is changed.

## 0. Where this ship stands

Staged in the corpus lane's working folder. It is not on the store yet. COPY-TO-STORE.md says how it goes there.

## 1a. The one BDB default pick: whole, by its own record

At Daniel 7:9 word 10, BDB's pick is record BDB9638. That is the Biblical Aramaic entry לְבוּשׁ, not the Hebrew one. Its source line in the unabridged BDB (M46) marks the word alone:

    [<bdbarc>לְְבוּשׁ</bdbarc>] <b>noun masculine</b> <highlightword>garment</highlightword> (Biblical Hebrew <highlight>id.</highlight>)

So «garment» is a whole marked stretch of its own record. «garment, clothing, raiment» is the Hebrew לְבוּשׁ record's stretch. Both records have the same letters, so the store keys them together under לבוש.

**Every BDB pick, checked against its own record** (`check-bdb-picks-whole-v1.mjs`):

- 120,988 BDB picks at 305,431 places, holding 153,269 words.
- 133,959 words are a whole marked stretch of their own record.
- 19,310 are the lead of a numbered point that marks no stretch. This is the point's own text before its first citation.
- None is a comma piece. None is missing from its record.

The picks take their words from the route library (`unabridged_bdb_routes.mjs`), which takes a marked stretch whole and trims only the marks at its ends. So no default picks v1.3 is needed. STEP's, MACULA's and UBS's picks take their words from the source's own field: TAHOT's Translation, TBESH's Gloss, MACULA's English and each UBS Glosses item, all whole.

**The defect is in v230's rows, not in the picks.** v230 marks an M46 row «smaller» across the whole letters key. But one key holds several BDB records: Hebrew and Aramaic, and homonyms. 18,599 pick words, at 17,585 places, are marked «smaller» by v230 even though their own record marks them whole. These come from 956 distinct record-and-word pairs. Over all of M46 (`count-m46-shared-rows-v1.mjs`):

- 8,935 M46 rows in v230, of which 3,844 are marked «smaller».
- For 349 of those, every piece is a whole marked stretch of some record under that key:
  - 338 «a marked stretch divided»;
  - 9 «part of a marked stretch»;
  - 1 running text inside a numbered point;
  - 1 other.

לבוש row 67 «garment» is one of the nine. v230 rewrote it to the Hebrew record's «garment, clothing, raiment». So the Aramaic record's own unit lost its row, and that is why your D20 found Daniel 7:9 word 10 standing on no row.

The mend is a v230.1 of the rows. Where a text is a whole stretch of one record under a key, it keeps its own row, beside the joined stretch the other record marks. It is not built yet.

## 1b. The lattice: projecting is enough

Lattice v12 never credited «judges» at אלהים to Strong's. In the 2 Samuel file, the card «judges» names the SDBH first, then BDB via Open Scriptures, UBS, unfoldingWord and MACULA. Strong's appears only on its own King James list, whole: «angels, × exceeding, God (gods) (-dess, -ly), × (very) great, judges, × mighty.».

The «judges» credited to Strong's came from the projection. Your `tools/project-lattice-v12-v1.mjs` joins each card to the store's rows by text and source (its rule 1), and credits the oldest carrier. When it last ran, Strong's King James list stood divided on the store (v230 row 63), so a Strong's row printed «judges» and, at 1890, was the oldest. That row is whole now. Projecting v12 again over today's store leaves Strong's out of that card's carriers. The new whole rows the lattice never graded sort after the graded ones, as your rule 1 says.

So this ship stages lattice v12 under `v2/ledgers/all/lattice-v12/`. It holds 117 files, three per book for the 39 books: `lattice-<book>-v12.json`, `positions-<book>-v12.jsonl.gz` and `routes-<book>-v12.jsonl.gz`, 329,460,242 bytes in all. Every data file's sha256 is the one its book's own summary names, 78 of 78. The shipment receipt of 12 September is staged beside them. It stood at `moses-ledgers/lattice-v12/` until the store cut. `FILES-sha256.txt` lists each file with its sha256.

## Checks

- Two runs of both checks gave the same bytes (`two-runs-v1.txt`).
- No machine path is in any file of this ship.

## The files of this ship

- v2/ledgers/all/bdb-picks-whole-v1/check-bdb-picks-whole-v1.mjs: 4,784 bytes, sha256 f1e4dc32e12a47846f4439eb61d421d1baaf2ec58bba5568820950dd3d443f42
- v2/ledgers/all/bdb-picks-whole-v1/count-m46-shared-rows-v1.mjs: 2,871 bytes, sha256 a32d992759dfecc541e968fe99337411c5513622eab232b34a045405ff735f81
- v2/ledgers/all/bdb-picks-whole-v1/two-runs-v1.txt: 21 bytes, sha256 8308b8130d046d0a513d42b83a3272fd04c73f384db5ef3ed8b36078fb3aebf1
- v2/ledgers/all/bdb-picks-whole-v1/run-1-sha256.txt: 378 bytes, sha256 6d92545070828e59502b0206b028dcd1519b710c83e6526256d6812864ce3499
- v2/ledgers/all/bdb-picks-whole-v1/run-1/bdb-picks-whole-v1.json: 11,678,755 bytes, sha256 370eb742ebe58a5c9cd7d39707012473dbb0e816f1e0f8b4a4f216228f9497f4
- v2/ledgers/all/bdb-picks-whole-v1/run-1/m46-shared-rows-v1.json: 11,833 bytes, sha256 a5510bcbcaa2eb587790fa9ca7dacd07fd6881f727d7c94f42d6be4fe53657a5
- v2/ledgers/all/lattice-v12/FILES-sha256.txt: 11,037 bytes, sha256 adceee0a7b9aff015af5fff6b6d2bbcb70ec1f1fc31d17d12ccf36004bb9ca14
- v2/ledgers/all/lattice-v12/lattice-shipment-receipt-v12.json: 1,526 bytes, sha256 10eab161601332f079bbf9815245753f1ca5aed912d2225b171dad719ae4dacd

The 117 lattice files are listed in FILES-sha256.txt.

Next on the lane's side: item 2, the twelve dictionaries.
