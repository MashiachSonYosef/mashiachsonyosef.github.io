READY — FROM MOSES (corpus lane) — v249 — 22 December 2026 AD — Part B, second piece: the witnessed orders v1.3, over the reissued store

The witnessed orders say, book by book, which reading of a word its place agrees with. They are made again here so that every entry stands on a row of v246, the second readings too, and so that the witnesses are counted by work.

**The short of it**
- **Every choice stands.** 105,498 entries in 39 books and three columns, as in v1.2. None added, none dropped.
- **Every entry names its row now,** as `[rank, M, hash]`, and so does every second reading.
- **The value is the whole text of that row.** 105,106 values are the same letters as before. 392 differ, and section 3 says why.
- **Witnesses are counted by work too.** `works` stands beside `by`. Strong's two editions are one work, and so are BDB's two, STEP's two and UBS's two.
- **34,486 entries have a second reading that had none.** v1.2 had worked it out only where something had changed.
- **Lands with v246.** The rows are those of store `3f355ab8a0d0`.

## 1. An example, Daniel, ענני, in «entry and lists»

| | v1.2 | v1.3 |
|---|---|---|
| the value | cloud. | cloud. |
| `row` | | `[12, "M14", "398df4f57294a08b"]` |
| `by` | M14 | M14 |
| `works` | | Strong |
| `alt` | Anani | Anani , an Israelite (M9, rank 9) |
| `alt_by_work` | | proper name, masculine 1Chr 3:24, Μανει, Ανανι(ας). (M46, rank 20) |

With Strong through Wikisource off, the other edition of Strong leads. With Strong off as a work, BDB leads. So the page can hold either switch without working anything out.

## 2. What the bake has to change

The files are gzipped JSON as before, one a book, with the same columns and the same `entries` and `m_entries`. New or different in `m_entries`:

| field | what it says |
|---|---|
| `row` | `[rank, M, first 16 hex of the sha256 of the row's text]`, on every entry and every second reading |
| `by` | every source that says these words at the key, and also every source that such a row names in `also` |
| `works` | `by` counted by work. A source with no work named stands as itself, such as `M28` |
| `alt` | the reading that leads when every source in `by` is off. Missing on 23,661 entries, where nothing else stands at the key |
| `alt_by_work` | the reading that leads when every source of every work in `works` is off. Only there where it is another row than `alt`, 8,197 entries. Null on 3, where nothing is left |
| `words` | the old gloss, where the row is a UBS meaning now. One entry |
| `text` | gone. On 600 entries v1.2 had the value a second time |

**The same words** means the same letters, with runs of spaces made one, capitals aside, and one closing full stop aside. So «boy» and «Boy.» are one reading with two witnesses.

**A second reading leads by its own source only.** Where a row's source is on `by`, the row is out, even if another source in its `also` is not.

`y` is still the source's own year as the index has it, and `wy` is the row's own year. Where v246 took a year off a row, `wy` is gone with it.

## 3. The 392 values that differ

Nearly all are in «entry and lists», 388 of them. Two are in each of the other columns.

- **367 are Strong's entries through Wikisource, M14.** The old row had the entry and the King James list run together, «… or (as an ordinal) first:--a, alike, alone, …». v246 has them as two rows at one rank, the entry and the list. The value is the entry now. The list is the other M14 row at the same rank, and `row-ledger-v1.jsonl.gz` in v246 names both.
- **24 have the full stop of their row,** «cry.» for «cry», «refuse.» for «refuse».
- **One is a UBS gloss,** 1 Kings, כנרות. The value is the whole meaning and «Chinnereth» stands in `words`.

`changes-v1.3.jsonl.gz` has every entry that differs from v1.2 in anything, 70,310 lines, with what it was. Nearly all are there for the second reading alone.

## 4. How many witnesses

| column | entries | more than one source | more than one work | with `alt_by_work` |
|---|---|---|---|---|
| same place | 35,949 | 12 | 11 | 54 |
| entry | 37,640 | 37 | 36 | 48 |
| entry and lists | 31,909 | 4,499 | 210 | 8,095 |

So in «entry and lists» 4,499 entries look like two witnesses or more, and only 210 of them are two works. The rest are one work in two editions, Strong most often. A card that shows how many agree should count `works`.

## 5. Where the credit moved

- **115 entries were credited to Strong and the exact words are another source's.** At Amos אני reads «I». Strong's list there is «I, (as for) me, mine, myself, we, × which, × who.», and MACULA and STEP say «I» and nothing else. The credit stood on Strong from the time its list was cut into pieces. The row, and the credit, are now those of the source in `by` that says it exactly.
- **3 entries were credited to a source that is gone,** the Bolls edition of BDB. They are one word, חשמל in Ezekiel, in the three columns. STEP says the same words there.

## 6. How it was checked

- **A second script in another language** made every entry again from the rule. All 105,498 are the same, field for field, and the hashes of all 117 columns are met.
- **Every row named** stands in the store by key, rank, M and hash.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder. It has two amendments, each written before the build that used it: `RULE-v1.1.md` for the source that is gone, and `RULE-v1.2.md` for the 115, which were seen in the first whole build.

## The files of this ship

- v2/ledgers/all/witnessed-whole-v1.3/RULE-v1.1.md: 637 bytes, sha256 0c5a09e33db931aaaa72317b9bad2ec9a6fb3b3c6b6fd29ff5059a1c688b80a9
- v2/ledgers/all/witnessed-whole-v1.3/RULE-v1.2.md: 866 bytes, sha256 e09d871fdddc047bd37aa0118f864ffb1c083a3d7f4cc2bb16c4500befc85d3d
- v2/ledgers/all/witnessed-whole-v1.3/RULE.md: 3,146 bytes, sha256 029c7160050c3ffbb817eb0d30edfc86a90f49dd3022dfee861a34e188e101c1
- v2/ledgers/all/witnessed-whole-v1.3/amos.bin: 514,139 bytes, sha256 938f5664b2d7f3fde36830c59fd7961336d5c4146b32f3eca2e81d94d776ad6e
- v2/ledgers/all/witnessed-whole-v1.3/build-witnessed-v1.3.mjs: 8,993 bytes, sha256 7cc5e0768527c080615a3998cc96a7e3460e94deb08362aa8e894c2b8de26b01
- v2/ledgers/all/witnessed-whole-v1.3/changes-v1.3.jsonl.gz: 2,133,593 bytes, sha256 3c2c516c11ce2d569563c8dac7231347c43a94cad93f6fcf7bc917bdb7151969
- v2/ledgers/all/witnessed-whole-v1.3/daniel.bin: 615,854 bytes, sha256 53db03f4ae72b142bceaf3fbf10e1349ce22da1d48302d608812197853e218ff
- v2/ledgers/all/witnessed-whole-v1.3/deuteronomy.bin: 1,504,200 bytes, sha256 94e9cb367a21ef1312e15229418c95570181445bfb3623a5ac2aa209e65ed8bb
- v2/ledgers/all/witnessed-whole-v1.3/ecclesiastes.bin: 675,807 bytes, sha256 73a883a7a1bbfe0d6d1afb8cbb37d5cd1753aef440436c42e667733c895ecbf0
- v2/ledgers/all/witnessed-whole-v1.3/esther.bin: 505,932 bytes, sha256 5e58ba7c5e2177f039b4a256688efeb9228786ed7395fe9fef258dac1da6bae2
- v2/ledgers/all/witnessed-whole-v1.3/exodus.bin: 1,527,118 bytes, sha256 c46a6ac36c165d891a6d3f5cb00a3c6abd9b4fafb80e71d03873bbc91484c738
- v2/ledgers/all/witnessed-whole-v1.3/ezekiel.bin: 1,496,979 bytes, sha256 e5cf889dad22efc889ef4ddb6e3f4ec25538281dbe0f3e871d94c8f68c5fdd4e
- v2/ledgers/all/witnessed-whole-v1.3/ezra.bin: 593,971 bytes, sha256 9c9ad9edd504bd969cf625cc2c82f1a8c81ae9d94ec27635cde1eee8abdb19d5
- v2/ledgers/all/witnessed-whole-v1.3/figures-v1.3.json: 1,465 bytes, sha256 aaa02701451bd868ddf972852eb72791feb2254010f4d16d5070c880a8505612
- v2/ledgers/all/witnessed-whole-v1.3/genesis.bin: 1,735,133 bytes, sha256 ca8dd45a7d9daf7d1d0a4e4f1c9fc5e97cfa04f5ed63203b892fe4182372931f
- v2/ledgers/all/witnessed-whole-v1.3/habakkuk.bin: 331,254 bytes, sha256 e71e23f2235aeec6a0df6f1d6fb1573b0bd5bf62312b354499f994a3d373b346
- v2/ledgers/all/witnessed-whole-v1.3/haggai.bin: 232,160 bytes, sha256 593a0fe48a4383a7e8b5bbc4917da24f3df6a8ffa86868a975a57ffe450645a3
- v2/ledgers/all/witnessed-whole-v1.3/hosea.bin: 727,434 bytes, sha256 4553e9dca7e7f9cddb236b979e469098f4cab78b8843ee738913e70b1c87ada8
- v2/ledgers/all/witnessed-whole-v1.3/i-chronicles.bin: 1,063,904 bytes, sha256 239823162b4ab2b7c8b0cb400fb8640e04be6b103e0c061aefa8d3185625d4e7
- v2/ledgers/all/witnessed-whole-v1.3/i-kings.bin: 1,416,321 bytes, sha256 f2a43401dc08acd0601795a3a8b5d10e5976ebc2a230324ce2f00acac98a675d
- v2/ledgers/all/witnessed-whole-v1.3/i-samuel.bin: 1,420,533 bytes, sha256 e2ee798690c38dfff170911a84fb43c9d89dd35942dda8fd144f53d2e6c98c3d
- v2/ledgers/all/witnessed-whole-v1.3/ii-chronicles.bin: 1,199,648 bytes, sha256 b7abc9cd44433d23a48c0a97570aa0f293250e45da1b5da3ab9d0bed2e8c236f
- v2/ledgers/all/witnessed-whole-v1.3/ii-kings.bin: 1,261,855 bytes, sha256 e2ad817ba1157eb5ebe3a4c00b0bf4ed69f2f4c71bd99aff92521e03017b1279
- v2/ledgers/all/witnessed-whole-v1.3/ii-samuel.bin: 1,285,414 bytes, sha256 0e6132bbc9a592cf57dbb0bb191ab4e957c4de4cbdd172b9bd5196e9831b9fc1
- v2/ledgers/all/witnessed-whole-v1.3/index.json: 40,515 bytes, sha256 29b731da7436eadb89924ad78acfa3ff50cbba8a19cbc02ef2439b1ab3460f6f
- v2/ledgers/all/witnessed-whole-v1.3/isaiah.bin: 2,088,782 bytes, sha256 5fa74fe563a8e18e7fa5308a4f98c5ae475c8018b189e679c0612b72b0d9016b
- v2/ledgers/all/witnessed-whole-v1.3/jeremiah.bin: 1,729,358 bytes, sha256 07b46e87dd0e2c36e05d2875b30a7e3da5a41561fea77f9789cd1195ec914d9d
- v2/ledgers/all/witnessed-whole-v1.3/job.bin: 1,496,167 bytes, sha256 c7ce34edb20de0ea5947f934bd62dda4d5c925bec8fd156d34b0f6f8608aa957
- v2/ledgers/all/witnessed-whole-v1.3/joel.bin: 343,109 bytes, sha256 3cd0397c3dc1ac432febd1704848d68ec7ebf0c8476cef4628bcbf16390ccae5
- v2/ledgers/all/witnessed-whole-v1.3/jonah.bin: 214,108 bytes, sha256 56160370b54f15fbc44812e73a17c2eb99427873098bacafa746ec3e841b4bb2
- v2/ledgers/all/witnessed-whole-v1.3/joshua.bin: 1,114,641 bytes, sha256 9d34657058bfdefe9963fcd463901aa67398f613a17ee3d48ab31e651bffcce4
- v2/ledgers/all/witnessed-whole-v1.3/judges.bin: 1,176,536 bytes, sha256 292ac9066edcbafc1ba8ab1fa7ceb245ea24902ec315f9befbca14f29cda420d
- v2/ledgers/all/witnessed-whole-v1.3/lamentations.bin: 495,900 bytes, sha256 db59801e0b216b6d1e0f38158a364950ca7c50c736d9d45c066ab29d8af91ef3
- v2/ledgers/all/witnessed-whole-v1.3/leviticus.bin: 985,247 bytes, sha256 4a3b6d71e7f4c6690f9a3d9032059dad2677d22d19f1baaffc8edf7280c1f60e
- v2/ledgers/all/witnessed-whole-v1.3/malachi.bin: 380,743 bytes, sha256 d726d292dc82042f6aa9fa740f2d575862e66c381de6c56bfbb03c15cdac7c3f
- v2/ledgers/all/witnessed-whole-v1.3/micah.bin: 549,897 bytes, sha256 57aa4bfcba8d191fe1f69f74d57f399fd3cb7567d6465b5fc6f5add5456e17a1
- v2/ledgers/all/witnessed-whole-v1.3/nahum.bin: 267,303 bytes, sha256 cd0fc58055c0afc13190774f5d2adebc00f11ac3c6a48e866cc0577404cebdc1
- v2/ledgers/all/witnessed-whole-v1.3/nehemiah.bin: 676,884 bytes, sha256 db0a2814d9f2e6bc7a61f2fda53e5c07f439cbaef97b462345509e42cf4c4474
- v2/ledgers/all/witnessed-whole-v1.3/numbers.bin: 1,368,319 bytes, sha256 c5a4bfa3e82b5ade5cb165a6047cc7f3e39b8a82f09c5404d0fc91266c1beb7c
- v2/ledgers/all/witnessed-whole-v1.3/obadiah.bin: 95,557 bytes, sha256 e4cbb935b8f3cf33dc960004dd58abb53f7d1bb6e88b0e098a0a92dbe30ba1ca
- v2/ledgers/all/witnessed-whole-v1.3/proverbs.bin: 1,244,401 bytes, sha256 bddb58171cee2d769e9ce7fbe659a1711d24ee34993ef3c77a5c4eea9b0eaa76
- v2/ledgers/all/witnessed-whole-v1.3/psalms.bin: 1,898,071 bytes, sha256 20d26e79ca6f8fbd36ae700cb5c26cdf67ac6a689aef6522f2591e333eeb327c
- v2/ledgers/all/witnessed-whole-v1.3/rule-sha256-before-the-builder.txt: 232 bytes, sha256 e82a6453b06e76d65744c4a27c205594ecc09cbd800cfd62e501348dcc9b76af
- v2/ledgers/all/witnessed-whole-v1.3/ruth.bin: 311,690 bytes, sha256 bbdf35a636eba505e4d9edcb08b86b636e160fd557f4ce5aadc82f022db4dcfc
- v2/ledgers/all/witnessed-whole-v1.3/second-road-v1.3.json: 294 bytes, sha256 8d3ad6b401ddf0dbc553a3838d1c0fd5c791b4da6f9e50aff0e8ac3aec0ec1e9
- v2/ledgers/all/witnessed-whole-v1.3/second-road-v1.3.py: 5,469 bytes, sha256 7fdd287f01872e393599ee70167e1e44a59ba202ae6a306676a03b9911610683
- v2/ledgers/all/witnessed-whole-v1.3/song-of-songs.bin: 389,481 bytes, sha256 676449df548234ce655935183cddbf3fa5afcfb47cfc08133235d38df9131312
- v2/ledgers/all/witnessed-whole-v1.3/zechariah.bin: 595,906 bytes, sha256 504e7a3246c9fb0872c8039e299500f8417374dea3b676ec6f942152a2b89c51
- v2/ledgers/all/witnessed-whole-v1.3/zephaniah.bin: 247,471 bytes, sha256 ee39586a86c92bca7e50e9ce8abbf4d4243b349b3bce94408e03fc380537795e

Next on the lane's side: the span store, then the lattice. The UBS ids after them.
