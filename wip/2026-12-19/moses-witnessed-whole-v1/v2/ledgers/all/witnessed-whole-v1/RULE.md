# The witnessed orders, reissued over whole rows (witnessed-whole-rule-v1)

Corpus lane (Moses), v231, 19 December 2026. Committed before the runs of this ship.

## The ask

The serving lane could not project the 39 books over the whole rows of v230: the witnessed orders (orders-witnessed-v2.7, build moses-orders-rebase-v2.1, kept in the tree as `reader/data/witnessed-orders-v2.7`) were shipped as texts cut from the old rows, and over whole rows its projection refuses (2 Samuel, at גלעד). The owner asked that they be reissued so the whole entries can go onto the page. The owner's ruling stands over this ship as over v230: «lets not force a definition to be smaller just for aesthetics»; «we want to parse every dictionary exactly by its own rules so if strong likes long winded run on sentences let him».

## What a witnessed column is, and what this ship keeps

A witnessed column says, for a key of a book, which reading leads under that order, and its credit. The three columns: `witnessed_same_place` (a source gives this reading at this verse), `witnessed_entry` (in its entry for the word), `witnessed_entry_and_lists` (in its entry or its word lists). Their shipped values are «served row text, verbatim bytes; nothing joined, trimmed or typed».

This ship does not choose again which reading wins. The lane's choice in v2.7 was a row: the credited source's served row at that key. This ship keeps that row and carries it to what v230 made of it.

## The rule

1. **The row the lane chose.** For each shipped entry (book, column, key, text, credit), the row is the one the serving lane's bake finds today: the served store's `rowOfText(key, text, ids)`, the ids being the credit's `by`, or the ids of its label (`tools/gloss-store-v1.mjs`, as `tools/bake-witnessed-order-v1.mjs` calls it).
2. **That row, whole.** In the v230 store (`v2/ledgers/all/whole-units-v1/run-1/route-store/`), the rows of the same source at the same key whose text, as it prints, holds the shipped text as whole words: spaces aside, with no letter or digit touching it on either side. Taken in this order: the row whose text is the shipped text itself; else a row in which the shipped text is one item between its commas or semicolons; else the row at the same rank as the chosen row; else the first in the store's order. Its text, verbatim bytes, is the reissued value.

   (v1.1, before the runs of this ship: a trial run took «cave» as held by Strong's «a cavern (as dark)», because the first wording asked only that the text stand inside the row. Under the second wording «cave» is held by Strong's King James list «cave, den, hole.», where the lane's row cut it from.)
3. **The credit.** Where the value is the shipped text itself (the lane's row was whole already), the lane's own credit stands, verbatim. Where the value is made whole, the credit is built from that row as the serving lane builds a credit (`tools/gloss-m-v1.mjs`): the row's own source for `lic`, `m`, `y` and `wy`; `by` every source that carries the reissued text; `alt` the reading that leads when every carrier in `by` is off. Marked `built_from_row`, as the lane marks a credit it builds from the served row.

   (v1.2, before the runs of this ship: a trial run built a new credit for every entry, and at 37 entries whose row prints as a note its `by` named other sources than its `m`. An entry the reissue does not change keeps the lane's credit, so nothing the lane shipped changes where its row was whole.)
4. **Where the rule finds nothing, the entry is dropped, typed with its reason**: no served row accounts for the shipped text today (the bake drops these too), or the chosen row has no whole row in the v230 store that holds its text. A dropped key leaves the column, and the page reads the base table there, as it does for any key a column does not hold.
5. **Nothing else changes.** No reading is written or picked by a model; every value is a row's own bytes. No source text is edited. The three columns keep their names, their files' schema (`WITNESSED_ORDERS_SHIPPED_V1`) and their keys, less the dropped ones.

## The checks

- A second count by another road, sharing no code with the build: it reads the shipped files, the v230 store and the reissue directly, and checks that every reissued value is a whole row's text of a source its credit names, holding the shipped text, and counts unchanged, made whole and dropped by its own reading.
- Two runs into two empty folders, compared by sha256.
- The serving lane's own bake and projection run over the 39 books against the v230 store, into scratch, and what they refuse is reported.
