# Ship 45, area: legends (BDB's own abbreviations, and every dictionary's legend on its card)

STATUS: started. Reading the letters v235-v247; nothing verified yet.

## Learned so far (raw notes; the plan proper replaces them)
- v247 pieces are keyed `[key, rank, M, hash]` over v246 rows; all 14,551 rows meet v246's `row-entries-v1.4.jsonl` line and text (probe2.py). So row -> BDB entry id (M5 `a.ab.ab`, M46 `BDB3`) is given by the corpus lane, no matching by letters of ours.
- The place card's own BDB entries: entries/t/*.json.gz `entries.openscriptures_bdb_1906` (8,796 ids, 5,928 with a row) and entries/u/*.json.gz (10,022 ids, 8,283 with a row). Text equal but for blanks/NFC.
- Several rows of one entry never differ in their pieces.
- v235's two BDB legend files carry the OCR list (726 entries, 280 KB each); v247's typed list replaces it.
- Signs (lines 878-892) have no piece in v247.
- MEASURED (legends-draft/probe8.py): all 14,211 BDB entries the card holds that have a row (5,928 Open Scriptures, 8,283 unabridged) meet v247 by row -> entry id (row-entries-v1.4), and every piece's letters stand at its place in the card's own text, once blanks, NFC and the file's stray backslashes are set aside. 0 misses.
- Key length: M5 mean 2.4 lines, 20 entries over 12, longest 62 (a.ac.aa, 1,189 characters). M46 opening mean 2.4, 132 over 12, longest 24. M46 whole mean 4.2, 589 over 12, longest 69.
- Sizes: the 892 lines ready to print 38 KB raw / 16 KB gzip; every entry's line numbers in one file 433 KB raw / 102 KB gzip.
- 869 rows of M46 in v246 carry the file's stray backslashes (`\\\(c)`), which the place card hides (place-card-v1.mjs:96-99) and the older card would print: for area «page».
