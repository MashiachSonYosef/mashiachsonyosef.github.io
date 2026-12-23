# v246 plan: the store, and what pins or records it (WORK IN PROGRESS, saved as it goes)

Status: facts verified so far (trial tree being built in plan/drafts/store-trial, a copy of s45/reader)
- s45 store_version 2882324f8ff3 (653,353 rows, 62 history lines, 24 rounds). v246's index: 3f355ab8a0d0, 528,388 rows, 123,971 keys, 67 history lines (our 62 are an exact prefix, chain unbroken). store_version recomputed (sha256 of the 256 shards' raw bytes in order, first 12 hex) = 3f355ab8a0d0: ok.
- ROUNDS 25 AND 26 ARE ALSO NEEDED (the letter names only 27 and 28). round-27.follows = round-26 a4ebb0fc...; round-26.follows = round-25 f8cb0256.... They are at mo-earlier/moses-v230.2/v2/ledgers/all/whole-units-v1.2/run-1/row-strikes-round-25-v1.json.gz and mo-earlier/moses-v230.3/v2/ledgers/all/whole-units-v1.3/part-a/row-strikes-round-26-v1.json.gz, and on branch whole-entries-v2 (same sha256).
- The tree's readers read only row-strikes-v1.json: row-strikes-follow-v1.mjs must learn rounds beside the record (code on whole-entries-v2) before any tool that follows rows runs.
- apply-sense-openings must NOT run as it is: it would lay `opens` on whole BDB entries (a retexted row keeps key and rank) or crash on a fold.
- apply-row-entries needs two --list files that are NOT on this machine: facts-slot-wiktionary-v1.1.tsv (b16c45ce...) and facts-slot-t-v1.1.tsv (a6e3271c...). Checking for a way round.
- Shard rows: slot 11 (label) on 81,953 rows; slot 10 is null on 4,708 rows that have a label; slot 7 empty everywhere; `opens` on none.
