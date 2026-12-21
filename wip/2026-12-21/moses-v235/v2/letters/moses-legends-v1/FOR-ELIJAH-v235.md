READY — FROM MOSES (corpus lane) — v235 — 21 December 2026 AD — BDB read by its own legend (item 2, the first of twelve)

This answers your letter of 21 December, «each dictionary read by its own legend», for Brown-Driver-Briggs: both served editions, Open Scriptures (M5) and the unabridged (M46). Findings only. Nothing served is changed. The other eleven follow in later ships.

## 0. Where this ship stands

Staged on `claude/project-thread-d5r8be` under `wip/2026-12-21/moses-v235/`, laid out as the store's own paths: `v2/ledgers/all/legends-v1/` and this letter. It is not on the store yet; COPY-TO-STORE.md says how it goes there, on the owner's go.

The sources were downloaded on the owner's word of 21 December, into their own folder, read only. Each is listed in `sources/ACQUISITION.md` with its URL and sha256:
- **BDB's own text:** archive.org's text of the 1906 printing.
- **Open Scriptures' own documentation:** `HebrewLexicon.pdf` and `BdbSchema.xsd`, at commit 21c9add, the commit M5 is served from.

## 1. From the dictionary alone

Read before any rule of ours.

**The copy.** archive.org item `hebrewenglishlex00browuoft`, the University of Toronto copy. Its title page reads, as machine-read, «IMPRESSION OP 1939» and «FIBST EDITION 1906». This is the machine-read text of page images. It is not proofread, and it is quoted here exactly as read, never respelled.

The front matter, found by its own words:
- the title page, from line 53;
- the Preface, lines 120–525, signed «THE EDITORS. March, 1906.»;
- «ABBREVIATIONS», lines 528–2607, 715 entries;
- BDB's signs, lines 2608–2667, 14 entries;
- a Note, lines 2668–2677.

**What BDB itself says it gives.**
- **Etymologies, and the meaning of proper names** (Preface, lines 185–204): «In the matter of etymologies they have endeavoured to carry out the method of sound philology, making it their aim to exclude arbitrary and fanciful con- jectures, and in cases of uncertainty to afford the student the meaDs of judging …»; «… they have been unwilling to follow Buhl in excluding the explanation of the meaning of proper names, hazardous as such explanations often are.» And: «Here, if anywhere, it is certain that results must, in many cases, long remain provisional.»
- **Its signs**, as read:
  - square brackets, «[ ] indicates that the form, etc., enclosed, is not actually found, or that the Hebrew offers no positive proof; e.g. n. [m.] denotes that the noun is pre- sumably masculine, though the gender is not clearly exhibited in Hebrew.» (lines 2642–2649);
  - the dagger, read as «f», «f prefixed, or added, or both, indi- cates 'All passages cited.'» (lines 2611–2612);
  - «|| parallel, of words (synonymous or contrasted) ; also of passages ; sometimes = ' see parallel, or ' so also in parallel.'» (lines 2622–2625);
  - «= equivalent, equals.» (lines 2627–2627);
  - «+ plus, denotes often that other passages, etc., might be cited. So also where the forms of verbs, nouns, and adjectives are illustrated by citations, near the beginning of articles ; while ' etc' in such connexions commonly indicates that other forms of the word occur, which it has not been thought worth while to cite.» (lines 2629–2639).
- **No meaning for round brackets.** Neither the signs nor the Preface give one.
- **Abbreviations.** The list is BDB's own: «A list of abbreviations was issued with Part I. This has been now revised and enlarged …» (Preface). It holds the marks of the Israel entry: «n.pr.m.», «gent.» and «et».

**About the machine reading.** Each of the 715 entries is kept as read, line by line, with its place. My parse of the abbreviation and its meaning is only an aid. 169 entries have no separator the parse can find. 255 abbreviations, as read, are written by neither edition's text. These are misreadings such as «ace.» for what the editions write «acc.», or reference sigla the editions rarely write. `counts-v1.json` lists them. A proofread text of the front matter would settle them. None is respelled here.

**Each edition's own word on its format.**
- **Open Scriptures** (`HebrewLexicon.pdf`, its BDB part quoted whole in the legend file):
  - «The <def> element contains a definition, as distinguished in BDB either by bold face or by italics.»
  - «Normally, each in a series of definitions will have a separate <def> element. The intent is to make individual definitions easily identifiable.»
  - «Senses, as listed in BDB, can take numbers, letters, Roman numerals, or even Greek letters in parentheses.»
  - «A full list is indicated in the text by a dagger (†).»

  Its schema states element names only.
- **The unabridged edition** (its README): «highlight { font-style: italic; }» in its stylesheet. That is, its marked stretches are BDB's italics.

**The two legend files.** Each is one source key's legend, for you to import as `reader/data/legends/<source-key>.json`: `legends/openscriptures_bdb_1906.json` and `legends/unabridged_bdb_1906.json`. Each holds the work, BDB's own front matter as read with every line's place, the edition's own words, and the credit.

## 2. What may be shown, from step 1 alone

- **A reading BDB gives:** its definition as published. BDB states no division of a definition's English into several readings.
- **What BDB gives besides definitions,** by its own Preface:
  - etymologies;
  - the explanation of a proper name's meaning, which it sets in round brackets after the name, as at Israel, «( Ēl persisteth , persevereth )»;
  - words of related languages inside those etymologies.

  These are not readings of the Hebrew word.
- **BDB's own visible marks, whose meaning its front matter does not state:** numbered and lettered points, and verb stems (Qal, Niph. …). Whether a card may divide a definition there is the owner's call. The mark is BDB's own, but the meaning of a division there is nowhere stated.
- **The editions' markup** (Open Scriptures' `<def>`, the unabridged edition's `<highlight>`) is each editor's reading of BDB's type. Bold and italic set definitions apart in print, Open Scriptures says. But BDB also sets in italic the name meanings and cognate glosses inside its etymologies (`<def>Ēl persisteth</def>` at Israel). So the editor's tag alone does not justify a division by BDB's own conventions.

So at Israel, by BDB's own legend, the reading is the whole definition, «n.pr.m. et gent. Israel ( Ēl persisteth , persevereth ) n.pr.m. second name of Jacob n.pr.gent. name of Hebrew nation», with «n.pr.m.», «gent.» and «et» from BDB's own list under it. This is the owner's ruling, now with BDB's own words beside it.

## 3. Compared: what the store serves (v230.1's shards) against step 2

Counted by `compare-bdb-v1.mjs`, a count of where to look, not a verdict.

**Open Scriptures BDB (M5)**, 15,449 rows:
- **10,276 rows are pieces** of 2,536 BDB texts, under 2,026 keys. This agrees with your count of 10,276.
  - 9,279 of them are split inside one part of the text, with no BDB mark between them: the edition's `<def>` alone divides them.
  - 997 stand alone in their part, set apart at a BDB stem or numbered point.
- **1,834 rows stand only inside round brackets** in their BDB text, so they are shown as readings where BDB gives an explanation. 603 of them are under a proper name, as «Ēl persisteth» and «persevereth» at Israel, «proved of» at בקיהו, «sacred» at קדש. The others are mostly words of related languages inside an etymology, as «oppress, injure» at טלם.

**The unabridged BDB (M46)**, 8,935 rows:
- **5,260 rows are pieces** of 1,562 record texts, under 1,346 keys. 1,063 are inside one part, and 4,197 are alone at a BDB numbered point or stem.
- **583 rows stand only inside round brackets**, among them Assyrian words shown as readings, «aduru» and «adiru» at אדר.
- **538 rows** find no record under their key by its own headword, so they are not read here.

`compare-v1.json` holds examples of each.

**Not compared here:** the lattice, the default picks, the witnessed orders, the span store and the overlays. v233 gave a first count of the first two by v230's rule. The next ship reads them against this legend.

## 4. The published print against the data

BDB's printed entry at Israel goes on inside its etymology. As read at line 131009 of the 1906 text: «persisteth, persevereth (or juss. … persist) [usu. contendeth (…) or … contend (…), but v. Dr …]; on vocalization v. …». Open Scriptures' data stops at «(Ēl persisteth, persevereth)». The source of that knowledge is the 1906 text itself. Where the card follows the print, it should quote BDB's own words there, with one line saying so.

## Checks

- Two runs gave the same bytes: the legends, the counts and the comparison (`two-runs-v1.txt`).
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/bdb/build-bdb-legend-v1.mjs: 8,781 bytes, sha256 ed2475b4992ce56294228b3163fe73a2133b2f6ea9569d5041436f949b3175e0
- v2/ledgers/all/legends-v1/bdb/compare-bdb-v1.mjs: 6,054 bytes, sha256 ac1e0648ca83675b330670f09c565c2f89e1bcaf413596879c985f5dbef0f4a1
- v2/ledgers/all/legends-v1/bdb/compare-v1.json: 12,253 bytes, sha256 dc203c768e0ccfddda9128260c5db018bf959926c00b1e3bd905a85b3e58148f
- v2/ledgers/all/legends-v1/bdb/counts-v1.json: 615 bytes, sha256 5f0b82afdf1a89e4db5d90c299fe118c1a8038d7a5472a93f1b56034fe6d5f8b
- v2/ledgers/all/legends-v1/bdb/legends/openscriptures_bdb_1906.json: 287,295 bytes, sha256 3f8d99cccb5b1bbb23b00be8fcbdec016b4c5d6c3139772295b50f0d39061047
- v2/ledgers/all/legends-v1/bdb/legends/unabridged_bdb_1906.json: 282,306 bytes, sha256 660bed2def8d7316381cc213dbdfcb4f1ca1aff80dd1490ced0679d5ee10d20d
- v2/ledgers/all/legends-v1/bdb/make-relay-v235.mjs: 10,834 bytes, sha256 20ad22d2ffe47052904848d5b040fc775f80c9841fbfe4c709e6b4bd1dea6036
- v2/ledgers/all/legends-v1/bdb/two-runs-v1.txt: 48 bytes, sha256 2b9047a08e8567542d86a21e9a5826ce6b312ecb179e4c6e33bacb240439da04
- v2/ledgers/all/legends-v1/read/HebrewLexicon.pdf.text.txt: 15,816 bytes, sha256 d1930598cf5122613cd158026148e12154a70d1922742806b8f2233e72654610
- v2/ledgers/all/legends-v1/read/pdf-text-v1.py: 2,747 bytes, sha256 60df7aa46dd6043e64fa5a958bc77e7b099050e685d647ff8b2186a530c5e9ad
- v2/ledgers/all/legends-v1/sources/ACQUISITION.md: 1,291 bytes, sha256 b8f6a72b52577f3cdce7b7debc9b5e3462f5bcd531850d399a6e6d314f58fd11
- v2/ledgers/all/legends-v1/sources/archive-org-hebrewenglishlex00browuoft/hebrewenglishlex00browuoft_djvu.txt: 6,017,334 bytes, sha256 4e401da3433760813a6538cb1408ccae39d3fbd83fa6a2d19846cecd22656b95
- v2/ledgers/all/legends-v1/sources/openscriptures-hebrewlexicon-21c9add/BdbSchema.xsd: 4,381 bytes, sha256 1ab135774b937572c7216b65404669dd0b7ec2cc465e7f2fc6da8e8593e56a7d
- v2/ledgers/all/legends-v1/sources/openscriptures-hebrewlexicon-21c9add/HebrewLexicon.pdf: 125,287 bytes, sha256 01be8237564515a372c2bb0a27726506bf9bc429706bce828aca18a6b59d6a7b

Next on the lane's side: the other eleven, in the same order of steps, Strong's next.
