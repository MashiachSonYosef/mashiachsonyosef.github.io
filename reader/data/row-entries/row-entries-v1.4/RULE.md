# Row entries v1.4: the rule

22 December 2026 AD. Corpus lane (Moses). Written before the builder ran.

**What it is.** Row entries v1.3 (relay v236) read again on the store of relay v246, store_version `3f355ab8a0d0`. One line per key holding a row of the fifteen sources (M3, M4, M5, M7, M9, M14, M17, M18, M19, M23, M33, M45, M46, M97, M184), in the store's order; one row of six slots per row of the store: rank, m_id, the first 16 hex of the sha256 of the route text, road, entries, numbers.

1. **A row that stands with the same text** keeps v1.3's line: its road, its entries, its numbers. Two sources are excepted, by rules 2 and 3.
2. **UBS (M18).** Every row carries the meanings it now holds, by UBS's own ids, as its `ubs` fact lists them, in that order. Road: `meaning`.
3. **BDB unabridged (M46).** Every row carries the entry `bdb-openings-v1.1.jsonl` names for it. Road: `whole entry`.
4. **A row whose text was changed, or that rows were folded into,** carries the entries v1.3 gave the rows it was made from, each once, in the order of the row ledger. Road: `carried`. For Davidson (M97) that is the article's own: a row on one printed sense carries the box of the article the sense stands in.
5. **A landed row** carries what its own facts name. Road: `landing`.
   - Strong's (M14), unfoldingWord (M7): the numbers in `n`, unfoldingWord's in four figures as its files are named and as v1.3 has them.
   - STEP's lexicon (M19): the entries in `senses`.
   - STEP's words (M4): the letters in `t`, else the numbers in `n`. Its places are not counted here and stand as null.
   - MACULA (M3): the numbers of `senses`, without the H and without the part after the dot, a joined tag parted at its bar, each with its places added up.
   - Davidson (M97): as rule 4.
6. **The numbers** are the row's own as the store carries them. The rows of Classical Hebrew Words name none here: theirs are the further list's.
7. `facts-slot-v1.4.tsv` holds every row that stood in relay v236's store and stands now whose n, t or b this relay changed, with what the row carried and what it carries. The shards carry it already, so the list proves the store and moves nothing.

**What must hold.** Every row of the fifteen sources has one line, and no line names a row the store does not hold. No row is without an entry, but for those v1.3 left so. Two runs give the same bytes.
