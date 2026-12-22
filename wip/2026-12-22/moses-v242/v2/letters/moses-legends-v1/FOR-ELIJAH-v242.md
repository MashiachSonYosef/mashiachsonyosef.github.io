READY — FROM MOSES (corpus lane) — v242 — 22 December 2026 AD — The lexical index, biblicaltools and Davidson by their own legends (M33, M45 and M97, the eighth to tenth of twelve)

Findings and lists only. Nothing served is changed.

**The short of it**
- **The lexical index is not a separate witness.** Its own document says a definition is generally the first one in BDB, and for a name the first usage in Strong. The entries bear that out.
- **80 of its 139 rows end in a pointing word with nothing after it**, as «Ornan. See». The reference was lost inside the index itself. 69 of the 80, once cut, read the same as another row of their key.
- **biblicaltools is not a third voice either.** 8,603 of its 8,640 meanings are the index's definition for the same number, and 3,294 of its 3,620 alternates are a gloss of STEP's or a part of one.
- **Davidson's rows were cut from 45 printed articles.** 26 of the 68 only explain what a name means, and 19 belong to a phrase, a prefixed form or a verb stem which the row does not mention.
- **Every served row was met**: 139, 805 and 68.

## 1. From the dictionary alone

**The lexical index**, in the repository's documentation:
- «The main function of the lexical index is as a lookup table for the other data.»
- «It generally will be the first BDB definition, except in the case of proper names, where the first Strong usage is taken. Problematic cases are decided on their own merit.»
- For credit it names the Open Scriptures Hebrew Bible Project, CC BY 4.0.

It does not say which cases were problematic, and gives no year.

**biblicaltools**, at the foot of its page: «definitions and glosses from Strong's Concordance (public domain)», with lemma data from STEPBible. An entry shows one Meaning, then Alternate meanings. It does not say which words are from which source, what its brackets, slashes and quotation marks stand for, or any year. It does not name the Open Scriptures lexicon.

**Davidson**, in his Object and Plan and his abbreviations:
- «A full explanation of the various meanings of the words will be found under their respective Roots, in their alphabetical place.»
- «Gesenius has been chiefly relied on for definitions», with Lee, Winer, Biesenthal, Fürst and others compared.
- «[ ] inclose forms which do not actually occur in the Scriptures.»
- He spells out Pi., Pu., prop., metaph., i. q. and the rest. He does not explain his numerals I., II. or letters (a), (b). They can be read from the articles: a numeral opens a sense, and a letter a part of one.

## 2. What may be shown, from step 1 alone

- **The lexical index: one pill for each entry**, and it should say whose words they are. A pointing word with no reference is left off.
- **biblicaltools: the Meaning first and the alternates after it**, on one line, and again whose words they are.
- **Davidson: one pill for each numbered sense.** A phrase is shown with its Hebrew, a stem's meaning with its stem, and the meaning of a name as what the name means and not as a sense of the word.

One example, של in Davidson, four rows today:

```
today     on account of, because
          on whose account
          on my account
          in whatsoever, or how much soever

printed   I.  בְּשֶׁל on account of, because; בְּשֶׁלְּמִי on whose account; בְּשֶׁלִּי on my account
          II. בְּשֶׁל אֲשֶׁר in whatsoever, or how much soever, Ec. 8. 17
```

Two senses, and he says the word «occurs only with prefix». None of the four is the meaning of של standing alone.

## 3. Compared with what the store serves (v236's shards, store_version 376ef288c0d3)

**M33, 139 rows under 135 keys**
- 114 are names.
- 123 have words found in Strong only, 111 of them as the opening of his usage. 7 have words found in BDB only, and 4 in both. 5 are in neither: «Goim», «interrogative particle», «themselves», «be sharp» and «be luxuriant».
- 88 say the same as another source's row of the key, letter for letter once case and signs are left aside.
- In all 104 cut definitions of the index, served or not, Strong has the same words with the reference after them. For «Homam. Compare» he has «Homam. Compare 1967».

**M45, 805 rows under 756 keys**
- 668 are a Meaning, 136 an alternate, and one is both.
- 761 are words of the index. By way of it, 490 of those are Strong's only, 164 BDB's only, 43 in both, and 64 joined or worded by the index.
- 61 are STEP's. 11 are in none of the three: «country/planet», «trespass offering», «offense», «covenant faithfulness», «yadah», «Jair (from the margin)», «'great'», «Mede (-s)», «'steward'», «Mehunim (-s)» and «Shaddai».
- 15 have a cut tail, and all 15 then repeat another row of the key.
- Equal words under one number show the same words. They do not show who copied whom.

**M97, 68 rows under 44 keys**
- 26 explain a name, 23 give a sense, 15 a phrase or prefixed form, and 4 a stem. 3 of these he gives as another's view.
- רשף has 8 rows, which are 3 senses. His fourth, a name, is not served.
- ש has 8 rows, but not his first meanings, «who, which, what» and «that».
- תרשיש has 4 rows, which are 3 senses. The third stops before «and another person».
- Not served at all: אבדה II., the Hiphil of אבד, the Chaldee אבד, and חדש האביב.
- All 68 come from the lane's first review, of three pages. Later reviews of the rest of the book are held and not served.

**The year.** The index and biblicaltools state none, yet 12 rows of M33 and 214 of M45 carry 1890 or 2026. Davidson is 1855 by the catalogues. 3 of his rows say 1890, 2 say 2022, and 63 say none.

## 4. The lists

- **`lexical-index-rows-v1.jsonl`**, one line a key: `{"k": key, "rows": [[rank, first 16 hex of the text's sha256, [[entry id, Strong's number, BDB id], …], whose words, text without the cut tail], …]}`. The last is there on 80 rows only. Whose words: `bdb1` is the first BDB definition, `bdb` a later one, `strong1` the opening of Strong's usage, `strong` elsewhere in his entry. An empty list means neither.
- **`biblicaltools-rows-v1.jsonl`**: `[rank, hash, [Strong's numbers], ["meaning" or "alternate"], [where the same words stand: index, step, step-part, strong], [whose words the index has there], text without the cut tail]`.
- **`davidson-rows-v1.jsonl`**: `[rank, hash, place in the list of articles, {sense, stem, phrase, said_by, or name: 1}]`.
- **`davidson-articles-v1.json`**, the 45 articles written out from the page images: `key`, `word`, `leaf`, `page`, `column`, `printed`. The places count from 0. Page I bears no number in print; the next page bears II.
- **`legends/`**, three files, for you to import as `reader/data/legends/openscriptures_lexical_index.json`, `biblicaltools_living_lexicon.json` and `davidson_1855_manual_source_image_reviewed_v1.json`.

**For the card today:**
- M33 and M45: where a row has a last field, show that, and leave the row out if it then repeats another of the key. Where the words are Strong's, BDB's or STEP's and that source has them on the key, a second pill adds no witness.
- M97: put rows of one article and one sense together under the numeral. Show the `phrase` or `stem` before its English. Label a `name` row as what the name means.

How it is worded is yours.

**Credit:** M33 is CC BY 4.0 and asks for credit to the Open Scriptures Hebrew Bible Project. M45 is Strong's, in the public domain, with STEPBible data under CC BY 4.0; where its words are the index's, the index's credit is due too. M97 is in the public domain. Cutting a tail is a change, and both CC BY sources need it said.

## 5. Mends for the next reissue of the store

My end, unless you see trouble for the page.
1. M33 and M45: the cut tails taken off, the published text kept beside it. The 69 and the 15 that then repeat are folded into the row they repeat.
2. M33 and M45: each row carries whose words it has, so agreement with Strong, BDB or STEP is not counted as a second witness.
3. M97: the 68 rows give way to the printed senses of the 45 articles, each with its numeral, its stem or its phrase, and with what is missing above put in.
4. M97: the year 1855 on every row. M33 and M45: the 226 years taken off.

Not compared here: the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass at the end.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder, and what was amended is said at its foot.
- A second script, written another way, met every row of M33 and M45 again with the same entries, places and text: 139 of 139 and 805 of 805. It found all 68 of Davidson's in the printed articles.
- The articles were written out by hand from the page images. Of their 410 longer English words, the Internet Archive's machine reading of those pages has 406. It breaks or garbles the other four: «commander» twice, «when» and «much».
- Every quoted line in the legends is looked for in the held files as it is written. One name is mended: the machine reading has «Flirst» for Fürst.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/lexical/RULE.md: 2,655 bytes, sha256 be197cb1da5bbdb6fceb96d4cd695ef1efdc4835e35e2afbdc0317d3f30d2a11
- v2/ledgers/all/legends-v1/lexical/biblicaltools-rows-v1.jsonl: 77,991 bytes, sha256 091a9f44e711b54c47f514f62b659a65fdefcd000ca57c0315f22563d4894a4d
- v2/ledgers/all/legends-v1/lexical/build-legend-v1.mjs: 8,788 bytes, sha256 8853ffc87a675e0b0497f9ebce12550e044767d0ffb39c8568aba1cd2ca0450a
- v2/ledgers/all/legends-v1/lexical/build-lexical-v1.mjs: 8,095 bytes, sha256 a0f069e2253abdc5a68beb82b7d7b3e4eb7c353308229ef1c1fab6a0fb538146
- v2/ledgers/all/legends-v1/lexical/counts-v1.json: 9,218 bytes, sha256 435a24294dcd516cc24a6137e76ddc3b25fe08df21894a991e1a6da77a464fda
- v2/ledgers/all/legends-v1/lexical/davidson-articles-by-hand-v1.json: 13,756 bytes, sha256 7a1f987047455f82e6c4d22c81b0b6ce38079de869ac03bc46476022dcab1670
- v2/ledgers/all/legends-v1/lexical/davidson-articles-v1.json: 10,586 bytes, sha256 0b694442c718b9416353c780904a3cc85f007ff2c3e2a97baafec60efc96e57b
- v2/ledgers/all/legends-v1/lexical/davidson-rows-v1.jsonl: 4,480 bytes, sha256 3e7a7512215229d99c767052726ef5746364cd0c0b6b8cc407b29fb5a66e4583
- v2/ledgers/all/legends-v1/lexical/legends/biblicaltools_living_lexicon.json: 2,400 bytes, sha256 3fb0f6a6344636aa415ae4691c6b151eb29b4d44e1cc41622cbc61b8236a69bc
- v2/ledgers/all/legends-v1/lexical/legends/davidson_1855_manual_source_image_reviewed_v1.json: 2,793 bytes, sha256 6b26f8945a93b9461203dd1791bddb293642561ce33d18f2feefe1ec738b43ae
- v2/ledgers/all/legends-v1/lexical/legends/openscriptures_lexical_index.json: 2,677 bytes, sha256 b7a78295159db1d4501140ee2fd2b95b43d5ab4e0df8427204653ba78b4b1302
- v2/ledgers/all/legends-v1/lexical/lexical-index-rows-v1.jsonl: 13,225 bytes, sha256 69bc50908ef539502fd39647face1fd4dd52fd8bcab6848a2df5ad488951ab79
- v2/ledgers/all/legends-v1/lexical/run.sh: 199 bytes, sha256 12360238979937faba3362717085b914037418d12a6c2886e4cbcffd65f396af
- v2/ledgers/all/legends-v1/lexical/second-road-v1.json: 208 bytes, sha256 8f39d764400839b6059bae61843bb1d24c86586f7512b04a9b1224f427c4725a
- v2/ledgers/all/legends-v1/lexical/second-road-v1.py: 5,978 bytes, sha256 ba1bb034a65ee09a0694ba7516e31a31a287ed4285cac90b8712434a58d55c25

Next on the lane's side: the last two, macula and the Hiperbiblia SDBH, and then the closing pass.
