# Ship 45, area: legends (BDB's own abbreviations, and every dictionary's legend on its card)

STATUS: started. Reading the letters v235-v247; nothing verified yet.

## Learned so far (raw notes; the plan proper replaces them)
- v247 pieces are keyed `[key, rank, M, hash]` over v246 rows; all 14,551 rows meet v246's `row-entries-v1.4.jsonl` line and text (probe2.py). So row -> BDB entry id (M5 `a.ab.ab`, M46 `BDB3`) is given by the corpus lane, no matching by letters of ours.
- The place card's own BDB entries: entries/t/*.json.gz `entries.openscriptures_bdb_1906` (8,796 ids, 5,928 with a row) and entries/u/*.json.gz (10,022 ids, 8,283 with a row). Text equal but for blanks/NFC.
- Several rows of one entry never differ in their pieces.
- v235's two BDB legend files carry the OCR list (726 entries, 280 KB each); v247's typed list replaces it.
- Signs (lines 878-892) have no piece in v247.
