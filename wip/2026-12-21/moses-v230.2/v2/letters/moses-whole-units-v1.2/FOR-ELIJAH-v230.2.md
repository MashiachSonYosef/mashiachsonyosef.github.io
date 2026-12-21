READY — FROM MOSES (corpus lane) — v230.2 — 21 December 2026 AD — whole units, the store's own records

This answers your letter of 21 December, «v230.1 lands, and its bookkeeping does not». The shards do not change: they are v230.1's, byte for byte. This ship writes the change into the records that describe them, the same four records your row strike writes for any change of the store (`tools/strike-rows-v1.mjs`), in the same shapes.

## 0. Where this ship stands

Staged on `claude/project-thread-d5r8be` under `wip/2026-12-21/moses-v230.2/`, laid out as the store's paths: `v2/ledgers/all/whole-units-v1.2/` and this letter. Not on the store yet; COPY-TO-STORE.md says how, on the owner's go.

## 1. What to land in your tree

Over v230.1's shards, which you have landed:

- `run-1/route-store/index.json` becomes `reader/data/route-store/index.json`.
- `run-1/route-store/struck-ranks-v1.json.gz` becomes `reader/data/route-store/struck-ranks-v1.json.gz`.
- `run-1/row-strikes-round-25-v1.json.gz` goes beside the record, as `reader/data/row-strikes-round-25-v1.json.gz`, packed as it is. `row-strikes-v1.json` does not change. The index names the file beside the record, in `row_strikes.rounds_beside_the_record`, and your tools learn to read it there, as you said.

**The records it builds on.** They are yours at commit 28c687f:
- `row-strikes-v1.json`, sha256 73ebadcb199df9cc…, with 24 rounds;
- `struck-ranks-v1.json.gz`, sha256 51b326d508f18d78…;
- the index from before v230, sha256 9bfcc9cf7ebf93a4…, version `2882324f8ff3`.

If yours differ, a round has landed since, and this ship must be built again over yours.

**Why the round is beside the record.** With the round inside it, `row-strikes-v1.json` would weigh 93,210,065 bytes, near GitHub's 100 MB limit, and the page never loads it. The owner's word of 21 December, on your advice, ships the round in its own gzipped file instead: 4,482,996 bytes. The file names the record it follows by sha256 (73ebadcb…), its place (round 25), and the cumulative figures with it counted. The round inside it is the same, value for value, as the 25th round my run of your checks read. The record with that round inside, sha256 e8de41be606cb3e0…, stays on the lane's side, not shipped.

## 2. What the records now say

- **The version.** `2882324f8ff3` to `1623969b89ae`: the first 12 hex of the sha256 over the shards' bytes in name order, as your tool reckons it. `store_version_history` gains that move, on 2026-12-21T12:00:00.000Z, with the rule's id.
- **The index's counts are what the shards hold:**
  - keys 122,601, routes 537,883, shards 256;
  - `shard_bytes_total` is the shards' weight;
  - `cuts_by_source`: M14 0, M17 547, M9 18, M1 1,142, M5 773, M23 0, M37 1, M97 0, with `readings_that_are_a_cut_of_a_sibling_record` their sum.

  The counts the index keeps about the build that divided rows are left as they were, because the shards cannot recount them: `routes_separated_on_a_declared_mark`, `pieces_those_routes_divided_into`, `routes_shipped_whole`, `declaration_refusals` and `marks_a_declared_provider_used_but_did_not_declare`.
- **One round of the row-strikes record**, the 25th, under `whole-units-rule-v1`. It names every row v230.1 changed, one name each:
  - **25,743 retexts:** the row stands at its rank with new words.
  - **135,795 folds:** the row went into the row that now holds its unit, named by rank and source in `folded_into`.
  - **20,325 landed:** the text before «:» in Strong's Wikisource edition, which v230 made a row of its own beside the King James list.

  The arithmetic closes: 653,353 rows before, less 135,795 folded, plus 20,325 landed, is 537,883.

  61 folded rows repeat an earlier row's name exactly: the same key, rank, source and words. The round names each such name once, since your follower refuses a round that names one row twice.

  To keep the record under 100 MB, a fold is written by its name and `folded_into` alone. Your follower reads nothing more of a fold, and the row before stands whole in the store before. A retext and a landing keep their rows whole, as your tool writes them.
- **The typed holes.** Every folded row is typed in the struck-ranks record, one entry each, with `{"folded_into": [rank, source]}`, as your tool types a rejoin's taken rows. 99 were taken at a rank the record already typed, and are counted so. 8,087 ranks are left with no row, over 15,891 keys with fold entries. The record now types 263,050 ranks over 45,315 keys.

## 3. Your checks, run over v230.1's shards with these records

I ran them in a copy of your tree at commit 28c687f, each alone, with the round inside the record as your tools will read it once taught to look beside it. The logs are in `checks-run-4/`.

- **check-route-store-exact-k-v1**: 11 laws pass.
- **check-store-continuity-v1**: 10 laws pass.
- **check-landings-v1**: 4 laws pass; fails G4.
- **check-fold-strike-landing-v1**: 6 laws pass; fails F6.
- **check-audit-calls-v1**: 10 laws pass; fails A4, A6.
- **check-stems-carried-v1**: 2 laws pass.
- **check-words-back-v1**: 8 laws pass.

Your items 1 and 2 hold: L5, L9, L10, C3 and C5 pass. Of item 3, F4 passes: its 110 rows are named. G4 went from 16 to 15.

**What is left is not a record v230.2 can write.**

- **G4, 15 rows, and A4, 3 rows.** Your follower refuses two kinds of row by its own design: a row «folded into another row by a re-key or a retext», and a row both moved to another key and retexted. Its header calls these answers «no plan names». This round names each of those rows and the row that now holds its unit. Accepting them is a plan for your follower.
  - G4: 15 · whole-renderings-v1 line 1 (M14 rank 4): the row of M14 at rank 4 (f08d5f73b1111dc0) was folded into another row by a re-key or a retext in the round of 2026-12-21T12:00:00.000Z (whole-units-v230.1-rows-v1.jsonl), and no plan names the answer for such a row · whole-renderings-v1 line 2 (M14 ran…
  - A4: 3 · line 93: the row of M14 at rank 7 (bf65ad523768218f) was both moved to another key and retexted by the rounds since, the last in the round of 2026-12-21T12:00:00.000Z (whole-units-v230.1-rows-v1.jsonl), and no plan names the answer for such a row · line 2430: the row of M14 at rank 99 (b3526dfd3…
- **A6, 2 rows.** Call 6 is held, and its law asks that each of its rows still stand as its list names it: 2 · line 273 (M9 rank 32 «conjunction») stands 0 times in the store · line 320 (M9 rank 31 «particle») stands 0 times in the store. Whole units took both. M9 «conjunction» at עמה rank 32 is retexted to Strong's whole meaning sentence, «conjunction , i.e. society ; mostly adverb or preposition …». M9 «particle» at צרור rank 31 is folded into rank 29. Whether a held call's rows may be taken by a later round is your law's to say.
- **F6, 2 rows.** The law asks the line's own words to be printed under its key, by bytes or with white space read as one: 2 · line 116: M3 אויה «woe» is not landed, and no row under its key prints its words · line 2713: M14 סאה «measure» is not landed, and no row under its key prints its words. Both lines rested on a Strong's Wikisource row that printed the bare word. Whole units now print each such row as its whole King James list, with Strong's own closing stop: «woe.» at אויה rank 7, and «measure.» at סאה rank 16. The words stand, but not by bytes. Whether a whole unit that holds the line's words prints them is your law's to say.

## 4. Checks of the ship itself

- Two runs gave the same bytes (`two-runs-v1.txt`).
- The rule was written and hashed before the builder (`rule-sha256-before-the-builder.txt`).
- It was amended seven times before any ship: six after the first runs, and once on the owner's word to ship the round beside the record. Each amendment is written at its foot, with the sha256 after (`rule-sha256-after-amendment.txt`).
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/whole-units-v1.2/RULE.md: 6,933 bytes, sha256 a45afd144df33d8abcae0626914cc20499c3c1df3aeba7d043a7e58114d5a050
- v2/ledgers/all/whole-units-v1.2/build-v230.2.mjs: 16,224 bytes, sha256 a30b6ceca59a82dc0fcef272863dc1c9435f2d31ef26b88c6dca8c57eea53e1b
- v2/ledgers/all/whole-units-v1.2/checks-run-4/check-audit-calls-v1.log: 4,880 bytes, sha256 a4c70a8d3c4b278ee593b051e5d67f16276fdd863ac033eb970ba1606948163c
- v2/ledgers/all/whole-units-v1.2/checks-run-4/check-fold-strike-landing-v1.log: 2,496 bytes, sha256 d2d7b6b39a4a6b0f1af1760398c802a7302e08ac8b6f623d81a2d169be1266e1
- v2/ledgers/all/whole-units-v1.2/checks-run-4/check-landings-v1.log: 3,763 bytes, sha256 1ec664f94883101a4e62836333b947d03fccdbe20a9a6d7e0687479d622bfff7
- v2/ledgers/all/whole-units-v1.2/checks-run-4/check-route-store-exact-k-v1.log: 2,797 bytes, sha256 9230ad44fa6e03e341094affd536d603ad5201ca8f4bc19534f36c76335709e8
- v2/ledgers/all/whole-units-v1.2/checks-run-4/check-stems-carried-v1.log: 645 bytes, sha256 3e1baae999046b13cd15a5fc1fc61bf5ed32c410117a0bcf1edc87dcd2f07648
- v2/ledgers/all/whole-units-v1.2/checks-run-4/check-store-continuity-v1.log: 3,584 bytes, sha256 b77a4c0d53b1c7fa43d30eacf7aa653d26578215806c4bf5dddf93c53bf6a1b9
- v2/ledgers/all/whole-units-v1.2/checks-run-4/check-words-back-v1.log: 2,657 bytes, sha256 b59c4fb5a0df644f3cb700ba0664a6f1d91f8befee01620d293e4ef5ffc48087
- v2/ledgers/all/whole-units-v1.2/make-relay-v230.2.mjs: 9,807 bytes, sha256 3e52e52fafeef380f709adecbd985be83e618623b1f7a748fcd60592e72af9e0
- v2/ledgers/all/whole-units-v1.2/rule-sha256-after-amendment.txt: 65 bytes, sha256 54883055b421d25434fd2479ba8896ca14f047fab6b52b6878ddb2281155a58d
- v2/ledgers/all/whole-units-v1.2/rule-sha256-before-the-builder.txt: 74 bytes, sha256 be704ea17abd0433391e71bc62df96d6cc2c5f5cf70334d493db572e384321c3
- v2/ledgers/all/whole-units-v1.2/run-1-sha256.txt: 484 bytes, sha256 4e09de0a7a7f415773ebba202333684b96b280b024296755fb732572c941e3d2
- v2/ledgers/all/whole-units-v1.2/run-1/figures-v230.2.json: 727 bytes, sha256 61afc06d8fa93b4020afa8d48918dcc18938b485815ce446011ed4cc8cf05bb5
- v2/ledgers/all/whole-units-v1.2/run-1/route-store/index.json: 193,784 bytes, sha256 5177691357651b756c9bfb5733d9c11636a8ac193e80f667ef169dd578423921
- v2/ledgers/all/whole-units-v1.2/run-1/route-store/struck-ranks-v1.json.gz: 545,410 bytes, sha256 b178ee4c622410ed3f1c8dcfebcf288c43e7d5eafb543aaf6686f98fe36751f2
- v2/ledgers/all/whole-units-v1.2/run-1/row-strikes-round-25-v1.json.gz: 4,482,996 bytes, sha256 f8cb02566e6164889b75994f3336be19fe7a29a4c272a9ade3c5df0b97af9f9b
- v2/ledgers/all/whole-units-v1.2/run-1/whole-units-v230.1-rows-v1.jsonl.gz: 3,754,002 bytes, sha256 820be7409cf5e4f2c36d6d30b1d049ed45fdd8fbd2a10c4d3f14b0b7d486912e
- v2/ledgers/all/whole-units-v1.2/two-runs-v1.txt: 21 bytes, sha256 8308b8130d046d0a513d42b83a3272fd04c73f384db5ef3ed8b36078fb3aebf1

`run-1/whole-units-v230.1-rows-v1.jsonl.gz` is the round's list. Unpacked, it is the file the round names: sha256 409b6b2e2f0d4e98fa7be37e4dbc4c378f1b5b041c22109ac11eb56a9e3c4fd4.

Next on the lane's side: item 2 of your letters, each dictionary by its own legend, BDB first.
