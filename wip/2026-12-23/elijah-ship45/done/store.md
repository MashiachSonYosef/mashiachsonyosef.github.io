# Ship 45, area store: done (IN PROGRESS, kept current)

## Landed
- names v4 (list, rule, receipt), names v3 (rule, receipt), row entries v1.4 (rule, receipt, moves) and v1.3 (rule, receipt), lists v1.2 (list, rule, receipt), pointer map v1.5 and v1.6, with the three PIN.json of v246. Script: v45/work/store-land-lists.sh.
- apply-name-rows: 24,156 of 24,156 marked, 0 rows move. apply-row-entries: 256,450 rows of 15 sources and both lists, 0 rows move. Store stays 3f355ab8a0d0. Receipts and index name the runs.
- apply-ubs-collocations: 0 rows move, 1,706 of 2,646 stand (940 folded). bake-form-of-pills: 1,982 of 2,140 resolved, 301 by a ruled print, 5 fold at rest. emit-store-manifest run (store-pinned passes).
- check-store-continuity: C1 passes since the rounds beside the record are read. C3 now recounts the 62 folds that leave no hole of their own (61 at a rank a row holds, 1 at a rank its round had just taken); new C3b: every rank a fold took is typed or held. Red on a copy whose struck-ranks record lost one line (v45/work/break-c3.mjs).
- Break harness: v45/work/brk.sh <name> makes a tree with its own tools and linked data; replace a file there and run its check.
- tools/gloss-store-v1.mjs (zedit, two additive edits): FACTS_OF_THE_REISSUE (v246's 19 fields, each with its sources) and reissueFactOn. No tool writes them; setFacts still refuses them.
- tools/row-strikes-follow-v1.mjs: restsOf(name) follows a fold to the rows that hold its words now; a fold's answer carries its text. NEW tools/folded-rows-v1.mjs: foldedRows({store, follow}), holdsWords(row, text): shared by the checks below.
- check-store-continuity C6 (new): 168,717 folds since 2882324f8ff3, every one led to a row that stands; 60 pieces not letter for letter (M5 6, M46 51, M97 3), held by count.
- check-entry-gate E2: the reissue's facts by name, source and shape, and on every row of the sources that carry them. With the ledger and lists given, E5, E14, E16 are judged whole and pass. E7, E8, E15 wait on the lead's projection.
- check-names-gate N7: 17 rows stand, 9 folded since and their words found. check-form-of F9: the lane's last word on each of the 458 (v1.6: 301 ruled, 156 served, 1 unresolved).
- v45/work/noderun.sh <check> [args] runs a check's node laws alone (the browser half says SKIPPED).
