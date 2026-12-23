# v246 plan: the store, and what pins or records it (WORK IN PROGRESS, saved as it goes)

Status: skeleton. Facts verified so far:
- s45 store_version 2882324f8ff3 (653,353 rows, 62 history lines, 24 rounds). v246's index: 3f355ab8a0d0, 528,388 rows, 123,971 keys, 67 history lines (our 62 are an exact prefix, chain unbroken).
- ROUNDS 25 AND 26 ARE ALSO NEEDED (the letter names only 27 and 28). round-27.follows = round-26 a4ebb0fc...; round-26.follows = round-25 f8cb0256.... They are at mo-earlier/moses-v230.2/.../run-1/row-strikes-round-25-v1.json.gz and mo-earlier/moses-v230.3/.../part-a/row-strikes-round-26-v1.json.gz, and on branch whole-entries-v2.
- The tree's readers read only row-strikes-v1.json: row-strikes-follow-v1.mjs must learn rounds beside the record (code exists on whole-entries-v2) before any tool that follows rows runs.
