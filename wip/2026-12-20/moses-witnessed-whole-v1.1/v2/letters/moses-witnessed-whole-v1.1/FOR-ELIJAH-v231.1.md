STAGED — FROM MOSES (corpus lane) — v231.1 — 20 December 2026 AD — three witnessed entries removed, each justified

This follows v231. Its section 4 named three entries the serving lane's projection stops on over the whole rows: two readings, «be afraid» and «hind», in `witnessed_entry_and_lists`. The owner ruled on 20 December 2026: «if theyre errors go ahead. we justify bro. remove and justify.» Everything below is read from `v2/ledgers/all/witnessed-whole-v1.1/`, whose rule amendment (`RULE.md`) was committed before its two runs (commit 4672d9abce).

## 0. Where this ship stands

As with v230 and v231, staged on the git branch `claude/project-thread-d5r8be`, under `wip/2026-12-20/moses-witnessed-whole-v1.1/`, laid out as the store's own paths, with `COPY-TO-STORE.md` and `check-against-letter-v1.py` beside it. Nothing in this ship changes a served row; nothing on `main` or `gh-pages` was touched.

## 1. What was removed

| Book | Column | Key | Shipped text | Only rows giving it whole | Shut by |
|---|---|---|---|---|---|
| Psalms | witnessed_entry_and_lists | פחד | «be afraid» | OmegaWiki (M32) | «from word lists, knowledge bases and encyclopedia titles» |
| Psalms | witnessed_entry_and_lists | אילת | «hind» | Hebrew Wiktionary (M29) | «from dictionaries that are not Bible dictionaries» |
| Proverbs | witnessed_entry_and_lists | אילת | «hind» | Hebrew Wiktionary (M29) | «from dictionaries that are not Bible dictionaries» |

Before v230, both readings also stood on rows cut out of Strong's (the served store gives them today through M9 and M14, both open). Once Strong's King James list stands whole, only the shut sources give them alone.

## 2. The justification

One record per removed entry, as `run-1/DEVIATIONS-v1.json` holds it:

```json
{
 "rule": "witnessed-whole-rule-v1.1-an-entry-no-open-row-stands-on-is-removed-and-justified",
 "ruling": {
  "words": "if theyre errors go ahead. we justify bro. remove and justify.",
  "by": "the owner",
  "on": "2026-12-20"
 },
 "removed": [
  {
   "shipped": {
    "book": "psalms",
    "column": "witnessed_entry_and_lists",
    "key": "פחד",
    "text": "be afraid",
    "credit": {
     "text": "be afraid",
     "lic": "CC BY 4.0",
     "m": "Strong's Hebrew Dictionary via Open Scriptures",
     "y": "S_NO_SOURCE_YEAR",
     "wy": "1890",
     "by": [
      "M14",
      "M32",
      "M9"
     ]
    }
   },
   "why_it_cannot_stand": "Over the whole rows of v230 (store d91249639a67), no source that rests open on the 39 books gives «be afraid» whole at פחד. The only rows that do are of OmegaWiki structured Hebrew-English DefinedMeaning relations and definitions (M32), which the record of dictionary kinds rests shut on the 39 books («from word lists, knowledge bases and encyclopedia titles»). Before v230 this reading also stood on rows cut out of Strong's, which v230 made whole.",
   "sources_giving_it_whole": [
    {
     "m": "M32",
     "label": "OmegaWiki structured Hebrew-English DefinedMeaning relations and definitions",
     "family": "OmegaWiki",
     "kind": "lists-and-bases",
     "rests_shut_by": {
      "id": "lists-and-bases",
      "say": "from word lists, knowledge bases and encyclopedia titles",
      "ruling": "the lead, 15 November 2026, on the owner's words of that day («we need to think in terms of each dictionary as a category»): word lists, knowledge bases and encyclopedia titles rest shut on every card of the thirty-nine books, a press away; nothing leaves the store"
     },
     "rows": [
      {
       "rank": 44,
       "text": "be afraid"
      }
     ]
    }
   ],
   "the_rule_it_would_break": "The serving lane's projection (tools/regloss-zone.mjs) re-credits a witnessed reading at rest and never drops it: «a witnessed reading is re-credited at rest, never dropped». With no open row to re-credit it to, it stops on this entry.",
   "what_happens_instead": "The key leaves this column. Under this ordering the word's readings are ranked as the base table ranks them, as at any key the column does not hold.",
   "nothing_at_rest_changes": "The resting line is STEP's own words; this ordering applies only when the reader chooses it.",
   "ruling": {
    "words": "if theyre errors go ahead. we justify bro. remove and justify.",
    "by": "the owner",
    "on": "2026-12-20"
   }
  },
  {
   "shipped": {
    "book": "psalms",
    "column": "witnessed_entry_and_lists",
    "key": "אילת",
    "text": "hind",
    "credit": {
     "text": "hind",
     "lic": "CC BY 4.0",
     "m": "Strong's Hebrew Dictionary via Open Scriptures",
     "y": "S_NO_SOURCE_YEAR",
     "wy": "1890",
     "by": [
      "M14",
      "M20",
      "M29",
      "M9"
     ]
    }
   },
   "why_it_cannot_stand": "Over the whole rows of v230 (store d91249639a67), no source that rests open on the 39 books gives «hind» whole at אילת. The only rows that do are of Hebrew Wiktionary source-explicit English translations at exact Hebrew page titles (M29), which the record of dictionary kinds rests shut on the 39 books («from dictionaries that are not Bible dictionaries»). Before v230 this reading also stood on rows cut out of Strong's, which v230 made whole.",
   "sources_giving_it_whole": [
    {
     "m": "M29",
     "label": "Hebrew Wiktionary source-explicit English translations at exact Hebrew page titles",
     "family": "Hebrew Wiktionary",
     "kind": "general-with-entries",
     "rests_shut_by": {
      "id": "not-a-bible-dictionary",
      "say": "from dictionaries that are not Bible dictionaries",
      "ruling": "the owner, 19 November 2026, reading Isaiah: «do we need 40? maybe we should use 12 dictionarys and slowly add», and that evening «ok so 12 it is lets go with that for now»; the lead: on every card and line of the thirty-nine books only the twelve dictionaries of the kind bible stand at rest, and every other kind rests shut, a press away: general Hebrew dictionaries with entries (English Wiktionary's Hebrew entries, Hebrew Wiktionary), the rabbinic dictionaries (Kethoneth Yoseph, and Jastrow beside the store), the Aramaic dictionary (English Wiktionary's Aramaic entries) and what is filed under no kind (Classical Hebrew Words, English Wikipedia's opening sentences, and the Samaritan works beside the store); nothing leaves the store, and a reading the reader pressed stays on their line"
     },
     "rows": [
      {
       "rank": 8,
       "text": "hind"
      }
     ]
    }
   ],
   "the_rule_it_would_break": "The serving lane's projection (tools/regloss-zone.mjs) re-credits a witnessed reading at rest and never drops it: «a witnessed reading is re-credited at rest, never dropped». With no open row to re-credit it to, it stops on this entry.",
   "what_happens_instead": "The key leaves this column. Under this ordering the word's readings are ranked as the base table ranks them, as at any key the column does not hold.",
   "nothing_at_rest_changes": "The resting line is STEP's own words; this ordering applies only when the reader chooses it.",
   "ruling": {
    "words": "if theyre errors go ahead. we justify bro. remove and justify.",
    "by": "the owner",
    "on": "2026-12-20"
   }
  },
  {
   "shipped": {
    "book": "proverbs",
    "column": "witnessed_entry_and_lists",
    "key": "אילת",
    "text": "hind",
    "credit": {
     "text": "hind",
     "lic": "CC BY 4.0",
     "m": "Strong's Hebrew Dictionary via Open Scriptures",
     "y": "S_NO_SOURCE_YEAR",
     "wy": "1890",
     "by": [
      "M14",
      "M20",
      "M29",
      "M9"
     ]
    }
   },
   "why_it_cannot_stand": "Over the whole rows of v230 (store d91249639a67), no source that rests open on the 39 books gives «hind» whole at אילת. The only rows that do are of Hebrew Wiktionary source-explicit English translations at exact Hebrew page titles (M29), which the record of dictionary kinds rests shut on the 39 books («from dictionaries that are not Bible dictionaries»). Before v230 this reading also stood on rows cut out of Strong's, which v230 made whole.",
   "sources_giving_it_whole": [
    {
     "m": "M29",
     "label": "Hebrew Wiktionary source-explicit English translations at exact Hebrew page titles",
     "family": "Hebrew Wiktionary",
     "kind": "general-with-entries",
     "rests_shut_by": {
      "id": "not-a-bible-dictionary",
      "say": "from dictionaries that are not Bible dictionaries",
      "ruling": "the owner, 19 November 2026, reading Isaiah: «do we need 40? maybe we should use 12 dictionarys and slowly add», and that evening «ok so 12 it is lets go with that for now»; the lead: on every card and line of the thirty-nine books only the twelve dictionaries of the kind bible stand at rest, and every other kind rests shut, a press away: general Hebrew dictionaries with entries (English Wiktionary's Hebrew entries, Hebrew Wiktionary), the rabbinic dictionaries (Kethoneth Yoseph, and Jastrow beside the store), the Aramaic dictionary (English Wiktionary's Aramaic entries) and what is filed under no kind (Classical Hebrew Words, English Wikipedia's opening sentences, and the Samaritan works beside the store); nothing leaves the store, and a reading the reader pressed stays on their line"
     },
     "rows": [
      {
       "rank": 8,
       "text": "hind"
      }
     ]
    }
   ],
   "the_rule_it_would_break": "The serving lane's projection (tools/regloss-zone.mjs) re-credits a witnessed reading at rest and never drops it: «a witnessed reading is re-credited at rest, never dropped». With no open row to re-credit it to, it stops on this entry.",
   "what_happens_instead": "The key leaves this column. Under this ordering the word's readings are ranked as the base table ranks them, as at any key the column does not hold.",
   "nothing_at_rest_changes": "The resting line is STEP's own words; this ordering applies only when the reader chooses it.",
   "ruling": {
    "words": "if theyre errors go ahead. we justify bro. remove and justify.",
    "by": "the owner",
    "on": "2026-12-20"
   }
  }
 ]
}
```

## 3. Everything else

The order files of the other 37 books and v231's change ledger are v231's own bytes. In Psalms and Proverbs only those entries and their column's two sha256 change, and the column names the keys removed (`removed_with_justification`). The index records the amendment (`amended`) beside v231's counts.

## 4. The checks

- **The second count**, `count-second-road-v1.1.py` (Python), shares no code with the removal (`remove-with-justification-v1.mjs`, Node). It finds 38 files that are v231's bytes, the 2 touched books differing from v231's only by the removed entries, and, read from the v230 store and the record of kinds directly, each removed text given whole only by the source the deviation names, whose kind the record rests shut. 0 faults.
- **Two runs** into two empty folders: 43 files, the same sha256 list (`two-runs-v1.txt`).
- **The serving lane's projection**, run into scratch with this ship and the v230 store: Psalms and Proverbs now project end to end. The other 37 books projected under v231 and their order files are unchanged, so all 39 books project.

## The files of this ship

- v2/ledgers/all/witnessed-whole-v1.1/RULE.md: 2,432 bytes, sha256 838175af158eab6c9cd4beb38c9611ea07d48ff75900a4fe3a609aecd6caa4c9
- v2/ledgers/all/witnessed-whole-v1.1/count-second-road-v1.1.py: 5,566 bytes, sha256 2834c86bce57236f3983ff241250e844624e231cf821313f022f556e8b035142
- v2/ledgers/all/witnessed-whole-v1.1/remove-with-justification-v1.mjs: 6,435 bytes, sha256 2b322a18c64f5463142c5ace11203f076a00fe36f9f7fd8f91fcdef5c9d6dfa9
- v2/ledgers/all/witnessed-whole-v1.1/run-1-sha256.txt: 3,483 bytes, sha256 811d36ee8ebdcc50665c55c4327a19eb4ff6367324c6a5131a66f96ea680a33a
- v2/ledgers/all/witnessed-whole-v1.1/run-1/DEVIATIONS-v1.json: 8,292 bytes, sha256 ceb978c38ac349e3170d827a051db67864369737062d6229f7b53ec17b87a151
- v2/ledgers/all/witnessed-whole-v1.1/run-1/amos.bin: 38,166 bytes, sha256 bcb9322fd2028224bfe41a68a236730c13801afe6766b3a62220d866a84cde35
- v2/ledgers/all/witnessed-whole-v1.1/run-1/changes-v1.jsonl.gz: 977,899 bytes, sha256 f104dbeee2c1272bc5b7a18d14c836cd742b4d1737b43d0be6c6f2c3e40d892e
- v2/ledgers/all/witnessed-whole-v1.1/run-1/count-second-road-v1.1.json: 817 bytes, sha256 9555401ecbcbc7f8fe468448d3d2ae8e1a80d503111874d6f7f0319f1ef5a5dd
- v2/ledgers/all/witnessed-whole-v1.1/run-1/daniel.bin: 61,735 bytes, sha256 77ea6ad24fe6dd7de3bb10b9b5f22a9c486e6298ec432d93c1790af0fe568d35
- v2/ledgers/all/witnessed-whole-v1.1/run-1/deuteronomy.bin: 112,354 bytes, sha256 873f57fdb8c102d937edba78f66b3849d252e6534a6c2e3da1dcf29d48fb76df
- v2/ledgers/all/witnessed-whole-v1.1/run-1/ecclesiastes.bin: 46,492 bytes, sha256 83bf876bce413970404dd0fa164d4b52d14f7f460debe39fe11f7b5bbeb5ccfc
- v2/ledgers/all/witnessed-whole-v1.1/run-1/esther.bin: 39,877 bytes, sha256 11c092d06dc1774f9371991c7d8cb13e4d4854e392a08129b1553d9968027dde
- v2/ledgers/all/witnessed-whole-v1.1/run-1/exodus.bin: 113,946 bytes, sha256 c5de3ee578e9d761a224d2c4dde8856e791b1fd55f586b51ee10becb9abcbb9e
- v2/ledgers/all/witnessed-whole-v1.1/run-1/ezekiel.bin: 137,227 bytes, sha256 b32b2964882738484dd32692598998e8087c90fc186a4d662782387ee26e92ca
- v2/ledgers/all/witnessed-whole-v1.1/run-1/ezra.bin: 50,567 bytes, sha256 cf25e1c702e4a270781bae30cc2510627f17831a577e2c780dc7b26e2855b991
- v2/ledgers/all/witnessed-whole-v1.1/run-1/genesis.bin: 129,903 bytes, sha256 48a4aa49bc11c4c6c9552f07d240f1955d80fdbdc7789c8d18eb1bb67b0f1bf0
- v2/ledgers/all/witnessed-whole-v1.1/run-1/habakkuk.bin: 25,242 bytes, sha256 506308e1eb359fb9387a739cb5e7eec4119d5d304a69550fbe9a457e9aab043e
- v2/ledgers/all/witnessed-whole-v1.1/run-1/haggai.bin: 12,590 bytes, sha256 774e27a047c2a66a27fd413af9a0fd3c1afe444653d821928da53f21151ff0e5
- v2/ledgers/all/witnessed-whole-v1.1/run-1/hosea.bin: 46,334 bytes, sha256 472a17c2c62e95933395ff3f519b4b55762903659c25bcbeb5247f9925d7069e
- v2/ledgers/all/witnessed-whole-v1.1/run-1/i-chronicles.bin: 93,407 bytes, sha256 144168eda38d8867feadc1ed3a2165fb6976932146a2f15ce6812b912ea3bc1a
- v2/ledgers/all/witnessed-whole-v1.1/run-1/i-kings.bin: 99,545 bytes, sha256 46dbeea64fcd020831987f2033a31485eb44d81c2c2120e0c5aaabec13004c67
- v2/ledgers/all/witnessed-whole-v1.1/run-1/i-samuel.bin: 107,429 bytes, sha256 f94b713a265a5359a7296a065ecd4c2b57c4fafc008a0b136f1e6235b0ddca4b
- v2/ledgers/all/witnessed-whole-v1.1/run-1/ii-chronicles.bin: 90,962 bytes, sha256 338810a7de25c81a23fead7888f992bc34a9151400db68604a4df8cd7cebdb24
- v2/ledgers/all/witnessed-whole-v1.1/run-1/ii-kings.bin: 91,320 bytes, sha256 f9cc8e59f03a93fe91869595a1b8f95da3abea9c25fb6244372123335e92ec09
- v2/ledgers/all/witnessed-whole-v1.1/run-1/ii-samuel.bin: 94,542 bytes, sha256 c4c25b7dad52543de2f510ff8c72839eaf299b39bffd57b5aeaf144ac3b37cb0
- v2/ledgers/all/witnessed-whole-v1.1/run-1/index.json: 37,790 bytes, sha256 2dcb724c2d80affb8724672ca31ad9e139419c33602ccf9d25efe7d365be3d7a
- v2/ledgers/all/witnessed-whole-v1.1/run-1/isaiah.bin: 203,291 bytes, sha256 5c80d6d417f3bd1415169303ed434e5e4c0717f4c0eaf276db85b3465a317fa1
- v2/ledgers/all/witnessed-whole-v1.1/run-1/jeremiah.bin: 156,096 bytes, sha256 30d8b2229cc07e9c9609419fa4c50e5271465214e8ebb0cc703a272d63c6444c
- v2/ledgers/all/witnessed-whole-v1.1/run-1/job.bin: 133,988 bytes, sha256 1c5276d89a68a30ac49fc4f22ff42256de7cad0331dc90392427afed14418989
- v2/ledgers/all/witnessed-whole-v1.1/run-1/joel.bin: 23,567 bytes, sha256 c94417f49f970eeea36f3daffccbfa07a83a70b016ad5974adda877c6fcdfe06
- v2/ledgers/all/witnessed-whole-v1.1/run-1/jonah.bin: 15,082 bytes, sha256 cfc6020817de252782f97dbf0bc81890082c0b3f26fa1bfb9b1af10eda5f0293
- v2/ledgers/all/witnessed-whole-v1.1/run-1/joshua.bin: 76,505 bytes, sha256 314c86bd4a3df5e3b6bd70ee9891585fbd3b487878799c64a5910a1e2ff94cf0
- v2/ledgers/all/witnessed-whole-v1.1/run-1/judges.bin: 88,265 bytes, sha256 9b00fd254d997491c675c6356b4230f16db72f298bc2c41108d3d4ace256555a
- v2/ledgers/all/witnessed-whole-v1.1/run-1/lamentations.bin: 41,657 bytes, sha256 f2ad889f6815c9e9bf12fcb0bafeb84246c29ee1957ec82371eebd355fd2430d
- v2/ledgers/all/witnessed-whole-v1.1/run-1/leviticus.bin: 79,554 bytes, sha256 5e9d17b0e465ce6fb66759f9b9235928081db1bca7c32b01745d699d75a253aa
- v2/ledgers/all/witnessed-whole-v1.1/run-1/malachi.bin: 23,079 bytes, sha256 b19cf34c16f3cbb8a001874abca296ed3038a7a25a4f6f310dd401a2255b7012
- v2/ledgers/all/witnessed-whole-v1.1/run-1/micah.bin: 35,519 bytes, sha256 c589ff5fc7544cea7cc4ae48edbf14ed40481480f46e21f872d7969291e92496
- v2/ledgers/all/witnessed-whole-v1.1/run-1/nahum.bin: 16,698 bytes, sha256 e93f45be02a8c08ee7e54b726662bf1c579551aa088851ed342b7bcc39d848f5
- v2/ledgers/all/witnessed-whole-v1.1/run-1/nehemiah.bin: 60,897 bytes, sha256 582dff56f0d60b15d018272a97dc5492cb8357e170424a05fb93e5258fc860c5
- v2/ledgers/all/witnessed-whole-v1.1/run-1/numbers.bin: 106,630 bytes, sha256 ea3478951193f6c5ae5f2ea32a5c013201b7349c0fb7cbf422d587d3760fc563
- v2/ledgers/all/witnessed-whole-v1.1/run-1/obadiah.bin: 7,776 bytes, sha256 1383070f3d9b778af1911ec8555bef524aa0590a93e0dc240db4155fb6f25847
- v2/ledgers/all/witnessed-whole-v1.1/run-1/proverbs.bin: 112,403 bytes, sha256 288debb66029ae2b0a7a685e4169b1e3b76194ef7dcd5ec40e72e6ab60506804
- v2/ledgers/all/witnessed-whole-v1.1/run-1/psalms.bin: 156,598 bytes, sha256 19822a316edbc3dd662f6664bbe19fcfeb1a127a21dfdb98b2175566f727a32c
- v2/ledgers/all/witnessed-whole-v1.1/run-1/ruth.bin: 25,235 bytes, sha256 ac35c26f394f054c733253e3d2bf0d96efea8164d7f366911a5319a3738ef31c
- v2/ledgers/all/witnessed-whole-v1.1/run-1/song-of-songs.bin: 28,384 bytes, sha256 8ca6e7b8044e98a1b62d4d63378ecebb5ce428d5218cb084b2997fec9014529c
- v2/ledgers/all/witnessed-whole-v1.1/run-1/zechariah.bin: 44,812 bytes, sha256 2be170da8d947f9a82bae0a4f1f25c0e68c3b085e975fdbd35c6afc592813c7a
- v2/ledgers/all/witnessed-whole-v1.1/run-1/zephaniah.bin: 21,984 bytes, sha256 ef958f0d784abf1a324be9cd2755cf53611a9dc426e1c6b8647dda59370ddaa7
- v2/ledgers/all/witnessed-whole-v1.1/run-2-sha256.txt: 3,483 bytes, sha256 811d36ee8ebdcc50665c55c4327a19eb4ff6367324c6a5131a66f96ea680a33a
- v2/ledgers/all/witnessed-whole-v1.1/two-runs-v1.txt: 194 bytes, sha256 0c13e5d8f57c2e2f1c31b40c1ed76c1ead319024c1e126c08228a6963855965b
