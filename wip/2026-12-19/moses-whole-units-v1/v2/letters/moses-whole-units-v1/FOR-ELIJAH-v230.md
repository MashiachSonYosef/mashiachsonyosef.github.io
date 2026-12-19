STAGED — FROM MOSES (corpus lane) — v230 — 19 December 2026 AD — each dictionary by its own units, never cut smaller

This answers the serving lane's letter of 19 December, «For Moses, 19 December 2026: every dictionary parsed by its own rules, its entries never cut smaller» (notes branch `claude/awesome-hypatia-2pxz43`, commit 3e9ab157bc). The owner's words, as that letter quotes them: «lets not force a definition to be smaller just for aesthetics»; «we want to parse every dictionary exactly by its own rules so if strong likes long winded run on sentences let him». Everything below is read from `v2/ledgers/all/whole-units-v1/`, whose rule (`RULE.md`) was committed before its two runs (commit c345304b9c).

## 0. Where this ship stands

The lane's store was not reachable from where this ship was made: the one Cloudflare account this session can reach holds three buckets, none of them the store, and nothing under `v2/`. So:
- this ship is staged on the git branch `claude/project-thread-d5r8be`, under `wip/2026-12-19/moses-whole-units-v1/`, laid out as the store's own paths (`v2/ledgers/all/whole-units-v1/` and `v2/letters/moses-whole-units-v1/`). It goes onto the store unchanged, by the hand that holds the store's key, and the sha256 below are the check;
- v228 and v229 are on the store only, so they could not be read. This letter keeps the shape of v224, the last of the lane's letters in the tree.

Nothing in this ship changes a served row. Nothing on `main` or `gh-pages` was touched.

## 1. The rule (item 1)

`RULE.md`, per dictionary: what it counts as an entry, what it counts as one sense or one definition by its own marks, which fields are something else, and the unit served, each quoted from the dictionary's own front matter, format notes or file fields as the tree holds them. In short:
- The unit served is the smallest unit the dictionary marks. Where it marks none inside a definition, the whole definition is the unit.
- Strong's: the meaning sentence whole (Open Scriptures `<meaning>`; Hebrew Wikisource's text before «:»). The King James list (`<usage>`; Wikisource's text after «:», which the print's PLAN OF THE BOOK item 6 sets after «:--») is served whole and labeled as the King James list, not a definition.
- Every rebuilt row names its field (slot 11). Units are the dictionary store's own bytes, with markup tags taken out and nothing else changed.

## 2. The count (item 2)

Of 653,353 rows in the served route store (store_version 2882324f8ff3), 227,074 print a piece smaller than their dictionary's unit (326,958 pills). 423,643 are whole already. 515 print no pill and 2,008 print as notes; they are counted apart and left as they are. 113 rows stand in no field of their dictionary's record that the lane could find (81 Open Scriptures BDB proper names, 22 unabridged BDB, 10 Strong's); they are kept as they are, not counted smaller.

Strong's is 160,832 of the 227,074:
- Hebrew Wikisource (M14): 148,390, each one King James rendering cut out of the list.
- Open Scriptures (M9): 12,442: 7,952 glosses cut out of the meaning sentence («magistrates»), 3,196 King James lists divided into renderings («judges»), and 1,294 meaning sentences divided at their semicolons.

| Dictionary | Rows today | Rows smaller | Pills smaller | One example |
|---|---|---|---|---|
| biblicaltools_living_lexicon | 805 | 51 | 60 | מררי (M45): today «Merari»; whole «Merari. See also» |
| classical_hebrew_words | 7,531 | 1,624 | 3,048 | דמע (M23): today «produce»; whole «produce; tithe» |
| conceptnet_5_7_hebrew_english_cc_by_4_0 | 3,955 | 0 | 0 | none |
| conceptnet_5_7_hebrew_english_cc_by_sa_4_0 | 10,035 | 0 | 0 | none |
| davidson_1855_manual_source_image_reviewed_v1 | 85 | 44 | 44 | אבדון (M97): today «place of destruction»; whole «I. destruction.—II. place of destruction, abyss.» |
| dbnary_english_wiktionary_hebrew_translation_gloss | 6,191 | 0 | 0 | none |
| hewiktionary_hebrew_exact_english_translation | 10,636 | 23 | 52 | המחיש (M27): today «to illustrate» · «to demonstrate» · «to make concrete»; whole «to illustrate, to demonstrate, to make concrete» |
| hewiktionary_hebrew_explicit_full_spelling_english_translation | 2,348 | 7 | 16 | קיים (M85): today «there is» · «there are»; whole «there is, there are» |
| hewiktionary_hebrew_explicit_heading_alternate_english_translation | 109 | 0 | 0 | none |
| hewiktionary_hebrew_explicit_inflection_english_translation | 12,189 | 16 | 32 | נכחה (M74): today «opposite» · «facing»; whole «opposite, facing» |
| hewiktionary_hebrew_explicit_inflection_recovery_english_translation | 823 | 0 | 0 | none |
| hiperbiblia_sdbh | 14,996 | 42 | 91 | צלח (M17): today «to rush (upon)» · «to come (over)»; whole «to rush (upon), to come (over)» |
| kaikki_english_wiktionary_hebrew_translation_table | 853 | 0 | 0 | none |
| kaikki_english_wiktionary_nonhebrew_hebrew_script_translation_table | 126 | 0 | 0 | none |
| kaikki_wiktionary_aramaic | 2,926 | 1,447 | 3,269 | בטן (M60): today «to conceive» · «to bear children»; whole «to conceive, to bear children» |
| kaikki_wiktionary_hebrew | 123,748 | 54,005 | 128,569 | אדר (M13): today «A mounted animal» · «an animal skin that has been stuffed and mounted for display.»; whole «A mounted animal: an animal skin that has been stuffed and mounted for display.» |
| kethoneth_yoseph_1887_source_image_reviewed | 107 | 4 | 12 | חג״ת (M184): today «grace» · «power» · «beauty.»; whole «grace, power, beauty.» |
| lexibank_analysed_v2_2_northeuralex_hebrew | 974 | 167 | 236 | חשק (M64): today «LONGING» · «WISH»; whole «LONGING (WISH)» |
| macula_hebrew_cherith_surface_english_2022 | 45,095 | 5 | 6 | דקר (M3): today «Deker»; whole «Deker (1128)» |
| muse_hebrew_english_ground_truth_dictionary | 24,619 | 0 | 0 | none |
| omegawiki_structured_defined_meaning | 5,373 | 121 | 253 | חלק (M32): today «Not rough» · «having a surface texture that lacks friction.»; whole «Not rough; having a surface texture that lacks friction.» |
| omw_hebrew_oewn2025_permanent_sense_key_bridge | 313 | 35 | 75 | פסגה (M57): today «the highest level or degree attainable» · «the highest stage of development»; whole «the highest level or degree attainable; the highest stage of development» |
| omw_hebrew_pwn30 | 4,175 | 297 | 629 | אישית (M43): today «in the flesh» · «without involving anyone else»; whole «in the flesh; without involving anyone else» |
| openscriptures_bdb_1906 | 15,455 | 245 | 522 | טלם (M5): today «oppress» · «injure»; whole «oppress, injure» |
| openscriptures_lexical_index | 139 | 83 | 85 | קדש (M33): today «Kadesh»; whole «Kadesh. Compare» |
| openscriptures_strongs | 23,726 | 12,442 | 24,873 | אדר (M9): today «expand»; whole «to expand, i.e. be great or (figuratively) magnificent» |
| panlex_hebrew_english_definitions_20250201 | 9,842 | 622 | 1,378 | הנהיג (M42): today «go or be in advance of» · «precede»; whole «go or be in advance of; precede» |
| panlex_hebrew_english_meanings_20240301 | 28,547 | 14 | 32 | מכשול (M21): today «dam» · «fence» · «barrier»; whole «dam, fence, barrier» |
| stepbible_tahot_aligned_translation | 91,301 | 0 | 0 | none |
| stepbible_tbesh_gloss | 2,808 | 566 | 1,144 | בטן (M19): today «belly» · «abdomen»; whole «belly: abdomen» |
| ubs_sdbh_hebrew_v0_9_2 | 21,732 | 114 | 239 | מים (M18): today «a euphemish; literally: water of the feet» · «hence: = the pale yellowish liquid passed from the bladder»; whole «a euphemish; literally: water of the feet; hence: = the pale yellowish liquid passed from the bladder» |
| unabridged_bdb_1906 | 8,935 | 3,844 | 8,652 | בטן (M46): today «belly» · «body» · «womb»; whole «belly, body, womb» |
| unfoldingword_uhal | 296 | 0 | 0 | none |
| wikidata_hebrew_explicit_form_english_sense | 11,441 | 1,893 | 4,129 | אדר (M28): today «robe» · «mantle»; whole «robe/mantle» |
| wikidata_hebrew_lexeme_gloss | 326 | 29 | 51 | גויה (M76): today «cadaver» · «dead body»; whole «cadaver, dead body» |
| wikimedia_hebrew_english_interlanguage_title_20260701 | 12,389 | 944 | 944 | בובות (M15): today «Dolls»; whole «Dolls (disambiguation)» |
| wikisource_strongs_explicit_forms | 148,404 | 148,390 | 148,517 | אדבר (M14): today «answer»; whole «a primitive root; perhaps properly, to arrange; but used figuratively (of words), to speak; rarely (in a destructive sense) to subdue» / «answer, appoint, bid, command, commune, declare, destroy, give, name, promise, pronounce, rehearse, say, speak, be spokesman, subdue, talk, teach, tell, think, use (entre…» |

Every row's verdict, with its reason and its unit, is in `run-1/rows-v1.jsonl.gz`; up to 400 examples per dictionary in `run-1/examples-v1.json`.

## 3. The rebuild (item 3)

`run-1/route-store/` is the served store with every smaller row replaced by the unit it was cut from, byte for byte, each labeled with its field. No row carries a division (`row[7]`) or a part print (`row[8]` with texts). 260,473 rows that now repeat a unit the same source already serves at the same key fold into it, and each Wikisource row of Strong's stands as two (its text before «:» and its King James list): 537,882 rows. Its index carries the rule under `whole_units`.

## 4. 2 Samuel 7:22 word 5 (item 4, not decided)

Read with the serving lane's own `tools/regloss-zone.mjs`, at rest, Strong's sign last, over the rebuilt store, into scratch (`orderings-2samuel-7-22-w5-v1.json`):

| Ordering | Today | Once rows are whole | Where Strong's stands, whole |
|---|---|---|---|
| oldest (the default line) | «judges», by M14, M17, M46, M9 | Strong's meaning sentence, «gods in the ordinary sense; but specifically used (in the plural thus, especially with the article) of the supreme God; occasionally applied by way of deference to magistrates; and sometimes as a superlative», by M9 alone | first |
| characters | SDBH «heavenly beings» | the same | 53rd of 59 (today 5th, through «judges») |
| corpus | agrees with the default | agrees with the default | first |
| licence_pd | agrees with the default | unabridged BDB «rulers, judges» | not first |
| licence_by | «angels», by M14, M5, M9 | agrees with the default | first |
| licence_by_sa | Wikisource «God (gods)(-dess, -ly)» | Wikisource's text before «:», whole | first |
| witnessed_entry_and_lists | «angels», by M14, M5, M9 | «angels», which the Open Scriptures BDB gives as a whole `<def>`; the shipped credit still names Strong's | see below |
| witnessed_same_place, witnessed_entry, noname | none here | none here | none |

«judges» led today because the default takes a reading's oldest year and best rank across every source that carries it: 1890 from Strong's divided King James list, rank 5 from SDBH. Once Strong's list stands whole, it no longer carries «judges» alone.

The witnessed columns are the lane's own shipped texts (orders-witnessed-v2.7). Rebaked over the whole rows, the serving lane's projection then refuses at גלעד (a shipped credit to a source that rests shut there, with no open row giving the word alone any more). The witnessed columns need the lane's reissue over whole rows; that is not in this ship.

Across the 39 books the gloss table's lead moves at 59,395 of 129,068 forms (`table-lead-moves-by-book-v1.json`). Where Strong's is the oldest source, the default now puts his whole entry first, and Wikisource's begins with his derivation (Daniel 2:42 word 13: «(Aramaic) or havah (Aramaic); corresponding to הָוָה; to exist; …» where today it reads «be»). The order among the dictionaries stays the owner's and the page lane's.

## 5. The checks (item 5)

- **The second count, by another road.** `count-by-the-page-v1.mjs` (Node) shares no code with the build (`rebuild-whole-units-v1.py`, Python). It reads every pill each served row prints through the serving lane's own `readingsOf` and asks whether that pill is one of the units the rebuilt store holds for the same source at the same key. It finds 227,056 rows smaller. The two roads differ on 18 rows, all one kind: a row divided into pieces that the same source also gives at that key as units of their own (BDB's «cover up, hide» divided into «cover up» and «hide», which BDB also has as definitions). The second road cannot tell those from units; the build, reading the row's own field, counts them. All 18 are in `run-1/count-b-v1.json`.
- **Two runs.** The build and the second count ran twice into two empty folders. 261 files, the same sha256 list (`two-runs-v1.txt`, `run-1-sha256.txt`, `run-2-sha256.txt`). The bytes also equal the morning's trial run on the same branch.

## 6. Not in this ship

- The Jastrow and Samaritan overlays and the span store: outside the route store, not rebuilt.
- The witnessed orders: their reissue over whole rows.
- Strong's PLAN OF THE BOOK is quoted from the lane's declaration of M14; the scan's text is on the lane's disk, not in the tree.

## The files of this ship

- v2/ledgers/all/whole-units-v1/RULE.md: 11,284 bytes, sha256 c5668efa559fa03dd18f295795ef036528349b309af7cbaf9f46cc4babda1290
- v2/ledgers/all/whole-units-v1/count-by-the-page-v1.mjs: 4,649 bytes, sha256 08fa4042b6015fe1f8a77fc22f69e671e8b6523f5525e0eb29ecaa82d49c11aa
- v2/ledgers/all/whole-units-v1/orderings-2samuel-7-22-w5-v1.json: 2,774 bytes, sha256 8343141b008e6e563a61c2987f06ca0569315d696976cfeea11166ba4ff5595a
- v2/ledgers/all/whole-units-v1/rebuild-whole-units-v1.py: 19,364 bytes, sha256 cf5f05335f9c992a091871d0fb12a4ff8c055609335db520dbf7ef0501531be0
- v2/ledgers/all/whole-units-v1/run-1-sha256.txt: 24,492 bytes, sha256 26c8570b605208e87d5b2c4ad2f04bc89b960088d0c3f0e9436a1d7471b5d849
- v2/ledgers/all/whole-units-v1/run-1/count-b-v1.json: 14,305 bytes, sha256 789d76360e1e210c0eba6dae2f8a53cb09f661300f1994911ef545d409970ecd
- v2/ledgers/all/whole-units-v1/run-1/counts-v1.json: 27,220 bytes, sha256 152ff010f53d921b991fad1ee667fd15f7bc4471fd85c7dbc7faae57edc1b453
- v2/ledgers/all/whole-units-v1/run-1/examples-v1.json: 1,155,140 bytes, sha256 f7d5ef8803eb57d4ebd587c95c3fc9780f068b360a50a42ad18b6b3fc637d924
- v2/ledgers/all/whole-units-v1/run-1/route-store/index.json: 193,156 bytes, sha256 fad8c127a5038335ca7d5eed569a400d4322bdeecc7202d45b7b9685ced7535b
- v2/ledgers/all/whole-units-v1/run-1/rows-v1.jsonl.gz: 13,952,480 bytes, sha256 59dd96816aa565427a01eea5cae542b352892ae56a8bc2f5e5a8c7b4c90b8afb
- v2/ledgers/all/whole-units-v1/run-2-sha256.txt: 24,492 bytes, sha256 26c8570b605208e87d5b2c4ad2f04bc89b960088d0c3f0e9436a1d7471b5d849
- v2/ledgers/all/whole-units-v1/table-lead-moves-by-book-v1.json: 2,906 bytes, sha256 d60d9c6bf8f1d61515509f900c8a39ebca78fe3e53342f5f0443fe7e0bd646dd
- v2/ledgers/all/whole-units-v1/two-runs-v1.txt: 195 bytes, sha256 e659540bca0142f3052e00278fdc42279555212c1b255ea167f06dd69e6cf018
- 256 shards under v2/ledgers/all/whole-units-v1/run-1/route-store/shards/, 15,735,004 bytes in all, each listed at the end of this letter.

## The shards

- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/00.bin: 61,217 bytes, sha256 33738a92f9a50d708a5401de5f9e4c379c0d5d5621a0bb8ed08c6b8560b7a405
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/01.bin: 78,447 bytes, sha256 9101c7a66de95996e179acc96c3e01ad3265d1bda05e9f1626a02e4a5b712136
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/02.bin: 57,910 bytes, sha256 8f30b4e20cd0964426352a3c6355bff657cd6ceee018375b2694efce2b588a5c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/03.bin: 59,746 bytes, sha256 68200ec50f3cc63b8d98bebe2bc64dfe586dcc2f791dd89d5c0e58dce8c39419
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/04.bin: 69,134 bytes, sha256 b096fe62c223b11609f53c467f468432ad7df14039754701a8e535fc3af44b7c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/05.bin: 58,790 bytes, sha256 ec6fcdc1c21914ca27a802163119cf0e1fd929a7c8b2944d426c208978df5cd8
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/06.bin: 53,549 bytes, sha256 1833bf6cc082a2967dba3f7bbf0cb57d49240a803733c6b7f466e83791d8b0fa
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/07.bin: 52,735 bytes, sha256 e563be62276791c154f1823290c61e5bf0bab477e9a670fd77247d5546ea6a22
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/08.bin: 53,613 bytes, sha256 bca8d413e205568e0814027e762a4124632cbed37474ced48f4e2832fd08bd89
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/09.bin: 60,929 bytes, sha256 dcc160110d2cb9cfc708a343fcc94327e1838f4c5bc9316330a9b4394bff58dc
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/0a.bin: 58,009 bytes, sha256 aef14cc2eb15ac10899ad50f6c495a69fc04355fb636a8f391311d48478f4244
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/0b.bin: 60,642 bytes, sha256 cb38df8fd3392b46308e06a77759498e77ff5420a8e01483e0942b1d20be1857
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/0c.bin: 67,684 bytes, sha256 4d43c420275b8891abda42243359ac7527e48c1edf9051dc303bf3b4a6c618f1
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/0d.bin: 60,631 bytes, sha256 7f4b044cf6006ee9f0c181e9fb2e37ecc6b6b215c5f7715f38b10450e9f6799d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/0e.bin: 51,516 bytes, sha256 c8700ccd7e0d3b0ddc3679bcf2e1dc12afd3b0149a40093c4de2d9fb170a30ed
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/0f.bin: 61,664 bytes, sha256 7ef68726c101ca88259b71d3239b85688e19cfa37ed0ffb95dc3eb191e1d0c95
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/10.bin: 56,215 bytes, sha256 58f14f26b19f2c3def1ddedac60a87666465b2b769e1b2e7e346ba47cee49e07
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/11.bin: 57,950 bytes, sha256 d07e89042e4603091798a48c32425393730f9c3e3e3218b2671a6e712d3d6148
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/12.bin: 70,918 bytes, sha256 0c2501a8198bb20f9c52078e211ecf6b29c283fe7b1fc2459cebd729d5ada935
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/13.bin: 65,713 bytes, sha256 f62eb5e2fd8b609510a90e1d05083d9b12b885b8d857b7a258a76193e9942310
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/14.bin: 61,097 bytes, sha256 59137e17212d1d4a93d5a403169f753d48d4f5eddae23ca898b11dfc58645f54
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/15.bin: 63,145 bytes, sha256 91fd5899982863ab8533938340f9ed926920ca576362a7ee91433916c2996549
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/16.bin: 63,140 bytes, sha256 de71b78d9447c5c6586e368aa8f1e84a2d4cd86678ac0cb7a6f34f1aeb05f1e8
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/17.bin: 60,007 bytes, sha256 a90d0ebddda55caad5024a0384d2e6db6302a5822ea18df582f88f7f6fe8b335
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/18.bin: 68,225 bytes, sha256 ce29e40183091d03d698430e83953afc43b8590a888180c3ad7838722278a964
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/19.bin: 62,423 bytes, sha256 20dd0a61137088fd42ba84261d24a3f29e87bef58a0edeed8281afdeeda8241d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/1a.bin: 61,056 bytes, sha256 d50f50bc95660fa809b4ad644b6cb078acf2a9c1aae8134a7a3c38a8bff5dc67
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/1b.bin: 54,630 bytes, sha256 d7c42fc51f758d33b46ce60efbd6d89e0275457ab683f2cef9876eb4daed4f8a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/1c.bin: 62,368 bytes, sha256 cf39c828b7bb7099f53c6f8c54d47f23e05fd8d9a59dd80c06e78bdb40256f36
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/1d.bin: 74,031 bytes, sha256 743964ad29376321cfbcef78cdc6982bfcf6c8a3ff2f619951bf4a69fa8f9940
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/1e.bin: 64,754 bytes, sha256 496e101dd4ca9f3595974209d9bc64f06eb7f99682ccbbc6b548bab58c585200
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/1f.bin: 58,478 bytes, sha256 73990b3dd24b12ba1ff9166e3eb0781951494563aceb1a892b4f6e8921a67c40
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/20.bin: 58,963 bytes, sha256 485fa3e3cb0632d1524ee69a70b5ccbd511d92e4a7bf7082e49b18a93c64a116
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/21.bin: 70,794 bytes, sha256 531b1927642a49b1ef86dc3652d0126b9f4d5334b74fceafa7f285620b840512
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/22.bin: 54,024 bytes, sha256 07645ac1a510d496a3127208092439af5c696b37a36aa3b11ad5ee07f757ea35
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/23.bin: 67,145 bytes, sha256 a3bbc1ba6a7baf66252065a0e4c66144ebe8e00bbc28b057895c3b52513a90c7
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/24.bin: 50,803 bytes, sha256 3200271999326dd4d0ffe036b9e7ffe3df601805deb36a8064522aad6813db45
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/25.bin: 56,643 bytes, sha256 17c88723dfd7d1ec7e61f84495dabaf807a69b62b4fd0cc785f4673d1aa4087c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/26.bin: 66,817 bytes, sha256 5b24f1854fa3514b9699c14aae3bffe4c103413400224497216a197cdf2216d5
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/27.bin: 79,124 bytes, sha256 9ab299dfd4a7f59e777cf1dbcc3c86677f0165c3f259d4b174bb2e750dd3bbe6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/28.bin: 72,614 bytes, sha256 ddffcee8b010d18b66c94913830cf0086859e3d3c6bdf9726959eb834f799e90
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/29.bin: 48,630 bytes, sha256 45fe14acd926ffcdcea0a19cc6895dae693e0cc62ba4b5695d6e8426ede229bf
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/2a.bin: 62,821 bytes, sha256 d1208ed529a9afcf6744dcde71849496701443f9130fb24bb22fb49c2b330709
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/2b.bin: 63,383 bytes, sha256 daa542b03e9adf9a6f0d8e55de5b12656fc1b50cd42a282403a49129906a8b57
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/2c.bin: 73,037 bytes, sha256 ea89ee2094097ae60cd417d737ea57f39687ba2c75e570cc8ceb1e078446f9df
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/2d.bin: 72,530 bytes, sha256 92c1f7cd73c35683d65c87fb0e5d26cc7e5bcdc241da353913b6496ada2c6b8f
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/2e.bin: 54,050 bytes, sha256 f8d9afc59463058f9783d845f6cadd4d3678a5d9661b7b0e4cccf14f7f94aa67
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/2f.bin: 63,318 bytes, sha256 6584345ffdf29245191d76a0899ea7f3c9bf179f271887f8d66c0df1c08b0014
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/30.bin: 54,021 bytes, sha256 9a7192287a14cafece62f069de44ba6e93a8b8f80fb8e17f4b66f2fd9d0febea
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/31.bin: 60,405 bytes, sha256 27aaffdc2504de49ce00ff9e55224c30c3bfd71a66c5fc97f99b0a240caf10e6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/32.bin: 59,390 bytes, sha256 e226c8b64aa9914d2e21eebf97b2e773a8ee2f6e5213448485f7a35b4ea17cf3
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/33.bin: 66,488 bytes, sha256 690e3282e8a6316ea8e641fe4b29f8a8c2391a3785e69da531eb5b9e02d9b076
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/34.bin: 73,406 bytes, sha256 250a6ccd739fd7206091be5fadd9abbc534ec571ec2af1780e80330bdedc7fc0
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/35.bin: 63,035 bytes, sha256 e65cbe733d65805cdfa078cacb081db6eb40465676319dfd6fbccac4900e6fc0
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/36.bin: 65,428 bytes, sha256 0bfae2e684acb251aa1e51ced0c5015a9fa66f9f06817cdcafde6ad9455a92dc
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/37.bin: 63,405 bytes, sha256 9f21e87081ff8fd869df6434a6cdc6979325dc88296cddd8a8781fcc1a291ad9
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/38.bin: 57,014 bytes, sha256 9c87b02cf3cb565cfbc02f538a82e3ee7df6b8a30cde5ed5108fc613bc5f5f42
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/39.bin: 68,054 bytes, sha256 727d531f62876b8e66857a8a48786306a6ece39adf2fc734a5032b7ab7167821
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/3a.bin: 54,341 bytes, sha256 f9cc4ddd2133039bd43ff0a199247aade964a9af7d1c8477d1b27f7a5e179547
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/3b.bin: 57,026 bytes, sha256 b5b2a6a9cfd12fab04f81056c3a5578432157c1e3601723d272d05254fc437dd
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/3c.bin: 53,910 bytes, sha256 35d708376146e78f26b33702a3640adbb13bf56f8d154dc4cd1a0b2928184308
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/3d.bin: 64,297 bytes, sha256 8f47004cdbd71acb102c460ba1fe49591a2650fb0ee24b298a6dfca739595947
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/3e.bin: 57,894 bytes, sha256 8da11cef127c78b447081fdaf66ea91247ba0763207ab76e9e339af063cb1cb4
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/3f.bin: 61,973 bytes, sha256 db1f8fe5ee7657544c8df9ac315991a283f67254e8c4558ec165a9ad47ba4e9b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/40.bin: 70,313 bytes, sha256 d85b613cd622eaf63a92bd6e2cc1ac6ea456b9ab26223e047118116a5c6749e2
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/41.bin: 64,610 bytes, sha256 e19ca1894a6040e9c9763ecdae23a25b3ce0c48bb8587d3ef7b05f2a0bd66e52
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/42.bin: 59,826 bytes, sha256 5f2de18095262660e303db7480c99e33674ea750c67fb43f51fd7245a93e2755
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/43.bin: 56,841 bytes, sha256 ef4d47350656f20aeded119e860e02c309f6decf64cd26b053a980c722b8b413
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/44.bin: 62,163 bytes, sha256 b7f4523c216ea288a3d84d6ada6039f741de047433527970a1cda25f33f2c16b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/45.bin: 63,758 bytes, sha256 237f7b1069dcae8eaf2b3d3d27d3422d0ae18171f51f4c9df0eae1b8c67bc095
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/46.bin: 53,734 bytes, sha256 e760e7d577b13f935485345661d19fd81cee1bf2b9bd1c5ccdad75ceb9c7d002
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/47.bin: 64,596 bytes, sha256 12ae24af37fdcb7265c697af54f68fcd404cfdc64c8b7d19955c2fa29e91c8ce
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/48.bin: 64,288 bytes, sha256 963a6ddfa57fd74e3166c815bf3961b6124874b57de0e9e93a1d1f757bf37bdb
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/49.bin: 53,899 bytes, sha256 0d03f08e7a447efbd1346e0c564e73fdf630c905f02401390a47350d49b59027
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/4a.bin: 63,633 bytes, sha256 eac1d943d9fb8d29ca75a77012434675d5805d95d356736a2bb015cb6834bc72
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/4b.bin: 66,688 bytes, sha256 aad2bc38487e04e83d7401309b04d4c2a957b422a6cb55f9eadde7088358a0f9
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/4c.bin: 52,804 bytes, sha256 b8a0bacb96eae82edecae7d1857d113497354e57dd9048354c222875a50d403d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/4d.bin: 63,075 bytes, sha256 d8259b3573b158fbb831a9d5bd0b6e2651bde9c7ad64c1373267151ae0cbbc98
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/4e.bin: 61,041 bytes, sha256 d24cca20fa753a53fd13a8cf3a733a0964f8b2c010cd46b8a950e813787d1889
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/4f.bin: 59,234 bytes, sha256 58d471dbeab2c4dbd98ec9b767788777c6bbc067926f6eae1f27c7bcd28e9630
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/50.bin: 56,936 bytes, sha256 759d201d6b21e1942935bfd83c118c537a10c798b16dc10e1499264f7cd45006
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/51.bin: 63,620 bytes, sha256 91b6d9ae0b270fe74812329fe9fe21eb01463b7d778f98a1f1b9f05363ac4282
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/52.bin: 62,663 bytes, sha256 d1ae059981a39e6a82359b78dc5de721b80410c325dc02c5ee1d2a750c343017
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/53.bin: 57,470 bytes, sha256 ae444392ba5056ddac07f1627a0089382f6f7e985b1340823d0467e66c3da725
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/54.bin: 53,282 bytes, sha256 ba7f574225244d3afdb428e2e98249c9b488506c5207a21320ea9c877628d954
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/55.bin: 56,634 bytes, sha256 d4f44c6164955860927344bb8ac518c128b7922668ed9a1cadc7e201c433d512
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/56.bin: 68,203 bytes, sha256 a51da965e99dd55ae216291c351666798587ce6df2a4b06a536468624b470b0b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/57.bin: 63,430 bytes, sha256 d1daade7a7f9dadcdb79e3870ee9c99553da6f3fe42ec2c2285b3aca086a7492
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/58.bin: 53,441 bytes, sha256 2f5991b07e68988f38272f9c7a0e71e9f1ef440f196f630bec5cd08fd6d91aa0
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/59.bin: 64,276 bytes, sha256 83a1ba8f793dead2e62d2cc287b82f88aa0bab277556c3a4933fc6dda253c7ea
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/5a.bin: 51,343 bytes, sha256 f182c6259b98d8d31a1ffe74317815b2b20d664daeed2f70e36bc7a73981fe07
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/5b.bin: 60,163 bytes, sha256 cddc8436ff4d9556ff3af7de15421438e5b1b8d64e0cb7c6de02197a1937ceb5
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/5c.bin: 62,081 bytes, sha256 da371de295033d556b8f60d5f99aa05dcb973b86ede7ad981d80895e946c106c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/5d.bin: 51,509 bytes, sha256 35edd9d6258000dd329267f4c849b90f2c69a2199017e77ca4844cb335cecc85
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/5e.bin: 61,086 bytes, sha256 972d5ec345aaf2caebb0d8304b7a305889caf139b8bd055554f8ed4cae09f55b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/5f.bin: 51,048 bytes, sha256 8c6f159a9155f5aa3dce6eb782ea8299dc0a5bf00c8b8a8e0db181de579e9cdf
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/60.bin: 55,351 bytes, sha256 28bc9cc4f4446067bf649cb210705aa8e6d58f4e70d44e2e7ff7f9a99a7db0bb
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/61.bin: 61,741 bytes, sha256 7ba08cadb34bc02ae81beadf5551bd5fc3a61641ddd97f3efa48c03066341f35
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/62.bin: 58,528 bytes, sha256 9ecfa7f81e71d779adafac651bdcb466fb08768f59d79bcb8b1226ac51d12837
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/63.bin: 71,278 bytes, sha256 98c498a5f0cccaf3fed00d46b1d39cd8d666b536b7283883a93cb4c8bcd0a384
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/64.bin: 66,888 bytes, sha256 9c9237fd8a21ac978f1783bd1d800af34236ef4e845bacf7cf931487a558bdf5
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/65.bin: 77,362 bytes, sha256 0fd35db98b3ca8d3a51b915c1ba91be952da340191c34f7135aa40f448745b9e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/66.bin: 57,613 bytes, sha256 7d4a1b2f927f9054c51a4fae1085f05cff333f7a2fae51cef95f173425a81702
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/67.bin: 64,281 bytes, sha256 2eea84cd42220003fc9e873baa2ee7767e50b40b7e3bd50ee1e762e56d11b9fc
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/68.bin: 53,646 bytes, sha256 73d0d32163b1380d55471297deec7316a4423d8c8d3f456a927a7791f11ca7c6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/69.bin: 59,610 bytes, sha256 d34b1415e47c3e9b860013f2f644cd776a87d88ee4be243eb4d15bb1fbdc8c13
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/6a.bin: 54,811 bytes, sha256 9cf1b312ac048b79b52759805d0f07bbdd85bc993fb318514832a98b6964e11c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/6b.bin: 55,456 bytes, sha256 7f701e095086e7ecab8d698637e424f2f9af65f7a729bab00452fddbc070d505
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/6c.bin: 61,418 bytes, sha256 25d4b964ca8c9ec8138643c9a6e83247ed3d1009800e6e6f05e605cd44755cf7
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/6d.bin: 52,431 bytes, sha256 ed13b7459a2e87a6c11ae57e95bd206e3d3ab583f711c60e4a1bc8f73d0cd35f
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/6e.bin: 59,397 bytes, sha256 420b1473e0995c8c9a608b7c90d9f022458c1831b84bd54569a70cf7225c71e6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/6f.bin: 55,965 bytes, sha256 f1a3045ae1a840ad542a3c79c217d9a1b9ca4c669040646636419a10a600bb44
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/70.bin: 60,036 bytes, sha256 ce73d9b9e84af84c6c63b6ed6a478d82c8620b760d42ba72c6ab75d4da62103c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/71.bin: 60,609 bytes, sha256 097c89a956991c2258fd267a0ea1a05fd1d88e2239296bfdc6351c8750762f9e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/72.bin: 70,189 bytes, sha256 f783837a73df6524627647177f33e0f0235414902e51883ae76abe96f2624a22
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/73.bin: 60,878 bytes, sha256 edaac613fc7c7033d7d64bd1bceda9067851f84190c1d3876621613014c9ea63
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/74.bin: 56,941 bytes, sha256 9f74faa07f932d732466d6556a264faf084099ae55b1f7c7270f8b020a991062
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/75.bin: 62,940 bytes, sha256 ed008079d4ddf199b9f0ca2d40978aa7b7d8e40fe9cf377b49a1ab481c39b6b8
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/76.bin: 58,125 bytes, sha256 969ae69079f565d87d4178acdbfb03896a29a4ae18e1087846c4558018f554c9
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/77.bin: 60,472 bytes, sha256 6cdbb13eb7fe1f00a2194716ee6b8c634f7a27748b2837e2e3b0460ae0d0b22a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/78.bin: 72,530 bytes, sha256 8db4a04ce951940f61260f33697fb06323b13b57dda05a0330ca56519e5efdab
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/79.bin: 72,772 bytes, sha256 f4c853f58ad1a85143cc88066ae62e3ae4233e12cda362a32da837beb57d518c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/7a.bin: 47,129 bytes, sha256 9bc74dfcd239892f99c29e03c624e8bd798f99c734b164fb753c0c6bc865b24d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/7b.bin: 59,298 bytes, sha256 cbe08b3071f443648ef11339f54118c71620a6228c8fbf3df1338a79cf56ee27
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/7c.bin: 67,793 bytes, sha256 01f3988413e59aab6610af608310dfaf1835f78b0f42f4bac973b23cfe0493cf
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/7d.bin: 58,552 bytes, sha256 236ae6278c4e69ef02feecc6101f6927667f92479b5e9242e1317a7a4ae2cd8d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/7e.bin: 55,902 bytes, sha256 e8e50ff97fd2f1b4eefdb01ff0c5a26fc0051c77c197dabe079e7b85ad86f9c9
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/7f.bin: 45,913 bytes, sha256 a9476f4ff688523184ede67b3e34342ba0d903dfa4cbe857cfd55afbe2321185
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/80.bin: 56,647 bytes, sha256 07868b56b859d9f074d4fc13b24360b67c8616c7ad8321856becc70b986cb72a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/81.bin: 68,404 bytes, sha256 86e6f4e50c69120e225a625a4a3551156e6ba8f825712990a22fb00ac6dd6dc3
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/82.bin: 58,718 bytes, sha256 a71369c400564acf3e79e59df8264f1c0fe73d1823a20d70e4d8cd3a121fe7da
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/83.bin: 55,315 bytes, sha256 bf2b5d3deb1af58f2eddd6cf19069b47a7752797efafebeae6ce49f7cb91b35d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/84.bin: 56,444 bytes, sha256 6d8b24a70fb413c7fa110b9e39b7f6563ec6da2be9e4070dd47f8be1cadd011c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/85.bin: 60,141 bytes, sha256 5996caf90551cb278a1a2f5c0bebb71bc91856299d7fd67dca187d113ae25d34
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/86.bin: 67,203 bytes, sha256 079934face4e0b8c44d1836fe3422a28daee38a8582a40abdbfdbc7e6cf9ea75
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/87.bin: 60,355 bytes, sha256 6dbe12dca17bec6030758fa01374f4ab6adb78a0e3120613af1f1da27912dbf0
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/88.bin: 54,228 bytes, sha256 b365d3d117f488258268754b4b732b667b79487f6db6f8bb3f7cf202bba259f6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/89.bin: 64,167 bytes, sha256 923f37e60b3167368e198d562ef6128e7cb60ab6b1fae39758f37742e422b82f
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/8a.bin: 66,616 bytes, sha256 2e6b49ae6b8d8143c13481474d1b5ba370852ac6480fd5faedf43b28e4c5ab83
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/8b.bin: 58,774 bytes, sha256 cb931a65a5fd0b8d9afa9a612867a88944aff387fb4675127aca22ac5e12447e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/8c.bin: 63,190 bytes, sha256 ff8b480e8f3c56d81c4a42f9e89cba5c0186e91cf124d4732ff717634b72080c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/8d.bin: 68,462 bytes, sha256 095d2ad9879076f8dcc3f7340d206cddc270b6f98428e23ad6404c293f189e67
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/8e.bin: 73,138 bytes, sha256 8fe3a4087e63f7f630fdf47581f8dd8e57f6aa32471f7ea2da34460a1077bf0f
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/8f.bin: 53,125 bytes, sha256 384f8a2edbec638a7d51c054c2c0f19636d893c87a1da82960015c009176edb6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/90.bin: 71,333 bytes, sha256 ebe91493d2a2a0bb77cd710bc5585aab82970a85f916eac54458027a5c808f5c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/91.bin: 56,983 bytes, sha256 d3f49461cc1238da8c762e6eb31c95799517b897133c80e67f0c4e60a742e57a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/92.bin: 57,482 bytes, sha256 9934275f1c25108927892da93fb95b8bcf44ea2a80dc8e06952afabfea79d7db
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/93.bin: 61,935 bytes, sha256 a4bb81cec03f7d45586804ee4953c3c0a842d732eb7a1ee1fc6d718bd1422ca6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/94.bin: 61,414 bytes, sha256 272d4ae0282b8d738bea0cd1a940bdc7ef2f043295e611af41aaf722e50ea16e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/95.bin: 54,842 bytes, sha256 eb795944015fefe835e10e44f3ff00cb16685e7be91f3ec55dca93916b9fede4
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/96.bin: 59,784 bytes, sha256 c9d3462624beef67b07d2271eac37adcecbe05465c16b81132741cad13447d0e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/97.bin: 56,489 bytes, sha256 79fb48c1094843792cedb2f9303dbb05f358616c84e684ddc748fdbbdb403211
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/98.bin: 53,166 bytes, sha256 719048e74bd13ec4de26394e3878ab1351f77839a38ef848b5a3f4ab1aed7d92
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/99.bin: 69,544 bytes, sha256 1dd1a82d262381be7a7878b8f7059c2e55b20638fe762293906ad85bc336c17c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/9a.bin: 56,088 bytes, sha256 01eea9199708298e925e1e4d60f5a51b502988134cba69199302317187e01c37
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/9b.bin: 55,020 bytes, sha256 e6b2e5c50c807aa2e4f283a88292658ffe236e3521fdeddbbe8c5916f0c96330
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/9c.bin: 58,942 bytes, sha256 e605c9b93f9974b90218d8a75ad1b0af1c65736e35a7c2bfb05ef90ad2f65778
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/9d.bin: 58,131 bytes, sha256 12186a47e92aded60f72ffa83be6d89bdf95dd9529c4071183c0c5dc2c8b687a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/9e.bin: 67,334 bytes, sha256 b0c51f0f784e14122923d793a65b07ee33ac63a50c83963f84cdb5d2f320d0ab
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/9f.bin: 62,363 bytes, sha256 4d4b8fdc15fc872ae9b355da2bbb5904c65064b089e7479f1f83d06546d29943
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a0.bin: 77,113 bytes, sha256 b086789314abd6201d7836bfd0ed4e3974167badc02a99e45119186620714ada
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a1.bin: 58,195 bytes, sha256 2c5d8056daad78c008657baf3f0dc96cf8b4c05e964099acb276a5589ec9cde5
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a2.bin: 70,178 bytes, sha256 beb593418698e2b77d51a210a179403b5d139b1dd4a7be3043d59638b64e357e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a3.bin: 70,722 bytes, sha256 efda1654755a17420df2ffee77bac586ffe08a065940eb5565b6322993174bee
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a4.bin: 67,450 bytes, sha256 7b6f4009a880a99a9918d5d43237aeab820767af85cc222a5e4d779b52f27778
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a5.bin: 59,558 bytes, sha256 d8372af0ba24ccabc93acb8be704506f99eaa76b9436c7873cb6a90869529568
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a6.bin: 69,002 bytes, sha256 f0282987bc0d5a0f0cce1000b1725b97ed95201a34fb2bbd60c848716337103b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a7.bin: 53,636 bytes, sha256 728455848074e1e7239b3e72d9bed86db2756797f8e67937729200ae8d531748
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a8.bin: 65,694 bytes, sha256 40b874964524646b45bd5fd29c93508988e494b13674dc1a274069e1f7f297bf
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/a9.bin: 69,079 bytes, sha256 0a721932c7a56ffca73c2dc7d7a562a6501dd35c9818b20858db84759ef35736
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/aa.bin: 59,704 bytes, sha256 d4081841229e00cef58974dff347133dbd59419b25aa2b219469ce9acd3c008a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ab.bin: 65,051 bytes, sha256 a6d8d3940a799b30d8972edce131374a3f022b44dab13eb7336afc01c9eacc42
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ac.bin: 54,470 bytes, sha256 a8d3fd72c63207e5bdb71b409641e69fa9b3c951464c9dab6ecbdcb03bdff56d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ad.bin: 56,080 bytes, sha256 b005a27bce4b43096dd83fc142588802da7433b6b99540f3b38b7d4ebc999d69
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ae.bin: 65,608 bytes, sha256 ea9091d0eaaf87cff7af56542cf86cd8755e1f8e5939251ef18722b57efa036c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/af.bin: 53,506 bytes, sha256 c8bd7f73fcb64cd7d08a05ace0932a93afdf7f0327f7b8fcafaf66d68a74587e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b0.bin: 64,172 bytes, sha256 0072e2f8c5dc387a0e28d144665e72af1e69bfb3d047f5deb1aa87d8acceb083
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b1.bin: 70,105 bytes, sha256 d0a460edbe4aad9815f1618a3917610b1500b9799a9ab1035fa772d58935ad50
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b2.bin: 60,010 bytes, sha256 551644304e2b7a4720e179658d32eb1cc4c444e24add7f96a3fbae8ca5520a14
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b3.bin: 58,987 bytes, sha256 1af4d46a1c31387e9b9b6d506107fa820eacc54156a650b9e0b0afa54a027cba
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b4.bin: 61,348 bytes, sha256 74646acef7486af97bdf39dfea1dba8d24b3a7a7e4b687aa57e9ebf9001fad50
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b5.bin: 55,498 bytes, sha256 9d8b90f72fed798d46eb66f1fc720485efd8f459eded67886d5e001cfb3739f7
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b6.bin: 64,142 bytes, sha256 9b806b3284f82eaa17afe38a7f95fffef2088cd23167fa153723cff1dc7f3c2d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b7.bin: 66,429 bytes, sha256 27db8ac0e404d0c7fecf0ef87d20e8625c9a65eacc30cb9d9e34096f26e5b20e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b8.bin: 54,661 bytes, sha256 a8513a14c08dd82bc890be3debf4918d60be25ef1abbe260aae8e6a81f5372a7
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/b9.bin: 56,253 bytes, sha256 b776955c07e7e9cb64a444d8bb08d8a3cfda3ff0de5c89a8f996ecf23b656711
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ba.bin: 59,066 bytes, sha256 e52b5e089ad537a231ec31cf1b07decfb2a557f69f90d617f6ea459c4af37466
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/bb.bin: 53,441 bytes, sha256 bb44dd0f96fa4304bf2d8f685ac9bb6f9f233ad981e91fa47a88fd5d2e225ceb
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/bc.bin: 58,328 bytes, sha256 a10e1c267c7361b82d4d350562934352c1dfcc453c18f1dc3481ed892cbb1bac
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/bd.bin: 60,252 bytes, sha256 cb2d926f80a27eb58bd3c3ab9bf125e2ffaf3f517bf8ce2a9d001e0c9eb8e3b2
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/be.bin: 53,116 bytes, sha256 cfa76042d622183f0b0205e6ce1f85e218db81d71862fbe9c29d106bba7a8462
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/bf.bin: 59,022 bytes, sha256 25d4a085a3ffec83840c3fb7e0c5385c889d95d5efd95c60604b9a4395ec2e06
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c0.bin: 57,175 bytes, sha256 23ce4a5ad5e8409ea8d40305256c647930dfa49949319c1a7210350223e88753
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c1.bin: 59,694 bytes, sha256 0cef70aefa13e4fea3e2c899a942c7b7acfcbcb96266118cdde4498aefc0836b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c2.bin: 63,337 bytes, sha256 4f40e0b5f0a738b838d9a7bf59328d7d6af9f29951adaef717391bc5afb9d65c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c3.bin: 70,572 bytes, sha256 6685554dbabfc8298d71fa11c27ef1c08f5c879d73d6d51609dc1e4d0b73f161
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c4.bin: 64,994 bytes, sha256 405c89b809610df89ef348b21f7cc2231e7faba3acee1533f184b972693ab7c6
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c5.bin: 60,377 bytes, sha256 311847a400d00b6c8f9f6873299796c6bc288b92cdceac9d98bdbb85d5de7fb3
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c6.bin: 51,312 bytes, sha256 40f492aba21bd7fc25fdd096971053e87ce6378f7046b7ec81a502d02409b069
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c7.bin: 60,053 bytes, sha256 11cb2110abce10bc5d96f3c47271e93bef2f0160972c5fa6d7a760ff88ed2d70
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c8.bin: 54,458 bytes, sha256 6b57fa1145d1499223df65900ed60267ebe924a97465bcc41fd725d42dc84f73
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/c9.bin: 55,583 bytes, sha256 f01ceefed7fb4d777637320f53c21027c3504e66e17e4135c6f7c1690484f04e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ca.bin: 64,262 bytes, sha256 e6ff0b69505df90f2a46aa893acad0887948b8db1ffdd8ff1a9b72e253ab29fa
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/cb.bin: 59,688 bytes, sha256 2b8df96733dbf71982643fdc33b1dbc11f05f01ab5edab0b16cee7e335cc0672
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/cc.bin: 63,849 bytes, sha256 417ea9adcf1bb85fce716b856768568e567dec809898c44ba33690a25fdb1046
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/cd.bin: 60,998 bytes, sha256 1068ba4bdeb27123979cc4514bb72895931913f8dacdbdc6e90041188a5953bb
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ce.bin: 67,876 bytes, sha256 8e99fcadf3e34171aef69025155a72bca03575584ba5b5c85371d3815961d394
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/cf.bin: 70,614 bytes, sha256 7da252d0bb66672066a5dc594578609b4e55876cdab3e4e1023a43159c9efd7b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d0.bin: 50,572 bytes, sha256 520cfdbd63e914702e131040dbc66dd4c55579993f547b2b1b53f74fe8ac8895
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d1.bin: 57,674 bytes, sha256 cd74819732a7fc3766909d8cd79f9c547753b6ea82e1e374ce098acc66fb4537
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d2.bin: 57,233 bytes, sha256 fa468e140cdabde140706d70631498fe1fc97e157e4791a75f03111efecc2b48
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d3.bin: 58,811 bytes, sha256 9da45debc9ef7c09e687560668bd4ce2bac8e717e924f3d2623c3b9e34bf0ab3
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d4.bin: 60,108 bytes, sha256 da19863ed753674871773bdc59e4c41748dd7867061ab4df77ff3e0975845ae3
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d5.bin: 65,792 bytes, sha256 8265fac576080bf8cd2f5b4a5d876ea0b3804a3d7f8c55f3723c177f7df8954a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d6.bin: 53,135 bytes, sha256 1b9cf40093bda03c4bef446971b5105361042de68fb2f54c5eed24f027ffe1f2
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d7.bin: 54,318 bytes, sha256 7d4c79387e5fd850618d36e21fe66f2466156fd88b966f777eb46cf9f4591847
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d8.bin: 60,582 bytes, sha256 8438ccbcf92387e1b2d177f681974afa4e133d4341141125854484e7aa910236
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/d9.bin: 67,110 bytes, sha256 5b67e0a90a8a8720e4bb9dbd38d38ab110aaf766e56b0aab57ad83a1363fec05
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/da.bin: 70,020 bytes, sha256 99c8b62b8e0b5686f4b6c7a75f43f558160ecc8329f4df236c5362a8ec1725b8
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/db.bin: 55,427 bytes, sha256 42cdd9367efb5f49d112a205b2b75a055be94b837b2fbdefcb8e5bc013db5b8e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/dc.bin: 62,706 bytes, sha256 17a1f2a25ba21320c43d1f147747c1e2b8fd2ec1e5f63da2a33537fd0e547a90
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/dd.bin: 59,305 bytes, sha256 86c81a3f50ed018e42005d98c052b3c502bc1e827a78a2797c9b57625ddb1400
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/de.bin: 58,880 bytes, sha256 b5374e0319207b5e65f7b8528f1b9efb9a4f0c12e237efd6ec115c8ab88d3f3f
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/df.bin: 54,933 bytes, sha256 7a94bbeb9442ed92ec66f0cb93e1c6e51238397167f6bb280f1fadfe0956729d
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e0.bin: 71,667 bytes, sha256 3bb9543281c2603e080472d2d29a7853a515e8d92a81bb03fa0867e4732cf028
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e1.bin: 64,367 bytes, sha256 69d53f0caa18168aba71a3c46378ebb0750629e0fc3d1dea106e4b95de7464fc
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e2.bin: 73,016 bytes, sha256 0a636df3562fb1fd80716f752de34f72ab930bb8fe0dceb3f22b45809bf32b60
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e3.bin: 56,703 bytes, sha256 29a45ea38da269ae0271f9989c511ec9e5c62470ac7f8267bb0f06351d831628
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e4.bin: 62,094 bytes, sha256 15c81652f6b40bf606429f8477c6a31544202e266337f8a26365a5e53eb590e5
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e5.bin: 71,118 bytes, sha256 f8d522961422cf6f9b1abc86270a26e21905e3d7ac3a8d93f3de98321b5e51d1
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e6.bin: 65,688 bytes, sha256 76b267d401e2a8b85ec4cfcf3471943cb6310d7346c2e7b582adf63a536a6593
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e7.bin: 60,654 bytes, sha256 3691e9591c03a567448a278d33529ecaf2da7e4f22e3053f65f183f2e188b5e7
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e8.bin: 61,398 bytes, sha256 e88f45f80f76410afd5cb2a0f57c418cd06bf576b340535b342033f210e5df7b
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/e9.bin: 72,188 bytes, sha256 280686229fde2c1d67c6580300a46791d02cc55467599178032ac808cde0ea82
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ea.bin: 66,147 bytes, sha256 52585bc8a335e49aedd62545d30ad767036b9c20e034d04bd9f2695dcbe63776
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/eb.bin: 76,239 bytes, sha256 891e6b65654b1834a20ba27a17742901d33ee82b0ec4b035ddd23e426fd9b806
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ec.bin: 62,672 bytes, sha256 e4f6ac00d87b0cd6fd7934c557569fabfee5f2d8b8ba389c49fdba4e5fa44d17
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ed.bin: 66,559 bytes, sha256 fabefa091c4d24c944bbacac508adbc5520d9889d5b2f76f46d0e952db0407cf
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ee.bin: 56,301 bytes, sha256 b63db9b28ecbb4e8d4eb48f6de37efd00087a97a445167ec40454f23a5c8de19
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ef.bin: 71,568 bytes, sha256 fa312cead8c12b21bec6aaf4434f1e7bc8a101fcc2f4832ba4a3bc936b7a8905
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f0.bin: 67,411 bytes, sha256 d63e84ffa6413258876711289f01946f83354401d645eb697f1b3e7f8795bfcd
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f1.bin: 63,314 bytes, sha256 f1a38393b26e45e5f34adaf95e7c2231a6cf3220dae230447e5605fa11319815
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f2.bin: 67,126 bytes, sha256 006efcde594acb857e7526016e864bc556fb4b5f34e9ded108d7f23a30e00e64
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f3.bin: 66,322 bytes, sha256 e133bb85416a51865070b3f97d71634c3e78da88a4d05668746bd9576ee23a96
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f4.bin: 61,468 bytes, sha256 ec20f1259367bb1ea408396ab9f6186aa34d1e1e205a30bb6b37dd51325da66a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f5.bin: 59,981 bytes, sha256 91ac2bbc830258a1f7e876fd4797938d0a7015aaecb7ada284966c4675b1c90a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f6.bin: 57,594 bytes, sha256 e27b802198422b5440621d0d53991d498d0f5a08aa8a31d162c1f2fbbef34932
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f7.bin: 68,171 bytes, sha256 7caa74388eec0ef02e3250296808a8c6dbe14b521abecf850fbd1662efa62a0e
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f8.bin: 65,025 bytes, sha256 945ec19279fb75d76a31196716169c36fcbce8ebf4518a8247a784e0a9252a9f
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/f9.bin: 62,517 bytes, sha256 1cf9c13db5d38e5f87cff94882a4b5a2d027a19c70caf92d3b618dc0f3d13b31
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/fa.bin: 62,239 bytes, sha256 7b5adc286f88ee9a2bb7af32828a7e62a442e5aea7d3cf85fd859b13c77bb21a
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/fb.bin: 60,574 bytes, sha256 7ad4095e24e4b5dca3f08f3a755d27408e0e2cb5575e5336bcfae81ba10fbf53
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/fc.bin: 48,566 bytes, sha256 fd70d001b9c531196f2a817e4060fc5a3a52efbd79918cf3f3590d955c79f72f
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/fd.bin: 66,154 bytes, sha256 c1fd7cb416856d67513348eac976a8c75bb0954ddf71cb06a6ca8b6dfb6b67ca
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/fe.bin: 64,201 bytes, sha256 0559a2a33a8948b74ad5d94fd7427b5abf080f4abc62388ec918cf3fc117d48c
- v2/ledgers/all/whole-units-v1/run-1/route-store/shards/ff.bin: 70,169 bytes, sha256 7e0370c5ba6bc00538b75ad4db22bf456844cffa6c4ca4573d4d0cfbb25beba6
