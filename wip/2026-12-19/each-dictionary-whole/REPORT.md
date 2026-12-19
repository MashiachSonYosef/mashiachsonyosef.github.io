# Each dictionary whole: the counts, the rebuild, and 2 Samuel 7:22 word 5

19 December 2026. Done on the brief for Moses of the same day, items 1 to 5. Nothing on `main` or `gh-pages` changed; the rebuilt store stands beside the served one, in `out/route-store/`, for the owner to see before anything lands.

- Rules: `RULE.md` (item 1).
- Inputs: the served route store (`reader/data/route-store`, store_version 2882324f8ff3) and the served dictionary store (`reader/data/dictionary-store`, cc890b8a7992), at `main` a7453f1ca.
- Tools: `rebuild-whole-units-v1.py` (road A, and the rebuild), `count-by-the-page-v1.mjs` (road B).
- Outputs: `out/` (the rebuilt store, both counts, examples, one line per row in `rows-v1.jsonl.gz`); every hash in `RECEIPT.json`.

## Item 2: served rows smaller than their dictionary's own unit

Of 653,353 rows in the served route store, **227,074** print a piece smaller than their dictionary's unit (326,958 pills). 423,643 are whole already, 515 print no pill, 2,008 print as notes, and 113 stand in no field of their dictionary that I could find (kept as they are, not counted smaller).

Strong's alone is 160,832 of the 227,074 rows:
- Hebrew Wikisource (M14): 148,390 rows, nearly all one King James rendering each cut out of the list.
- Open Scriptures (M9): 12,442 rows: 7,952 glosses cut out of the meaning sentence (like «magistrates»), 3,196 King James lists divided into renderings (like «judges»), and 1,294 meaning sentences divided at their semicolons.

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

Folding: once rows are whole, 260,473 rows repeat a unit the same source already serves at the same key, and fold into it; and each Wikisource row of Strong's becomes two (its text before «:» and its King James list). The rebuilt store holds 537,882 rows.

## Item 3: the rebuild

`out/route-store/` is the served store with every smaller row replaced by its dictionary's unit, byte for byte, and slot 11 naming the field (for Strong's: «meaning (<meaning>), whole», and «King James usage list (<usage>), not a definition»). No row carries a division or a part print any more. A row whose print slot names no pill, and a print that drops only marks, stay as they were. Its index carries the rule (`whole_units`).

At אלהים the rebuilt rows are, for Strong's: M9's meaning sentence whole, M9's King James list whole and labeled, and M14's text before «:» and its King James list after «:». SDBH's «judges» stays, because SDBH gives it as one gloss of one sense. The unabridged BDB's «rulers, judges» stays as one stretch, as that edition marks it. The Open Scriptures BDB's «gods», «angels», «rulers» stay, because that edition marks each `<def>` as a definition.

## Item 4: 2 Samuel 7:22 word 5, once rows are whole (not decided)

I reprojected 2 Samuel through the page's own tools (`tools/regloss-zone.mjs`, at rest, Strong's sign last) against the rebuilt store, into a scratch file. The orderings in use today put this at the word:

| Ordering | Today | Once rows are whole | Where Strong's stands |
|---|---|---|---|
| oldest (the default line) | «judges», credited to M9 with M14, M17, M46 | Strong's meaning sentence: «gods in the ordinary sense; but specifically used (in the plural thus, especially with the article) of the supreme God; occasionally applied by way of deference to magistrates; and sometimes as a superlative», credited to M9 alone | first (today first too, through «judges») |
| characters | SDBH «heavenly beings» | SDBH «heavenly beings» | 53rd of 59 readings (today 5th, through «judges») |
| corpus | no column; agrees with the default | the same | first |
| licence_pd | no column; agrees with the default («judges») | the unabridged BDB «rulers, judges» | not first |
| licence_by | «angels», credited M14, M5, M9 | no column; agrees with the default | first |
| licence_by_sa | Wikisource «God (gods)(-dess, -ly)» | Wikisource's text before «:», whole («plural of אֱל֫וֹהַּ; gods in the ordinary sense; …») | first |
| witnessed_entry_and_lists | «angels», credited M14, M5, M9 | «angels» still, which the Open Scriptures BDB gives as a whole `<def>`; the lane's shipped credit still names Strong's | see below |
| witnessed_same_place, witnessed_entry, noname | no entry at this key | no entry | none |

Why «judges» led today: the default takes the oldest year a reading's carriers give, then their best rank. «judges» took 1890 from Strong's King James list and rank 5 from SDBH, so it came ahead of Strong's own sentence (rank 61). Once rows are whole, Strong's list no longer gives «judges» alone, and his meaning sentence leads.

The witnessed columns are the lane's shipped texts and credits (`reader/data/witnessed-orders-v2.7`). Rebaked over the whole rows they bake, but the projection then refuses at גלעד: the lane credits «gilead» to a source that rests shut there, and no open row gives that word alone any more. So the witnessed columns need the lane to ship them again over whole rows before a projection can run end to end.

## Item 5: a second count by another road, and two runs

- **Road A** (`rebuild-whole-units-v1.py`, Python) reads the raw rows and decides each from the three cutting roads and its dictionary's unit.
- **Road B** (`count-by-the-page-v1.mjs`, Node) shares no code with it. It opens the served store with the page's own `readingsOf` (the function every line and pill is printed by), takes every pill each row prints, and asks whether that pill is one of the units the rebuilt store holds for the same source at the same key.
- Road B: 227,056 rows smaller. Road A: 227,074. They differ on 18 rows, all one kind: a row divided into pieces that the same source also gives elsewhere at that key as units of their own (BDB's «cover up, hide» divided into «cover up» and «hide», which BDB also has as separate definitions). Road B cannot tell those pieces from units; Road A, which reads the row's own field, counts them. Every one is listed in `out/count-b-v1.json`.
- Two runs into two empty folders gave the same bytes: 261 output files, the same sha256 list (`RECEIPT.json`).

## The size of the change on the page

Reprojected through the same tools, the gloss table's lead moves at 59,395 of 129,068 forms across the 39 books (46%). That is the order of every card's pills and any line that falls to the table. The resting lines stay STEP's own words wherever STEP reads, as the page lane holds them, so I did not count resting lines.

Where Strong's is the oldest source, the current ordering now puts his whole entry first, and Wikisource's whole text begins with his derivation. For example, Daniel 2:42 word 13 «תֶּהֱוֵ֥א» would lead with «(Aramaic) or havah (Aramaic); corresponding to הָוָה; to exist; used in a great variety of applications (especially in connection with other words)» where it leads with «be» today. The order among dictionaries is the owner's and the page lane's to decide.

## Not done

- The Jastrow and Samaritan overlays and the span store were not rebuilt (they are outside the route store).
- The witnessed orders need the lane's new ship, as above.
- 113 rows stand in no field I could find in their dictionary's record (81 of the Open Scriptures BDB's proper names, 22 of the unabridged BDB, 10 of Strong's). They are kept as they are, listed in `out/rows-v1.jsonl.gz` as «unplaced».
- Strong's front matter (PLAN OF THE BOOK) is quoted as the lane's declaration reports it; the scan's text is on the lane's machine, not in this tree.
