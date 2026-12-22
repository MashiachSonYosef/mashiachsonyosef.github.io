READY — FROM MOSES (corpus lane) — v240 — 22 December 2026 AD — The unfoldingWord lexicon read by its own legend (M7, the fourth of twelve)

Findings and lists only. Nothing served is changed.

**The short of it**
- unfoldingWord's own division is the **numbered Sense**. One sense is one pill, with its glosses on one line.
- The several pills come from cutting each Glosses line at its semicolons. None of unfoldingWord's documents says a semicolon divides anything.
- **The words are BDB's.** 7,085 of its 7,088 entries hold the words of the BDB entry they name, word for word. The copy we hold shows no sign that the planned revision had begun. So M7 beside BDB is one witness, not two.
- **279 of the 296 served rows come from a BDB entry that opens with another word than the card's.** Some are the same word in another form, some a related word, and some a different word.
- `uhal-row-senses-v1` says which sense each served row belongs to, so the card can show one pill a sense now.

## 1. From the dictionary alone

**The README** says what a sense may hold:
- «Glosses (English translation equivalents in one or a few words)»
- «Definitions (explanation of what the word or phrases can mean)»
- «Examples (examples of verses where this meaning is found in the OT or extra-biblical Hebrew or Aramaic sources)»

And where the words come from: «The starting point for the lexicon will be The Brown-Driver-Briggs Hebrew and English Lexicon (BDB), specifically the [Open Scriptures Hebrew Lexicon]». Updating those glosses is «the first major stage of the revision process», still to come.

**The entry files** say how far that went:
- All 7,088 are marked `NeedsEdits`, and the line for the lexica used in editing is empty in every one.
- Definition and Explanation are empty in all 12,437 senses.
- 9,143 senses have a Glosses line. 1,745 entries have no gloss at all.
- 7,085 entries name a BDB entry. H215, H216 and H3974, the words for light, name none and are unfoldingWord's own.

**What it does not state:** what a semicolon divides, or what the sense numbers stand for. Both can be read from the entries once they are laid beside BDB:
- **A semicolon** stands where one `<def>` of the Open Scriptures file ends and the next begins. That mark is the edition's, as v235 found, and not a division of BDB's.
- **The sense numbers** count BDB's senses in the order they open, inner ones included. 775 senses gather inner ones and repeat their words, and 745 of those have no words of their own. BDB's own numbers, letters and stems, such as Qal and Hiphil, were left out.

## 2. What may be shown, from step 1 alone

- **One pill for each sense**, its glosses on one line as published.
- **A sense that only gathers others is a heading, not a pill.** Its words are the inner senses' words over again.
- **BDB named as where the words come from**, since the entries themselves name it.

One example, חֶסֶד:

```
1.0  kindness; kindness; mercy; affection; love to God; piety; lovely appearance    gathers 2.0 to 5.0
2.0  kindness                               BDB I. 1
3.0  kindness; mercy                        BDB I. 2
4.0  affection; love to God; piety          BDB I. 3
5.0  lovely appearance                      BDB I. 4
6.0  kindness; lovingkindness               BDB II
```

Five readings and one heading. BDB opens that entry with «goodness, kindness» before its senses, and unfoldingWord leaves those two out. It leaves out 2,495 such words in 1,284 entries.

## 3. Compared with what the store serves (v236's shards, store_version 376ef288c0d3)

296 M7 rows under 78 keys. Each is one item of a Glosses line, and all 296 were found in their entry.

- **More rows than senses:** the 296 rows belong to 202 senses. At 39 keys, 234 rows stand for 138 senses.
- **283 rows are BDB's words.** The other 13 are from the entries on light.
- **279 rows come from a BDB entry that opens with another word**, by letters:
  - the same word in another form, as נִיס from נוּס
  - a related word, as the noun מָבוֹן, H4000, whose 24 rows are all the verb בִּין
  - a different word, as חֶסֶד the man's name, H2618, which reads «son of mercy», BDB's words for בֶּן־חֶסֶד, or מָדוֹן, H4067, with the words of מַד
- **Why it is mostly these:** no served M7 row shares its words with another source at its key. Of the 12,584 different glosses in the entries, 296 are M7 rows, 2,455 stand only under another source, and 9,833 stand nowhere under the key.
- **The year is missing.** 295 rows say `S_NO_SOURCE_YEAR` and one, «set on fire» at צות, says 2026. BDB's own rows say 1906.

## 4. The lists

- **`uhal-row-senses-v1.jsonl`**, one line a key: `{"k": key, "rows": [[rank, first 16 hex of the text's sha256, entry, [senses that hold it], [gathering senses that repeat it]], …]}`. 16 rows are held by more than one sense, because those senses have the same word.
- **`uhal-senses-v1.jsonl.gz`**, one line an entry: `n`, `word`, `bdb` (the BDB entry's id), `bdb_word` (the word that entry opens with), `another_word` where the two differ by their letters, `left_out`, `senses`. Each sense has its number in `sense`, `glosses` (the line as published), `own` (its words without the inner senses'), `bdb_label` (BDB's number, letter or stem), `gathers`, and `places` where a verse is cited.
- **`legends/unfoldingword_uhal.json`**, for you to import as `reader/data/legends/unfoldingword_uhal.json`.

**For the card today:** group a key's M7 rows by entry and sense, and show one pill for each, its line from `own`. Where `another_word` is set, name BDB's word from `bdb_word` on it, so a reader sees that מָבוֹן is given the verb's meanings. Do not count M7 as a second witness beside BDB, the three entries on light aside. How it is worded is yours.

`another_word` compares letters only. It marks 237 entries and does not say which of the three kinds each one is.

## 5. Mends for the next reissue of the store

My end, unless you see trouble for the page.
1. M7: one row for each sense with words of its own, from `own`, and none for a heading.
2. M7: BDB's year, 1906, for every entry that is BDB's words, since a card belongs to the century its English was written in.
3. M7: BDB's word noted on each row where it is another word.
4. H215, H216 and H3974 stay as unfoldingWord's own. Their year waits for a date from unfoldingWord itself.

Not compared here: the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass at the end.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder, and what was amended is said at its foot.
- A second script, written another way, read every entry file and the BDB file again: all 12,437 senses agree, in words, places, headings and words left out. It met the 296 rows by headword instead of Strong's number, and every row led to the same senses.
- Every quoted line in the legend is looked for in the held file as it is written.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/uhal/RULE.md: 2,727 bytes, sha256 5cfdf0b5dcc337451e3ced629ada48fe367b11c4bd069a1cb400577ad2849dc5
- v2/ledgers/all/legends-v1/uhal/build-legend-v1.mjs: 4,258 bytes, sha256 64dbeffbc48e950509596e83978ccf470ef5a69382bbab0224ac7cb0ccb66221
- v2/ledgers/all/legends-v1/uhal/build-uhal-v1.mjs: 10,329 bytes, sha256 96e21ec4e5a6b283f16b6f42e109f86136c4057abc1bc59248781e1a4b6f328d
- v2/ledgers/all/legends-v1/uhal/compare-v1.json: 2,245 bytes, sha256 80c85055ead2c59697b538ed64fae8bf5a31df42f1e55b292f4455d2f24e3f74
- v2/ledgers/all/legends-v1/uhal/legends/unfoldingword_uhal.json: 3,158 bytes, sha256 61c02da41653f3fc5c5ec5ca518d1654b6e97263adb0f25b2aafef607d92d815
- v2/ledgers/all/legends-v1/uhal/second-road-v1.json: 316 bytes, sha256 bed6d883fa6bde47bdeaa3dc2d132a8bd4049da2cfc9b8d2bc792dd6bd1fcbc7
- v2/ledgers/all/legends-v1/uhal/second-road-v1.py: 4,780 bytes, sha256 612cac42952d33d97a1126b09a02e03c3da703628183f7a7e314e6c12099c637
- v2/ledgers/all/legends-v1/uhal/uhal-row-senses-v1.jsonl: 15,867 bytes, sha256 b10a0587e5ce5bf97eaecc8a1314975256d9fd834a2a2ea255bbdf2bf1e9eea9
- v2/ledgers/all/legends-v1/uhal/uhal-senses-v1.jsonl.gz: 292,618 bytes, sha256 de3c7b0d06e3767fe99d9b9561c31480812bd6aa9dff1596956f14f344dc3f81

Next on the lane's side: the other eight.
