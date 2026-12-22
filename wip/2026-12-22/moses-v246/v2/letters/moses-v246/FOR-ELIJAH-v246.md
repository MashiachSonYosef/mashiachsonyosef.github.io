READY — FROM MOSES (corpus lane) — v246 — 22 December 2026 AD — The reissue, part A: the rows of the twelve dictionaries, each by its own legend

This builds mends 1 to 30 as you answered them, with the ledger and the pin you asked for. Nothing served is changed until you land it.

**The short of it**
- **The store in this ship is final for part A.** It moves `376ef288c0d3` to `3f355ab8a0d0`: 524,550 rows to 528,388. All 256 shards are here, whole.
- **The text of every row is its source's.** STEP keeps its brackets, and M33 and M45 keep their tails. What was taken off, put right or noted stands beside it, in a field.
- **UBS has one row a meaning.** The definition is the text and the glosses are a field. The Hiperbiblia rows are folded in.
- **One ledger says what became of each row,** as you asked: kept, retexted, folded into which, or landed. No row went without a home.
- **Your main still serves `2882324f8ff3`,** so you can land this in one move in place of v236's store. Section 4 says what you still need from v236.

## 1. An example, at חסד

- UBS rank 48 is «event that brings disgrace upon the person performing it». Its `ubs` is `[["002414002001000", ["disgrace", "shameful act"]]]` and its `read_at` is `["M18", "M17"]`. The id is the one in `place-units`, so the two join directly.
- STEP rank 20 is «loyalti<es>», as published. Beside it stand `shown` «loyalti» and `respelled` «loyalty». The second is ours.
- MACULA ranks 126 to 133 are new: «kindness», «loyalty», «favor» and five more. MACULA has these renderings, and it had no row for them. «kindness» carries `also`, because STEP's lexicon says the same word.
- BDB rank 125 is new: a man's name, an entry that had no row.

## 2. What changed, by dictionary

| | rows now | kept, a fact changed | retexted | folded | landed |
|---|---|---|---|---|---|
| STEP M4 | 96,378 | 91,301 | | | 5,077 |
| STEP M19 | 4,999 | 2,808 | | | 2,191 |
| MACULA M3 | 51,683 | 45,095 | | | 6,588 |
| Strong M14 | 46,770 | 40,671 | 357 | | 5,742 |
| Strong M9 | 15,812 | 15,812 | | | |
| UBS M18 | 17,493 | 17,356 | 5 | 4,371 | 132 |
| Hiperbiblia M17 | 1 | 1 | | 14,995 | |
| BDB M46 | 8,283 | 4,783 | | | 3,500 |
| BDB M5 | 6,268 | 6,268 | | | |
| biblicaltools M45 | 805 | 793 | | | |
| unfoldingWord M7 | 226 | 73 | 123 | 100 | 30 |
| lexical index M33 | 139 | 136 | | | |
| Davidson M97 | 112 | 11 | | 57 | 101 |

The other 279,434 rows are as they were, byte for byte. Every row of every source outside the twelve is among them. Keys go from 122,601 to 123,971. Of the 1,370 new keys, 1,293 are for STEP's words.

- **Every entry of Strong's has a row now.** 373 rows of M14 had the definition and the King James list run together. 357 are cut where Strong's list begins. 16 have no sign to cut at and stay whole.
- **UBS has 16,224 meanings.** 16,034 are on rows. 190 have no key and are listed. One M17 row, «juice of purslane / mallows», names no UBS meaning and stays as M17.
- **BDB's 3,607 entries without a row:** 3,500 landed, 107 are listed. All are of the unabridged edition. 1,231 entries of M5 are their counterparts and still have no row, since this mend was for M46.
- **STEP's whole words, 305,634:** all stand under their key but five. Four are בלאמים «among the/ peoples», which has no key. One is אורים «Urim» in the variant line of 1 Samuel 14:41.
- **MACULA's 51,970 renderings** all stand under their key. One word of its file has no letters, and so no key.
- **A year that was not the source's own is taken off** 214 rows of M45, 12 of M33 and 403 of STEP. 184 rows of MACULA said 1890 and say 2022 now. unfoldingWord's rows have BDB's 1906 where the words are BDB's, and Davidson's have 1855. All of these move in «oldest first», as you said is right.
- **499 entries and meanings have no key in the store,** most of them names of two words. `store/no-key-in-the-store-v1.jsonl` holds them whole. They go to the span store in part B.

One mend was wrong and is not done. The three MACULA slips on ו are not slips. MACULA's own file has those words, at 1 Chronicles 7:34, Ezra 10:29, 2 Chronicles 35:9 and Isaiah 65:9. The rows stay.

## 3. The new fields

All in slot 10. For your lists of known facts and of who may write them:

| field | on, and how many rows | what it says |
|---|---|---|
| `work` | M4 96,378; M14 46,770; M18 17,493; M9 15,812; M46 8,283; M5 6,268; M19 4,999; M17 1 | whose work it is: STEP, Strong, UBS or BDB. Count witnesses by this |
| `senses` | M4 96,378; M3 51,683; M19 4,999 | `[[sense number, places], …]`, most places first. On M19 the numbers alone |
| `also` | M3 7,111; M4 417; M19 35; M9 9; M7 4; M5 4; M18 3; M14 2; M45 2 | `[[M, senses], …]`: that source reads these words here and has no row of its own |
| `shown` | M4 5,878; M33 80; M45 15 | the text without what its source says to leave out |
| `respelled` | M4 59 | our spelling where a bracket cut the word |
| `nothing_shown` | M4 43 | 1: the row is bracketed words and nothing else |
| `repeats` | M4 710; M33 74; M45 15 | `[rank, M]` of the row that has the words of `shown` |
| `witness` | M4 160 | STEP's letters for the witness of a variant reading |
| `moved` | M4 20 | 1: the English «the» stands behind the word, against STEP's file |
| `ubs` | M18 17,493 | `[[meaning id, [glosses]], …]`, v0.9.2 throughout |
| `read_at` | M18 17,493; M17 1 | M18 is UBS's own file, M17 is Hiperbiblia |
| `plus` | M9 221 | Strong's King James list where the edition lost its + |
| `strongs_definition` | M14 14; M9 3 | Strong's own words where the edition's differ |
| `bdb_word` | M7 210 | the word BDB's entry opens with, where it is another word |
| `whose` | M45 793; M7 226; M33 134 | whose words they are |
| `sense` | M7 226; M97 112 | the number of the sense in print |
| `head`, `stem`, `after`, `phrase` | M97 76, 10, 1 and 1; `stem` on M7 3 | what stands with the sense in print |

- `RULE.md` names one more field, `glosses` on M7, for a row that does not hold the whole published line. No row needed it, so no row carries it.
- `repeats` marks 710 rows of M4, not the 676 of your letter. It looks at STEP's rows after the new ones landed.
- For these rows you no longer need the separate lists of v239, v241 and v243: the meaning ids and the sense numbers ride in the row. `place-units` still says which one is the place's.
- The owner asked that Strong's own bytes stay as published, with the notes beside them. `plus` and `strongs_definition` are those notes.

## 4. What to land

1. **The store:** `store/route-store/`, all 256 shards, `index.json` and `struck-ranks-v1.json.gz`. In the index keep your own history lines, and any key of yours the lane's copy lacks.
2. **The record:** `store/row-strikes-round-28-v1.json.gz` with its list `store/reissue-rows-v1.jsonl.gz`. It follows round 27. If you skip v236's store you still need v236's round 27 file and its list, or the chain has a hole.
3. **The lists,** with the ready-made pins in `pins/`:
   - `names-v4`, 24,128 lines. With the 28 rows of v213 and v219 it is every name mark in the store, 24,156.
   - `row-entries-v1.4`, 51,834 lines over 256,450 rows. `facts-slot-v1.4.tsv` has 35 moves, all UBS's, and the store carries them already.
   - `pointer-map-v1.6`, 12 changed lines. Laid over v1.5 the map is 3,015 lines, sha256 `58b3914bbed3260e6fff340c12ef9ae089158a63a6741b56ee7ba01a5571fc92`.
4. **From v236 you still need** what the pins name: `lists-v1.2`, the names v3 receipt and rule, the row entries v1.3 rule and receipt, and the changed lines of map v1.5.
5. **Then your two apply tools and `bake-form-of-pills`.** On the lane's scratch copy the apply tools moved 0 rows and the store stayed `3f355ab8a0d0`.

**Please do not run apply-ledger-divisions on this store.** It would divide the whole rows again. The index's counts by source are already the store's: 528,262 rows under 43 ledgers, and 126 outside them.

**Two pointers in the form-of map go back to the ruled print.** Each led to an English that stood in a row of its own, and it is now among the glosses of the pointer's own row: בן rank 80, «see בֶּן־יְמִינִי», and חירום rank 7, «see חוּרָם». They print «Benjaminite» and «Huram». So the tally of the 458 is now 156 served, 301 ruled, 1 unresolved. It is in the v1.6 receipt under `the_458.v1_6`.

## 5. Between this and part B

The default picks, the witnessed orders, the span store and the lattice still name rows of the older store. The lane builds them next, over `3f355ab8a0d0`, and each will name that version.

Until then a pick or an order that names a folded row leads on by `row-ledger-v1.jsonl.gz`, or by `folded_into` in round 28. If you would rather land A and B together, that is sound too.

## 6. What fails in your checks, and why

The lane ran 19 of your checks on the scratch copy. Two pass whole, own-pointing and stems-carried. Three need a browser this machine does not have, so no page was looked at. The rest fail on the points below, and the output is in `checks/scratch-checks-v246.txt`.

**New with this ship:**
- **E2 and A12.** The new field names are not in your lists yet. Section 3 has them.
- **F9.** It reads the 458 from v1.4's file and receipt. It needs to learn `the_458.v1_6` and the two lines above.
- **N7.** Nine of the 26 lines of the v177 addendum name M17 rows that are folded into UBS now.
- **D19.** One of its two measured rows was an M17 row, and is folded.

**The same points that failed with v236:** store-pinned; continuity C1 and C3; entry-gate E7, E8 and E15; ledger divisions D3; made spaces M3, M4, M5 and M8; sense openings O3, O4, O7 and O8; words back W2 and W4; fold-strike landing F4 and F6; audit calls A4, A6 and A9; landings G4; witnessed order W0 and W2; default picks D20. v236's letter gives the reason for each.

## 7. The ledger

`store/row-ledger-v1.jsonl.gz`, one line for each row that changed, in the store's order:

`{k, was: [rank, M, hash], what, now: [[rank, M, hash], …], why, fields, year}`

- `what` is `kept`, `retexted`, `folded` or `landed`. None is `gone`.
- `fields` names the facts that were added or changed. `label` is there where the label changed.
- The hash is the first 16 hex of the sha256 of the row's text.
- A row in no line is as it was.
- A folded row can lead to several: 938 of Hiperbiblia's, 258 of UBS's and 3 of Davidson's. One gloss served several meanings.
- A rank that was struck is never given again.

## 8. How it was checked

- **A second script, in another language: 0 wrong.** It walked from one store to the other by the ledger. It met the text of every row that landed or was retexted in the source's own file.
- **A second script for the lists: 0 wrong.** It read the name marks of 9,445 rows again from the sources.
- **Two runs gave the same bytes,** for the store and for the lists.
- **The rules** were written and hashed before the builders. What was added after stands at the foot of `RULE.md`, 13 points.
- No machine path is in any file. The builders are here to be read. They call modules of earlier builds that are not in this ship, so they do not run from here.

It waits on the owner's go for the store.

## The files of this ship

- v2/ledgers/all/reissue-v1/RULE.md: 9,431 bytes, sha256 d0f24977bf0a5204f1be52bf68d4e5afe4ee12912528d57dd40ef0030a7f91e4
- v2/ledgers/all/reissue-v1/builders/build-lists-v1.mjs: 21,399 bytes, sha256 dbb8b6df3e53d0c1403b72a86712084e0031a2f2157b69cdb03b5d4dc514c44d
- v2/ledgers/all/reissue-v1/builders/build-reissue-v1.mjs: 14,673 bytes, sha256 de9ba4c8e5d9332e5455c921abac4ffee01be6afb54b72ca7a72e807f70dd3c1
- v2/ledgers/all/reissue-v1/builders/counts-v1.mjs: 4,107 bytes, sha256 41208090ee482d8a1bcfc5a054c56cbb62f692c88c792dad13222150f1321708
- v2/ledgers/all/reissue-v1/builders/davidson-hand.mjs: 5,497 bytes, sha256 8cc6e248dd48b17442267b927a418f344349068b83683862ee44b62c68123b8c
- v2/ledgers/all/reissue-v1/builders/davidson-senses-v1.json: 15,959 bytes, sha256 89605a262db69bb0eb8a35257a9d9f0c072a3b93024cfe2f4d9f58d2cb47b63c
- v2/ledgers/all/reissue-v1/builders/make-pins-v1.mjs: 5,173 bytes, sha256 bf266d1eb061e061aa7fcd5e44a09ee2a086c0c263fefc27c113df82b301c8db
- v2/ledgers/all/reissue-v1/builders/sections/bdb.mjs: 1,541 bytes, sha256 f14282e92eb75d0b814b0438c9c596760f41ea2e472fe0068eb96e58d09c8123
- v2/ledgers/all/reissue-v1/builders/sections/lexical.mjs: 3,105 bytes, sha256 94a4c5a65c079772b99a4024a5a27d28f82de0d0c496aeff95a86d255ee11651
- v2/ledgers/all/reissue-v1/builders/sections/macula.mjs: 2,189 bytes, sha256 0096df2aa21aa8a8bc724ec5deb1b582cc15430be1e63f0c250b6818e9be553e
- v2/ledgers/all/reissue-v1/builders/sections/step.mjs: 6,223 bytes, sha256 e725faa1b5281503aa45c6e49c14dcf3cb1927af0e64f72da1bba25a953d34d9
- v2/ledgers/all/reissue-v1/builders/sections/strong.mjs: 2,920 bytes, sha256 17239d9a51c0f6bf50343da385a14b889cf9072fe1c2669df6277888a31d4f13
- v2/ledgers/all/reissue-v1/builders/sections/ubs.mjs: 5,920 bytes, sha256 4581973fbb0676a529314f7f70433f93cad6727937cf89c327ff1963602b4d3d
- v2/ledgers/all/reissue-v1/builders/sections/uhal.mjs: 2,079 bytes, sha256 1fb321777320967b2c98e0587e8bd0b78121ed125d73c76d899284841ca51dac
- v2/ledgers/all/reissue-v1/builders/shelf.mjs: 5,990 bytes, sha256 45a034247b848983ebdfaca393404bed91d2ad7c13f88ebeac2c12d7f017bc6d
- v2/ledgers/all/reissue-v1/builders/step-places.mjs: 2,842 bytes, sha256 93e9b4af8b39e63e098c2de854efbce3f6ff6e9386c47c69fe6a4cf2b1e663e9
- v2/ledgers/all/reissue-v1/builders/verify-lists-v1.py: 12,421 bytes, sha256 816c57bf293d59e474762c2f9ee479338d0a9a4ab873f7979c56f6e28f1a14f1
- v2/ledgers/all/reissue-v1/builders/verify-reissue-v1.py: 23,356 bytes, sha256 f77f78feff4d79572a5bd8d0013ef1cd4583fa3be7e2742fce89bd72a4ba3e00
- v2/ledgers/all/reissue-v1/builders/wiki.mjs: 2,574 bytes, sha256 1429a87d5ff59220ad1083d93d2bc13d94db287063d151ccfdd4fb909a2c917c
- v2/ledgers/all/reissue-v1/checks/scratch-checks-v246.txt: 45,533 bytes, sha256 050a059586b31d4cda2837726ef18314dd33731b4f202afa1088a716980e2390
- v2/ledgers/all/reissue-v1/checks/verify-lists-1.json: 848 bytes, sha256 3f64616ff6e1a42f69d1508dab7d28d960b11cf596b031acf777c3e73e4d8a0f
- v2/ledgers/all/reissue-v1/checks/verify-run-1.json: 1,886 bytes, sha256 fa30f220ff5be7d4ad298d90b0f9b74e6b876763b7c4fe2e0a5af72304b0e3e4
- v2/ledgers/all/reissue-v1/lists/ledger-counts-v1.md: 1,174 bytes, sha256 f264b0f102fa92ea21d5ff824f5b5c818372b3e063d55284df1552b29f14c7f8
- v2/ledgers/all/reissue-v1/lists/names-v4/RULE.md: 2,559 bytes, sha256 ff6ad014d345df48a4f4810a416d7509001c45415db6415f90c6f39385f671dd
- v2/ledgers/all/reissue-v1/lists/names-v4/name-rows-v4.jsonl: 3,139,291 bytes, sha256 8b43e944fdc6dc9e0620d1f74bb7408ad9d00a9165db92fe112bdad04ecbead7
- v2/ledgers/all/reissue-v1/lists/names-v4/receipt-v4.json: 10,866 bytes, sha256 471d40b1f9f332fafcc9c9a3d26033737824633af3fc680831151f66c0aff0ba
- v2/ledgers/all/reissue-v1/lists/pointer-map-v1.6/RULE.md: 1,856 bytes, sha256 5e1773ad1a8edfbd286d404f81a8c91285776a5df05c449ba2105633b17680e7
- v2/ledgers/all/reissue-v1/lists/pointer-map-v1.6/receipt-v1.6.json: 5,605 bytes, sha256 a29c04a07446f0f61d8407ade22b8b6742ef010e2cff149264d35972b8954471
- v2/ledgers/all/reissue-v1/lists/pointer-map-v1.6/zone-pills-v1.6.changed.jsonl: 9,613 bytes, sha256 e203cd6a1793e9fca6a0c1f301ead72b751a50a26d94485090431a56c889cf3b
- v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/RULE.md: 2,379 bytes, sha256 23552112ddaa71e909cf3fd5a08508e2f01fd60ee6de90db08d570a1370a83f6
- v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/facts-slot-v1.4.tsv: 6,274 bytes, sha256 73a9536c7b338054bf53f7f45ed5659501e7bee1ea6deabcd190d339755b8cf2
- v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/receipt-v1.4.json: 5,604 bytes, sha256 140366a5d6456910a17d27b7694ae1e8e506a77d59034a0c0b835845d6102fb8
- v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/row-entries-v1.4.jsonl: 18,277,673 bytes, sha256 1febd2652c56a76d79644a1170499eb78a2944af3ed9fd6049b7f58d3f7f594d
- v2/ledgers/all/reissue-v1/pins/names/PIN.json: 11,490 bytes, sha256 3197b6880f92e0966efe15919f204507ac629273bc3c896c195b33d06b782a0f
- v2/ledgers/all/reissue-v1/pins/pointer-entries/PIN.json: 5,340 bytes, sha256 675a5d09c9c838c20c1a6c12b0d5d75dd91a5b9dda835cd132b8e07a0031ce72
- v2/ledgers/all/reissue-v1/pins/row-entries/PIN.json: 23,413 bytes, sha256 c94142a01e32aec35590b6cb1657ca03af697e18365d675233a0c32372425951
- v2/ledgers/all/reissue-v1/rule-sha256-before-the-builder.txt: 74 bytes, sha256 426d5b45093a3531bd75dcc76ee33f41f32a9a7b907d6629e4595cc774a7aa1c
- v2/ledgers/all/reissue-v1/rule-sha256-before-the-lists-builder.txt: 380 bytes, sha256 562bfba3c6da821d106da3ca89dd2027e1ef16e2226eb62c8d5c4d7794ff1e2d
- v2/ledgers/all/reissue-v1/store/bdb-openings-v1.1.jsonl: 1,579,653 bytes, sha256 67628bc8d881c191ea64faad34f9d5bb8947358eea173d90f5802fbaae6102ec
- v2/ledgers/all/reissue-v1/store/figures-v1.json: 5,943 bytes, sha256 d9f19658f9ffbb648889f1100d4485463acb9934de2cba474bdffa7500c75b80
- v2/ledgers/all/reissue-v1/store/ledger-counts-v246.json: 11,679 bytes, sha256 cc0b668d465cb76eda4ed856f3bf06dd3836e666ab4da06de8be56608e58ff10
- v2/ledgers/all/reissue-v1/store/no-key-in-the-store-v1.jsonl: 129,847 bytes, sha256 03ac9761af7c66ac2bb710c42a1c4dcd1796b51b77c05e778d0ab8e6150aae63
- v2/ledgers/all/reissue-v1/store/reissue-rows-v1.jsonl.gz: 826,711 bytes, sha256 2b9338d34ef58a515c70894cac7545f0dc8bc2b4ea8ae5f94967524eef8fd636
- v2/ledgers/all/reissue-v1/store/route-store/index.json: 195,347 bytes, sha256 5aa9b0e119130dcd517d4283eddf3c6083fa8ffee27b6bb15c0629b339b36216
- v2/ledgers/all/reissue-v1/store/route-store/shards/00.bin: 77,088 bytes, sha256 4badd584348a61e0b53cb972751b8fd840171b63528104b2584443172d31732f
- v2/ledgers/all/reissue-v1/store/route-store/shards/01.bin: 100,260 bytes, sha256 5b991dba3e935f84a2a4bffae29c0ca50d81cf4bd74b2f8297e7a00a664b2e4e
- v2/ledgers/all/reissue-v1/store/route-store/shards/02.bin: 74,254 bytes, sha256 bbfa1d501966673610d675e2068124f5cd9bc730bfaae0318488eb369f4adb58
- v2/ledgers/all/reissue-v1/store/route-store/shards/03.bin: 72,061 bytes, sha256 4f7d117e05046d386704c72b277ac90db0683acfd416c7ed34c2918c5c4e06ea
- v2/ledgers/all/reissue-v1/store/route-store/shards/04.bin: 85,294 bytes, sha256 763ef10648e0f64a66f305fea71abafac27d7334701ebacbba18fdb582d1940b
- v2/ledgers/all/reissue-v1/store/route-store/shards/05.bin: 67,940 bytes, sha256 86977381d54a274fe33e47416ac51d8c29f68beb3ff1a98a087296a575f69e2f
- v2/ledgers/all/reissue-v1/store/route-store/shards/06.bin: 67,187 bytes, sha256 c791a0d442725638b172fa33ad12d11f685cd6da34cdcdadeef6584340c1017e
- v2/ledgers/all/reissue-v1/store/route-store/shards/07.bin: 61,809 bytes, sha256 1ea0247558acfa470a2508a01e110c461ae66b37c1ad22d8ac3b590dc715ea3f
- v2/ledgers/all/reissue-v1/store/route-store/shards/08.bin: 67,058 bytes, sha256 bcfe381b0b85b4b5057674ccd11f50f69f76e936f821a2e7214f290429f390af
- v2/ledgers/all/reissue-v1/store/route-store/shards/09.bin: 86,272 bytes, sha256 7756e8eaef050cdbfbf92509b0b154f85a4ddaed78ebd4c0cca7bd741eca128f
- v2/ledgers/all/reissue-v1/store/route-store/shards/0a.bin: 69,401 bytes, sha256 39da86fbef8e62a9b1c34228ca8003c4d2aed8a6d55571213bdc8dc332ada138
- v2/ledgers/all/reissue-v1/store/route-store/shards/0b.bin: 75,052 bytes, sha256 b8345eb2ba75cd3ccb12418ab879d5a808d652e70ee730132c47b4001fb37877
- v2/ledgers/all/reissue-v1/store/route-store/shards/0c.bin: 87,638 bytes, sha256 fe39c44c270d099de9a7209d599f4d304016184601dca44479acf73b543a2d13
- v2/ledgers/all/reissue-v1/store/route-store/shards/0d.bin: 70,634 bytes, sha256 98da6413cb5db96356be7cfa4aff0c33496326fe3c65872837d36e56628f404d
- v2/ledgers/all/reissue-v1/store/route-store/shards/0e.bin: 57,267 bytes, sha256 a61a6632e9e60248615f3620e5033fec175c2a53823f801c31e5df5ce40db190
- v2/ledgers/all/reissue-v1/store/route-store/shards/0f.bin: 70,923 bytes, sha256 f9e2d5b2ffa6473698936e4dc711f8b29b18c9f9f7ca43e23e9f71504b0b9e66
- v2/ledgers/all/reissue-v1/store/route-store/shards/10.bin: 73,788 bytes, sha256 13fa477b77a396e1f2605e79ad764941bad535b0ef26048d13cc813c9e5c4af8
- v2/ledgers/all/reissue-v1/store/route-store/shards/11.bin: 68,354 bytes, sha256 ba311315a375e4b61617ebaa589f91ccd8cfb6b67ea56319b1ee4e0e6f1308f1
- v2/ledgers/all/reissue-v1/store/route-store/shards/12.bin: 96,121 bytes, sha256 bc49defb2be8a516c5f9de573ed2b6414ec58b957b9b546734dbdc4dff5a986e
- v2/ledgers/all/reissue-v1/store/route-store/shards/13.bin: 82,677 bytes, sha256 c0f4b2a40bc9dc7b60f83e101542ae026fe6e440ce9d59772b4cf8a38914b0f5
- v2/ledgers/all/reissue-v1/store/route-store/shards/14.bin: 75,284 bytes, sha256 0bafef6590c3c961791abaa39642f6da6d508605e8e90d354a18d796847c17c1
- v2/ledgers/all/reissue-v1/store/route-store/shards/15.bin: 84,278 bytes, sha256 c2e5e80159a330b9c39e8c0ea5b85503397a1f3a67003a5746d835fee896d430
- v2/ledgers/all/reissue-v1/store/route-store/shards/16.bin: 81,177 bytes, sha256 e77e0ac04b19b8dd8c1295c589da03f93924b99b7acf6518871f0b6f45d17a8b
- v2/ledgers/all/reissue-v1/store/route-store/shards/17.bin: 72,051 bytes, sha256 2d8a1c53279360620630ff9998a97b9754a592f8060072ee0520ce74ba892731
- v2/ledgers/all/reissue-v1/store/route-store/shards/18.bin: 90,398 bytes, sha256 79b5b4069b117cd8e813814f428e3af5b28fe1592670fdfb986c0fde8055d9b3
- v2/ledgers/all/reissue-v1/store/route-store/shards/19.bin: 77,504 bytes, sha256 4c6ef880a1d0117393efa49f5403c73828e6bc871dc96a29a70f55799cf1ca8f
- v2/ledgers/all/reissue-v1/store/route-store/shards/1a.bin: 76,111 bytes, sha256 f65f288090f508f3dea102d2957e74abd1976dab123796378d60ffa90555c1d5
- v2/ledgers/all/reissue-v1/store/route-store/shards/1b.bin: 66,477 bytes, sha256 e2aeb1929c6531dbd54f699837ab010135bcbce368dd3f9d49b531648dfce4ee
- v2/ledgers/all/reissue-v1/store/route-store/shards/1c.bin: 77,728 bytes, sha256 1b86cfad73d3a6852687ba2ed20b7ca9703375761860ce9338f916e3b8f18011
- v2/ledgers/all/reissue-v1/store/route-store/shards/1d.bin: 91,284 bytes, sha256 0c908efa849b6139d3840a25e2a0e3a89d354a32e5905f9c75f4aac828cc9f6d
- v2/ledgers/all/reissue-v1/store/route-store/shards/1e.bin: 79,804 bytes, sha256 bc110d514dddff013eff875949131c461d1590fb706d22411d86e3d0698acf34
- v2/ledgers/all/reissue-v1/store/route-store/shards/1f.bin: 68,869 bytes, sha256 5e71952597910b07d4ec9c12f21a27cd7b3d4c6c7a63bb1f64f136fba78d7123
- v2/ledgers/all/reissue-v1/store/route-store/shards/20.bin: 69,739 bytes, sha256 2ff0fa31eb6b17d72d99bdde5b0bbb26250060a1693506569ccb0e80c9bb6774
- v2/ledgers/all/reissue-v1/store/route-store/shards/21.bin: 87,203 bytes, sha256 fc0d7437b5f665e652386f3c1994c89d777a51acc9da2322a39b4505901c31b0
- v2/ledgers/all/reissue-v1/store/route-store/shards/22.bin: 65,299 bytes, sha256 b0853a8e3f2ca3450b375ea5ef024b899f84eb5ad184d7212da04a4de515748f
- v2/ledgers/all/reissue-v1/store/route-store/shards/23.bin: 87,608 bytes, sha256 41773720fddb8f52e9c927e157a6064251413c8364eee3202eb347134e3f87cb
- v2/ledgers/all/reissue-v1/store/route-store/shards/24.bin: 64,056 bytes, sha256 27281258ca90dae3c28dc8af4363e3a30540acb9c93e8c6f9ca8338a1655e3ab
- v2/ledgers/all/reissue-v1/store/route-store/shards/25.bin: 64,237 bytes, sha256 fa1afc7493e78687ea52a569537ad7e7bf84f37eca8f80d8e17e334142bcc95e
- v2/ledgers/all/reissue-v1/store/route-store/shards/26.bin: 85,367 bytes, sha256 a41688356553ec98d33aa6361bcdcb5515ea640a157e2d669a6d88a03183597c
- v2/ledgers/all/reissue-v1/store/route-store/shards/27.bin: 109,304 bytes, sha256 28f101df6d5c9b933b678e318ec9d7d0bbbdbbffb6213a22e90f1e90d0a570e5
- v2/ledgers/all/reissue-v1/store/route-store/shards/28.bin: 105,022 bytes, sha256 f909f6fa44b52119d31af7b8e68425d2b020b8e7bc4eadba36e229081d4f87bc
- v2/ledgers/all/reissue-v1/store/route-store/shards/29.bin: 56,801 bytes, sha256 2458463cea63d81030aba974ec1ee2b5b89306cbbf301dba5ad4fa29d57595bd
- v2/ledgers/all/reissue-v1/store/route-store/shards/2a.bin: 83,227 bytes, sha256 2289bcd419af7bae67b080ccfa0d9ca081bd56cac7c7c6a012b1e9c39872e8d3
- v2/ledgers/all/reissue-v1/store/route-store/shards/2b.bin: 79,075 bytes, sha256 cbce166bd784c3af6d8a5b29c721cdad84d1d337d5bb787d09c135047f401152
- v2/ledgers/all/reissue-v1/store/route-store/shards/2c.bin: 97,530 bytes, sha256 73ce639c17b9825229d9c7822604a8ab277a92751aa327c71a4b3057b3fdf53f
- v2/ledgers/all/reissue-v1/store/route-store/shards/2d.bin: 100,855 bytes, sha256 eb201bdd435734aeecd5a47f862c5035a40079f63b0881460e98aa5a56499963
- v2/ledgers/all/reissue-v1/store/route-store/shards/2e.bin: 63,001 bytes, sha256 44244777a90c32452b6a47b4840c65e3021f08e56b5463720c4ee80f62266ede
- v2/ledgers/all/reissue-v1/store/route-store/shards/2f.bin: 91,188 bytes, sha256 2e87393bd15ec03c9f1308e8a7bd6e73f5fd73559ec5213fbff30d5446b60dd2
- v2/ledgers/all/reissue-v1/store/route-store/shards/30.bin: 69,847 bytes, sha256 e79a64799c39889e958c7bbe3444fd4b71af08db4f5db760ab3b1ecd78705e40
- v2/ledgers/all/reissue-v1/store/route-store/shards/31.bin: 74,455 bytes, sha256 1534883808c53902e6654df25b760d5f0d245f30a0eaf875a4d3cee2d209d97f
- v2/ledgers/all/reissue-v1/store/route-store/shards/32.bin: 74,981 bytes, sha256 e6d753b76e3c1558c5c9bd3c2d420f00315b632fcf170a654f9690e0a4e5d37a
- v2/ledgers/all/reissue-v1/store/route-store/shards/33.bin: 78,236 bytes, sha256 29295fc5c8491e16eec6b9e52618419b3d306458d929e6dce5a879851c9174a4
- v2/ledgers/all/reissue-v1/store/route-store/shards/34.bin: 106,330 bytes, sha256 52ae8baa48bbacdfc80e44d495a79e1ddea071ec82b1f7f635de65c4304cb41f
- v2/ledgers/all/reissue-v1/store/route-store/shards/35.bin: 78,662 bytes, sha256 f32c747367c6c5e18ae53b3f7f599a9e07f9dd912694b1a45776e9f9e63df09f
- v2/ledgers/all/reissue-v1/store/route-store/shards/36.bin: 83,149 bytes, sha256 ce523ca95ef2ddb088c287b4eb4877f877d62181d254c5e9e77fe88194e62b03
- v2/ledgers/all/reissue-v1/store/route-store/shards/37.bin: 76,625 bytes, sha256 4a87d6db987c929907cb49d99efb6fc371888d9451160f3750559e4b807ce01d
- v2/ledgers/all/reissue-v1/store/route-store/shards/38.bin: 74,726 bytes, sha256 c6db7f2c5855749975fc111605d59a94ccb876786497e613c0bf7ac5095a4190
- v2/ledgers/all/reissue-v1/store/route-store/shards/39.bin: 90,467 bytes, sha256 d90a5bd69342813c97c61be2a2884036ef287ece3c4c70a5fdbbbf861aff2cf4
- v2/ledgers/all/reissue-v1/store/route-store/shards/3a.bin: 76,314 bytes, sha256 b2a10070c02ea5878c4c6734b343cf81a054aed36ff6f705e3b03e6575b7d8da
- v2/ledgers/all/reissue-v1/store/route-store/shards/3b.bin: 63,787 bytes, sha256 b3974b4b0b7fe769a16d8613a5068096dbca3374fd63047c9c07061769d2e7f7
- v2/ledgers/all/reissue-v1/store/route-store/shards/3c.bin: 65,119 bytes, sha256 7f347c678160bcedaeeb40e23a4070d967cb965a83fe18a9923aa6c138779af0
- v2/ledgers/all/reissue-v1/store/route-store/shards/3d.bin: 83,981 bytes, sha256 abd82d556b53651c3beeec7f96d87488b6c464dc9e6e52ff4516dd0922350412
- v2/ledgers/all/reissue-v1/store/route-store/shards/3e.bin: 67,283 bytes, sha256 2327fd644cc9fb2549f2318a33258def86970fbadf89b2d1de168b5420a0a063
- v2/ledgers/all/reissue-v1/store/route-store/shards/3f.bin: 79,003 bytes, sha256 98cd6464c31f4e3e5229b22d7374a4e71cf4eae3e0da5c0c6c9c5e57ccec3254
- v2/ledgers/all/reissue-v1/store/route-store/shards/40.bin: 89,129 bytes, sha256 323dfc8dfd3dcbd9d0c1c563203fd64989d5ef21fc270d6f61765ae39b9458d1
- v2/ledgers/all/reissue-v1/store/route-store/shards/41.bin: 78,095 bytes, sha256 ae8713d219000e11683fb9aa7e3dc48fb1f498901d80bae26e800508040c5cbb
- v2/ledgers/all/reissue-v1/store/route-store/shards/42.bin: 73,070 bytes, sha256 b9f2b54dae75b3ee57e8805028c41e145839e0cdcc799e787f943ad3b220ca8d
- v2/ledgers/all/reissue-v1/store/route-store/shards/43.bin: 71,256 bytes, sha256 27c97a5be48ac3f00805f0770db84a5726bd552534efb8a686733a10f968e603
- v2/ledgers/all/reissue-v1/store/route-store/shards/44.bin: 81,224 bytes, sha256 67f49a710cc9fc75f5547d6853c22c5cf347c05b4bea4d94c91648e136b36e48
- v2/ledgers/all/reissue-v1/store/route-store/shards/45.bin: 78,776 bytes, sha256 8cfcc65901635c3eaa279d0b9780788dcdd7bfc7be37a93e50ff1f3b291518f8
- v2/ledgers/all/reissue-v1/store/route-store/shards/46.bin: 66,059 bytes, sha256 48ad8a77b16e0a5e49afbb8e7056de65239fa3980ac9226c841af8e301160187
- v2/ledgers/all/reissue-v1/store/route-store/shards/47.bin: 77,731 bytes, sha256 34c1b987b6535f025e073894e655b3dbe9afc92e3330b9f2a54755bd244666f1
- v2/ledgers/all/reissue-v1/store/route-store/shards/48.bin: 79,873 bytes, sha256 6c711b83ac50e03105c823dd935a8aa2cd57cd06cba7a438e835184c690f2567
- v2/ledgers/all/reissue-v1/store/route-store/shards/49.bin: 61,654 bytes, sha256 11f98362fec07d8dc184c7cabc4d24484434d0ab793adc7fbb7347e5a4e12e65
- v2/ledgers/all/reissue-v1/store/route-store/shards/4a.bin: 79,843 bytes, sha256 1fc71ee37e8c35787d695a3d297a5fce3447b1c8a26f704df3f53f7dd1ebc380
- v2/ledgers/all/reissue-v1/store/route-store/shards/4b.bin: 87,939 bytes, sha256 46eb43b6b859bb2059730f47d76166bf10eb8eaac16a8a4aa5835288125e7fa3
- v2/ledgers/all/reissue-v1/store/route-store/shards/4c.bin: 63,927 bytes, sha256 c2accb2fb7f4d58a985a4443f5b45a3a69d67e4b46520713eeb13770f0d79210
- v2/ledgers/all/reissue-v1/store/route-store/shards/4d.bin: 78,883 bytes, sha256 1b9b6e8c3af30ceb3471b15168e1bfa970a34749b7fae0d81b5b75f72caa1eba
- v2/ledgers/all/reissue-v1/store/route-store/shards/4e.bin: 73,582 bytes, sha256 0b40527580cc77c3a26b7f25e0939b292bf6e7994e4dfad4bb849fe94776f8e5
- v2/ledgers/all/reissue-v1/store/route-store/shards/4f.bin: 68,749 bytes, sha256 ff3d107408028cfd95919673e0c998e7b7fb6ffab36d688bcb354918e9ad9c85
- v2/ledgers/all/reissue-v1/store/route-store/shards/50.bin: 66,849 bytes, sha256 ff8a7c63394aa404971d1fc012c16fe2d8b58bfe7b04919d9061f88edea12e80
- v2/ledgers/all/reissue-v1/store/route-store/shards/51.bin: 77,267 bytes, sha256 0577dcdf7fb8a6ebe8ae68dfc77df9edc44a2eddbd7e0c20e86a07a94c118064
- v2/ledgers/all/reissue-v1/store/route-store/shards/52.bin: 74,845 bytes, sha256 0902dbc0808d8080a4cbdc864b06c1db911c9c42070e970a89de83b6db2b0a8a
- v2/ledgers/all/reissue-v1/store/route-store/shards/53.bin: 70,845 bytes, sha256 4f9580489bafc32c7860473c6dcdc5468c9dfa0a03c232c0ae23244fcc4dcbf7
- v2/ledgers/all/reissue-v1/store/route-store/shards/54.bin: 62,527 bytes, sha256 97dc5a7f587e44a9e2a61ab0f0c5007e6e1cabf0a8b7753c334036e2ac652084
- v2/ledgers/all/reissue-v1/store/route-store/shards/55.bin: 67,305 bytes, sha256 39af7639ac7635a36373c8002176fc0bb891d83b0682912e4b1f38b4b8b2b422
- v2/ledgers/all/reissue-v1/store/route-store/shards/56.bin: 80,909 bytes, sha256 e84837c24e7860665b1d43f622c14693b16f9f52d4dd90acade43593fcb97d3b
- v2/ledgers/all/reissue-v1/store/route-store/shards/57.bin: 76,111 bytes, sha256 dbb33ffde60658450732d456eb41e4135cd2ee3dfeef6bbc5ebbcab49756dc17
- v2/ledgers/all/reissue-v1/store/route-store/shards/58.bin: 60,930 bytes, sha256 4ac3f58591995c1c4897940dc3ea2b3ac97dafd6669579ada21fba38ee76d64d
- v2/ledgers/all/reissue-v1/store/route-store/shards/59.bin: 93,752 bytes, sha256 ffcf2efa23e3d6b28be17e753a45546a676e488505d547b33c04affa433db005
- v2/ledgers/all/reissue-v1/store/route-store/shards/5a.bin: 59,534 bytes, sha256 9309ee31be169f4da237c3529935cac62de3dae3e77a4fc4eff478b28fc0da53
- v2/ledgers/all/reissue-v1/store/route-store/shards/5b.bin: 69,905 bytes, sha256 ed00243c0f741ebdcdaff6ee18c3b776ed5caa05e4aeb94a9423b1031147523a
- v2/ledgers/all/reissue-v1/store/route-store/shards/5c.bin: 84,214 bytes, sha256 539134bb48187abf9c7804a2252ff5f6c95bc500ce8b8e8bf30aef6150937352
- v2/ledgers/all/reissue-v1/store/route-store/shards/5d.bin: 65,473 bytes, sha256 ecf4825b421a9d6c7def66d9aba5be61edcb134ff17a62d65ad94baf6a8260ef
- v2/ledgers/all/reissue-v1/store/route-store/shards/5e.bin: 82,502 bytes, sha256 ae36ba0a0a5cb337b83bdab8f4946ef37d993bbf00a574ee9e852897d53f996d
- v2/ledgers/all/reissue-v1/store/route-store/shards/5f.bin: 60,709 bytes, sha256 d0e0454d005d822a2321bfda1bd84bf0e080841114a3e000a166e72d23e3ca20
- v2/ledgers/all/reissue-v1/store/route-store/shards/60.bin: 67,165 bytes, sha256 72cd93a7380871bcad44cc4680aa4dbb1ac6d82ae25a5716179703e0ffcfb225
- v2/ledgers/all/reissue-v1/store/route-store/shards/61.bin: 74,930 bytes, sha256 3284197b34d6165d853008dd426a4e03661a2c09afa3f65d58f09d9ad92dc817
- v2/ledgers/all/reissue-v1/store/route-store/shards/62.bin: 74,583 bytes, sha256 860e50ca03a5ad7db4c1126efecc3f20934820307ddd2128cfff061ab38bfae5
- v2/ledgers/all/reissue-v1/store/route-store/shards/63.bin: 131,584 bytes, sha256 d44073c016be8fdd035dbba424a5a1aa5da814225fb236b79133284fa8427eb6
- v2/ledgers/all/reissue-v1/store/route-store/shards/64.bin: 85,736 bytes, sha256 d465c0b4a4a0a97a05cac80425c4241a2537c4443fc5d273acc3d677ec8b427d
- v2/ledgers/all/reissue-v1/store/route-store/shards/65.bin: 109,752 bytes, sha256 cb906d7ccc03d0188afa1f6a9fa17a2adda7dffa050017ebf28710cf8b54d130
- v2/ledgers/all/reissue-v1/store/route-store/shards/66.bin: 66,818 bytes, sha256 888a2eb7575826ea8e78311f40246bf7c1268a3f72888bae03655fc752511aea
- v2/ledgers/all/reissue-v1/store/route-store/shards/67.bin: 83,313 bytes, sha256 ef37d3396fa0767da9566631c841029db3bafb16347990191fb989c8f971016e
- v2/ledgers/all/reissue-v1/store/route-store/shards/68.bin: 63,905 bytes, sha256 05f7ffba3f2303c437d3d9fb170420009ea1bfd8318d0f659192b73894de8c20
- v2/ledgers/all/reissue-v1/store/route-store/shards/69.bin: 69,000 bytes, sha256 de22797094602fc7a6a5d0927c85b4ec33bdf80472c07afd8da915418d99b940
- v2/ledgers/all/reissue-v1/store/route-store/shards/6a.bin: 63,624 bytes, sha256 18e790666bcff99b34f3b188e5ac47eab8da7013bce89bbe21265f422daffd91
- v2/ledgers/all/reissue-v1/store/route-store/shards/6b.bin: 73,406 bytes, sha256 b77599bfc1e3b4c37dff74348a715935e25e877c255f860e1b32c9696b059edb
- v2/ledgers/all/reissue-v1/store/route-store/shards/6c.bin: 78,113 bytes, sha256 8444220145c7ef0f62eb23da31c32d24c8bedf2ed321657b8a35660a7d280f2b
- v2/ledgers/all/reissue-v1/store/route-store/shards/6d.bin: 59,107 bytes, sha256 870d911e3c7a0df5c746112b23c1b2fd2aaa17a5ac36fc3206a6ec2e8c574924
- v2/ledgers/all/reissue-v1/store/route-store/shards/6e.bin: 71,956 bytes, sha256 7f274d477102d7839e5bc911bfeaac94cd11060acf0074611b06140309fc6d2a
- v2/ledgers/all/reissue-v1/store/route-store/shards/6f.bin: 64,507 bytes, sha256 0e2a223073bd63c8a8feacb20ed7032fcdda41b6fcb754b068d2ecd84e1b39e0
- v2/ledgers/all/reissue-v1/store/route-store/shards/70.bin: 69,691 bytes, sha256 073297bc90960ab4ed53466864781ad7ebac22d79e150e88fb1054973b47b1e8
- v2/ledgers/all/reissue-v1/store/route-store/shards/71.bin: 73,700 bytes, sha256 93d40577c195eb4efbe35544d8a798d7954b7da5d4a893f76285369dfed46443
- v2/ledgers/all/reissue-v1/store/route-store/shards/72.bin: 89,408 bytes, sha256 bf537e09cd65410f6378df1855c20a32aa31cbc013ff639599a0298d2813c9a9
- v2/ledgers/all/reissue-v1/store/route-store/shards/73.bin: 69,811 bytes, sha256 c7077a5d2491187dbd2c33647ba54fc2f705243f881eeda02ef94e0352b7dacd
- v2/ledgers/all/reissue-v1/store/route-store/shards/74.bin: 74,199 bytes, sha256 e822c5248453d30d0c8d44eb2eee9848e594781d1c9c7b889e28ec43c43ede01
- v2/ledgers/all/reissue-v1/store/route-store/shards/75.bin: 75,610 bytes, sha256 850d51da75191388d87c3362a585071cba59afec6e9524dd5fb94a9a5c8977f1
- v2/ledgers/all/reissue-v1/store/route-store/shards/76.bin: 74,178 bytes, sha256 96900fbccc839260abc464fd16fa5c669c12dc71a9d8e801afd4227d585ab9a5
- v2/ledgers/all/reissue-v1/store/route-store/shards/77.bin: 69,932 bytes, sha256 41de6ec317d229e05ba1a54b6b0ff264ed21280532d3913bf1c785f7bf48278c
- v2/ledgers/all/reissue-v1/store/route-store/shards/78.bin: 93,411 bytes, sha256 88081484de7e3bc00dbbbf696908a8ea5c3c0524b92ddcf00c286796f5b30b47
- v2/ledgers/all/reissue-v1/store/route-store/shards/79.bin: 107,296 bytes, sha256 00b491695654cfde47a2c21245936fcd6180a160555d167a7efed873d33875e3
- v2/ledgers/all/reissue-v1/store/route-store/shards/7a.bin: 54,911 bytes, sha256 d5c1b111a2757dac19153e50029cb8652d37a46d01175df684d424c84904687d
- v2/ledgers/all/reissue-v1/store/route-store/shards/7b.bin: 68,750 bytes, sha256 77519112500fc92629e746f1bbf69d34065a5f76a57e3daa8610b6d2f10e6a49
- v2/ledgers/all/reissue-v1/store/route-store/shards/7c.bin: 101,084 bytes, sha256 26e118437b6c8509bd9c56f16fca1a89fa030d48b541d9d309706309f9185093
- v2/ledgers/all/reissue-v1/store/route-store/shards/7d.bin: 68,965 bytes, sha256 35651ba6402e268edc6918ed8aad9aeb88a93170048315dbaa14a52be688e911
- v2/ledgers/all/reissue-v1/store/route-store/shards/7e.bin: 65,609 bytes, sha256 6874d5c3c0ea9a002d0fa95114bc546d11b3d501fb26f9941c8e13cc4db9058a
- v2/ledgers/all/reissue-v1/store/route-store/shards/7f.bin: 51,921 bytes, sha256 107311057d06b6049dcce3a6c4d5217ee1dd93d3535f24c7f6538c00be8caaf3
- v2/ledgers/all/reissue-v1/store/route-store/shards/80.bin: 68,884 bytes, sha256 9bacc67d8f14cd95a2821b050c8ec1bafb34d45ae400559670f5f17e4f31975b
- v2/ledgers/all/reissue-v1/store/route-store/shards/81.bin: 81,770 bytes, sha256 f606d71811ce410f2f358a31d1e60109a0b1c4543afab9dc28d5c96072ad338a
- v2/ledgers/all/reissue-v1/store/route-store/shards/82.bin: 117,200 bytes, sha256 53b107e3aec8216763718ead19918f469069af0fe3f31cada67813e5924c9494
- v2/ledgers/all/reissue-v1/store/route-store/shards/83.bin: 72,454 bytes, sha256 2e197f6effabe72b4786cad56118685b66c23c8a001daddd7325c38f3b5a5b34
- v2/ledgers/all/reissue-v1/store/route-store/shards/84.bin: 69,084 bytes, sha256 f40949805ccf8a17a4878fc5c075d72e14756f3bb9fe9e6d7df5554feb9dd8f5
- v2/ledgers/all/reissue-v1/store/route-store/shards/85.bin: 74,829 bytes, sha256 faf6b5f6b35406e923a49a0df900420e53d3ed0bc26a1084c8a83ab1d13d2a4a
- v2/ledgers/all/reissue-v1/store/route-store/shards/86.bin: 84,013 bytes, sha256 25276ded3d9906a28485ed769aaba04cc5866841ce03e3e266ad183829ffc3cc
- v2/ledgers/all/reissue-v1/store/route-store/shards/87.bin: 79,603 bytes, sha256 e2413b8b27c39a85ec33b5432c4ec1ae2823166a24204241fcfc2b0e8c0a80bb
- v2/ledgers/all/reissue-v1/store/route-store/shards/88.bin: 65,134 bytes, sha256 40d066649cf5a6399fd82c014f712b03af8c9a3d7ba5e582860b1f329a51c15c
- v2/ledgers/all/reissue-v1/store/route-store/shards/89.bin: 89,384 bytes, sha256 92facf88ff60eeb2112d73f51037bbf2daca60d713cd1f66f0e407dee333f5c2
- v2/ledgers/all/reissue-v1/store/route-store/shards/8a.bin: 80,185 bytes, sha256 325923f870f1b7d83e09c1cb30da48e86d49993a52db8c8ca1a19d5e20350205
- v2/ledgers/all/reissue-v1/store/route-store/shards/8b.bin: 73,131 bytes, sha256 796998e861b1730bc18bf0450e711d031bab7727231fc67ae9d87f29e7dcaa71
- v2/ledgers/all/reissue-v1/store/route-store/shards/8c.bin: 82,594 bytes, sha256 3a9806af0612dae40f005537d2735267279a309b54158d169bac947188de1ac1
- v2/ledgers/all/reissue-v1/store/route-store/shards/8d.bin: 87,511 bytes, sha256 8d470a195af78dee49e02d3db3ca6d825eb16b9acbb28e7333a83d29ed6bbabb
- v2/ledgers/all/reissue-v1/store/route-store/shards/8e.bin: 97,517 bytes, sha256 d3fa80d02c2574358f630078bf2ee53a8cb6a1565e7bf31ed628c9ebee21cebd
- v2/ledgers/all/reissue-v1/store/route-store/shards/8f.bin: 68,244 bytes, sha256 e39cec7e91e618b2c5a12042f26bf95ea674bc63cb3c602b5bc57bf7a497e52c
- v2/ledgers/all/reissue-v1/store/route-store/shards/90.bin: 90,128 bytes, sha256 eb1ec2bc80889f8b75dd0fe296e7b17c255ee71e51a12f4e7cfda3ffb428eed6
- v2/ledgers/all/reissue-v1/store/route-store/shards/91.bin: 74,185 bytes, sha256 3914257da365709e0f26855f9a0603b3ca15a5eace2671836ae6c8a16590f5f7
- v2/ledgers/all/reissue-v1/store/route-store/shards/92.bin: 66,055 bytes, sha256 81339de39d8b05dd5538f1f7a6a9c2189de835c25460b62a3adae59a4aca1b58
- v2/ledgers/all/reissue-v1/store/route-store/shards/93.bin: 73,901 bytes, sha256 042861b34919363d166923345327969110260bfce7abd06b9ccd3212ad58d393
- v2/ledgers/all/reissue-v1/store/route-store/shards/94.bin: 78,863 bytes, sha256 dd257f4f9643600862037fdf0ecc5ea431fdf637390a0cd0f22f65ee3b61a730
- v2/ledgers/all/reissue-v1/store/route-store/shards/95.bin: 64,711 bytes, sha256 6615d8d42764fac80e97c6556a3125c4e31cc7575498259be66ee3b580719717
- v2/ledgers/all/reissue-v1/store/route-store/shards/96.bin: 72,248 bytes, sha256 82413dc358907b30d595c541617198fc3fac3c39cff65f4d2896b987ab90ae37
- v2/ledgers/all/reissue-v1/store/route-store/shards/97.bin: 74,933 bytes, sha256 1b562f8acb3cc711dc0f9edf13d036e1132b2b245103a982b3e9f33eec0252b0
- v2/ledgers/all/reissue-v1/store/route-store/shards/98.bin: 65,395 bytes, sha256 0f9841906251c9fa2b17637c5750fabda3f884b5cc730beb0f669778345a05ee
- v2/ledgers/all/reissue-v1/store/route-store/shards/99.bin: 92,269 bytes, sha256 d13e30f1180e72c04ce7656a534f203a6a68d762245ca61b255e4d60a0101ded
- v2/ledgers/all/reissue-v1/store/route-store/shards/9a.bin: 69,102 bytes, sha256 981c40d40b9c5f43177eb7677884136462f958ea02f9374cc5b92acdd2be9763
- v2/ledgers/all/reissue-v1/store/route-store/shards/9b.bin: 66,517 bytes, sha256 12d16feccd1f7235fc64d308dbe63979f867d33233a7055571c01c23638dae75
- v2/ledgers/all/reissue-v1/store/route-store/shards/9c.bin: 73,313 bytes, sha256 e11f23df993785e1aae577f42fb2501dbbee6730cb09f37fc3cb4e62f1926528
- v2/ledgers/all/reissue-v1/store/route-store/shards/9d.bin: 70,890 bytes, sha256 9b525c490baf2166eeb5f5b23740a1018d043364e134c69b82e484c116e193a2
- v2/ledgers/all/reissue-v1/store/route-store/shards/9e.bin: 85,700 bytes, sha256 8cd2fe9cade75754c93be0ed40c759d81d26bd5091708f9f100aa7cfbe09518c
- v2/ledgers/all/reissue-v1/store/route-store/shards/9f.bin: 78,306 bytes, sha256 2d6508715756d94b4ae814de0b12f0fa01f72e89c3d6153da671f953d19d2fcc
- v2/ledgers/all/reissue-v1/store/route-store/shards/a0.bin: 109,780 bytes, sha256 17c219dfa152e97b5871fd185586a37ee78cdd0e258e48791a4cd400e18ab87c
- v2/ledgers/all/reissue-v1/store/route-store/shards/a1.bin: 73,600 bytes, sha256 e7c6bb18ef5efce691514094a7b2f8aa0f77ba20b60fe5d02bf8c4dbb9ea7c0f
- v2/ledgers/all/reissue-v1/store/route-store/shards/a2.bin: 89,336 bytes, sha256 8f6a509b281344e6005a48622a6d8e0d8cbd8750cb12ca6914ec521e558b2266
- v2/ledgers/all/reissue-v1/store/route-store/shards/a3.bin: 88,962 bytes, sha256 d8426f31e20d3cbe7cb3d3bce1a12a36013823864af8043f2ab5f964dcfcfacd
- v2/ledgers/all/reissue-v1/store/route-store/shards/a4.bin: 88,718 bytes, sha256 06e9587e36f802f77b9e45c7edb4f5dc25f155474a02a7fc20ac931b237b2afe
- v2/ledgers/all/reissue-v1/store/route-store/shards/a5.bin: 76,275 bytes, sha256 c2dda215c4fb478503507175402b01bc6dfc0a7fd6fed815743d493ffc4bca63
- v2/ledgers/all/reissue-v1/store/route-store/shards/a6.bin: 83,898 bytes, sha256 c15028da37dea09dd2ac63940f9c07126c75c9b2e1b4cc668100db5c76adf08b
- v2/ledgers/all/reissue-v1/store/route-store/shards/a7.bin: 62,502 bytes, sha256 d116a4a3e6366ef1d6c9fe25b6bb3b9c35018e5e056b8f962c1b7331721949c5
- v2/ledgers/all/reissue-v1/store/route-store/shards/a8.bin: 82,564 bytes, sha256 6d1aaab70419fca567ed7c7407e84dbfcc88a8a0cb311475be4706d7ca5b218a
- v2/ledgers/all/reissue-v1/store/route-store/shards/a9.bin: 85,668 bytes, sha256 1019f6210071ee94dd201b569e31b55d78a6075311c0dfd6d139c254ce6ca178
- v2/ledgers/all/reissue-v1/store/route-store/shards/aa.bin: 68,595 bytes, sha256 0376457a7233215c6a9f810afc40fcafdf50a318ad69f78e4084e58435ce0b39
- v2/ledgers/all/reissue-v1/store/route-store/shards/ab.bin: 77,357 bytes, sha256 e51568dfe9c7deb96cb3ab55afa32cd6d97109f42c3c3b644231eb6ce66eb3c6
- v2/ledgers/all/reissue-v1/store/route-store/shards/ac.bin: 62,470 bytes, sha256 fcf2958d6a8c70e5dbbba893c067446436783a4bdb41aa04d7c2c623d0ea635e
- v2/ledgers/all/reissue-v1/store/route-store/shards/ad.bin: 64,502 bytes, sha256 5bc9c9b8284407420187d8eb18589ef4a87df848b0ca6255dba1389ae85c0893
- v2/ledgers/all/reissue-v1/store/route-store/shards/ae.bin: 85,400 bytes, sha256 9b626f6fb64fb18679ef89fecf0932a77a651b93b36ce46eafe7f0e647ffad35
- v2/ledgers/all/reissue-v1/store/route-store/shards/af.bin: 63,837 bytes, sha256 69e80fffe94a0433e7e30022a2e70e7ba2d10996ddffe045d46177aa563a2a0e
- v2/ledgers/all/reissue-v1/store/route-store/shards/b0.bin: 78,500 bytes, sha256 3a094c393ea7693f37f14a973dd33260b649fdec011ef349d10e61927420d713
- v2/ledgers/all/reissue-v1/store/route-store/shards/b1.bin: 127,873 bytes, sha256 19cbac9fecb2f35112a44938e88f96b5961421228bfd12f884287b3777825cd7
- v2/ledgers/all/reissue-v1/store/route-store/shards/b2.bin: 76,356 bytes, sha256 94a1178d0d8eaf6ad4940ca240c4cfe131a69aab85da4610a2810aa599b9be3c
- v2/ledgers/all/reissue-v1/store/route-store/shards/b3.bin: 71,691 bytes, sha256 1da9cefb6dd7487f6c9b5504215ab5d4546819371bb65d289fa7ed1549844b48
- v2/ledgers/all/reissue-v1/store/route-store/shards/b4.bin: 75,556 bytes, sha256 999cd1274dd6256ef3b3746fa3d0530c2fcee66f5283da8487daf84987dd7f87
- v2/ledgers/all/reissue-v1/store/route-store/shards/b5.bin: 68,723 bytes, sha256 7cd5105c8956e69f9727e19e60c5904bf538511451813d8ca908f6db196b6622
- v2/ledgers/all/reissue-v1/store/route-store/shards/b6.bin: 80,079 bytes, sha256 ed1bd5595373db86d26d3b26b4426ddccfbae89a6da803d1464f26cc970e863c
- v2/ledgers/all/reissue-v1/store/route-store/shards/b7.bin: 96,892 bytes, sha256 8eb326a7972ef321420ba491fa18b5eb40cec3e3085514b65e8fd3e2234b26db
- v2/ledgers/all/reissue-v1/store/route-store/shards/b8.bin: 64,926 bytes, sha256 e6a1497640769d3447c438a4aeb1c3201055cf990d2b892ca09a58da27549671
- v2/ledgers/all/reissue-v1/store/route-store/shards/b9.bin: 67,100 bytes, sha256 c8e4033111bb82ce83aeef929b0154a428da2485387f37145a0559c580afa990
- v2/ledgers/all/reissue-v1/store/route-store/shards/ba.bin: 69,141 bytes, sha256 ae1ba42198d936f9e8bdb7476f8eacab1b8a33a8ade7f6e2fd83421c64b7e2f2
- v2/ledgers/all/reissue-v1/store/route-store/shards/bb.bin: 63,478 bytes, sha256 8b82c34a4c7caa3f1ad548e18effb1c8a3c8149a12925ffb384ca3695ee70278
- v2/ledgers/all/reissue-v1/store/route-store/shards/bc.bin: 71,868 bytes, sha256 9eea1615c45f57ab6570405577ffc576cfc7ee5a2dd0f70c1df0ffc50b849d5e
- v2/ledgers/all/reissue-v1/store/route-store/shards/bd.bin: 76,334 bytes, sha256 ec9617b2529825a421d53df669f0c7689102757e89b97521cbc369874e5a95d2
- v2/ledgers/all/reissue-v1/store/route-store/shards/be.bin: 62,867 bytes, sha256 1f839204b09fc482b823669488943c72b39520b8250b95fff28f3e1b0c1cb4f1
- v2/ledgers/all/reissue-v1/store/route-store/shards/bf.bin: 75,500 bytes, sha256 ed6a9c68bba0eb16363ff64746164e600e5c789b261bea18827dd7b5f4d5bd62
- v2/ledgers/all/reissue-v1/store/route-store/shards/c0.bin: 68,195 bytes, sha256 79cfafdc64db014394507aa9237db1f630f0570d4ee01f01f8ef4c7fc7703926
- v2/ledgers/all/reissue-v1/store/route-store/shards/c1.bin: 72,564 bytes, sha256 85ed51bdb4ec8c433eaab762a53b9e61fb03328b4c7e787ba7d42b7c2fc2fc31
- v2/ledgers/all/reissue-v1/store/route-store/shards/c2.bin: 85,185 bytes, sha256 1db281470f538aaa4e7ff03100b222d63a668ea90108874f5b377ac58dc0c3a6
- v2/ledgers/all/reissue-v1/store/route-store/shards/c3.bin: 94,144 bytes, sha256 d882f02768cd25057056a4febd1bba10167be0abcc7a873f2067efbace57f8c3
- v2/ledgers/all/reissue-v1/store/route-store/shards/c4.bin: 82,407 bytes, sha256 01b1274a76d51542cb983c797df5847f329b175e316a2a75033822cd8a010162
- v2/ledgers/all/reissue-v1/store/route-store/shards/c5.bin: 73,281 bytes, sha256 66214b5ffe7a1268d3c0e7d6dccfbdb85c924b73deff63fb6bbc8b2855b3acbb
- v2/ledgers/all/reissue-v1/store/route-store/shards/c6.bin: 63,623 bytes, sha256 b718476aefd69992fb612a71df15ab99e8ef52062ac391e29ac1dd75d5372152
- v2/ledgers/all/reissue-v1/store/route-store/shards/c7.bin: 75,325 bytes, sha256 84386dd0dec570a57ebe6afc292ccce837bba4f907f62ef20c3439b11240a46d
- v2/ledgers/all/reissue-v1/store/route-store/shards/c8.bin: 63,842 bytes, sha256 892352f379bbf9a2b0de07dfb4dc1162ecf9c2da07594aa9e99b9e44e59172ed
- v2/ledgers/all/reissue-v1/store/route-store/shards/c9.bin: 63,715 bytes, sha256 12b545886aeb162ec8f50bc968a0355a1f7849796e813c76e3f887605e7de13a
- v2/ledgers/all/reissue-v1/store/route-store/shards/ca.bin: 81,208 bytes, sha256 4075a481eabf8411fefe04192c8b6ba9f3f2e9ed74c73cc85fb82c5690d2af7d
- v2/ledgers/all/reissue-v1/store/route-store/shards/cb.bin: 72,076 bytes, sha256 8855423c9e52105e4486449a3b92d3df14187033d7bb00db3a74e3fb21be9a8a
- v2/ledgers/all/reissue-v1/store/route-store/shards/cc.bin: 77,276 bytes, sha256 855a80b797459b212816d63497fcff231a6c673680130c114422950ad6f4ae55
- v2/ledgers/all/reissue-v1/store/route-store/shards/cd.bin: 73,001 bytes, sha256 8c0d29fc3e3ca064eb06dbfa27ff80f1d71c8c4bdcf73301c5c6e7e2395e264f
- v2/ledgers/all/reissue-v1/store/route-store/shards/ce.bin: 84,636 bytes, sha256 6b64fe47e7079d6f96465e48c2804f6945f0b4a027b0d63e83b730713625dc9d
- v2/ledgers/all/reissue-v1/store/route-store/shards/cf.bin: 86,468 bytes, sha256 ae5c70ebb3f8ea28c768446893e9ee9e63df114db384746f4da6f7ade61a6dd0
- v2/ledgers/all/reissue-v1/store/route-store/shards/d0.bin: 60,260 bytes, sha256 72ff1a4114e60e7c77ffcfd1ad33a7f2307c15781758a6519c1037c7e3036057
- v2/ledgers/all/reissue-v1/store/route-store/shards/d1.bin: 72,508 bytes, sha256 0b499f36898d7ab09e7da9ef0dba16dab05e7d51a418d32e7b558b975599770f
- v2/ledgers/all/reissue-v1/store/route-store/shards/d2.bin: 68,984 bytes, sha256 39c269d57b55c252a46deafb2c1d0c5e457e9af4d5bb16f8cbc1f8fcbf429850
- v2/ledgers/all/reissue-v1/store/route-store/shards/d3.bin: 67,935 bytes, sha256 d5bbc01515b6047ce14055c4e46d0453681d9763328c76585c08869248d55fae
- v2/ledgers/all/reissue-v1/store/route-store/shards/d4.bin: 91,506 bytes, sha256 fb309301916627d5ecab3edefa1602e25583296122cbebdbd2ecf19e34f19436
- v2/ledgers/all/reissue-v1/store/route-store/shards/d5.bin: 82,089 bytes, sha256 18aee0bb4b3edb86ffacb8e6a09a23f17621f06406cee17e50bd368ad4466912
- v2/ledgers/all/reissue-v1/store/route-store/shards/d6.bin: 64,299 bytes, sha256 1b2c5a4c45df8b42fe5a105a767c00e33d7fe3de7abac8497c824be3fa9fab88
- v2/ledgers/all/reissue-v1/store/route-store/shards/d7.bin: 66,069 bytes, sha256 a0bdba452087d7cd3cf068d9412f2c4ffcce999251f6a92d055b9beee7f5c36c
- v2/ledgers/all/reissue-v1/store/route-store/shards/d8.bin: 76,086 bytes, sha256 f1f98b799eb82e4ce8db9d3cd48e192dace968c4ae12d189da41a1975ceff4b7
- v2/ledgers/all/reissue-v1/store/route-store/shards/d9.bin: 88,558 bytes, sha256 0e37c4721b5a07d601cd8d53f6aaec7879aba8c6c0a9fa44aa2246a9ddd869db
- v2/ledgers/all/reissue-v1/store/route-store/shards/da.bin: 86,435 bytes, sha256 98dbe9da3763a297795bada70a9f987b2641f1c77fb9726fddee793bf92937fa
- v2/ledgers/all/reissue-v1/store/route-store/shards/db.bin: 70,683 bytes, sha256 9891bac1bc3d42fd4e9442d129b3029fb85651f941e58cc636feae5f4cd1825d
- v2/ledgers/all/reissue-v1/store/route-store/shards/dc.bin: 79,552 bytes, sha256 0312f5dfd7cca899e49085d2fd69a81fdce695af9ef9e96216b6cfe14099c01d
- v2/ledgers/all/reissue-v1/store/route-store/shards/dd.bin: 72,591 bytes, sha256 e7d1feb9abcb0f487bcf8c1de6a8d5b8f76a9dddf6e444a5c9cfb4924c33112c
- v2/ledgers/all/reissue-v1/store/route-store/shards/de.bin: 70,466 bytes, sha256 a2798fc7cfdd2f7d7a93b452d9026812d20b64a31c02b1ab2f43c863753406ba
- v2/ledgers/all/reissue-v1/store/route-store/shards/df.bin: 66,270 bytes, sha256 513f00fe0e7d3979e945753949f7667ea4ed6a74edb163f7bea20c75035bb757
- v2/ledgers/all/reissue-v1/store/route-store/shards/e0.bin: 101,160 bytes, sha256 37b8a02d621043cf91cb6d21bf6d00fe18514b8a2ae4a5e0ea1ef206bc29df1d
- v2/ledgers/all/reissue-v1/store/route-store/shards/e1.bin: 81,847 bytes, sha256 0653d40a3d2443dc3a436cb02b50ca2a3f8cb995b7b6e14e88e333f8b2591965
- v2/ledgers/all/reissue-v1/store/route-store/shards/e2.bin: 97,080 bytes, sha256 871ce9d6365d047e47b4acb2885eac4d99b190cb7e1ad2493114d3aeb56ca8dd
- v2/ledgers/all/reissue-v1/store/route-store/shards/e3.bin: 70,283 bytes, sha256 22187f839ec15bfc5c7e7769e48a04edf6e10140718f9746375d3a8a81b33e0c
- v2/ledgers/all/reissue-v1/store/route-store/shards/e4.bin: 75,097 bytes, sha256 4b83605f87fb02a41f758cf5aa76ae556a1e5dcf6bc39ea6fb78881df4ed02fd
- v2/ledgers/all/reissue-v1/store/route-store/shards/e5.bin: 95,707 bytes, sha256 1c08517421512c9989e06726c5282cc49b564cfcdb972a726afdb08ad75f5926
- v2/ledgers/all/reissue-v1/store/route-store/shards/e6.bin: 83,619 bytes, sha256 435d1b02ca0074f08262519626a06f70c7d73ae0eae106b8b1eccde400a20041
- v2/ledgers/all/reissue-v1/store/route-store/shards/e7.bin: 70,776 bytes, sha256 72e102a15708c2d477979ab840db7c0baeab81f8b6910840498ca76fe2b144e0
- v2/ledgers/all/reissue-v1/store/route-store/shards/e8.bin: 76,534 bytes, sha256 adfa26ab608838e99b4f3b87f7bfbafbd73d85b626aac96dacadf81a01123571
- v2/ledgers/all/reissue-v1/store/route-store/shards/e9.bin: 97,474 bytes, sha256 58cee67a1554190c1b37e0b193317835cc884a9869a906b0a88f9ff674cb8a32
- v2/ledgers/all/reissue-v1/store/route-store/shards/ea.bin: 88,632 bytes, sha256 7c39ec0f5eead513018f5130c244cad154380acd4afb4a5baa51ed96cbc81afb
- v2/ledgers/all/reissue-v1/store/route-store/shards/eb.bin: 101,552 bytes, sha256 d861356d25edeb1330c75cb0429df215c1440beec6257ad0d2186ee96dbde402
- v2/ledgers/all/reissue-v1/store/route-store/shards/ec.bin: 79,323 bytes, sha256 4f06ad6f6abe108e1ffc52da0358b53b44cc81a9074f64f54dd37055da589ba0
- v2/ledgers/all/reissue-v1/store/route-store/shards/ed.bin: 114,669 bytes, sha256 d374c03d6ac88fd99911551df30badf305487f9f34323bc0cf51d40557151126
- v2/ledgers/all/reissue-v1/store/route-store/shards/ee.bin: 81,092 bytes, sha256 ed2370f1bf3962ead41bd8a14a2a2ec1c98c0a4454ced446a0cc246d0050588d
- v2/ledgers/all/reissue-v1/store/route-store/shards/ef.bin: 90,148 bytes, sha256 f4d6a1a782322995134c0c55242c8fc73e83068e28a386d1c738376958f9c40f
- v2/ledgers/all/reissue-v1/store/route-store/shards/f0.bin: 81,452 bytes, sha256 8ec3b141b61443f5f0f982022cb229309d08156d0cc275886587b6b613c042dd
- v2/ledgers/all/reissue-v1/store/route-store/shards/f1.bin: 84,614 bytes, sha256 abfff881eecd4d37bcf47f56d750f118743094098f9a273b9cb462d09c9e7185
- v2/ledgers/all/reissue-v1/store/route-store/shards/f2.bin: 83,308 bytes, sha256 49c33f09d1a4a77a5a96ec0972dd0e8f9c0a1b14699ffe6cea295e0f3698a632
- v2/ledgers/all/reissue-v1/store/route-store/shards/f3.bin: 86,235 bytes, sha256 e089417cc7e253d50c2565cbd8d31043f9985ef53f5ea64bbe40c4682e6c0987
- v2/ledgers/all/reissue-v1/store/route-store/shards/f4.bin: 78,923 bytes, sha256 ad5e96c470428067d74d3de94b3eeee3a9952056f81fa39d036f6fbf0881eb6d
- v2/ledgers/all/reissue-v1/store/route-store/shards/f5.bin: 72,921 bytes, sha256 359894a6ba0a35a008ed2856bffa66f564f668b03f6c0f01400e54c38dcc12b6
- v2/ledgers/all/reissue-v1/store/route-store/shards/f6.bin: 73,038 bytes, sha256 141b38100be1a8f6105f04af1e9040f6605cbb4178a99d3823ebc8c2b6ff90b6
- v2/ledgers/all/reissue-v1/store/route-store/shards/f7.bin: 89,180 bytes, sha256 53629e928ce4099a52b0de26aaca04af9d26587354cf5165234a4bd3e16f6b0f
- v2/ledgers/all/reissue-v1/store/route-store/shards/f8.bin: 83,069 bytes, sha256 da3846f9d5410b01486ab97392157ec61c57be76a77f691a61b6f3d68d8c7c1f
- v2/ledgers/all/reissue-v1/store/route-store/shards/f9.bin: 79,029 bytes, sha256 94ce52358b73def93a2e24a35e3c70b15114b0ae6adb357d5cefddc7f6ff9bd3
- v2/ledgers/all/reissue-v1/store/route-store/shards/fa.bin: 75,477 bytes, sha256 b663b490fdfbbe9fa85be438697654f6764e7c2f552bbac00480c56324c13a6f
- v2/ledgers/all/reissue-v1/store/route-store/shards/fb.bin: 73,689 bytes, sha256 5d7d9f7ec7466c0917c187f6c8125d3662606f18acc450486e0abe92061bc0c3
- v2/ledgers/all/reissue-v1/store/route-store/shards/fc.bin: 57,554 bytes, sha256 a3018fab471a2dcd7f95f8a94bcd5fd17cd81250764ef7656b51cf7ee8d61c7b
- v2/ledgers/all/reissue-v1/store/route-store/shards/fd.bin: 81,607 bytes, sha256 2b65c7cc810844a82bb9e71a0e7521f5eeabef1a5884f729cc9948953a3c2b03
- v2/ledgers/all/reissue-v1/store/route-store/shards/fe.bin: 81,417 bytes, sha256 7f6d8062c7ed457876eecdda05661dfd8f42bc735ff053c2a9cfb158d548eaa0
- v2/ledgers/all/reissue-v1/store/route-store/shards/ff.bin: 91,555 bytes, sha256 4932568da0906a96368e20fa98d9e9fbc81f2cb64623dfc648310789a33f179c
- v2/ledgers/all/reissue-v1/store/route-store/struck-ranks-v1.json.gz: 699,036 bytes, sha256 75af9c607c2cb08c84b0712a7ac0e27193fbc833398d1861d1e13785926f513c
- v2/ledgers/all/reissue-v1/store/row-ledger-v1.jsonl.gz: 5,504,318 bytes, sha256 ec3bcdc545c3af7518a6aeb9b41cb97c2a01cd28f32566aff7707dec04e52dc6
- v2/ledgers/all/reissue-v1/store/row-strikes-round-28-v1.json.gz: 2,906,291 bytes, sha256 36f4d7418659e65fa14ac999dc4fbc6e5145c329587e048d4de1a4be0b06e65b

Next on the lane's side: part B, the default picks first.
