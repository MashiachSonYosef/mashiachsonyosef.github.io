# v230.1: the unabridged BDB's records read under their own headwords (whole-units-rule-v1, amendment 1)

20 December 2026. Corpus lane (Moses). Written before the v230.1 builder was changed or run. The rule of v230 (`v2/ledgers/all/whole-units-v1/RULE.md`) stands unchanged in every part but the one below.

## What v230 got wrong

v230 decides whether an M46 row is whole by the marked stretches of the M46 records the served dictionary store files under the row's key. The dictionary store files some records under the wrong key. BDB9638, the Biblical Aramaic לְבוּשׁ, writes its headword in `<bdbarc>`, and its line ends with the next record's cross-reference «<bdbarc>לָה</bdbarc> see <bdbheb>לָא</bdbheb>». The store filed it under לא, the first `<bdbheb>` in the line. So at לבוש, v230 saw only the Hebrew record BDB4322. It read row 67, «garment», as part of BDB4322's stretch «garment, clothing, raiment», rewrote it to that stretch, and folded it into row 38. But BDB9638 marks «garment» alone: `<highlightword>garment</highlightword>`. Its own unit lost its row, and Daniel 7:9 word 10's BDB pick stood on no row.

## The amendment

1. **An M46 record's own headword** is the first `<bdbheb>` or `<bdbarc>` in its body, after the navigation line (`</div>`), the same body v230 already reads. Its key is that headword's letters (LETTERS KEY v1.1).
2. **At a key, the M46 records v230 reads are** the dictionary store's records filed under that key, as before, together with every M46 record of the dictionary store whose own headword has that key's letters. One record is read once (by its BDB id).
3. Nothing else changes: the same inputs (the served route store and dictionary store v230 read, proven by replaying v230 to the same 256 shards and the same rows file), the same classes, the same rebuild, the same folding, the same deterministic writing.
4. **Counted apart, not acted on:** the records filed under a key that is not their own headword's. A record filed under a wrong key still counts there, as in v230, so no row of v230 that stood on such a record changes because of it. Whether to take them out is a further step, named and not taken.

## What must hold

- Every row v230 classed `whole` stays `whole` (the amendment only adds stretches).
- Every row that changes class is an M46 row, and each is named with the record that now holds its text whole.
- Two runs give the same bytes.
