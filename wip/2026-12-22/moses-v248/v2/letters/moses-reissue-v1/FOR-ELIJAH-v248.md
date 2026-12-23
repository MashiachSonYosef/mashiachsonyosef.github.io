READY — FROM MOSES (corpus lane) — v248 — 22 December 2026 AD — Part B, first piece: default picks v2, over the reissued store

Part B is the ledgers that name rows, made again so that they name the rows of v246. This is the first of them. Each piece is its own ship. The witnessed orders, the span store and the lattice follow.

**The short of it**
- **Every pick stands as it was in v1.2.** 1,158,509 picks at 305,431 places. Number, kind, entry, meaning, words, point and highlight are untouched.
- **Only the list of rows is new.** Each pick names rows of store `3f355ab8a0d0`, and only rows of its own unit.
- **It is one ledger.** It takes the place of v1 with its mends v1.1 and v1.2. There is nothing to lay over it.
- **Every pick that waited for a row in v1.2 has one now,** 14,782 of them.
- **Lands with v246.** On the store you serve now its rows are not there.

## 1. An example, Ruth 1:8, חסד

`{"p":"1:8:13", "step":[[1,"r","H2617A","kindness","covenant loyalty",[12912]]], "macula":["kindness",[["o080010080141","חֶ֔סֶד","kindness",[50718]]]], "ubs":[[…,[[1,"002414001001000","loyalty / faithfulness / devotion",[3798]]]]], "bdb":[[1,"BDB2965","point6:1.",…,[3799],…]]}`

| source | row | is |
|---|---|---|
| STEP | 12912 | חסד, rank 16, M4 |
| MACULA | 50718 | חסד, rank 126, M3 |
| UBS | 3798 | חסד, rank 46, M18, the whole meaning in one row |
| BDB | 3799 | חסד, rank 52, M46, the whole entry in one row. `point6:1.` still says which point |

## 2. What the bake has to change

The line shape is v1's, and `receipt-v2.json` has v1's `rule`, `rows_table` and `outputs[]`, each with file, bytes, sha256 and lines. Those are of the open files. The files here are gzipped, and `gzipped` beside each gives that name, size and hash.

- **One rows table,** `rows-v2.jsonl`, 148,788 lines numbered from 0. No added rows after it.
- **No mends to read.** The checks that v1.1 and v1.2 number on from v1, and the mends’ own receipts, have nothing to stand on here.
- **No follower.** Every row stands in the store as named, so no row needs the strikes record.
- **The side lists of v1.2 are not carried.** The waiting list is empty now. The merged branch, the small letter branch and the two entry gate lists were made for the old rows. The re-points of call 5 are in the picks already.
- **A pick's row can be another source's.** See the next section. If the bake asks that a STEP pick's row be M4, that test has to give way.

## 3. Whose row a pick names

v246 has one row where two sources say the same words, and that row says in `also` who else reads them. So a pick's row can stand under another source. It is still what this source reads there.

| picks of | in all | its own row | another source's row | no row |
|---|---|---|---|---|
| STEP, the reading | 305,481 | 269,211 | 36,266 | 4 |
| STEP, a variant | 908 | 503 | 399 | 6 |
| STEP, the lexicon | 5,404 | 3,460 | 1,761 | 183 |
| MACULA | 466,394 | 398,040 | 54,606 | 13,748 |
| UBS | 259,334 | 258,892 | 0 | 442 |
| BDB | 120,988 | 120,371 | 0 | 617 |

A credit should go by the pick's source, not by the row's M.

32,703 UBS picks name more than one row, the same meaning under more than one key. The first is under the key of our word at the place when there is one.

## 4. The picks with no row

15,000, all in `picks-with-no-row-v2.jsonl` with why. They keep their words.

- **MACULA, no words, 7,314.** MACULA has no gloss there itself.
- **MACULA, no letters, 6,434.** The article that stands inside ב, כ or ל. MACULA gives it a line, and there is no letter to key it by.
- **UBS and BDB, no key, 1,059.** The word they head has no key in the store. Mostly place names, such as Beth-eden.
- **STEP, no words, 103.** The pick itself has none.
- **STEP, not met, 90.** 80 are nearly all names of two words, such as Beeroth-bene-jaakan. Six are variants. Four are H0523 in Psalms 44:15, 57:10, 108:4 and 149:7, and those four had a row in v1.2.

## 5. What leans on the picks

- **`spans-v1`:** all 3,675 still name their pick by place, number and id. Nothing to change.
- **`jastrow-default-v1`:** its 4,239 rows do not stand in this store. They did not stand in v236's either, so it is not v246 that took them out. Its picks still have their words and entries. Jastrow is not one of the twelve at rest, so the lane leaves it.

## 6. How it was checked

- **A second script in another language** made every row list again from the rule. No list differs. All 148,788 rows stand by key, rank, M and hash.
- **Against v1.2, pick by pick:** nothing differs but the row lists.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder. The first run left 708 of STEP's lexicon picks without a row, most because the pick has no letter after its number and the lexicon does, H0376 against H0376G. `RULE-v1.1.md` was written and hashed before the second build and meets 628 of them, only where the words are the same.
- The builder calls a module that is not in this ship, so it does not run from here.

## The files of this ship

- v2/ledgers/all/default-picks/default-picks-v2/RULE-v1.1.md: 737 bytes, sha256 4d78e5d4517d187fcdecfc9e7121c6a42a0fb7ab0c386de999cbe91212c2307f
- v2/ledgers/all/default-picks/default-picks-v2/RULE.md: 2,967 bytes, sha256 fa5eac7a8f40f12d70661f3553872478d6127c6fe5927083aa85689baf91749f
- v2/ledgers/all/default-picks/default-picks-v2/amos.jsonl.gz: 129,295 bytes, sha256 bba9a836376f781ed484f638044398e73da28a75dd48a1c9a7701d166a9209b0
- v2/ledgers/all/default-picks/default-picks-v2/build-picks-v2.mjs: 8,171 bytes, sha256 74241090aa62a3e420a82302ba5ecb0f75d58f85944e06eb988f4518d6e0b2a0
- v2/ledgers/all/default-picks/default-picks-v2/daniel.jsonl.gz: 345,337 bytes, sha256 d55e268bf3a898f0a7a2a33b3cf8cf36535f284466d103c4b5f931485f23d5cb
- v2/ledgers/all/default-picks/default-picks-v2/deuteronomy.jsonl.gz: 841,044 bytes, sha256 626cc35358b1632393a46dbf44859356905843e3d7299a309aecdd133e4baa53
- v2/ledgers/all/default-picks/default-picks-v2/ecclesiastes.jsonl.gz: 184,693 bytes, sha256 4cdec7bc20d3aba2d88b3c3a005a8e27c2d170f2a498afe4bc2a3bc684f6cde1
- v2/ledgers/all/default-picks/default-picks-v2/esther.jsonl.gz: 170,574 bytes, sha256 0e148f70eb00dbf6b2d03ef95599cbbe0d6e0daee23cbafbd50f539c0f4d1b3e
- v2/ledgers/all/default-picks/default-picks-v2/exodus.jsonl.gz: 901,347 bytes, sha256 a130e6ffef08928028d01fd39b56131090eaa693a8917d61470c045e9809bc48
- v2/ledgers/all/default-picks/default-picks-v2/ezekiel.jsonl.gz: 1,046,933 bytes, sha256 850fb31449dd002134f798f4a588ac915878bde0f3b3de53a824b3752a093a39
- v2/ledgers/all/default-picks/default-picks-v2/ezra.jsonl.gz: 217,625 bytes, sha256 fd27c70d3b5955fdea22c9a1ce33db39e38b9d72ef60b185919403011ca89803
- v2/ledgers/all/default-picks/default-picks-v2/genesis.jsonl.gz: 1,158,645 bytes, sha256 827dbdf259d4643dd0c5b1feeb74546fa1cb7f7efd60c66e3eb045572d52e39c
- v2/ledgers/all/default-picks/default-picks-v2/habakkuk.jsonl.gz: 51,533 bytes, sha256 42b3af762476b82b9fd596e43f19f5326ac62172057d98a2858f8d303c0ffb9f
- v2/ledgers/all/default-picks/default-picks-v2/haggai.jsonl.gz: 34,829 bytes, sha256 c24739ed13dc16d7ed3eff9d52543f8dcb732c8aff60a65d5a5348dd081ccccd
- v2/ledgers/all/default-picks/default-picks-v2/hosea.jsonl.gz: 168,154 bytes, sha256 1e687d3a595b85035d32bd77d030498dcd30760667e800ea7749c66d98cb64ae
- v2/ledgers/all/default-picks/default-picks-v2/i-chronicles.jsonl.gz: 600,716 bytes, sha256 5a1b1393f277ab1d74d0a6430c856d9255d7b4b88c9d2ee0c999ae67e4b0ec81
- v2/ledgers/all/default-picks/default-picks-v2/i-kings.jsonl.gz: 721,713 bytes, sha256 1ee949a07010b2ce05bcf21b181d66586cc895768fafad974888d821d66b3bc5
- v2/ledgers/all/default-picks/default-picks-v2/i-samuel.jsonl.gz: 768,131 bytes, sha256 ad07ff9ee90677e4f8619eca08de2606dccc84999f238dfc26debc3b3b2da4d9
- v2/ledgers/all/default-picks/default-picks-v2/ii-chronicles.jsonl.gz: 783,358 bytes, sha256 4d6a589707daf778d3bc8cdd1f0b60bc9d898647c999a26d0ba4a05b5d19b68a
- v2/ledgers/all/default-picks/default-picks-v2/ii-kings.jsonl.gz: 681,601 bytes, sha256 b33a6eeaaa78b814b4d632f4c0631a03dacc0aeccc8388d3f53871a26bf5554b
- v2/ledgers/all/default-picks/default-picks-v2/ii-samuel.jsonl.gz: 632,200 bytes, sha256 b217d3efd1ea5a880a500f2834a3d31d52ecd9a5901863e60a79f494d6617be5
- v2/ledgers/all/default-picks/default-picks-v2/isaiah.jsonl.gz: 1,184,193 bytes, sha256 363069e70ab29eef3c67b1909db28443afb7c09650dae43b3b65dc82ccd8e188
- v2/ledgers/all/default-picks/default-picks-v2/jeremiah.jsonl.gz: 1,308,403 bytes, sha256 ee1309355a376b272a53f17ea3aaff4198c3308bb15fc8fb4fe9ae113a66ab95
- v2/ledgers/all/default-picks/default-picks-v2/job.jsonl.gz: 615,829 bytes, sha256 32ecea933951c32c95852cf6b59a584bb4741c597525d4c25ca17d81a3a5aa9e
- v2/ledgers/all/default-picks/default-picks-v2/joel.jsonl.gz: 63,769 bytes, sha256 ed0c2c2c4c6668bb60f975e8491e08df514d6d6a3b4b6c8b97f7d09e0fe95e3a
- v2/ledgers/all/default-picks/default-picks-v2/jonah.jsonl.gz: 42,135 bytes, sha256 b8eaedc62e0d6b13a93104de2b0fa3dd7090118dcda1c3ffde443a866b8bc23a
- v2/ledgers/all/default-picks/default-picks-v2/joshua.jsonl.gz: 542,250 bytes, sha256 9151ab25262a6c963dfc912e827b9d90521e3623dfb989049e495fa6467f4f93
- v2/ledgers/all/default-picks/default-picks-v2/judges.jsonl.gz: 561,675 bytes, sha256 969db45dafc981ac24b932f4845852bdabe7a650a8ba3b45a3308c0c57e4ad60
- v2/ledgers/all/default-picks/default-picks-v2/lamentations.jsonl.gz: 112,477 bytes, sha256 bf2854d5a8db5655ff3720ac20c8b3aa879c823aba06d21dbb046ce5f92c7468
- v2/ledgers/all/default-picks/default-picks-v2/leviticus.jsonl.gz: 593,959 bytes, sha256 62b9c22347f20fa4733331f31855782a0e7fd5f802421fee31b76ba58ec1d37c
- v2/ledgers/all/default-picks/default-picks-v2/malachi.jsonl.gz: 56,031 bytes, sha256 6b85b98c0205a5dc0bb3ebe866ce9851ea66112c102da28367417b9ac663a42c
- v2/ledgers/all/default-picks/default-picks-v2/micah.jsonl.gz: 102,183 bytes, sha256 b44faf7383230281ea46454a92ae8cd4151a474236f0a7556fb1aafeb47c1f50
- v2/ledgers/all/default-picks/default-picks-v2/nahum.jsonl.gz: 43,985 bytes, sha256 c5472ad02847119d7364d7aa069abc6c0a22d583e7da5c1f218f858bd45cd629
- v2/ledgers/all/default-picks/default-picks-v2/nehemiah.jsonl.gz: 323,464 bytes, sha256 1073afeb76524d2a8009fec17a0d7b2343fd4e6c3178bc7e2f25de91a1c4649f
- v2/ledgers/all/default-picks/default-picks-v2/numbers.jsonl.gz: 819,746 bytes, sha256 8b4f1afbbca54c24e80a6106a9ae53eb9a980b505b39c07138832501a4e73de3
- v2/ledgers/all/default-picks/default-picks-v2/obadiah.jsonl.gz: 19,395 bytes, sha256 f40ca0d32afda38c0b9d559265b438520ed13a9cd2a6310d39e432dc061cc41c
- v2/ledgers/all/default-picks/default-picks-v2/picks-with-no-row-v2.jsonl.gz: 128,108 bytes, sha256 d53f0a0b4eccb84651f21f805baf60a4cafd5abe6041ed5c0c1023011808feb5
- v2/ledgers/all/default-picks/default-picks-v2/proverbs.jsonl.gz: 514,000 bytes, sha256 6c519218188dbf8296cc6f67cc3b5bdcdba8a272da9115e1848d720694d29832
- v2/ledgers/all/default-picks/default-picks-v2/psalms.jsonl.gz: 1,396,063 bytes, sha256 eb33090aaadfaf70b15396488bd0e0539cd0ca01e773185ce93d47237999e569
- v2/ledgers/all/default-picks/default-picks-v2/receipt-v2.json: 16,911 bytes, sha256 8055100388665c1d32e667bc5faa17b948abbed92aa697727540f0e0ec52d659
- v2/ledgers/all/default-picks/default-picks-v2/rows-v2.jsonl.gz: 2,172,508 bytes, sha256 2bd5899aabcfb65e060d8e0a7038c56ca64d4f022ef408e7a7934bcfbe1b6fab
- v2/ledgers/all/default-picks/default-picks-v2/ruth.jsonl.gz: 75,220 bytes, sha256 85265243916d68b2b49f843ac6fff643220948ffc14e842c778ef69105c31304
- v2/ledgers/all/default-picks/default-picks-v2/second-road-v2.py: 8,096 bytes, sha256 901a7f110ed859f074063e2a0a45e10e1580382365a60b6439a03d5c3aaa560e
- v2/ledgers/all/default-picks/default-picks-v2/song-of-songs.jsonl.gz: 89,405 bytes, sha256 b49d66a5c176484b89f929ad21f5c4ea5a7825fc0de822697a80d77139b56c4f
- v2/ledgers/all/default-picks/default-picks-v2/zechariah.jsonl.gz: 182,088 bytes, sha256 628af8b74314098f893b884f9e4fca02402d74be995c6ae9e1c28acb98ae809f
- v2/ledgers/all/default-picks/default-picks-v2/zephaniah.jsonl.gz: 51,968 bytes, sha256 aeedffe17aabc9738a381d745dced4dd890422445b023871bb60708bb3a81ad7

Next on the lane's side: the witnessed orders, then the span store, then the lattice. The UBS ids after them.
