# Default picks v2: the rule

22 December 2026 AD. Corpus lane (Moses). Written before the builder.

The picks of v1.2 say what each source reads at each word place. That stays. What changes is the list of rows each pick names: it now names rows of the reissued store `3f355ab8a0d0`, and only rows of the pick’s own unit.

## 1. What is taken over unchanged

1. The base is the ledger of v1 with its three mends laid over it, v1.1 step, v1.2 step, v1.2 bdb, in that order. A mend takes the place of the whole list it names.
2. Every pick keeps its number, kind, entry, meaning, words, variant part, point and highlight. Only the row list is new. No pick is added and none is taken away.
3. The line shape is that of v1. The rows table is fresh: `[key, rank, M, sha16]`, one line a row, no row twice, in the order the picks first name them.

## 2. Which rows a pick names

Words are compared with the runs of space made one. «The key of a word» is its letters without points.

4. STEP, kind r. First the M4 row whose text is the pick’s words, under the key of our word at the place. If there is none, the same under the key of STEP’s own spelling. If there is none, the row under those keys that has those words and says in `also` that M4 reads them there. Where the place has no tie to a line of STEP’s file, the keys of the rows the old pick named are asked after the first two.
5. STEP, kinds v and a. The M19 rows that have the entry in `senses`; if there is none, the rows that say in `also` that M19 reads the entry there. For a variant, the variant’s own letters go first.
6. MACULA. Under the key of the piece: the M3 row with its words and its sense in `senses`; if there is none, the M3 row with its words; if there is none, the row with its words that says in `also` that M3 reads them.
7. UBS. The M18 rows that have the meaning id in `ubs`. Order: the key of our word at the place, the key of the pick’s Hebrew, then the rest by key.
8. BDB. The one M46 row of the entry, by `bdb-openings-v1.1.jsonl`. The point stays named in the pick.
9. Rows under one key stand by rank.

## 3. The picks that name no row

10. They keep their words and have an empty list. Each goes in `picks-with-no-row-v2.jsonl` with why: `no key` when the unit is in `no-key-in-the-store-v1.jsonl`, `no words` when the pick itself has none, `not met` for the rest. Every `not met` is looked at.

## 4. What must hold

11. Every row named stands in the store by key, rank, M and hash. The receipt counts, by source, the picks whose first row is of their own source, of another source, and none.
12. The rows of the Jastrow default still stand. Every line of spans-v1 still names a pick by place, number and id.
13. The two mends’ side lists of v1.2 were made for the old rows. They are not carried. The receipt says so.
14. A second script in another language makes the same row lists from the same inputs. Two runs give the same bytes. No file names a machine path.
