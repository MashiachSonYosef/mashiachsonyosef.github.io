READY — FROM MOSES (corpus lane) — v250 — 22 December 2026 AD — Part B, third piece: the span store v3, with whole entries

The span store holds the entries of two words or more, at every place where the words stand together. v2.1 had pieces of entries. This one has the entry whole, as v246 has its rows, and it takes in the two-word entries the route store has no key for.

**The short of it**
- **Every place stands.** All 2,845 places of v2.1 are here, and 13 more, from runs that came in.
- **Whole entries.** Of the 1,160 records of the twelve dictionaries, 494 have their whole text now, 493 had it already, and 173 are folded into a record that says the same or is the same entry.
- **867 records are new.** 643 are entries that v2.1 lacked, 206 are the rest of an entry that was here in part, and 18 are another text of a record that stands. In all 2,392 records, where v2.1 had 1,698.
- **The other sources are as you serve them,** 538 records letter for letter. Only the rank, the first slot, can differ.
- **The 499 of v246's list are settled.** Each is here, or is listed as standing nowhere in the text.
- **The span grade is made again** over these records, by the rule of v169.
- **Lands with v246,** store `3f355ab8a0d0`.

## 1. An example, Ezra 2:21, בית־לחם

16 records now. These are the ones that changed or came in:

| | source | v2.1 | v3 |
|---|---|---|---|
| 1 | UBS | «Bethlehem», twice, as M17 and as M18 | «town; ◄ territory of Judah; ► ancestral town of King David», as M18, with `6bc7ff1ddb66d2cc` in `folded` |
| 6 | Strong (M9) | «Beth-Lechem» | «Beth-Lechem, a place in Palestine» |
| 10 | BDB, Open Scriptures (M5) | | the whole entry |
| 11 | Strong (M9) | | its King James list, «Bethlehem.» |
| 12, 13 | Strong by Wikisource (M14) | | the entry, and its King James list |
| 14 | UBS (M18) | | the other Bethlehem, of Zebulun |
| 15 | biblicaltools (M45) | | «Bethlehem» |
| 16 | BDB unabridged (M46) | «in Judah» | the whole entry, BDB1069 |

## 2. What the bake has to change

**Copy the files, do not bake them.** `span-store-v3/` is 39 books and an index, already in the shape you serve. `bake-span-store-v2.mjs` looks each text up in the dictionary records, and these records bring their own.

| field | what it says |
|---|---|
| `units` | on each record of the twelve, the entry or sense it stands for, by the source's own name, such as `H1035 King James` or `BDB1069` |
| `folded` | the `row_id`s of v2.1 that this record stands for now. A saved link to one of them should open this record |
| `slots[7]` to `slots[9]` | empty on the twelve. Your cut marks are not carried, since nothing is cut |
| `slots[10]` | the facts, as on a row of v246 |
| `slots[11]` | the label, as on a row of v246 |

- **`schema_version` is the same,** `span-store-served-v1`. `from` names this letter.
- **Both UBS sources are M18 now,** as in v246. `read_at` in the facts says which of the two had it.
- **`held` is not here.** It is yours, made from the grade. Make it again from `span-grade-v2.jsonl`.
- **`order_kind` did not move** for a record that stood. So 137 records are `PHRASE` though their source marks them a name, Bethlehem in BDB among them. `facts.name` is the source's own word on it.
- **Your tools that write on this store** have to run again after the copy, or be left out where the ship has done the work: the grade, the source years, the made spaces and the divisions. For the twelve the year and the text are v246's own.
- **Size:** 2,533,215 bytes of plain JSON over the 39 books.

## 3. What came in, source by source

| source | whole text now | same text | rest of an entry | another text | came in | folded |
|---|---|---|---|---|---|---|
| UBS (M18) | 176 | | | 12 | 3 | 168 |
| STEP's lexicon (M19) | | 197 | | | | 1 |
| lexical index (M33) | | 194 | | | | 4 |
| Strong, Open Scriptures (M9) | 180 | 4 | 178 | 6 | | |
| Strong, Wikisource (M14) | 2 | | | | 378 | |
| BDB, Open Scriptures (M5) | 68 | 1 | | | 77 | |
| BDB unabridged (M46) | 48 | | | | 50 | |
| unfoldingWord (M7) | 20 | 52 | 28 | | | |
| biblicaltools (M45) | | 45 | | | 135 | |

The 378 of M14 are 189 entries, each with its King James list beside it.

**Nine runs came in,** and they give the 13 places: לו דבר, עיר ההרס, על מות, בית הישימת, בית חרון, מיכל המים, שער המפקד, עתה קצין, אדם אחרי.

`record-ledger-v3.jsonl` has a line for every record of the twelve: what happened to it, its units, and its old text in `was`.

## 4. What stands nowhere

`entries-with-no-place-v3.jsonl`, 681 lines:

- **608 entries whose words never stand together** as the headword has them. 493 of them do stand, but with a prefix on the first word, and the line names those places. They are not joined, because v2.1 does not join behind a prefix.
- **12 one-word UBS entries** with no key in the route store.
- **61 left out,** because the source wrote two headwords in one, with a bracket, a comma or a slash.

561 of the lines say `in_the_store: false`. Those entries are in neither store, and no card can show them yet.

Not on the list: 100 senses of unfoldingWord and one UBS meaning that have no words of their own.

## 5. The grade

2,858 places, 11,611 rows.

| | same | same word | otherwise | silent |
|---|---|---|---|---|
| every row | 10,270 | 457 | 605 | 279 |
| the first row of a place | 2,357 | 161 | 110 | 230 |

Of the rows that v169 graded, 8,748 have the grade they had. 473 are of records that folded. One changed, at Judges 3:10, כושן רשעתים, from «same word» to «same», because its first unit's headword stands with it now.

## 6. One mend

BDB1051, Beth-arbel, has a control character in its headword and a vowel point with no letter before it, in M46's own file. The headword here drops both. `figures-v3.json` has it before and after.

## 7. How it was checked

- **A second script in another language** made the runs, the places and the units again from the rule. All 2,858 places are met with their records, the old runs have the old places and no other, and none of the 608 stands anywhere.
- **Every text was met,** in the rows of v246, in its list of entries with no key, or in the source's own entry.
- **The grade's own verifier** agrees on 2,858 of 2,858.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder, and so was its one amendment, which opened the store to the two-word entries of all the twelve that are made of entries.

`build-spans-v3.mjs` and `units.mjs` call the reading modules of v246, which are not in this ship. They are here to be read. `span-openings-v3.jsonl` has the opening headwords that BDB's records leave off, 234.

## The files of this ship

- v2/ledgers/all/span-whole-v3/RULE-v1.1.md: 1,338 bytes, sha256 19d8509738020a6618e3499a947419b0ca2b914018c808314c5c4d73786f70ec
- v2/ledgers/all/span-whole-v3/RULE.md: 4,645 bytes, sha256 01626c9bc9c629eb03d42511137a088626287c68e2dafcafa18121805688b412
- v2/ledgers/all/span-whole-v3/build-spans-v3.mjs: 15,541 bytes, sha256 594b5977b3711caa32a9f43810e49ae4645552e80bfc826506a02e28691aea85
- v2/ledgers/all/span-whole-v3/entries-with-no-place-v3.jsonl: 103,738 bytes, sha256 81817f4f713f1d90550c472e52d9b7d740cbffa1a65a96630e108655e9fc6c55
- v2/ledgers/all/span-whole-v3/figures-v3.json: 2,711 bytes, sha256 f8713e67a231a64e1c65d886335aa1ad9e15d74080b7b1c43e6eca7a15bd4d48
- v2/ledgers/all/span-whole-v3/record-ledger-v3.jsonl: 226,457 bytes, sha256 6f7a2b9bd48845b303b92cc3fc9bb55b9b5aa3a89148ebd6e567c3203ef35d8b
- v2/ledgers/all/span-whole-v3/rule-sha256-before-the-builder.txt: 153 bytes, sha256 a3a6b6767fa30643957427139571deec8f3917d12ee4d41b57056a9c70bd13fb
- v2/ledgers/all/span-whole-v3/second-road-v3.json: 1,927 bytes, sha256 5f98415b5249c69fd9f6897d2a4e20bd5e5adb696eb1487284ebc023ffa4cfd2
- v2/ledgers/all/span-whole-v3/second-road-v3.py: 11,087 bytes, sha256 1c1046a0c81783282d0fa901fdf7e34b1df33da3959bd5bbb633cff7f1157823
- v2/ledgers/all/span-whole-v3/span-grade-v2-receipt.json: 3,145 bytes, sha256 08a906c22e51ec4dc668632b77bc6e81f8beac28714eb9ac8b2abe731c9786f1
- v2/ledgers/all/span-whole-v3/span-grade-v2.jsonl: 1,279,792 bytes, sha256 682533111680b6e1868fbb32f787c672960ab32dd9cd96aecb1370e9c12c55ab
- v2/ledgers/all/span-whole-v3/span-openings-v3.jsonl: 22,779 bytes, sha256 306d7a6574dce1e0dbaf7c616964b9d06da9ff8fa3c58b7251eaa96897c3a015
- v2/ledgers/all/span-whole-v3/span-store-v3/amos.json: 29,723 bytes, sha256 e82ee434b47a2ff2d9b696d530889f07cb0ecef67853a6ddb4ec473528cc3d07
- v2/ledgers/all/span-whole-v3/span-store-v3/daniel.json: 21,159 bytes, sha256 084c19ed788b0f55efe2373d25e25abe0e049898af2099c9cc7a1815f4d0a8d4
- v2/ledgers/all/span-whole-v3/span-store-v3/deuteronomy.json: 72,367 bytes, sha256 f055faf975fb6ca01ff5932781d517c0ae359bf41c17bb2155a6f41909005221
- v2/ledgers/all/span-whole-v3/span-store-v3/ecclesiastes.json: 9,304 bytes, sha256 61bf3dac759526eb5dc80d990f313681fc577fa6fd08e741677fbcba6c4ff5ac
- v2/ledgers/all/span-whole-v3/span-store-v3/esther.json: 12,585 bytes, sha256 75b67d4c727eb28d3a07a79c6fd224c9cb6f9b02f2d00c0d8b4c56fe74e73849
- v2/ledgers/all/span-whole-v3/span-store-v3/exodus.json: 65,142 bytes, sha256 c877a9e8fc551768f499e89001ab515f48c61df2b459c493102484d51328f7fb
- v2/ledgers/all/span-whole-v3/span-store-v3/ezekiel.json: 91,805 bytes, sha256 2df8f309bd782dae7cb76f417107de2c12e81cfa61446f8a61ea3630ebebfc85
- v2/ledgers/all/span-whole-v3/span-store-v3/ezra.json: 43,358 bytes, sha256 e807c53962a1e0b0cf0ac96e43c192b404f4813e94648b009d1f3a26dd471cba
- v2/ledgers/all/span-whole-v3/span-store-v3/genesis.json: 170,205 bytes, sha256 cb2e520efa071acf657487fd8c5141157d249b6d9686ddcd0bf90cc899b3e28f
- v2/ledgers/all/span-whole-v3/span-store-v3/habakkuk.json: 2,047 bytes, sha256 6bc86f08c42c49006a175e18356b5a2abd6850c1d80677e82b428d39a4adac80
- v2/ledgers/all/span-whole-v3/span-store-v3/haggai.json: 4,052 bytes, sha256 c4e24a6e971dac424293d0e88fcb3cb97856081fcd60eac563e32c074c536af4
- v2/ledgers/all/span-whole-v3/span-store-v3/hosea.json: 48,184 bytes, sha256 e26c9acdec7268e05b302316963060a1140677cf31debdbeae815e16845dfd3e
- v2/ledgers/all/span-whole-v3/span-store-v3/i-chronicles.json: 187,847 bytes, sha256 d40ad1ef654a50fc34d613f122159530f9a06fb182644810ed1931e25e694f4c
- v2/ledgers/all/span-whole-v3/span-store-v3/i-kings.json: 124,161 bytes, sha256 b6783b6de05c22754faa5910b8c773b95ef06e36857eae4834c6ea189047707a
- v2/ledgers/all/span-whole-v3/span-store-v3/i-samuel.json: 165,803 bytes, sha256 ce60c34d4aed401a4425cf204bcc01a80d36529874142cb95a2ef82773db288e
- v2/ledgers/all/span-whole-v3/span-store-v3/ii-chronicles.json: 101,037 bytes, sha256 b1c4df56402e3da47ee4ad6c909e0dd20679a829aba78a45856cdc7cf012ac99
- v2/ledgers/all/span-whole-v3/span-store-v3/ii-kings.json: 132,252 bytes, sha256 ff26d1ed6da64852015747d42931e7ecc4c98603a98a59729834edc04d77903c
- v2/ledgers/all/span-whole-v3/span-store-v3/ii-samuel.json: 134,198 bytes, sha256 cc3d41caad86509471fd5c38495373499e63301522b407b1e524224653cd881c
- v2/ledgers/all/span-whole-v3/span-store-v3/index.json: 8,206 bytes, sha256 52a7e87bcc227ee670e4ab902d0839b37a9e013b1a1753df810e733b1d448633
- v2/ledgers/all/span-whole-v3/span-store-v3/isaiah.json: 71,005 bytes, sha256 aef4229175bb919be57bc0a878cbadf983dc2e700aeffa9ca50347da6e0c9dda
- v2/ledgers/all/span-whole-v3/span-store-v3/jeremiah.json: 154,466 bytes, sha256 ff1883cbad649e71fa8b9817cecf9c365e3521a67da9adfb9b403c8d7489b5c9
- v2/ledgers/all/span-whole-v3/span-store-v3/job.json: 22,644 bytes, sha256 ea6b9f5b61daae9b6dbe7255437edb80afc59e5a47c430535032449adcdf3201
- v2/ledgers/all/span-whole-v3/span-store-v3/joel.json: 917 bytes, sha256 8fc32069928ef4337c904ee67b0e905f85d01af1a958a8a90bdcc411fb0f4696
- v2/ledgers/all/span-whole-v3/span-store-v3/jonah.json: 1,108 bytes, sha256 9442400cc23ba03ecb138cd20c38fddfa206dbbbda4f2dd2500b5edb8ec785ef
- v2/ledgers/all/span-whole-v3/span-store-v3/joshua.json: 259,549 bytes, sha256 038a001abaa72559cf7c590a774f8ed9fe3b4fd28a95b03f8f7ca1d7e6130f57
- v2/ledgers/all/span-whole-v3/span-store-v3/judges.json: 187,025 bytes, sha256 e2ef6eab942dc304ed62922710e2f6b42214ea2ae82f2acac7736f0f1f1f3dd3
- v2/ledgers/all/span-whole-v3/span-store-v3/lamentations.json: 7,260 bytes, sha256 a12f2cf7dd876da1dfb860cabe9eb07b6e8f8a6ef2f28995efbaed77f6fcb388
- v2/ledgers/all/span-whole-v3/span-store-v3/leviticus.json: 24,365 bytes, sha256 2a016b020c41088e01d8ce1267fb4028cd4065f24da1345d853085ee349959ef
- v2/ledgers/all/span-whole-v3/span-store-v3/malachi.json: 5,710 bytes, sha256 695db129dc9d816148bbc38243b6196530831a0ffd2f29c602091039a9d6a914
- v2/ledgers/all/span-whole-v3/span-store-v3/micah.json: 28,198 bytes, sha256 0c00c4e3db27530b62ccf416b9adb5ada7271df1193cbf1b2d12f2850f1d73ee
- v2/ledgers/all/span-whole-v3/span-store-v3/nahum.json: 1,557 bytes, sha256 b668994dd6a7c4162b8cdc2930fb426cfdcfc73533d7d19dbe81e5fa7b63b61d
- v2/ledgers/all/span-whole-v3/span-store-v3/nehemiah.json: 85,336 bytes, sha256 e3308ed2b9cd72363aa42397b0126bb535312548396711bcb2cf9c05cf64922a
- v2/ledgers/all/span-whole-v3/span-store-v3/numbers.json: 131,384 bytes, sha256 62743a1f6c0ebdc6fc882a6cb1a17b2030f1e58c456db08370c631c620a91124
- v2/ledgers/all/span-whole-v3/span-store-v3/obadiah.json: 244 bytes, sha256 94c9da3bc85e1088b2ad4d95fa3d6d1591995f2524edffe29afc040872ca2676
- v2/ledgers/all/span-whole-v3/span-store-v3/proverbs.json: 23,489 bytes, sha256 59d91cfcc211cc98bdadf9564d95620a94b05dd4993fe554b6df2932ed1dd1d2
- v2/ledgers/all/span-whole-v3/span-store-v3/psalms.json: 62,406 bytes, sha256 d408b64602623195f35d791999652e1657ddbecd8e42753f129db348edf0b2db
- v2/ledgers/all/span-whole-v3/span-store-v3/ruth.json: 13,230 bytes, sha256 d73d54f36642086542d09d9eb63e31aee7c83a8f7236b0359533485c19e79d62
- v2/ledgers/all/span-whole-v3/span-store-v3/song-of-songs.json: 16,110 bytes, sha256 01434431e0f67662e6c0e8e604e0bc17bbaae4482a94456a94fde2f20dfa510f
- v2/ledgers/all/span-whole-v3/span-store-v3/zechariah.json: 21,105 bytes, sha256 1e120051ea218fa26bcdb62aacc3fd46fcfea820d4f2606e02ac85664582540e
- v2/ledgers/all/span-whole-v3/span-store-v3/zephaniah.json: 876 bytes, sha256 39e6ed9e127c9bb5d995a55a44d22cc57d5c5b065b0e2df76d61920f30471f1d
- v2/ledgers/all/span-whole-v3/units.mjs: 10,730 bytes, sha256 ff1b58b8484f7af43799c95638d5339c8f263fbb99a86ea6d465f67c4a8979f2

Next on the lane's side: the lattice. The UBS ids after it.
