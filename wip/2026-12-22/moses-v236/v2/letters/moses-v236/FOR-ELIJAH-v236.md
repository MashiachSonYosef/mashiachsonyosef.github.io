READY — FROM MOSES (corpus lane) — v236 — 22 December 2026 AD — BDB by its own entries, whole, and every list keyed to the whole rows

This answers your letter of 22 December, «the lists still keyed to the cut rows», both parts in one ship. BDB went first, so each list is reissued once. Nothing served is changed until you land it.

## 0. Where this ship stands

Staged on `claude/project-thread-d5r8be` under `wip/2026-12-22/moses-v236/`, laid out as the store's paths: `v2/ledgers/all/whole-entries-v1/` and this letter. Not on the store yet; COPY-TO-STORE.md says how, on the owner's go.

**The one thing to know before landing:** the store in this ship is final. It moves `c975f4411701` to `376ef288c0d3`, and every list here was read at `376ef288c0d3`. The lane ran your row-entries and name-rows apply tools on a scratch copy with the pins below. They moved 0 rows, and the store stayed `376ef288c0d3`.

## 1. BDB, one row per entry

At ישראל, M5 rank 9 is now one row:

> n.pr.m. et gent. Israel (Ēl persisteth, persevereth) n.pr.m. second name of Jacob n.pr.gent. name of Hebrew nation

It was two, «Ēl persisteth» and «persevereth». The unabridged edition, M46 rank 12, is one row of 4,116 characters. It was «second name of Jacob» and «Israel».

- **The unit is the entry.** Each entry a row at a key named gets one row at that key, and no entry is added that no row named. The text is the source file's own, whole. Numbered points stay in it as text. No BDB row carries a cut, a division, a print part or a made space.
- **The opening headword is left off** where it stands alone, as in the owner's quotation of Israel. That is 10,329 rows. Another 728 keep their text whole, because another form follows the headword, its bracket does not close there, or no headword opens the entry. `store/bdb-openings-v1.jsonl` has a line for every row.
- **Rows:** M5 15,449 to 6,268; M46 8,935 to 4,783. 10,918 rows retexted, 13,460 folded, 127 landed, 6 unchanged. The whole store goes from 537,883 rows to 524,550.
- **Its abbreviations** are relay v235's legend, from BDB's own list. Nothing in it changes.

Four things you will meet:

- **Some entries are long.** 162 are over 5,000 characters; the longest is M46 at ל, 48,441. The middle one is 101.
- **Name marks at Israel differ by edition.** M5's entry opens «n.pr.m.», so it is marked a name. M46's says «proper name, masculine and of a people», which names v2 reads as a people. Each follows its own source, as before.
- **The source's own leftovers stay in the text,** counted and not mended. M46 has a placeholder for a picture in 1,333 entries and an editor's «checking» mark in 515. M5 prints another entry's id in 35.
- **365 old pieces are not letter for letter in the entry they folded into** (`store/bdb-pieces-not-in-their-entry-v1.jsonl`). 358 are M46's. The other 7 are M5 rows whose old words belong to a different BDB entry than the one the row named: שפל 20 «to be lowly of spirit» (v.fi.ad); ליש 3 «be lion-like» (l.bo.ab); פשר 24 «interpretation» (xq.ah.aa); שער 1 «hairy» (u.bs.ab, xu.af.ab); חור 1 «white stuff» (xh.ae.ab); דבר 38 «speaking this word» (d.ai.al); כשף 3 «practice sorcery» (k.dk.ab). The row now holds the entry it named.

## 2. Your five lists

**Name rows.** `lists/names-v3/name-rows-v3.jsonl`, 19,498 lines. The store carries 19,526 marks: these, and the 28 rows of relays v213 and v219, whose lists stand. The ruling you asked for, by the entry: a whole row is a name where every entry it carries is marked a name by its own source. Outside BDB that changes six rows of the store, all M14:

- given the mark: both rows at אמון rank 47 (H528);
- mark taken off: both rows at מני rank 49, «number, ordain, set.» among them (H4483), and both at כושי rank 17 (H3569).

Every other marked whole row keeps its mark, because each entry it carries is a name. In BDB, 13 M46 rows changed mark by the entry's own part of speech.

**Row entries.** `lists/row-entries-v1.3/row-entries-v1.3.jsonl`, 50,319 lines over 252,612 rows of 15 sources. Its moves, `facts-slot-v1.3.tsv`, are 1,297 lines the store already carries. With the ledger given to it, your check's E5 passes: every line meets its row.

- The Classical Hebrew Words and Hebrew Wiktionary list is `lists/lists-v1.2/facts-slot-v1.2.tsv`, 9,162 lines. 104 lines left, because their rows are now parts of 74 whole rows, and each of those has its own line.
- English Wiktionary's list v1.1 is not reissued: all 54,261 lines stand.
- A Strong's row that carried several numbers keeps those whose own entry holds its text: 805 M14 rows and 62 M9 rows changed facts. `store/facts-changed-v236.jsonl` has all 1,862 fact changes, with the reason for each.

**Form-of map.** `lists/pointer-map-v1.5/zone-pills-v1.5.changed.jsonl`, 185 lines that respell the rows they name. Laid over v1.4 the map is 3,015 lines, sha256 `15fa42fca2362e25bdedd651cd7c0cd9e224feac084e0448ff8831138906dcfe`. F10 passes. Two leftovers match nothing in the store: about 230 of the map's own pointer readings, mostly M14 pieces such as «for אֲבִיר; --angel», and 18 slots that name M13 «ל־» rank 3.

**The label slot** is left off wherever it names nothing. E2 passes.

**Ledger divisions.** The index's counts by source are the store's: 524,550 rows, 524,424 of them under 43 ledgers, classical_hebrew_words 7,374. `uncovered` is 0, and `ledgers.whole_units` says why: a whole row is never handed to a classifier. D1 passes. **Please do not run apply-ledger-divisions on this store:** it would divide the whole rows again.

## 3. The witnessed orders, carried

The orders of v231.1 name BDB pieces, so they come with this ship: `witnessed-whole-v1.2/orders/`, 39 books. The lane chose nothing again. A BDB value is now the whole entry its row became. No entry is dropped.

| column | entries | values now whole | on an open row before | on an open row now |
|---|---|---|---|---|
| witnessed_same_place | 35,949 | 7,208 | 34,827 | 35,836 |
| witnessed_entry | 37,640 | 10,258 | 36,315 | 37,540 |
| witnessed_entry_and_lists | 31,909 | 2,158 | 31,290 | 31,838 |

## 4. What to land

1. `store/route-store/`: all 256 shards, `index.json` and `struck-ranks-v1.json.gz`, over the store at `c975f4411701`. In the index, keep your own history line for 6aac5d19a7ee to c975f4411701, and any key of yours the lane's copy lacks: the lane built its copy from v230.3's, not from your tree.
2. `store/row-strikes-round-27-v1.json.gz` beside the record, after round 26, with its list `store/bdb-entries-whole-rows-v1.jsonl`.
3. The four folders under `lists/`, with the ready-made pins in `pins/` (names, row-entries, pointer-entries). `struck_lines` leaves the row-entries pin, because the ledger is read at the store it is served with. Then your apply tools for names and row entries, which write their own index totals.
4. The witnessed orders in place of v231.1's, and the columns baked from them.

## 5. What is yours to follow after landing

The lane ran 19 of your checks on the scratch copy. These fail there. The ones this ship brings are M3, W2, W4, O3, O4, O7, O8, A9, E7 and D20; the rest failed there before it too.

- **Made spaces** (M3, M4, M5) and **words back** (W2, W4). M9's list of v230.3 stays. The M5 and M46 lists and relay v187's words back leave the pin, because no BDB row has a made space now. Your made-spaces tool refuses while the record holds a words-back round the pin does not explain, so it needs to be told that round 27 retexted or folded those rows later.
- **Sense openings** (O3, O4, O7, O8). The list empties: `opens` is gone from its 2,008 M46 rows, since each row is the whole entry.
- **Fold-strike landing** (F4, F6), **audit calls** (A4, A6, A9) and **landings** (G4). BDB pieces landed by earlier rounds are now inside whole entries. Round 27's `folded_into` says where each went.
- **Entry gate** (E7, E8, E15). The books' sidecars name the old ledger. They should settle when the books are projected again.
- **Witnessed order** (W0, W2) and **default picks** (D20). Baked against an older store; they need baking again.
- **Ledger divisions** (D3). The whole-row law you said you would teach.
- **Store pinned** and **store continuity** (C1, C3). Your pins and arithmetic.
- **Made spaces M8** needs the built front door, which is not in the lane's copy.

Checks that need a browser were skipped on this machine, so the lane looked at no page.

## 6. How it was checked

- **A second reading, written apart from the builder** in another language: 0 wrong. It read all 11,057 entry texts again from the source files, letter for letter. The 513,499 rows of the other sources are the same but for the facts named above.
- **A second reading of the witnessed orders:** 0 wrong.
- **Two runs of every part gave the same bytes** (`checks/two-runs-v236.txt`).
- **The one space of ours:** the unabridged edition raises its scripture references off the word with no space in the file. One space is set before each, 739 in all. Every other space is the source's.
- **The rules** were written and hashed before the builders. Each amendment stands at the foot of its rule and says when it was made: three in RULE.md, two in the row entries' rule, two in the witnessed orders'.
- **No machine path** is in any file.

## The files of this ship

- v2/ledgers/all/whole-entries-v1/RULE.md: 5,969 bytes, sha256 5d38ca505aefdbbb60a469293c2fe53234c21adb2789dd833e43581d14532bb7
- v2/ledgers/all/whole-entries-v1/builders/build-lists-v236.mjs: 17,794 bytes, sha256 738da5a0b63f082a066ff4d5a93d8fcc0333cb7d554d5039db1c4576c733c5f3
- v2/ledgers/all/whole-entries-v1/builders/build-v236.mjs: 18,304 bytes, sha256 d72da10c7f66dc20203ae426170214ad50116f67fb5cff7b5457e85a4afb039f
- v2/ledgers/all/whole-entries-v1/builders/counts-v236.mjs: 4,109 bytes, sha256 35561778945831fc6abcaeb3c087d0887a671697127802cc554a56eac741f0ac
- v2/ledgers/all/whole-entries-v1/builders/make-pins-v236.mjs: 7,895 bytes, sha256 e35835359b54fa83ce0aa61a1b5ba1ce2e0571aa5fb0d68dfb46e11326b391d9
- v2/ledgers/all/whole-entries-v1/builders/make-relay-v236.mjs: 13,411 bytes, sha256 2391fc9954584d5a80b501342bad5e4f6a5139d3eb89a9a07bf06b552da19423
- v2/ledgers/all/whole-entries-v1/builders/read-v236.mjs: 10,244 bytes, sha256 4a447e71553b2b5f7e630fd500b98c4d5cb42bdf98837329de0034c48cda27de
- v2/ledgers/all/whole-entries-v1/builders/reproduce-c975.mjs: 2,397 bytes, sha256 5ac8436e9f4ef944a3a6f3bc63ce74015e32708d2eeba6d1e2ef2f9e8da20901
- v2/ledgers/all/whole-entries-v1/builders/verify-v236.py: 15,976 bytes, sha256 a4bf2f7e4fb41ae407ef659d2f9e8782dd3e6b285f44dd942f10be751c5f5cad
- v2/ledgers/all/whole-entries-v1/checks/two-runs-v236.txt: 599 bytes, sha256 b9a8961339cbabd787fefc98d149b34e90ab52daeb450372f17df669c3a05d96
- v2/ledgers/all/whole-entries-v1/checks/verify-v236.json: 1,113 bytes, sha256 16e829c7d8cc3f28bd5000ff3ff7efcb8bdf065337afc0e054b9845ae3c8c5e3
- v2/ledgers/all/whole-entries-v1/checks/verify-witnessed.json: 923 bytes, sha256 f9e3b6b8f8ed8e4437ac44c3413295f3b7c0d68cbaa9748578cf5b7caed87890
- v2/ledgers/all/whole-entries-v1/lists/ledger-counts-v1.md: 1,174 bytes, sha256 f264b0f102fa92ea21d5ff824f5b5c818372b3e063d55284df1552b29f14c7f8
- v2/ledgers/all/whole-entries-v1/lists/lists-v1.2/RULE.md: 1,050 bytes, sha256 46bc43f369c62aa1107bb5322c49da2fbbc5fcfd9ce69344f67b3fdf1322ae49
- v2/ledgers/all/whole-entries-v1/lists/lists-v1.2/changes-v1.2.jsonl: 13,350 bytes, sha256 51c9e9c0b9618fffc6385f7718806cb2eaf30b38cc25298bdd08cd3194277baf
- v2/ledgers/all/whole-entries-v1/lists/lists-v1.2/facts-slot-v1.2.tsv: 962,813 bytes, sha256 85cc56e3b1919c6a1dceae62626b8a2a8d5d52dbda2535330f159f9802e690ad
- v2/ledgers/all/whole-entries-v1/lists/lists-v1.2/receipt-v1.2.json: 1,654 bytes, sha256 9bc823175aa5ee2a28a8611e906ee88d263c191abc0bb48631a545ba9b72828e
- v2/ledgers/all/whole-entries-v1/lists/names-v3/RULE.md: 1,266 bytes, sha256 66919179783f8185ecb140b3de1a577d06179650188ee26ab4fa44a0c4dcb92f
- v2/ledgers/all/whole-entries-v1/lists/names-v3/name-rows-v3.jsonl: 2,368,635 bytes, sha256 f4e335ebbdf508243fd0fd9a8db076ed2f071d95100faa82ac0f2106e39634e0
- v2/ledgers/all/whole-entries-v1/lists/names-v3/receipt-v3.json: 10,441 bytes, sha256 d86c9c4fb2994639bb535aa22d6e12fcefa7275c8284ca4567e627ca162beadb
- v2/ledgers/all/whole-entries-v1/lists/pointer-map-v1.5/RULE.md: 1,131 bytes, sha256 4ffec900480eac6faeead6d8d0d43cea70d8f8d59e3cadef153f91f191ba6d48
- v2/ledgers/all/whole-entries-v1/lists/pointer-map-v1.5/receipt-v1.5.json: 6,418 bytes, sha256 83dee7af23b1335ac588d9f09929a44377ff0984ba19a278c67f23d15da75741
- v2/ledgers/all/whole-entries-v1/lists/pointer-map-v1.5/zone-pills-v1.5.changed.jsonl: 141,290 bytes, sha256 50abda63f08be1e441c79b2c9e5ebe77c5eaaea7486143967f59f9cb9bc83573
- v2/ledgers/all/whole-entries-v1/lists/row-entries-v1.3/RULE.md: 2,404 bytes, sha256 98e3ce6f992f535fb283ba60be2056b270a33c37bb22eebe2c938e1be27d0f40
- v2/ledgers/all/whole-entries-v1/lists/row-entries-v1.3/facts-slot-v1.3.tsv: 215,539 bytes, sha256 ac9a529d30850d2499ab7be97bf77d88a17b33b06a691c56521ffb7b12a05b15
- v2/ledgers/all/whole-entries-v1/lists/row-entries-v1.3/receipt-v1.3.json: 5,353 bytes, sha256 abe6e86b781cfeca32a53180062a1dbbd9098d8016129c1feb0acea78d6dda0e
- v2/ledgers/all/whole-entries-v1/lists/row-entries-v1.3/row-entries-v1.3.jsonl: 17,879,251 bytes, sha256 12bad02493bbbe9f78502d19824be266d7504a11d1b9bd3e1c8f7b6813d38f71
- v2/ledgers/all/whole-entries-v1/pins/names/PIN.json: 11,089 bytes, sha256 209ebaa2c8cc6782f143bb3a74f50c1334df24041d52e302c503b0782bf99bd7
- v2/ledgers/all/whole-entries-v1/pins/pointer-entries/PIN.json: 4,424 bytes, sha256 3a43e3873ce2e728f49cdb0974cb16bef2f7abc77a3f9a85ea16a7177676a8ff
- v2/ledgers/all/whole-entries-v1/pins/row-entries/PIN.json: 22,798 bytes, sha256 53e739e16c9a349232b3e7c91c667e8f7dadb36465019e5db2edce4ca4a690ff
- v2/ledgers/all/whole-entries-v1/rule-sha256-before-the-builder.txt: 153 bytes, sha256 5952275ac0595a2d5ed5791a0c5a9213bde20f8822124c4376e99d76842390ad
- v2/ledgers/all/whole-entries-v1/rule-sha256-before-the-lists-builder.txt: 427 bytes, sha256 212b1e2578aaa06bc296af4191bd04aef2c3ada1f04ad6db29ef43c92f35c27b
- v2/ledgers/all/whole-entries-v1/store/bdb-entries-whole-rows-v1.jsonl: 2,910,148 bytes, sha256 696821636367f105d1bdd7c68ade5d35f7e9ac6061c1f7294f67fde22e4729e3
- v2/ledgers/all/whole-entries-v1/store/bdb-openings-v1.jsonl: 1,192,273 bytes, sha256 b09f948f1432b929a72e921aa702084a78062382ed9e5a3c371f2ea863a27e0a
- v2/ledgers/all/whole-entries-v1/store/bdb-pieces-not-in-their-entry-v1.jsonl: 46,427 bytes, sha256 faac44949a5b8d7a77dd91516d61d201656d2ed7e2c6ace38745ac9a4d5133d3
- v2/ledgers/all/whole-entries-v1/store/facts-changed-v236.jsonl: 303,173 bytes, sha256 8fdfde572ac05c6c47495964b3297c5ac199a93d33159e0a366c0eb51e0ad39b
- v2/ledgers/all/whole-entries-v1/store/figures-v236.json: 2,104 bytes, sha256 5ae0e2b385701221a1d1bc0f3af3065c47d7c35056fc668ece2427e0adbbf148
- v2/ledgers/all/whole-entries-v1/store/ledger-counts-v236.json: 10,935 bytes, sha256 a693168adf1ef9638d8759c0fffc78bf3dc0e406cbde55671aa7f5fa2936ec6f
- v2/ledgers/all/whole-entries-v1/store/route-store/index.json: 194,904 bytes, sha256 61546f9276605b192a9a1610ad0f7c22cc15cd0e0b93080f95aab336ba9b6ce4
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/00.bin: 70,799 bytes, sha256 53bef655b142a7338c1ef72f16af959cfc105ef37c3da2a570063d65bec81be3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/01.bin: 91,104 bytes, sha256 557ab6111df65c8d119b070cce636f9f7bbadd20138128d7770dbbb0bd4d0542
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/02.bin: 65,941 bytes, sha256 2c543e99b7970e11fa31c57d7ac44da414e46ad26e5ae39f4adae5da6334df6a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/03.bin: 65,473 bytes, sha256 ea8d07f1bb0f4a43aad1b8117941dea74b0952e39f128f7b5ed4fcfdd302a8a8
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/04.bin: 76,194 bytes, sha256 af7e5147c25da36be0113c13e7fbfc384b8aeb3fd69e6f02f8373cab0aacdf86
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/05.bin: 62,103 bytes, sha256 0c72f8b4132f625028d2b068efbb6a705d17b6c53c519d9379579dcee7f6a045
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/06.bin: 61,325 bytes, sha256 22a9ea1698ad714834b29a34aed82d7ff4948851f26c58b4787524e2dc1b7e67
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/07.bin: 56,809 bytes, sha256 6c857fd1a7dc694ea104d0d519b499bd598e5cdab0b093a159a6919e8b82318a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/08.bin: 61,419 bytes, sha256 8870011b41222dab8ead6f585959265f5496e53314ecc46ac605db28abafbc0a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/09.bin: 78,481 bytes, sha256 28344ba2033a0b54052dd7caa7f5c0aa42cb22f3af285fc7b757020b4681e900
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/0a.bin: 64,216 bytes, sha256 b3b311031dd26149d29635af68bb3c038416368594d372bc1c2b1d271d501371
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/0b.bin: 67,926 bytes, sha256 6b279197b445b0b6293746ccd016de02ebe4e8dd1ff389c21eccf77addef86b8
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/0c.bin: 79,945 bytes, sha256 a5a6357773f12afd2891271ff10cd3ae7bc72b327f7b3d4514b42fdb0bb7b327
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/0d.bin: 63,212 bytes, sha256 2fe23fbad6ce647772c1a0473e0a0311819cb91736a8d2b1cc1efd43c3077ae5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/0e.bin: 52,805 bytes, sha256 986cde1c6cfa611fbadf25b4b83c9b897f7f564a1579ab1fe3b5c0abd276d5a4
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/0f.bin: 64,204 bytes, sha256 59144a93eb91e0b2c01c39f2442798be8ff803ead3b61b6633310f07276f9f61
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/10.bin: 66,228 bytes, sha256 56d103b1ecfd7238a0941512f032df8fe905338d65a389b696298ec2b35c1d29
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/11.bin: 62,975 bytes, sha256 189e2a161fd3c0330c0e326a9ea90363f4488b15854b12c44e5ab99bf32d34bf
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/12.bin: 89,108 bytes, sha256 21b3557a324cee2ccd28499fc4f3c6a20a12a7de0f294779e890c694c085008c
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/13.bin: 76,340 bytes, sha256 f5b2018ed2f8a0a19a531687add8a9fd9a55aaa1b959c912c9f94e223cdae6a7
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/14.bin: 69,231 bytes, sha256 2917209b196fbef861ce214795802710cc251c7f9ad49be43c1e63e54e9e1118
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/15.bin: 75,599 bytes, sha256 dcf9e81d65bb56921364fb3d2fee1aaa3c2aafbf0922844d12aec3c5f569889c
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/16.bin: 71,734 bytes, sha256 c7f3709c88779e5f3e8b604f8a9533cfe1073e024a41f7463806eb0c66dba416
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/17.bin: 65,107 bytes, sha256 d4c98261951646e1718184fcb552ca2fb4a858c47caa9d3fe98f5cfd9b1d6f04
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/18.bin: 82,636 bytes, sha256 61548f344e02db5bec012fa99839820f3db67ced677f1440cb04f3691b86eb4d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/19.bin: 70,605 bytes, sha256 41b7eff51bcebdc78893ca0d39125c7800bf22c573695614f172a91b9fedd7ec
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/1a.bin: 70,072 bytes, sha256 70f0d8a433b92d1f3417634804eb57fc113b444d2da78df629ca11bc50e98e0a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/1b.bin: 61,855 bytes, sha256 8a3d6249939fa71d7ed8e4a11be97d0ca07b600db3265e84bb73bceefac5d97e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/1c.bin: 70,107 bytes, sha256 61479d5e3739a6ac0fad56dc6b0fa43a6e16c0b4b52d2587163c6b5da9d8d42c
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/1d.bin: 81,845 bytes, sha256 b91b24502dd9898620dd0c73b544adc5be28702cd660e5aa63aebc285dfb5864
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/1e.bin: 71,805 bytes, sha256 59524be22119a7e2f924c3f02252729e1911f428b311261fc98410099ee1d51c
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/1f.bin: 61,646 bytes, sha256 8ab521daacec330e5e3923e1f8521c2d9673d75144ddfcd51999a0b735dae8de
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/20.bin: 63,987 bytes, sha256 93884d97a43bd69a29d91a761ff60d69a42774837f45e655d20e0e70a401c61c
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/21.bin: 77,745 bytes, sha256 95bb4f78d9cdaa023b86000234b82cf5aa97f35304d5c0389a8f65b971f66967
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/22.bin: 58,781 bytes, sha256 191d811c37a99aee3466132e283c3c2ec235594301ade7e3c0fba72287f8a8db
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/23.bin: 78,971 bytes, sha256 64c88286f0943232796d2aabedcfe221d7096bfc09dfef347a048a2124c3c293
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/24.bin: 58,434 bytes, sha256 e7f2d4142813ff9c4cc14a97d5f318ce5fbf5d90b3289885ad54b1bb012a0986
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/25.bin: 57,466 bytes, sha256 b0c0529ea16286a7d388bc690397fea42bb30f7dd8037517e4ef40ccbbc5b47f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/26.bin: 79,598 bytes, sha256 abc383b01d1941fb84f35b32862cb4264a06aa1f095a425376ce82b740e35065
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/27.bin: 98,921 bytes, sha256 ce43fb6af51460b5a417afc6ce4f7f6b050c5082b82aa9227ad452bf02d0f293
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/28.bin: 92,766 bytes, sha256 8096b3766c5f844be6d044f21458821e653f2e60656228c6788f881d4d4d56af
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/29.bin: 51,492 bytes, sha256 890161af118f269ecb725f78d9f0c1e093b57f6ea6fab0fc6e079633cd2255d9
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/2a.bin: 74,781 bytes, sha256 17900ac8a938e0d3bb718a6b6a04c59443ec8a00080e78c821e5e17083ccfa08
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/2b.bin: 73,611 bytes, sha256 bb973bc1d77e4188a9a72d412f69402149205e3ec8339d293e4a82578a0de79f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/2c.bin: 88,659 bytes, sha256 118df8077d5fb68cb413339e63b42727c23b4c11e399944fedc7f991dd7f1c03
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/2d.bin: 90,030 bytes, sha256 9d581e038bab430a399643731ef59d2aeb9338f51203b8b3a8a72da9f88cd3a0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/2e.bin: 57,594 bytes, sha256 7e275e7d0213df744e624fbecc9176bf3a8284b84aa86b30808f14fc89e74352
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/2f.bin: 82,668 bytes, sha256 77a715a964bc03ba913cd8d92aa60539a210b6c6697963518fec2ed89b659c5a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/30.bin: 63,057 bytes, sha256 06590aff32193abcbc69940d050eda59ca7fee1884642056a1ed551929d08b72
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/31.bin: 64,768 bytes, sha256 9fffbc4e5960a3501bccdb8b3791d94b03f8fdcdf62807819a9db72fe4641982
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/32.bin: 67,364 bytes, sha256 a9ff5c84848d61843cb365354c65cfaa30b9c3856f634d5b671cd73e0f90aa53
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/33.bin: 69,510 bytes, sha256 177fe46163d0dd2bc8e24adb092e1f0fb1938b7a89b5729d2e44b27ef9f6f72e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/34.bin: 97,347 bytes, sha256 c9c8c8335644fd0802b9ea46eaa0ee7af58e529c55dfba8103548a83d3c635c1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/35.bin: 69,374 bytes, sha256 496faef085f6d9a733aad85854108ff6545e638874d214fa18e5eb66c6f7b6c6
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/36.bin: 74,176 bytes, sha256 7990096883e9ace7d2d9aae75b727779fb2acb4777da985ffe79246443c32cf4
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/37.bin: 70,992 bytes, sha256 d151dbd47bd6014df4a5c80c864d0af5d7964f52eb3a00827f370195ac7cb021
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/38.bin: 67,178 bytes, sha256 28535d4082e06363780e41cd2e8cfb9209beb1659ed3dfbc82d00463433f28eb
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/39.bin: 80,610 bytes, sha256 584f0fb212811f0892ab7dfac86522952f27f11a6c5d9d61ffb4926be1046ece
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/3a.bin: 68,722 bytes, sha256 76ee3a28a34dde3a744639edc2f02af583c7e1fc4bfe29200efa4d1a1795bab3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/3b.bin: 58,518 bytes, sha256 d1e41747b1ac6eab914de3a25a044c465df87a50f5698686297098bd435a4d3d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/3c.bin: 58,365 bytes, sha256 7dafacc53685945561a22c63eea0fe0eb8dfd67d3e89f9a5a3081fd4d7f98fa8
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/3d.bin: 76,070 bytes, sha256 152e3fb1487ed354f9391459f16fb2636895ed0dc3dfa0f4a9b640fac955dab4
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/3e.bin: 60,304 bytes, sha256 a0b30a7baefd12fd140f459e17359e7dcf5d1e74135f2c2ea9f0a8e6e0f3ff1b
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/3f.bin: 70,122 bytes, sha256 a03b1f9624e0b8ba8c5bd7a18a241acac8e93e9df12afb2577d366451e284ecc
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/40.bin: 80,337 bytes, sha256 47558d16611f64dd7b273167ae6cb1714c79f24f1dd77f3abb44017a830ddbbb
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/41.bin: 70,692 bytes, sha256 ce5cbadf4fc0ed85ad21906b7b1ccec849dbdcc116f9c577610f244b78e21b47
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/42.bin: 66,688 bytes, sha256 a613d824a26ff0dd6da6e16c3417f6154fbdb185be0f224bbc9bda5acbc23687
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/43.bin: 63,756 bytes, sha256 1e1582cd7a4e8c7cc0ae17df5337e15d9213d95d796017acdd8c06772259e588
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/44.bin: 74,919 bytes, sha256 ce2414d094e2902c97a369d0164183ef1bfb4d81c51a665d2088b3c18fed0b21
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/45.bin: 71,691 bytes, sha256 72c5c5a42e6878292c4567b3cd163f273b0fdace33e7a23e713657c0e4a7f89b
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/46.bin: 59,628 bytes, sha256 59e877918a1c656241deab1352e60e68b5d03a173e7a89c701803399ca37485d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/47.bin: 70,361 bytes, sha256 34b5433e7c7349cf8dbf9f747d419b77dc9a2ec7a9145abb6647d9586aec10c5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/48.bin: 72,518 bytes, sha256 0f321c5577480eeb6e96b1363048690bbe000fc1e93e7d8de463c52d5125b9bc
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/49.bin: 55,711 bytes, sha256 9693aedaa5d7b46036761c25be3b2fc487fa94b0a978ca385ce101e8f2123383
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/4a.bin: 72,032 bytes, sha256 d43a4d85fca90164552d774e79ce1d6c81eca33becc25d9481dad31dc261b485
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/4b.bin: 77,725 bytes, sha256 8458f39a61487f039bf8c09e65c40dffece5301ad1aee947bb62dc47900826c6
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/4c.bin: 56,282 bytes, sha256 3062527555d59d00fd44926247fa717a33c8c189d17c8be93ab3fedfd47e3513
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/4d.bin: 73,367 bytes, sha256 82ff547f33d3bdd66eb2bf65aab21d834899023f4d4c9debf159fefa2fc6ce1c
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/4e.bin: 67,719 bytes, sha256 3284fe55e883e22c6a55f0c4170ac0ce1c79b128e2f3f766a3543b5e87acd4b0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/4f.bin: 62,508 bytes, sha256 a3c6896ea806a3a7e39c57eec57150bc4dccebb081805195587d744382c12f9d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/50.bin: 60,692 bytes, sha256 5428fe719b164ff280ece75912998e510ea112551801f8ad10149c6ae7a24fab
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/51.bin: 68,763 bytes, sha256 dd897be21896f70c184cf97198de52678afc8eccaccf0473c374c41b07aed487
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/52.bin: 66,348 bytes, sha256 c645fed6a39e0c2778281d14ee2035cb4b38666db8eb9a8759591e3208f03d3e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/53.bin: 63,832 bytes, sha256 ef89a223828c3dad8d3c87b165263a88209daef0545e28d3c4bbdc06551c890e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/54.bin: 56,758 bytes, sha256 702812e05a9904fa878af772af89012df2f64082aa4e061bc4a75720f6d75a0d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/55.bin: 60,185 bytes, sha256 3c36d7e7f11344c0b91e469243e36403d2814a8ab9ce070ea4c0a9c24a8f7bf0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/56.bin: 74,165 bytes, sha256 6177ab99ce5f62a6b400bed8e14981272330140977af74bc24b5db349a90c3ba
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/57.bin: 67,768 bytes, sha256 eea57abe9fec176f2cc0b54b8dff4b2f8b33c76374637ee6087e57ce3f2889d4
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/58.bin: 54,302 bytes, sha256 36731c4de74c50c03deb85467a10ab153dccbedae274f3fec8ba47c7d8c3eb56
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/59.bin: 84,709 bytes, sha256 9233b01c10ff4d088abafc319ba37593e16874661d6f0b08a997d44f2c04d4b9
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/5a.bin: 54,122 bytes, sha256 bc8af05105b08ea289e69009fa089f85dab4ce59b1045a2aca1ae8ac6354e73a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/5b.bin: 63,911 bytes, sha256 e2b69ec28d93f0bfed62cc5e534ad7c889b763f6272ce2ceb575076ca0bd208e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/5c.bin: 76,617 bytes, sha256 dadb8595d3eeff91d43cee0a2e20b4f87fb89d3c805465b9fafae8c83e59bac3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/5d.bin: 57,799 bytes, sha256 84e1c7b213bc0c5436557109af39bf8e3cfbbf0443ae516cfec22ffb5a220116
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/5e.bin: 74,574 bytes, sha256 c1a22aeb059107dcf1f6cd0822aaf0c8a96a1329a7744040e18a89fbc69675a2
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/5f.bin: 52,857 bytes, sha256 ee179f3af26ffb0bb6a9f4a620577db801e3b4fd6fe2b1c7f62d7cd5c2d916db
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/60.bin: 60,837 bytes, sha256 1976e3c3f561b1983111e55d2319b79c584edbda985b1bea9d9c71baaced422d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/61.bin: 66,305 bytes, sha256 fbf2877e6f88f158e71b682a2c9a2a04bdd356e45344f9dd8e6b15e97a7ce8b1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/62.bin: 65,416 bytes, sha256 857fc5225ee55717ab1eb976a1fa4409bad769ca2ec1a0fb1c0a7e6d031e4428
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/63.bin: 120,209 bytes, sha256 2ef85b548e63508514fccc259d8fe7814dc7017f838057b71355fc02790cf3c0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/64.bin: 78,036 bytes, sha256 ab4182efd3fa3395d614b237ba056948df65fb2e940e76fc30750d71444c4c62
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/65.bin: 94,814 bytes, sha256 1d404f169f86597534db8b4c644739dd16db77b1cdb166993bdb7355d770c303
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/66.bin: 60,625 bytes, sha256 aa29ef671a806076a0b970099f8213c147aacc321f424e1e332e18eb7b97044a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/67.bin: 73,456 bytes, sha256 956fd06619df2f65e2dbada57cc0ff9c1b0accb19a1b274a230c86be75a256ac
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/68.bin: 58,552 bytes, sha256 2cfd30ed9baaf324f276c95671b91f85971d8def04dcba0b88104e54a7d47caf
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/69.bin: 63,019 bytes, sha256 5e678d585be2c916a8409ec916d6535b4f488253a2e78b17769d788d6d03cd21
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/6a.bin: 57,480 bytes, sha256 067ab477b6f5ad20355935b7bcd3ece8b084d3ac5f112ec28b50c8de4bd36dc4
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/6b.bin: 65,067 bytes, sha256 14052d83123933884b4db890577b4d4e8f9e1244c36f91d6bb3b8397981719c1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/6c.bin: 68,871 bytes, sha256 541dcd737d335148b26591d278377babf2b51aa3bef4d5da7136a17f29dc8615
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/6d.bin: 53,327 bytes, sha256 c24ddd050a0f2ca9b3a2220a5727153acfde8146e0b31aed9e0134ef3f3d07d7
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/6e.bin: 66,452 bytes, sha256 f5fd981bde873cda9a0cbe35984bd7e313302f3ea2f3728d512107502844a969
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/6f.bin: 58,616 bytes, sha256 9b3128509b4ddd77933fd4501f9509cba46dc928607fc0350b42fd503e749409
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/70.bin: 62,926 bytes, sha256 dacecbcba6cff86a771cb711f0c84a5e5d4212797ae0ac2dce5af7d43394e537
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/71.bin: 66,360 bytes, sha256 7edf174a6dd73dc195442ee785dd73eadbc3913e2a366e4b6ba3046c0940bd4b
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/72.bin: 81,321 bytes, sha256 58867f6f2c9c3e6ff3693ea9c4d10180bcb540b5e1a7866432dbcc73dad65dcd
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/73.bin: 62,175 bytes, sha256 fa6c7f2a28df8f7b8a1f347704905c4b42e02c4e1a4c17832bde7ea9451b2a65
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/74.bin: 67,547 bytes, sha256 7a9b12c0ca947435a9ff4daebf7e4eb34192d38ae7b0cff071e7b6846d5f6c2c
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/75.bin: 68,399 bytes, sha256 7c529ce3c011c9a6ae49cee8b273559476612288e32f93fe330a9f2f7c851785
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/76.bin: 66,709 bytes, sha256 305c67e555a18594f00d2d434fb1dfe185e5b9c18ce1f4831ae2176f1ed5b4ff
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/77.bin: 62,361 bytes, sha256 a75db16817e6833775e5d89f8e9aa8fdbbc8ea5339c1a62248913b07ff0f7eac
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/78.bin: 86,504 bytes, sha256 4c2ab0bbb71e10c8cb2dd0fe8e61dc5a6876a0a9d29ed8d2590b142ac5026099
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/79.bin: 97,309 bytes, sha256 012fb600f8d51f688b194c6e9cae719ccfc4b731aaafdf88ff2d8bccbb5377a8
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/7a.bin: 49,931 bytes, sha256 79cfad691eee510cd41ee0997b7df7e1a83365a8511f64e7a20c9eb3f348ea74
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/7b.bin: 61,864 bytes, sha256 b1a43aca010ed944534ebdce176e09f7de656f613a2dee8a4d420c34603be66b
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/7c.bin: 86,905 bytes, sha256 6ca8505b60ad220ae434ae93b398becc766365a42a5a5cf431cad4f286100e99
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/7d.bin: 63,173 bytes, sha256 ed1db0eacefa37dadf459c85f09f14fc2b7f3d24ad5947fab90915b05e29b1ca
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/7e.bin: 58,233 bytes, sha256 5ab21aaf7d286c7d8ff7ce149be9402316f15f76ecf49dc71bca697a25fb61f5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/7f.bin: 46,634 bytes, sha256 22703eccdd207270ae5fc9e268763dd0b2d1386a23833935d2c346930c51d9ab
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/80.bin: 62,578 bytes, sha256 767b0de5970ef8bd6caf98634eae25e3fc9c0a72fee71a8466d151fc472caeec
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/81.bin: 74,886 bytes, sha256 778272bcf65995e31b5b33863ed923d857ff94ce74d75b7d61647143d60dd356
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/82.bin: 110,037 bytes, sha256 fe56d715511052637716a09956ad9a141bad2e0291ec7fe13990e5bfed6f3879
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/83.bin: 66,217 bytes, sha256 e295caf109921c101ffd8338a1f7f663d6f4bb7e84fce93b0d440f6fc95b2932
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/84.bin: 61,940 bytes, sha256 b7ad6dd08daaf22fbc9194a8985927da9c79a396603b44d8223fdfca3f09c139
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/85.bin: 66,381 bytes, sha256 e5d1acf53f7e1c7202d4a1873f8d26c586583b761ff90d0691b60aa862dc3648
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/86.bin: 78,159 bytes, sha256 1ed8d2ed62f3a9bbc28be4e1f1c5d64c742a757ed4484e4c5b08cd7e9db550f6
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/87.bin: 71,714 bytes, sha256 7feea5e4f7afaf5989c5bec98f06c0ce980e04ba34eaed3564e3e8497ecfe1c7
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/88.bin: 57,825 bytes, sha256 017eb8dcb14677631d8e04f48da82d96bea658b0c707a1c419a43b3d93c4486a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/89.bin: 81,260 bytes, sha256 a6a53c09cb7c3f2d6bf43af2968935721dc54568f3f198badd34ad63a7bb14c0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/8a.bin: 72,321 bytes, sha256 da87a4d8bebf18fe660c087a9634107a2436890d8c45b6388819f2666f56141b
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/8b.bin: 67,439 bytes, sha256 75bd70e435c4f5cfdbeffc86c207e345358576f5f887af7679d63d4da6ffdfba
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/8c.bin: 74,638 bytes, sha256 92af9c5e53770046f25e7ef6a2340ec173f0f5769e9d98deb1f69621a779ce55
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/8d.bin: 79,635 bytes, sha256 f7dbbef1df3bfa3fafad93117a2d4c8fcd16592ce24f14d094eca804db711045
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/8e.bin: 89,486 bytes, sha256 8f8570c7a56390c6d63213e68f0b415085b3613b93e623d1d65b9538c66ebf7a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/8f.bin: 62,932 bytes, sha256 6acd8c5c014357deec0aabaa71aa155871ded0da02b2ca47ae16e32b4d51611a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/90.bin: 82,556 bytes, sha256 1207c5e1cb7ae8619e7667a8ed4112c04100dcba8e6e85d7ed04ff2b5120fa4d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/91.bin: 66,566 bytes, sha256 c45d8cd8cc774c6d5f75577e97443d9e2bb6176c9bc56805484dc296bbc97dfb
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/92.bin: 58,445 bytes, sha256 86b9393570a46e13e1528ecb594ee5ed53448201fc764da2b6c59f1bfad0a926
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/93.bin: 66,938 bytes, sha256 86a3001a7711ff4fc9417a81a4a4709786358cdac8d15368f6e771b5f4cd85f1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/94.bin: 72,066 bytes, sha256 bab78ac622fad3d7a00462abd82e6ad163adaf5d957934e9ce968e2b26ca612e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/95.bin: 57,973 bytes, sha256 3c8c5d773833e7eb3bb43f26499c02b93941124cb0a021c621bbd333475e242d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/96.bin: 64,325 bytes, sha256 d2251f330da06a06eb120f34aa1ca3d0a362fac10906bf169eb09844ad36efbc
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/97.bin: 69,127 bytes, sha256 ed094bacf9fff4fff29dcc1f76d8ea85b52e22439ce1b0b15e96974e41359abb
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/98.bin: 60,059 bytes, sha256 1bef181641d99cd83d0a1acebe795067b874adfff063a4efc9bb10531d2cce17
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/99.bin: 83,437 bytes, sha256 777fa912c9504c7f644754eb11b6494a0f472451be6bae086dfe66a37914fde8
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/9a.bin: 60,451 bytes, sha256 b7c3a90b3f006a6ae91dc583fe9b144ca345ff68f077c839524062aeb5f8b3d3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/9b.bin: 60,072 bytes, sha256 5cf82824e3da98fb139fae258b0dd25b11bba2f3244efd7bd9310ab3bf5438bc
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/9c.bin: 65,009 bytes, sha256 6ee6ab3f532b642d0872e9d855031ece5ea6c1cd527c6849664d27a880b1416b
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/9d.bin: 61,713 bytes, sha256 74cbc406786dc5251e81cd6aa0e91104caa39debe52fac77c3037c19a32134ca
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/9e.bin: 75,872 bytes, sha256 c4ec712da45cae1cc98331de1e73f81ce7a837aaebab51f4c81734ea6164988a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/9f.bin: 72,414 bytes, sha256 f11d6cb71ab3def7a5a59655669e376cb3bb3d06788cad8ab53c976eecea76ac
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a0.bin: 101,207 bytes, sha256 c018ff15cd3028cf7ee32c2b69e02cf0d1e9ba5ef318edfd2530aa2e42376e93
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a1.bin: 65,648 bytes, sha256 e488f8bad966476c0fbc50fab2694ed4ddb00be81639890708bf327c9df49b15
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a2.bin: 80,083 bytes, sha256 d215dad8cbf588aac2392c3fc3e39f7e1d788ce956ec8490ece01aa7fff40282
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a3.bin: 80,842 bytes, sha256 f36713aae5c824a862dbfd8d9062d0684112b53db51023079d43826550d901d9
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a4.bin: 79,634 bytes, sha256 7f96454134ac5aff1277e5418cae6651589c7cac794cc242c96b0584f67ce851
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a5.bin: 65,470 bytes, sha256 bea0f1d5bb2cf12577327a7a39a580a6dddbe93dd4aa24745d2389037edab029
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a6.bin: 76,552 bytes, sha256 4bb79a7e9c1a601398486ebf923fabb8c623e629300251b887694a9468cd7dd7
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a7.bin: 56,604 bytes, sha256 c415d593dd584a60288bf76e05d5248928dd3dba1ff04eb70c937860cca922f1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a8.bin: 72,814 bytes, sha256 fd822e1b3a5f31d61ada5cf0289d5cb08605af862fd13cab47581b33a82f2f09
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/a9.bin: 77,577 bytes, sha256 7405f99d52ed2844f83add92290428c12c6439bafaf3630b97c171606069b364
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/aa.bin: 62,312 bytes, sha256 e51d6416a7d412246e6062c5f0e59f37a5dabab1f7cd8fc51cb9f8d5a75bf7ca
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ab.bin: 71,448 bytes, sha256 c55215528b048af10c61d9a768512394805b4ca3cebb6a4c657205d2790bd9c1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ac.bin: 56,840 bytes, sha256 98ce91339cbdb82328d7608eddf1504a35124ced2c55d979317d7fcfec4ade6f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ad.bin: 57,850 bytes, sha256 c09a48325a9040f28d58e5a907cd1e495393b83eb4c8c71d0b58341a83605dd2
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ae.bin: 76,785 bytes, sha256 c023021d3840e86706c4511ab30149b583c2a2d793eaff14ce35b3e86bbd91f1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/af.bin: 57,939 bytes, sha256 88511a2d2cc19bb24588ca8572377bd9ec3020625faab45583b569d27f63f050
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b0.bin: 72,668 bytes, sha256 a63f034ea0937d9c8c0601736783d466ead6c4e3a3eb1eb8bf9c186ae8be367d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b1.bin: 118,070 bytes, sha256 63310085d9fdad43d6723c96f95f775e7a7a47481c13dbd33b1d509b77c9ae03
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b2.bin: 66,302 bytes, sha256 4ad09d638e94e3a58c1e94495a4f05fe6fd8057d6e2aadc944bd3f5bd06f65e4
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b3.bin: 65,543 bytes, sha256 1dddb1171cdeeaeb792f71e1b98297eeb7792458c1bcd573c7ba662f38bce2ca
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b4.bin: 67,416 bytes, sha256 03deb41e6ea1ed93f9bffc877f4564d5dd23ab320eda65c68a06dec954083f98
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b5.bin: 60,284 bytes, sha256 7dd21acfe4e81d46cbe696f14c0b5a2d187fc50ce4f527e550f2d38244d64be3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b6.bin: 71,192 bytes, sha256 5f683480cb275bf9a9704749cfa397f607275ae66bc56e9a1fbc79cbe571b319
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b7.bin: 85,796 bytes, sha256 b95ecfef9c05d5cd9691665a636f6ea732160ae6fdc2b26a248a16f6252489d1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b8.bin: 58,524 bytes, sha256 60d64d5ebcc7bc51f662d700bad6c50a8a9855a3d62159b2372dae6c32f78dc7
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/b9.bin: 60,224 bytes, sha256 e3bc6e566e8368e73484cbf706d5fc1d5994ffed2582042484b79ac8e4af809f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ba.bin: 62,098 bytes, sha256 818b4cc428d3588fe6dde61639785ca43d612b7f7c4cf7669b19c5c213ab5dd8
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/bb.bin: 58,341 bytes, sha256 eda9b87119c52c71fe1f596a1b5c590e9a85e56d7d9dbf9f8d75c4447519f1ea
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/bc.bin: 65,598 bytes, sha256 7f2f96f011e477bde06faef1e0d11147ea8a9baedb243238cfe9548318b78e85
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/bd.bin: 70,536 bytes, sha256 f16c5b790c8c3c0187454949fb9ba22fe8949d4c907c4feef0de889501fa1c23
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/be.bin: 55,766 bytes, sha256 c65ccb444b0f9512d67ec969f9fa70264bd03ea9de697a2562184e45d0eee3a3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/bf.bin: 68,643 bytes, sha256 5ce7718d5b1571ecf84fc1ff0a8fea7e7fcc46eae20c959368f026468a49e4c6
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c0.bin: 60,290 bytes, sha256 872ec202fa0c80fad6b7c4fc97caaab76e2e5daac07930a825b7424db490960f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c1.bin: 65,160 bytes, sha256 f1995617cc1a3603e8828aca5431f7f02f170775e8204373b3057c3dbd34dd6f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c2.bin: 77,871 bytes, sha256 10639597c6adf936bc2083e57376cc4d075188107d5a8cae4500dd5283373251
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c3.bin: 83,531 bytes, sha256 1c21ff5edf1a2fe7cf3c286eb4fc35210f195f90f8459d19d55cbc0159d50ce3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c4.bin: 75,133 bytes, sha256 6832ff95b3486bc9f3654461d1ffad14a8392b16828f44757c14e8548272239f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c5.bin: 65,264 bytes, sha256 54c40082b7ed17a28dc3e77b3fe58e7e8360b572863ab0cc5cd724621086c222
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c6.bin: 56,860 bytes, sha256 058a4b71341cab5b28cd166f59c87c5b8e5a78928135d70c6a6ff9f67c243b92
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c7.bin: 67,422 bytes, sha256 a8f3578dce0591f71fa1fb661ba2da6ca0816bfad1a94b1221d5a93dd03f8dff
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c8.bin: 56,377 bytes, sha256 312cf6be646e038535b7b5c5819476b479c5d59efa8bc002cd481ab708cc4aa3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/c9.bin: 57,160 bytes, sha256 3c8fcf889f81f7c218a942c0673b35799798e35c5bf4ea040de4d63b4fe8473a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ca.bin: 73,624 bytes, sha256 980902efc6d5a58829614f6d5ef333e0d87086bb54375190762edfdab9638f8e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/cb.bin: 63,833 bytes, sha256 ce9e9ae53d57584af64cf0f723cf07517e6fade52a8b58be25b8f59720fb38b3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/cc.bin: 69,859 bytes, sha256 11e24fddefa95d965ed9feee780b69230861237a75d3540ef4456ae571f014ce
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/cd.bin: 67,277 bytes, sha256 28b7ea1a63298dd4ef9928475abcaff97ef7e202491dd64d47e4148fac59eac7
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ce.bin: 76,035 bytes, sha256 3de36c41bd67cab6dd93fa6ef8913d967408d748bf7751ada01ab3cd325596ad
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/cf.bin: 79,064 bytes, sha256 7e5514172a7a11a09984911f36482f7218439cb37936b04a41b8b0c85a8b07c5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d0.bin: 54,895 bytes, sha256 850106e6da90c27a3e3c68797f8b253e3b9cc440fd3674313746d474e49f0ca2
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d1.bin: 65,794 bytes, sha256 e436c9b19716beafe21949db654283e9a3771a0ddcbf76b44ae87f388ade5cab
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d2.bin: 62,042 bytes, sha256 86614916a48702c5cfb62cdabc9f6da04a9642570337da7c54e2abbbe720336d
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d3.bin: 61,763 bytes, sha256 4e66e05c4515caf5a2ba0e69788ae8536b8a201e10544ee6f4247f6b0a019c63
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d4.bin: 84,068 bytes, sha256 12408d3d895066ee6c49f449119f7e6d09f9fbe3e331a83fa33fddebbee3aabc
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d5.bin: 74,967 bytes, sha256 6539f997d96fdeee32824b449da55fb29fe29e3accffc3548689f1814ade08a2
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d6.bin: 59,029 bytes, sha256 920005162b42708d37c3e4e1efdc73fb22e5bf102646e9912a84b603d099a6e3
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d7.bin: 58,193 bytes, sha256 8e2930d6c4fb6fa95b80443aaef5a1d44a33ec92e0823c8389e5f9be522921de
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d8.bin: 69,368 bytes, sha256 44758f88e1f7541c17dfac94765a2e84205a44d56c04d4c7712237b330971620
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/d9.bin: 82,590 bytes, sha256 30cb81e94be3ce4936e15766647296ff982a947264bc118a4e1e4c05e4809dd0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/da.bin: 78,239 bytes, sha256 686f24547781d55e321c6c3934cf3ab546cc7f586e69af9cc64186bac91d28a2
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/db.bin: 63,038 bytes, sha256 ee2e49da713b36576b80dedb06243859f8ef28e7db14ec8a15d6f4c9b3ac658e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/dc.bin: 71,176 bytes, sha256 acb6a456607bbf4eaeb8377aef96ddf6c98d51779c8afb43098244e3b2666de0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/dd.bin: 65,479 bytes, sha256 f575d80f9d253d47ff5aca9599cfad0cfb5410cbc9bd212f2fb4c8be7f3d9a17
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/de.bin: 63,259 bytes, sha256 12b6d1e466b5af2e09da802cd59f4f8a2eb8a85cc89399c3715d5f23cd9f5ad5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/df.bin: 59,741 bytes, sha256 3eca256b5af0764814319c62dcd10550ad21ae8afb285bff0f3707dea9931412
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e0.bin: 92,502 bytes, sha256 d13afd87af7f39f85d4b0ba0c801ea4ced9af4e9b8af5091d7bac2022bdffedc
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e1.bin: 75,060 bytes, sha256 4d074a1c440d7346f4327d7eeeb02152ef1e49e6666e466d234feed1890312c5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e2.bin: 85,778 bytes, sha256 2b70332d9d1479d4a1ee95c8f5cfc821c11d7ace408c6516013218e39f59ba55
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e3.bin: 64,378 bytes, sha256 439dbc11ea2cebe9f73e1d52f996c2cacdbff0ece88fd2b8403c6494abf0504b
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e4.bin: 68,504 bytes, sha256 f24ddb42009846c9c77011dbfb3ecaa356fb75b80c882bb1604397c51b70c2c6
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e5.bin: 84,584 bytes, sha256 b6f30ee64dadc135abaababb1b9c963ad0c1535508a3b9f7764c4d5a8eda3ac5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e6.bin: 76,373 bytes, sha256 2db60af5481915162914b75980cca609b9a1a1a549432f16815a080976282ba6
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e7.bin: 65,096 bytes, sha256 d01c4b3822afa0fff219f304b36fb432baf653e8edec26b6198619b20c94b32e
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e8.bin: 69,136 bytes, sha256 0e30ee10c0788d97f1e4e2366eb7cc0ba2ca401f7058db740eeeeb8f738d2691
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/e9.bin: 84,959 bytes, sha256 463d6137da5735958be355df3dea1f3d8341ff1ce2a0289679390c63bc4b7fac
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ea.bin: 79,643 bytes, sha256 6f4b1bffb647ce19783a24ba405fae9bc773e7e79b15bf6115dd7a5c5d3959bc
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/eb.bin: 90,719 bytes, sha256 daba77e6de43b9760c3c711fb75f45eb92b55247f9467ecba1fa75b2b8357471
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ec.bin: 71,587 bytes, sha256 9c87a808e73018b44da97697b134eb6d196c36374c0b087ef1ba9217192db535
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ed.bin: 105,646 bytes, sha256 bc7c633f2a2609e3c2991fc366daa35bc9e54bcea68741b75a02d5ec3c0b4c2a
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ee.bin: 74,851 bytes, sha256 16b585bf00e2d555b4f17f999bd0b3d4e252807fe41ec832cb85f243c20cdfbf
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ef.bin: 80,957 bytes, sha256 4bc2c1fe37a412dbce68f18f8067b3ec29883b09f4ddd979b18e50eb675bb8da
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f0.bin: 74,048 bytes, sha256 d30e3ab520dfdbdee6050b9810a13181ecec06aa4b1f2c8f267d21ccab343a2f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f1.bin: 77,090 bytes, sha256 ab093cdedd7cc296ad64e6d4111e5a6079fe8ec8ae8a3d80cf8ba75367aa3c33
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f2.bin: 74,081 bytes, sha256 30fef3df984df5e5352266b8636623031826d666081ed6cf87a50e4d11d28f33
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f3.bin: 78,826 bytes, sha256 b0c0eacc9377a4b5b671d77c45ca706c5a27c9439e57ae34d470cbe18c6c2cbe
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f4.bin: 70,131 bytes, sha256 44c6e33e4237e930ef974615bb361f7a14bebee5f34ad03d996d5981371089c5
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f5.bin: 64,905 bytes, sha256 a705a1ec1f6dcddcd42f50f7c60791f29d475bf9f1ecd521b029ce35e81f0618
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f6.bin: 66,901 bytes, sha256 d651764d27257533fde71cc2c87e3662bee1e365d7d3f1f8686a85683b656d5f
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f7.bin: 80,097 bytes, sha256 fb3de0821cb554d0c6d1efc50e58eae4cf2f2c898792f05103060ee0c6d64967
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f8.bin: 73,306 bytes, sha256 8587a44fa0177ac28adebcf8fa896f8e6a5974e20849c12e5886255e5597b0ec
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/f9.bin: 70,534 bytes, sha256 6ef5d95e37290b77e8ab9b3c8909951cee8da8d5552fe231e415e8e4a58ef951
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/fa.bin: 68,930 bytes, sha256 f938c8af675b902b43a1e8377a482e269daa3a8a2bc7622a8163156b10dbdeab
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/fb.bin: 66,576 bytes, sha256 1a70c9479b19681bd51ce2af857b73ca5cbb299d965d3bef2defeddf7acb2ea2
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/fc.bin: 53,409 bytes, sha256 96e11346d777591573c11b7080ce413328e10a47bb902d3f8dd8de63ae9de939
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/fd.bin: 75,068 bytes, sha256 1784227dc297d8688fd907d4acd069241675d95ed56e2ee3d7c459fd485fe4e1
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/fe.bin: 72,572 bytes, sha256 f24d34dbad37003397465c3610482d6a943c8cf2126cbd27563259a3048adee0
- v2/ledgers/all/whole-entries-v1/store/route-store/shards/ff.bin: 85,003 bytes, sha256 0bb00040c84b554716fb2917856a669d4836a422cd880d63deef71e6b4a034a5
- v2/ledgers/all/whole-entries-v1/store/route-store/struck-ranks-v1.json.gz: 612,024 bytes, sha256 967ac1bada374f00353c3ac7b7ac00f604d754e0bd865eb939054f886a5c733a
- v2/ledgers/all/whole-entries-v1/store/row-strikes-round-27-v1.json.gz: 3,162,825 bytes, sha256 9d994eabd87007abb0db94d85be42898529d74138efeb75979cb687d7470e2a6
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/RULE.md: 2,912 bytes, sha256 f8a82d6681e3127ba0e4a362f1dd3510026b0ec2dd308dd6cfcc11ea582f20d8
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/amos.bin: 449,468 bytes, sha256 b32d83713ce1f365efcff6141a5093b4c9bc3fef22e33ff638c33a6922e3e000
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/changes-v1.2.jsonl.gz: 641,767 bytes, sha256 b784b9949e4eb457bebeb72f10b95575012111a6c81e90957c92e2f808038dbc
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/daniel.bin: 492,689 bytes, sha256 c0f58a201002eac3f0026cdc3c3c261944bf97b8ea6f0096ddc9eae9978a42ad
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/deuteronomy.bin: 1,274,356 bytes, sha256 63e15e926a8ab8e0e0fb5f21bc942c75a3fbf7861703492d1e8f329dd0c1d850
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/dropped-v1.2.jsonl: 0 bytes, sha256 e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/ecclesiastes.bin: 586,754 bytes, sha256 a7f546cd6ec00c4ebb2a79e144bcf0e70d828346c1d7d73cf245f229b7583574
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/esther.bin: 435,652 bytes, sha256 46fe9a69e0b890ff245b5285a6052427fe0dfc3222d53d43e9244b142f90d0fe
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/exodus.bin: 1,283,708 bytes, sha256 28ecccd855adbdcae39db64322c03bdf8271f06863aa4bd97b5ae0cb2e6564fd
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/ezekiel.bin: 1,222,963 bytes, sha256 978a05e2f2fdb67ea77e90459fca5e4e4cedf5acbacb123b84f5aa4a2a68085b
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/ezra.bin: 499,596 bytes, sha256 890895ad845df52ee44ad898eee83edec8f7df3874b43ecab87b4b8fafa82b6c
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/genesis.bin: 1,469,882 bytes, sha256 ee232e77076651444694a3a9b1f3a63fb84c1462ad0caef038982cfec705b996
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/habakkuk.bin: 285,109 bytes, sha256 a8d21f29d653272c4e1b71129a9153b5d30d4161861cbf4cc7e461103b2e439b
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/haggai.bin: 211,607 bytes, sha256 3aedbe079fedacd1df0417f088ca267fc7876c34ea2ec3573873f9d113bb57e0
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/hosea.bin: 639,524 bytes, sha256 23d46998d692547a6024af113fce3615d7fe5481236d17c91dd2b498e43994be
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/i-chronicles.bin: 891,987 bytes, sha256 68833319e975bc4fd510774a61a334dbc28ecb575c589be56c5ec2a6bf5550dd
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/i-kings.bin: 1,220,004 bytes, sha256 7d0dd94b67b3315da53abb4ec5f3291e590ca09b594f2c8db33e91988d647745
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/i-samuel.bin: 1,207,922 bytes, sha256 7e3295c7704e184067be305ba6106c7e7ffd336322625315d670aa768beb22a7
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/ii-chronicles.bin: 1,033,500 bytes, sha256 0385f8da6095ef2001c48370e178ed152d16f8cbfbd7485b63a01e4d9a12628f
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/ii-kings.bin: 1,088,209 bytes, sha256 4a01d4e3e78562ae8c1b35a788c25b828ed79ec9b528abf7022b53668fab7329
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/ii-samuel.bin: 1,096,934 bytes, sha256 4d42b4d8129fb1529e7374e8fb023151bcbd31e36459f0146e73af8e743e7745
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/index.json: 39,019 bytes, sha256 2a8935ae844696dd350b691e3aa6a4099020e57cf2937be0c41907ca910ed740
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/isaiah.bin: 1,667,950 bytes, sha256 da7c5d21f38f1de02d9c1659db646448e7a4c9ffde5bcc6788ddb297988db3e2
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/jeremiah.bin: 1,414,641 bytes, sha256 ea683f18475777dc3f0dd289a238662243d9bcab34b4466b773cff159cf9bc56
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/job.bin: 1,208,185 bytes, sha256 db01ce05b53ffcf1515ccf72561a827a2ae905d36e43b4123d39932ea341c4b3
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/joel.bin: 306,010 bytes, sha256 ae518f33e5c48a0434a29f71897d532eb62c0838a3c3f429a54fdcbe5bd3ffbd
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/jonah.bin: 188,741 bytes, sha256 5b2553fb6de2ee4ee1e94d8834954f64973940da05f8dfb1c57e5948fef2a63e
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/joshua.bin: 961,310 bytes, sha256 3fe59a3c1b4c4001ee8476ef214b3a5c56f75d9dfdc8681e0609a2085f62f2f7
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/judges.bin: 1,003,866 bytes, sha256 a57f218c317011e5fd436be55e7d4c88158525782a38de18aff4eff3327a6f66
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/lamentations.bin: 416,805 bytes, sha256 934328bec349561dbd2f813da4bbe8f6fa8830b7d0bed980a8f2f93b8d066319
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/leviticus.bin: 817,644 bytes, sha256 da9eb93afa688ffbc9232820f5b329d39373ccdac8a36eba73f70468a4e418a0
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/malachi.bin: 344,321 bytes, sha256 db3fe49e1bd6235c60ba9245f8541a339f96a188e9b0c39624412e6585473037
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/micah.bin: 489,792 bytes, sha256 518ecf5cdf7efab1993ee68ca83c30fc63796c64a3993c6c73e6394cd212f1c9
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/nahum.bin: 237,536 bytes, sha256 668d0ecea92499cf31897a298ae2251709452718d02e9218929894255683438c
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/nehemiah.bin: 568,507 bytes, sha256 b5de3179f12a54e1e5afa616dd7dbec2cf3c129ade316797f19563b20f8429f0
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/numbers.bin: 1,147,485 bytes, sha256 3c96a3ff3d65571250f77b59f51569c3650afa92916e3ff909f1eeada0251de3
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/obadiah.bin: 81,914 bytes, sha256 df3e8ce145d73ae97237ffd6f3af2af7044ffb5a10a83a513f45737a15ae4cd3
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/proverbs.bin: 1,002,064 bytes, sha256 54a1174dae96c62248da70d55e7f35d030b0a470e0139cc491632ca0f7afaefa
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/psalms.bin: 1,581,128 bytes, sha256 39ae42f7547232458ed281a31ccc2b07db6ec9c16c8beb3e444e99092c65c6cb
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/ruth.bin: 266,914 bytes, sha256 df28e59817b5f61f35604e0f962e6506b21add0772933a2029b8ebc20a75e1d2
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/song-of-songs.bin: 337,242 bytes, sha256 1e7279819c4d27c91a0989897e61e16a312c1a991046179cf54c3cf09dae977e
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/zechariah.bin: 512,471 bytes, sha256 1bd3da0b87ec66b1bc4effde058ed8e5ef9b68f1fde8338c5044008b5556787a
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/orders/zephaniah.bin: 211,249 bytes, sha256 dd3660767c76254ebe7981c65f51fd452c31fb7e90e8878ac942a7d5ba417067
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/reissue-witnessed-whole-v1.2.mjs: 8,985 bytes, sha256 c427394269cd851927b57e1fd2cd2f061f666fc56814b3f572eee9fd6fd922d1
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/rule-sha256-before-the-builder.txt: 252 bytes, sha256 f2e33a42af195b6e768fd025af7446d8301b8f39fe6b547e50aa68f694db6152
- v2/ledgers/all/whole-entries-v1/witnessed-whole-v1.2/verify-witnessed-v1.2.mjs: 3,881 bytes, sha256 1eea94bd0cbb3bf9272eeb9c410188c5c39b06b9860555af24f0d3f81d225c2b

Next on the lane's side: the legends of the other eleven dictionaries, Strong's next.
