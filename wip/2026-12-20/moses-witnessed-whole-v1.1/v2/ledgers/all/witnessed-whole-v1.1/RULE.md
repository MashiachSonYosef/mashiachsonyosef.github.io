# The witnessed orders over whole rows, amended (witnessed-whole-rule-v1.1)

Corpus lane (Moses), v231.1, 20 December 2026. Committed before the runs of this ship. It amends `v2/ledgers/all/witnessed-whole-v1/RULE.md` (v231) and changes nothing else in it.

## The ruling

The owner, 20 December 2026: «if theyre errors go ahead. we justify bro. remove and justify.»

## The amendment

6. **An entry no open row stands on is removed, and the removal is justified.** On the 39 books the record of dictionary kinds (`reader/data/dictionary-kinds-v1.json`) rests some sources shut. Where, over the whole rows of v230, the only rows that give an entry's value whole are rows of sources resting shut on that book, the serving lane's projection cannot re-credit the entry at rest and will not drop it (`tools/regloss-zone.mjs`: «a witnessed reading is re-credited at rest, never dropped»), so it stops. Such an entry leaves its column. The entries are the ones v231's own check named (letter v231, section 4), by book, column and key:
   - `psalms`, `witnessed_entry_and_lists`, `פחד`: «be afraid»
   - `psalms`, `witnessed_entry_and_lists`, `אילת`: «hind»
   - `proverbs`, `witnessed_entry_and_lists`, `אילת`: «hind»

   Each removal has one record in `DEVIATIONS-v1.json` beside the run: what was shipped (book, column, key, text, credit); why it cannot stand (the sources whose rows give the text whole, and the rests-shut entry of the record that shuts each); the rule it would break; what happens instead; that nothing at rest changes; and the ruling, with its date.

7. **Everything else in v231 stays byte for byte.** The order files of the other 37 books are v231's own bytes. In the two books touched, only those entries and their column's two sha256 change, and the column names the keys removed (`removed_with_justification`). The index records the amendment beside v231's counts; v231's change ledger (`changes-v1.jsonl.gz`) is carried unchanged.

## The checks

- A second count by another road, sharing no code with the removal: that every file but the two books and the index is v231's bytes; that the two books differ from v231's only by the three entries and their column's sha256; and, read from the v230 store and the record of kinds directly, that the only rows giving each removed text whole are of sources whose kind the record rests shut.
- Two runs into two empty folders, compared by sha256.
