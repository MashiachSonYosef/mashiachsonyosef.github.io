# v230.3: the made-spaces lists over the whole rows (whole-units-rule-v1, the made spaces)

21 December 2026. Corpus lane (Moses). Written before the v230.3 runner. The ask: the serving lane's letter `wip/2026-12-21/FOR-MOSES-2026-12-21-made-spaces-over-whole-rows.md` on the notes branch `claude/awesome-hypatia-2pxz43` (commit a3ee576): the made-spaces lists were read over the cut rows, v230 retexted and folded those rows, and the lists need reissuing over the whole rows (store `1623969b89ae`) for every source v230 changed, as v231 reissued the witnessed orders.

## Which lists

The made-spaces lists stand for three sources, the ones whose served text our build made from a tagged file: Strong's via Open Scriptures (M9, `openscriptures_strongs`), BDB via Open Scriptures (M5, `openscriptures_bdb_1906`), and the unabridged BDB (M46, `unabridged_bdb_1906`: its made spaces and its words taken out). Their current lists are relay v188.1's (`made-spaces-v1.1`, `made-spaces-v2.1`), the bytes the page pins. v230 changed rows of all three. The other sources v230 changed (M14, M23, M97) have no list, because their text was never made from tags.

## The rule

1. **The lane's own builders, unchanged.** The lists are built by the builders that built them (relay v168's `build-made-spaces-v1.mjs` for M9 and M5, relay v178's `build-made-spaces-v2.mjs` for M46), each copied unchanged into a scratch tree of its own shape with its own RULE.md, run with the same arguments as relay v188.1 ran them, and checked by its own verifier, which must say AGREE. Each builder's receipt must name its own bytes and its own rule.
2. **The store they read** is the store after v230.2: v230.1's 256 shards, byte for byte, with v230.2's index, version `1623969b89ae`, the first 12 hex of the sha256 over the shards' bytes in name order.
3. **The span store they read** is the span store the page serves now. Relay v188.1 read a copy of 14 November that is no longer on the lane's machine. The page's span store was read on 21 December, and its index and all 39 book files are the bytes of the page lane's tree at commit 28c687f. A list line whose only change is its span counts is counted apart, as the span store's, not v230's.
4. **The lists after** keep the builders' bytes and take the next names: `openscriptures_strongs.made-spaces-v1.2.jsonl`, `openscriptures_bdb_1906.made-spaces-v1.2.jsonl`, `unabridged_bdb_1906.made-spaces-v2.2.jsonl`, `unabridged_bdb_1906.words-taken-out-v2.2.jsonl`.
5. **Every change is explained, line by line, by text.** A line is `same`, `counts` (its row or span counts moved, nothing else), `new`, or `gone`.
   - A line whose row counts moved, a new line and a gone line must each be a route text or a definition text of a row of its source, before or after, under a key round 25 of the row-strikes record touches for that source.
   - A line whose other fields differ while its text is the same stops the run.

   The changes are written line by line (`changes-after-v230-v1.jsonl`).

## What must hold

- Each current list is the bytes the page pins (`data/made-spaces/PIN.json` in the page lane's tree at 28c687f).
- The store read is `1623969b89ae`, by its index and by its shards.
- Both verifiers say AGREE.
- Every change is explained as rule 5 says.
- No path of this machine is in anything written.
- Two runs give the same bytes.

## Amended 21 December 2026, after the first run and before any ship

**Part A comes first: seven rows given back the store's own bytes.** The first run stopped inside relay v178's own builder, at its own guard: «a row of the unabridged BDB serves two texts», 7 times. Before v230, every one of the 8,935 unabridged BDB rows (M46) served one text, its route text and its definition text the same bytes. v230 rewrote the route text of 7 rows to a marked stretch that differs from the store's words only by a mark at its edge, and left the definition text as it was:

- «umri» to «–umri»
- «though I have filled thee with men» to «though I have filled thee with men —»
- «lying down, resting» to «lying down, resting-»
- «plur.» to «plur.:»
- «Ginti» to «Ginti-»
- «wine» to «wine-»
- «infin.» to «infin.:»

v230's own rule says: «A stretch whose closing mark (a colon or stop inside the tag) the store left off is the same words: not counted smaller, not respelled.» «plur.:» and «infin.:» are that case. v230's trim took off the stop as well as the colon, so it never saw them as the same words. A hyphen or a dash at a stretch's edge is the same kind of mark, a mark and not a word, though the rule did not name it.

So, amending whole-units-rule-v1 a second time: **a mark at either edge of a marked stretch (colon, stop, comma, semicolon, hyphen, dash) that the store left off is the same words, and the row keeps the store's own bytes.** For these 7 rows:

1. The route text becomes the store's own words again, which their definition text still holds, byte for byte.
2. The label (slot 11) is the one v230 gives the same case, «marked gloss (<highlight>/<highlightword>), its closing mark left off».

Nothing else changes. The rows keep their ranks, and no row is folded: no other row of the source under the key holds those words, and the builder checks that.

**The records,** as for round 25:
- the store's new version, from the shards' bytes;
- round 26 of the row-strikes record, 7 retexts, shipped beside the record as `row-strikes-round-26-v1.json.gz`;
- the index's history entry, `shard_bytes_total` and `row_strikes`.

No rank is taken, so the struck-ranks record does not change.

**Part B is the made-spaces lists over the store after part A**, by the rule above, unchanged in every other respect. The store they read is part A's, by its version.

**Amended a second time, after the second run and before any ship: what explains a change.** The second run's builders both ran, and both verifiers said AGREE. The run then stopped at rule 5. The M5 line «) hart , stag , deer» moved its row counts, though it is the definition text of one row (איל, rank 28) both before v230 and after.

The current lists were read at store `4d1357b26ca5` with relay v188's landing laid on it (14 November). The store has moved through other rounds since: the entry gate, the names gate and the rounds of the row-strikes record that ran after that store. So a line's change is explained when its text is a route or definition text of a row of its source, before or after, under a key that any round touches since the store the current lists were read at. Those are the record's rounds matched to the index's history after `4d1357b26ca5`, rounds 25 and 26 among them, as the page lane's follower matches them. Each change says which: `v230` where rounds 25 or 26 touch the key for that source, `an earlier round since the lists were read` otherwise. Nothing else in rule 5 changes.

**Corrected before the third run.** «Any round since» is still too narrow. Twenty-six moves of the store's history lie between `4d1357b26ca5` and `6aac5d19a7ee`, and the entry gate, the names gate, the ledger divisions, own pointing and the UBS collocations moved rows without a round of the row-strikes record. What holds a list to the store it is read over is the lane's own verifier, which reads the store by its second road and must say AGREE: that check stands. Rule 5 is therefore this:

- every line is `same`, `counts`, `span counts only`, `new` or `gone`;
- a line whose other fields differ while its text is the same stops the run;
- each changed line is labelled `v230` where rounds 25 or 26 touch a key of its source that holds its text (before or after), and `a move of the store since 14 November` otherwise;
- the two are counted apart.

**Corrected before the fourth run: what makes a change v230's.** The third run labelled every unabridged BDB change «a move since 14 November». But v230 changed rows in their print slots too: it cleared the ledger's divisions (slots 7 and 8) and the closes named in old texts (slot 9). The label read only keys round 25 names by their words. So a change is labelled `v230` where its text stands in any slot of a row of its source that differs between the store before v230 (`2882324f8ff3`) and the store after part A. Otherwise it is labelled `a move of the store since 14 November`.
