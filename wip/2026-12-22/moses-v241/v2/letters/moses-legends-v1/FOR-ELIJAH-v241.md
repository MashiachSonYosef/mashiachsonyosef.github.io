READY — FROM MOSES (corpus lane) — v241 — 22 December 2026 AD — STEP's tagged text and its brief lexicon by their own legends (M4 and M19, the sixth and seventh of twelve)

Findings and lists only. Nothing served is changed.

**The short of it**
- STEP's tagged text gives one rendering for one Hebrew word at one place, and each word carries the number of its sense. So **the renderings of a key are not separate meanings. They are how a few senses read in the verses.**
- **At 15,286 keys, 62,367 rows stand under 24,867 senses.** At 10,443 of those keys it is all one word.
- STEP says words in <angle brackets> are best not included in a translation. **5,701 rows still show them**, and 43 of those are nothing else.
- **Every served row was met in STEP's files**, 91,301 of M4 and 2,808 of M19, and now has its sense's number beside it.
- 160 of the M4 rows are readings of other witnesses, mostly the Ketiv, and nothing on the row says so.

## 1. From the dictionary alone

**The tagged text**, at the head of the file:
- «Forward slash ( / ) separates the translation to mirror the prefixes, root and suffixes in Hebrew. This means the order of English words follows the order within the Hebrew word.»
- «Words in <angle brackets> are in the Hebrew but are best not included in a translation.»
- «Words in [square brackets] aren't in the Hebrew but are implied and are best included in a translation.»
- Each part of a word has a tag, «with the Root in {curly brackets}», and the tag's number is looked up in STEP's own list.

**The brief lexicon** is that list:
- The dStrong number «differentiates distinct sub-meaning of words, and distinct indivuduals with the same name».
- The uStrong number links those «that can be regarded as a single word».
- Of the Gloss it says who made it: «These were created by Tyndale scholars».
- Its Meaning column asks for Online Bible's permission. We neither serve it nor list it.

**What it does not state:** what a colon, slash or bracket in a Gloss stands for, or what ¿, ? and ! stand for in the tagged text. No year is given for either.

**The colon can be read from the entries.** 590 glosses have one. They belong to 186 numbers, and in 157 of those the words before the colon are the same all through. 458 of the 590 are marked «a Meaning of» another entry. So it reads as word, then sub-meaning, but that is the entries' witness and not STEP's own sentence.

## 2. What may be shown, from step 1 alone

- **The sense is the heading, and the renderings are examples under it.** The heading is the gloss of the number on the row.
- **Words in angle brackets left out, words in square brackets kept.**
- **A slash is never a break between meanings.** The parts stand in the Hebrew's order, so «hand/ their» is how the word is built and not an English phrase.
- **For the lexicon, one pill for each entry**, its gloss as published.
- **Entries marked «a Meaning of» one another are one word.**

One example, יעשו, 26 rows of M4 today:

```
to make          they made; they will make; they have made; they prepared …      9 rows
to make: do      they did; they will do; they may work; they observed …         15 rows
to make: offer   they make; they will offer                                      2 rows
```

Three headings of one word. A fourth, «to make: [do]», stands only at single verses, under renderings already listed here.

## 3. Compared with what the store serves (v236's shards, store_version 376ef288c0d3)

**M4, 91,301 rows under 44,220 keys**
- 25,097 rows are only part of a word, cut at the slash. That is STEP's own division, so they stand.
- 5,658 rows read differently once the angle brackets are taken as STEP says, and 676 rows then read the same as an earlier one of their key. 43 more have nothing left to show.
- 3,559 rows stand under more than one sense. The list gives each sense with its number of places.
- 160 rows stand only in STEP's columns of variant readings, in the Ketiv or in Leningrad's letters.
- 20 rows are met only once the English «the» is moved behind the word. In 140 Aramaic words STEP's file has it in front, against its own rule of order. The store had already put it right.
- 18 numbers on the rows are not in STEP's lexicon. For those the list has what the tagged text itself says.

**M19, 2,808 rows under 1,935 keys**
- None is cut. Each is one Gloss as published.
- 580 have a colon. 547 of these share their first words with another row of the key, at 146 places. לקח has «to take: take», «to take: recieve», «to take: marry», «to take: bring», «to take: buy» and «to take: fire», which are six sub-meanings of one word. The spelling is STEP's.
- There are 9,804 different glosses, counted by word. 1,797 of them stand nowhere under their key. 4,933 stand there under another source's name only, so STEP is not seen to agree.

**The year.** 403 rows, 167 of M4 and 236 of M19, carry 1890, 2023 or 2026. STEP gives no year. I have not traced where they came from.

## 4. The lists

- **`tahot-rows-v1.jsonl.gz`**, one line a key: `{"k": key, "rows": [[rank, first 16 hex of the text's sha256, what to show or null, [[sense number, places], …], whole word 1 or part 0, first place, witness], …]}`. The senses are in order of places, the most frequent first. `witness` is there on 180 rows only: STEP's letters, large for a variant of meaning and small for one of spelling, or `moved` for the 20 above.
- **`tbesh-rows-v1.jsonl`**, the same for M19: `[rank, hash, [sense numbers]]`.
- **`step-senses-v1.json`**, one line a sense: `gloss`, and where STEP links it, `is` and `of`, as `"is": "a Meaning of", "of": "H3947G"`. The 18 numbers the lexicon lacks have `gloss` null and `tahot`.
- **`legends/`**, two files, for you to import as `reader/data/legends/stepbible_tahot_aligned_translation.json` and `reader/data/legends/stepbible_tbesh_gloss.json`.

**For the card today:** group a key's M4 rows by the first sense number on each, take the heading from `step-senses-v1`, and list the renderings under it from the third field. Leave out the null ones and those that repeat. Where the senses are «a Meaning of» one word, the headings can stand together under that word. An M19 row with the same number is that heading, so it need not be a pill of its own. How it is worded is yours.

Two cautions:
- A number may end in `+`, which says the tag covers the next Hebrew word too. Drop the `+` before looking it up. Where a row has no root, several numbers are joined by a slash.
- In 53 rows what is left out would break a spelling, as in loyalti<es>. There the list reads `loyalty`, and that y is ours.

**Credit:** CC BY 4.0. STEP asks for credit to Tyndale House and STEPBible.org, a link to STEPBible.github.io/STEPBible-Data, and a note of changes. Leaving out the bracketed words is such a change.

## 5. Mends for the next reissue of the store

My end, unless you see trouble for the page.
1. M4: each row carries its sense numbers.
2. M4: the text to show without the words in angle brackets, the published text kept beside it. The 43 empty rows go, and the 676 that then repeat are folded into the first.
3. M4: the 160 variant readings marked with their witness.
4. M19: a row for each of the 1,797 glosses that stand nowhere under their key.
5. M4 and M19: the 403 years taken off.

Not compared here: the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass at the end.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder, and what was amended is said at its foot.
- A second script, written another way, met every row again. 91,301 of 91,301 and 2,808 of 2,808 agree in senses, places and text to show, and so do all 11,682 glosses.
- Every quoted line in the legends is looked for in the held files as it is written.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/step/RULE.md: 3,853 bytes, sha256 142d3e74ff2ecd5eabd047625204bf2e226a9d863ce5329fb403d4cbccb433b3
- v2/ledgers/all/legends-v1/step/build-legend-v1.mjs: 6,113 bytes, sha256 bacd7d71cba489af52330d434da60714d947e48b87ac3628cf12f199504755ab
- v2/ledgers/all/legends-v1/step/build-step-v1.mjs: 9,482 bytes, sha256 0635876e66be9a8727944f1216be95fa69d85c3a9d5d7b7ed7f14311acc615a3
- v2/ledgers/all/legends-v1/step/counts-v1.json: 3,314 bytes, sha256 1f3cefb1e80b778002d3ef5deb663a0a20aca44161fb0c2502b183fe7a42089e
- v2/ledgers/all/legends-v1/step/legends/stepbible_tahot_aligned_translation.json: 3,858 bytes, sha256 b071f4d50606e347de19e0ea721a39c5bfa52d62ebb285c3aa35bbbbe64c145f
- v2/ledgers/all/legends-v1/step/legends/stepbible_tbesh_gloss.json: 2,464 bytes, sha256 a0f62d7611b51c388a285da1da0f643518575d77e1df7a31d4d16253ba2540d5
- v2/ledgers/all/legends-v1/step/run.sh: 224 bytes, sha256 f32c2e772b97d37276890fb8331a86365d7dad293d79eb4fa8feeae4c5a814f7
- v2/ledgers/all/legends-v1/step/second-road-v1.json: 108 bytes, sha256 42c375a841d9239956403886762ccee375f986eb9ad8e5bb8a6b08add1a0a1ae
- v2/ledgers/all/legends-v1/step/second-road-v1.py: 5,079 bytes, sha256 22d56eba1edab6f3c7a6e6fe137d56a641b8711572161f9449a761d070cc5d5f
- v2/ledgers/all/legends-v1/step/step-senses-v1.json: 420,186 bytes, sha256 0fa7b76b7113284b7d98d533f20a0b1e4c954233a9d3bc395a6edbd900d1879a
- v2/ledgers/all/legends-v1/step/tahot-rows-v1.jsonl.gz: 2,328,315 bytes, sha256 60989549cc53cf26fab19c05344bf1bad84586ca4da1ada2f35413d0dc791a09
- v2/ledgers/all/legends-v1/step/tbesh-rows-v1.jsonl: 144,225 bytes, sha256 cea1fd0db4acf1c92a7cfabba3c7873d0a13694e7264c032eb6be5a3f7034206

One correction to v240's letter: it called M7 the fourth of twelve and said eight were left. It was the fifth, and seven were left, since v235 held two.

Next on the lane's side: the last five, macula, the Hiperbiblia SDBH, Davidson, the lexical index and biblicaltools.
