# The closing pass over all twelve: rule, written before the builder (22 December 2026 AD)

v235 to v244 read each dictionary by its own legend and named the unit of every served row. This pass reads the four stores that lie over the route store against those units. It uses v236's rows, store_version 376ef288c0d3, and changes nothing served.

1. **A unit** is what a dictionary itself puts together as one meaning: UBS's meaning (M18, and M17, which is the same work), MACULA's numbered sense or its number alone where it has no sense (M3), STEP's number (M19), unfoldingWord's number and sense (M7), the index entry (M33), the Strong's number (M45), the article and sense (M97), the whole entry (M46, M5). For Strong's two editions (M9, M14) and STEP's rendering of a place (M4) the unit is the row. The lists of v239 to v244 and v236's openings say which unit a row belongs to. A row may belong to more than one.
2. **One work, several names.** M18 and M17 are UBS's. M9 and M14 are Strong's. M46 and M5 are BDB, and M7 is made from M5. M4 and M19 are STEP's. A reading seen under two names of one work has one witness.
3. **The default picks.** The ledger v1 with the mends v1.1 and v1.2 laid over it. For each place and each source: the pick's own unit, and whether that unit has a row in the store.
   - STEP: a reading (`r`) is met by the M4 row of its key with its words, the key's joining mark at the end set aside; a variant or alternative (`v`, `a`) by an M19 row with its number.
   - MACULA: each word's number and sense, read from the source's own table by the word's id, and the M3 rows with that unit under the letters of the word.
   - UBS: the meaning's id, and the M18 rows with it.
   - BDB: the entry's id, and the M46 row that is that entry. The pick's words are looked for in that row, blanks folded.

   For UBS and MACULA, where the key has more than one unit, it is counted how often the row of the lowest rank belongs to the place's unit.
4. **The witnessed orders.** Each word's reading in each of the three columns, and its second reading where it has one, met by key, text and the sources named for it. Counted: the readings that are one of several rows of their unit under the key, and the readings whose named sources are fewer works than names.
5. **The span store.** Each record of the twelve is read against the entry it was taken from. It is `whole` when it reads as a whole unit of that entry does, and `part` when the unit holds more. The unit's own words are given beside it.
6. **The lattice v12.** Each card that names one of the twelve is joined to the rows by key, text and source, each such triple once over the 39 books. Counted: met; not met, and then whether the text stands under another source of the key; the cards that share a unit with another card of the key and source; and the rows of the twelve, on keys the lattice has, which have no card. A unit's place among a word's cards is the place of the best placed of its cards.
7. Lists are named by key, rank and the first 16 hex of the text's sha256, as before.

## Added after the first runs of the builder

- For M9, M14 and M4 a row is named by its rank and its hash together, since M14 rows share ranks.
- The row pointers the picks already hold are also looked up in v236, by key and hash.
- The words of a BDB pick count as standing in the row when all of them are there in the same order, other words between allowed. The two cases are counted apart.
- A second reading, or a lattice card, that is not met is looked for inside the whole rows of the source it names, word by word.
- A UBS span record is also whole when it reads as the definition of the meaning.
