# v230.2: the whole-units change written into the store's own records (whole-units-rule-v1, bookkeeping)

21 December 2026. Corpus lane (Moses). Written before the v230.2 builder. The ask: the serving lane's letter `wip/2026-12-21/FOR-MOSES-2026-12-21-v230.1-bookkeeping.md` on the notes branch `claude/awesome-hypatia-2pxz43` (commit 49bd643).

## What is wrong

v230 and v230.1 changed the route store's shards but none of the records that describe them. The index still counts the store before the change (653,353 routes; the shards hold 537,883) and keeps its old version name. No rank v230 folded is typed in the struck-ranks record. No round of the row-strikes record names a row v230 retexted or folded, so a row an earlier landing put down and v230 took cannot be followed.

## The rule

v230.2 writes, for v230.1's change, the same four records the page lane's own row strike writes for any change of the store (`tools/strike-rows-v1.mjs`), in the same shapes:

1. **The version.** The store's new version is the first 12 hex of the sha256 over its shard files' bytes, in name order. The version before is the index's own (`2882324f8ff3`).
2. **One round of the row-strikes record** (`reader/data/row-strikes-v1.json`), added after the 24 already there:
   - every row before whose route text v230.1 changed, its rank kept, is a `retext` with the new text;
   - every row before whose rank v230.1 no longer holds is a `retext` folded into the row that now holds its unit (`folded_into`, the rank and source of that row);
   - each with the row as it stood before, whole.

   A row whose route text did not change is not in the round. The round names the list it was made from, a file of this ship.
3. **The typed hole** (`route-store/struck-ranks-v1.json.gz`): one `made` entry for this change, and `[rank, source, {"folded_into": [rank, source]}]` for each folded rank, added beside the others. No rank already typed is touched.
4. **The index** (`route-store/index.json`, v230.1's):
   - `counts.keys`, `routes`, `shards` and `shard_bytes_total` are what the shards hold;
   - `counts.cuts_by_source` is, per source, the rows whose slot 5 is 1, as the shards hold them, with `readings_that_are_a_cut_of_a_sibling_record` its sum;
   - `store_version` is the new version;
   - `store_version_history` gains `{was, now, why, on}`, whose `on` is the round's `ran_at`;
   - `row_strikes.cumulative` is recomputed from the record.

   Counts the index keeps about the build that divided rows, which the shards cannot recount, are left as they are and named in the letter.

## What must hold

- The store before is v230's input, proven as in v230.1: the index's version is `2882324f8ff3`, and the sha256 over its shards gives that version.
- Every rank of the store after was a rank of the store before, at the same key, of the same source.
- Every folded rank names exactly one row of the same source at the same key that holds its unit's text.
- The shards are not changed: they are v230.1's, byte for byte.
- The five checks the letter names pass over v230.1's shards with these records, run in a copy of the page lane's tree: check-route-store-exact-k L5 and L9, check-store-continuity C5, check-landings G4, check-fold-strike-landing F4 and F6, and check-audit-calls A4 and A6.
- Two runs give the same bytes.

## Amended 21 December 2026, after the first runs and before any ship

The first runs taught six things, and the owner gave one word; each is written here before the builder was changed for it:

1. **Rows sharing a rank.** The store before holds 127,770 rows that share a rank with an earlier row of the same source: the build's pieces of one route. Each is followed by its own name (key, rank, source, sha16 of its words). The row that holds its unit after is found by its unit's words, at the same key and source. The first row before to reach a row at its own rank is that row (a `retext` when its words changed); every other row before is folded into the row that holds its unit.
2. **Two units for one row.** v230 wrote two units for each of 145,002 rows of Strong's Hebrew Wikisource edition (M14): the text before «:» and the King James list after it. A row goes to the unit that holds its own words; where both or neither do, to the first. A row after that no row before reaches at its own rank is a row v230 made, and the round records it as `land`.
3. **One name, once.** 61 rows before repeat an earlier row's name exactly (same key, rank, source and words). The follower refuses a round that names one row twice, so the round names each name once, by what its first copy did; the repeat is counted and typed, not named again.
4. **Every taken row is typed.** The struck-ranks record types every row a round takes, one entry each, as the row strike types a rejoin's taken rows, including where the rank still stands. A row taken at a rank the record already typed is counted as `ranks_already_typed`. Holes alone were not enough: check-store-continuity C3 adds the record up that way.
5. **The size of the record.** With every folded row repeated whole and its unit's words written beside it, the row-strikes record weighs 222 MB. That is over the 100 MB one file may weigh in the page lane's repository. A folded row is therefore written by its name (key, rank, source, route) and `folded_into` alone. The follower reads nothing more of a fold, and the row before stands whole in the store before (version `2882324f8ff3`, the page lane's commit 28c687f). A retext keeps its row whole and its new words, and a landing keeps its row whole and its `land` record, as the row strike writes them. Rule item 2's «each with the row as it stood before, whole» is amended to this.
6. **Which of two units, by v230's own reason.** Where a Strong's Wikisource row's words stand in both its units (as «measure» at סאה does), the unit is the one v230's own reason for that row names: a row v230 calls «a rendering cut out of the King James list» goes to the King James list. Only where v230's reason names neither does the first rule of amendment 2 decide.
7. **The round beside the record, not in it** (the owner's word of 21 December, on the page lane's advice). The record with this round inside it weighs 93 MB, near the 100 MB a file may weigh in the page lane's repository, and the page never loads it. So the 25th round ships as its own gzipped file beside the record, `row-strikes-round-25-v1.json.gz`, and `row-strikes-v1.json` is not changed: it keeps its 24 rounds, byte for byte. The round file names the record it follows (its sha256), its place (25), and the cumulative figures with this round counted. The index's history entry and its `row_strikes.cumulative` count the round, and the index names the file beside the record. The page lane teaches its tools to read the round there. The round inside the file is the same JSON, value for value, as the 25th round the checks were run with.
