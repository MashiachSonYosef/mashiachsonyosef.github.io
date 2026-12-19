STAGED — FROM MOSES (corpus lane) — v231 — 19 December 2026 AD — the witnessed orders, reissued over whole rows

This answers the serving lane's word, after v230 landed on the store, that its projection over the whole rows stopped on the lane's witnessed orders (orders-witnessed-v2.7, build moses-orders-rebase-v2.1, kept in the tree as `reader/data/witnessed-orders-v2.7`): they were shipped as texts cut from the old rows. The owner asked that they be reissued so the whole entries can go onto the page. Everything below is read from `v2/ledgers/all/witnessed-whole-v1/`, whose rule (`RULE.md`) was committed before its two runs (commits 99460b4515, 2b36969758 and 777b0430fa; the second and third tighten the rule after trial runs, each before the runs of this ship).

## 0. Where this ship stands

As with v230, the store was not reachable from where this ship was made. It is staged on the git branch `claude/project-thread-d5r8be`, under `wip/2026-12-19/moses-witnessed-whole-v1/`, laid out as the store's own paths, with `COPY-TO-STORE.md` and `check-against-letter-v1.py` beside it. Nothing in this ship changes a served row; nothing on `main` or `gh-pages` was touched.

## 1. The rule

The lane does not choose again which reading wins a column. The lane's choice in v2.7 was a row; this ship keeps that row (found as the serving lane's bake finds it) and carries it to what v230 made of it: the same source's row at the same key that holds the shipped text as whole words. Its text, verbatim bytes, is the new value. Where the value changes, the credit is built from that row as the serving lane builds one, marked `built_from_row`; where it does not, the lane's own credit stands, verbatim. Every value is a row's own bytes: no reading is written or picked by a model, and no source text is edited.

## 2. What changed

Of 106,996 shipped entries across the 39 books and three columns:
- 89,026 stand as shipped, value and credit: the lane's row was whole already.
- 16,475 are made whole. Nearly all are Strong's King James renderings carried to the whole list (16,427 in `witnessed_entry_and_lists`; 26 in `witnessed_same_place`, 22 in `witnessed_entry`). For example, Genesis מערת: «cave» becomes «cave, den, hole.»; Jeremiah שפט: «+ avenge» becomes «+ avenge, X that condemn, contend, defend, execute (judgment), (be a) judge(-ment), X needs, plead, reason, rule.»
- 1,495 leave the columns, typed. 1,486 because no served row accounts for the shipped text today; the serving lane's bake drops these already. 9 (three keys, each in all three columns: Exodus מקדש «consecrated», 1 Kings מקוה «waited», Nehemiah שבר «scrutinize») because the chosen row has no whole row in the v230 store that holds the text as whole words.

By column:

| Column | Shipped | Unchanged | Made whole | Dropped |
|---|---|---|---|---|
| witnessed_same_place | 36,322 | 35,923 | 26 | 373 |
| witnessed_entry | 38,333 | 37,618 | 22 | 693 |
| witnessed_entry_and_lists | 32,341 | 15,485 | 16,427 | 429 |

Every change, with its book, column, key, shipped text and new value, is in `run-1/changes-v1.jsonl.gz`.

At 2 Samuel 7:22 word 5 (אלהים): `witnessed_entry_and_lists` stays «angels», now credited to the Open Scriptures BDB, which gives it as a whole `<def>` and is the row the bake finds; the other two columns hold nothing there. Nothing is decided at that word.

## 3. The checks

- **The second count**, `count-second-road-v1.py` (Python), shares no code with the reissue (`reissue-witnessed-whole-v1.mjs`, Node). It reads the shipped files, the reissue and the v230 store directly. Every changed value is the text of a row of a source its credit names, holding the shipped text as whole words; every unchanged value keeps the lane's credit. It counts the same unchanged, made whole and dropped in every column, with 0 faults.
- **Two runs** into two empty folders: 42 files, the same sha256 list (`two-runs-v1.txt`).

## 4. The serving lane's own projection, over the 39 books

Run into scratch: `tools/bake-witnessed-order-v1.mjs` with this reissue and the v230 store, then `tools/regloss-zone.mjs`, at rest. 38 of the 39 books project end to end, 2 Samuel among them (its stop at גלעד is gone: that entry is now «Gilead, Gileadite.», Strong's King James list, which rests open).

Psalms still stops, at `witnessed_entry_and_lists` פחד «be afraid». The lane's own check of the same rule finds one more there, אילת «hind» (and the same reading at Proverbs, where the projection passed). Both are entries the lane shipped whole, credited to Strong's among others. Over whole rows Strong's no longer gives «be afraid» or «hind» alone; the only rows that do are sources the record of kinds rests shut on the 39 books, and the projection's rule is that a witnessed reading is re-credited at rest and never dropped. So these 2 readings (3 entries) stand on no open row. Dropping them, or anything else, is not this ship's to decide; the lane can reissue without them if the serving lane asks.

## 5. Not in this ship

- The Jastrow and Samaritan overlays and the span store, as in v230.

## The files of this ship

- v2/ledgers/all/witnessed-whole-v1/RULE.md: 4,637 bytes, sha256 a51f82169c06f8ad050bc5ece662971379a4e39f33af2e9aa3556bebe9ac7a71
- v2/ledgers/all/witnessed-whole-v1/count-second-road-v1.py: 3,917 bytes, sha256 dfdac1689fca5962f55774af9e446b8a56cd41cb0f4e73d1d2a89473a9a3fcc0
- v2/ledgers/all/witnessed-whole-v1/reissue-witnessed-whole-v1.mjs: 7,265 bytes, sha256 7f32134f4ec306c7f4478ed4e533c0ff4597a84411753b25799e25630cce8bc7
- v2/ledgers/all/witnessed-whole-v1/run-1-sha256.txt: 3,394 bytes, sha256 8953c741206b4433877a1aa8afbb89b12ac5f4fca81f8c8dddbae12d67680181
- v2/ledgers/all/witnessed-whole-v1/run-1/amos.bin: 38,166 bytes, sha256 bcb9322fd2028224bfe41a68a236730c13801afe6766b3a62220d866a84cde35
- v2/ledgers/all/witnessed-whole-v1/run-1/changes-v1.jsonl.gz: 977,899 bytes, sha256 f104dbeee2c1272bc5b7a18d14c836cd742b4d1737b43d0be6c6f2c3e40d892e
- v2/ledgers/all/witnessed-whole-v1/run-1/count-second-road-v1.json: 547 bytes, sha256 bb5d71ffe7ccf30468a6965c2abed22bbb7fdce80bcdefd248982251713d1337
- v2/ledgers/all/witnessed-whole-v1/run-1/daniel.bin: 61,735 bytes, sha256 77ea6ad24fe6dd7de3bb10b9b5f22a9c486e6298ec432d93c1790af0fe568d35
- v2/ledgers/all/witnessed-whole-v1/run-1/deuteronomy.bin: 112,354 bytes, sha256 873f57fdb8c102d937edba78f66b3849d252e6534a6c2e3da1dcf29d48fb76df
- v2/ledgers/all/witnessed-whole-v1/run-1/ecclesiastes.bin: 46,492 bytes, sha256 83bf876bce413970404dd0fa164d4b52d14f7f460debe39fe11f7b5bbeb5ccfc
- v2/ledgers/all/witnessed-whole-v1/run-1/esther.bin: 39,877 bytes, sha256 11c092d06dc1774f9371991c7d8cb13e4d4854e392a08129b1553d9968027dde
- v2/ledgers/all/witnessed-whole-v1/run-1/exodus.bin: 113,946 bytes, sha256 c5de3ee578e9d761a224d2c4dde8856e791b1fd55f586b51ee10becb9abcbb9e
- v2/ledgers/all/witnessed-whole-v1/run-1/ezekiel.bin: 137,227 bytes, sha256 b32b2964882738484dd32692598998e8087c90fc186a4d662782387ee26e92ca
- v2/ledgers/all/witnessed-whole-v1/run-1/ezra.bin: 50,567 bytes, sha256 cf25e1c702e4a270781bae30cc2510627f17831a577e2c780dc7b26e2855b991
- v2/ledgers/all/witnessed-whole-v1/run-1/genesis.bin: 129,903 bytes, sha256 48a4aa49bc11c4c6c9552f07d240f1955d80fdbdc7789c8d18eb1bb67b0f1bf0
- v2/ledgers/all/witnessed-whole-v1/run-1/habakkuk.bin: 25,242 bytes, sha256 506308e1eb359fb9387a739cb5e7eec4119d5d304a69550fbe9a457e9aab043e
- v2/ledgers/all/witnessed-whole-v1/run-1/haggai.bin: 12,590 bytes, sha256 774e27a047c2a66a27fd413af9a0fd3c1afe444653d821928da53f21151ff0e5
- v2/ledgers/all/witnessed-whole-v1/run-1/hosea.bin: 46,334 bytes, sha256 472a17c2c62e95933395ff3f519b4b55762903659c25bcbeb5247f9925d7069e
- v2/ledgers/all/witnessed-whole-v1/run-1/i-chronicles.bin: 93,407 bytes, sha256 144168eda38d8867feadc1ed3a2165fb6976932146a2f15ce6812b912ea3bc1a
- v2/ledgers/all/witnessed-whole-v1/run-1/i-kings.bin: 99,545 bytes, sha256 46dbeea64fcd020831987f2033a31485eb44d81c2c2120e0c5aaabec13004c67
- v2/ledgers/all/witnessed-whole-v1/run-1/i-samuel.bin: 107,429 bytes, sha256 f94b713a265a5359a7296a065ecd4c2b57c4fafc008a0b136f1e6235b0ddca4b
- v2/ledgers/all/witnessed-whole-v1/run-1/ii-chronicles.bin: 90,962 bytes, sha256 338810a7de25c81a23fead7888f992bc34a9151400db68604a4df8cd7cebdb24
- v2/ledgers/all/witnessed-whole-v1/run-1/ii-kings.bin: 91,320 bytes, sha256 f9cc8e59f03a93fe91869595a1b8f95da3abea9c25fb6244372123335e92ec09
- v2/ledgers/all/witnessed-whole-v1/run-1/ii-samuel.bin: 94,542 bytes, sha256 c4c25b7dad52543de2f510ff8c72839eaf299b39bffd57b5aeaf144ac3b37cb0
- v2/ledgers/all/witnessed-whole-v1/run-1/index.json: 36,936 bytes, sha256 94ef05650162675dd888ee3ff9e76fb08d3d59701db840de3f199dbd3e4acb93
- v2/ledgers/all/witnessed-whole-v1/run-1/isaiah.bin: 203,291 bytes, sha256 5c80d6d417f3bd1415169303ed434e5e4c0717f4c0eaf276db85b3465a317fa1
- v2/ledgers/all/witnessed-whole-v1/run-1/jeremiah.bin: 156,096 bytes, sha256 30d8b2229cc07e9c9609419fa4c50e5271465214e8ebb0cc703a272d63c6444c
- v2/ledgers/all/witnessed-whole-v1/run-1/job.bin: 133,988 bytes, sha256 1c5276d89a68a30ac49fc4f22ff42256de7cad0331dc90392427afed14418989
- v2/ledgers/all/witnessed-whole-v1/run-1/joel.bin: 23,567 bytes, sha256 c94417f49f970eeea36f3daffccbfa07a83a70b016ad5974adda877c6fcdfe06
- v2/ledgers/all/witnessed-whole-v1/run-1/jonah.bin: 15,082 bytes, sha256 cfc6020817de252782f97dbf0bc81890082c0b3f26fa1bfb9b1af10eda5f0293
- v2/ledgers/all/witnessed-whole-v1/run-1/joshua.bin: 76,505 bytes, sha256 314c86bd4a3df5e3b6bd70ee9891585fbd3b487878799c64a5910a1e2ff94cf0
- v2/ledgers/all/witnessed-whole-v1/run-1/judges.bin: 88,265 bytes, sha256 9b00fd254d997491c675c6356b4230f16db72f298bc2c41108d3d4ace256555a
- v2/ledgers/all/witnessed-whole-v1/run-1/lamentations.bin: 41,657 bytes, sha256 f2ad889f6815c9e9bf12fcb0bafeb84246c29ee1957ec82371eebd355fd2430d
- v2/ledgers/all/witnessed-whole-v1/run-1/leviticus.bin: 79,554 bytes, sha256 5e9d17b0e465ce6fb66759f9b9235928081db1bca7c32b01745d699d75a253aa
- v2/ledgers/all/witnessed-whole-v1/run-1/malachi.bin: 23,079 bytes, sha256 b19cf34c16f3cbb8a001874abca296ed3038a7a25a4f6f310dd401a2255b7012
- v2/ledgers/all/witnessed-whole-v1/run-1/micah.bin: 35,519 bytes, sha256 c589ff5fc7544cea7cc4ae48edbf14ed40481480f46e21f872d7969291e92496
- v2/ledgers/all/witnessed-whole-v1/run-1/nahum.bin: 16,698 bytes, sha256 e93f45be02a8c08ee7e54b726662bf1c579551aa088851ed342b7bcc39d848f5
- v2/ledgers/all/witnessed-whole-v1/run-1/nehemiah.bin: 60,897 bytes, sha256 582dff56f0d60b15d018272a97dc5492cb8357e170424a05fb93e5258fc860c5
- v2/ledgers/all/witnessed-whole-v1/run-1/numbers.bin: 106,630 bytes, sha256 ea3478951193f6c5ae5f2ea32a5c013201b7349c0fb7cbf422d587d3760fc563
- v2/ledgers/all/witnessed-whole-v1/run-1/obadiah.bin: 7,776 bytes, sha256 1383070f3d9b778af1911ec8555bef524aa0590a93e0dc240db4155fb6f25847
- v2/ledgers/all/witnessed-whole-v1/run-1/proverbs.bin: 112,294 bytes, sha256 88f9ea10e4aa92cf92e9f142ba9668b659bcaa24eab005b23cc1171d84c20f1d
- v2/ledgers/all/witnessed-whole-v1/run-1/psalms.bin: 156,527 bytes, sha256 bad5aef32588cb1f5fe90a12426f8bdf796bbafb1e0216dd3070db999f02ec8b
- v2/ledgers/all/witnessed-whole-v1/run-1/ruth.bin: 25,235 bytes, sha256 ac35c26f394f054c733253e3d2bf0d96efea8164d7f366911a5319a3738ef31c
- v2/ledgers/all/witnessed-whole-v1/run-1/song-of-songs.bin: 28,384 bytes, sha256 8ca6e7b8044e98a1b62d4d63378ecebb5ce428d5218cb084b2997fec9014529c
- v2/ledgers/all/witnessed-whole-v1/run-1/zechariah.bin: 44,812 bytes, sha256 2be170da8d947f9a82bae0a4f1f25c0e68c3b085e975fdbd35c6afc592813c7a
- v2/ledgers/all/witnessed-whole-v1/run-1/zephaniah.bin: 21,984 bytes, sha256 ef958f0d784abf1a324be9cd2755cf53611a9dc426e1c6b8647dda59370ddaa7
- v2/ledgers/all/witnessed-whole-v1/run-2-sha256.txt: 3,394 bytes, sha256 8953c741206b4433877a1aa8afbb89b12ac5f4fca81f8c8dddbae12d67680181
- v2/ledgers/all/witnessed-whole-v1/two-runs-v1.txt: 194 bytes, sha256 3710d5fb2ddd323f84a2a94727ac30d1fae69e716a02b5097f9be98150080dc6
