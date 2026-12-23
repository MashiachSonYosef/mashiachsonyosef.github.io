# Ship 45, area v248: default picks v2 (plan)

STATUS: in progress, notes only below until this line is changed.

## Notes as learned
- v2 dir: S/mo/moses-v248/v2/ledgers/all/default-picks/default-picks-v2/ (39 book ledgers, rows-v2.jsonl.gz, picks-with-no-row-v2.jsonl.gz, receipt-v2.json, RULE.md, RULE-v1.1.md, two scripts)
- bake tool: S/s45/reader/tools/bake-default-picks-v1.mjs (1,493 lines). Check: check-default-picks-v1.mjs (2,534 lines).
- MEASURED on S/s45 (drafts/credit.py, 305,431 word places of the 39 books, off data/resting-lines and the zones): line at rest is PIECE:TAHOT (zone pg pieces) at 304,643, M4 (STEP's own words from the index: 785 stands, 2 bare) at 787, M9 at 1 (II Samuel 7:22:5 «judges», a STEP leaf). So the resting line does NOT read rows on the 39; it reads the zone's pg and the index's step_words. Row wholeness cannot move it except where today's line is bare (II Chronicles 20:35:1, Ezra 3:5:1) and at that one leaf.
- MISSING INPUT: spans-v1/spans-v1.jsonl (1,737,216 bytes, sha256 e700f6e3...) is NOT on this machine; bake refuses without it while data/default-picks/spans-v1/PIN.json exists. The lead must pull it from r2:mishkan/v2/ledgers/all/default-picks/spans-v1/ or carry the spans of today's .bin files.
- MEASURED (drafts/words-same.py): v2's words, laid as the bake lays them, equal every slot of today's data/default-picks/<book>.bin at all 305,431 places (0 differ in step, macula, ubs, bdb). So `places`, `bdb_words` do not move; only the `ledger` header of each book file does. index has/fills/leaves/step_words move only if zones or records do.
- check-default-picks: node laws to change: header text l.1-316; PINNED l.615-617; MEND/R1/R11/R12 l.626-637; expectedPlaces l.645-722; D1 l.747-865; D2 l.867-955; D20 NAMED l.1172-1253 (ROW_M own-source test must read `also`); harness H1/H2/H15 l.2360-2440. Baseline (ship 43): D1 a-c, D2, D20 cells "not judged here: the ledger is not on this machine"; D4 D6 D15 D17 red on the page (tabled controls); check-default-spans S3 x3 red (page opens on STEP since ship 24), S2 recount not judged.
- `also`: v246 folds same words to one row; bake's pillOf (l.627-634), l.1016 and check's todayAt (l.1019), D20 judge "own source" by the row's M (slot 3) only: must become M or slot-10 `also`.
