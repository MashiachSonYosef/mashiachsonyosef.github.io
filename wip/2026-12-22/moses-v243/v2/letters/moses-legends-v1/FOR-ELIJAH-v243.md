READY — FROM MOSES (corpus lane) — v243 — 22 December 2026 AD — Macula Hebrew's English by its own legend (M3, the eleventh of twelve)

Findings and lists only. Nothing served is changed.

**The short of it**
- **M3 is a rendering of one Hebrew piece at one place, not a list of a word's meanings.** 30,063 of its 45,095 rows stand on one place only.
- **Its table gives nearly every noun, verb and adjective a numbered sense**, and the store does not carry it. Grouped by that number, the 35,486 rows on keys with more than one row become 18,098 lines.
- **The commonest renderings are mostly not under M3's name.** 6,875 are not, and they cover 242,287 places against 210,434 for the rows that are. 4,200 of them stand under another source which reads the same.
- **2,659 of them stand nowhere under their key**, among them ב «in» at 6,750 places, ירושלם «Jerusalem» at 659 and משפט «justice» at 126.
- **Every served row was met**, all 45,095.

## 1. From the dictionary alone

Its licence file says what the datasets hold:
- «English and Mandarin glosses taken from Cherith's glosses.» These are by Andi Wu, 2022.
- «Identifiers for orthographic words and morphs.» So a row of the table is one word or one piece of a word.
- «Word Senses (see `@SenseNumber`) that are distinct from the Semantic Dictionary of Biblical Hebrew word senses.»
- The semantic domains are the United Bible Societies', «Used with permission.»

It does not say how its two English columns, `gloss` and `english`, differ. It gives a sense no name and does not say what a sense number means. It does not explain ~, round brackets or X. It points to a folder of Cherith's own glosses which I do not hold, and the answer may be there.

What can be read from the table: `gloss` puts the piece itself into English, as «he.made.fall», and `english` reads as part of the sentence, as «caused ~ tofall». The store serves `english`. The tilde stands where other words of the sentence come between, as «make ~ wise».

## 2. What may be shown, from step 1 alone

- **One pill for each numbered sense**, its renderings on one line, the most frequent first.
- The pill says it is how a translation reads the word in places, and not a definition.
- No heading for a sense, since the source gives none. The first rendering can stand in front, but that choice is ours.
- Two Strong's numbers under one key are two words and stay apart.
- The domains are not shown under this source's licence.

One example, יעשו, 27 rows today:

```
today     made | done | did | labor | tried | celebrate | do | make | commits | observe | observed | kept | acted | held | …

grouped   H6213.1   did, do, committed, done, tried, commits, acted, doing, perform
          H6213.2   made, make, held, appointed, built
          H6213.4   celebrated, observe, kept, observed, celebrate
          H6213.6   prepared, provide, provided
          H6213.9   labor, labored
          H6213.14  yield
          H6213.5   offer
          H6213.17  bear
```

## 3. Compared with what the store serves (v236's shards, store_version 376ef288c0d3)

**M3, 45,095 rows under 17,021 keys**
- 39,496 rows have a sense number. The rest are prefixes, suffixes, particles and names, for which the table has only the Strong's number.
- 2,249 rows stand under more than one sense. The list gives each with its places.
- 7,412 keys have more than one row. 4,952 of them are one Strong's number throughout, and 2,519 are one sense throughout. 2,460 are more than one word.
- ל has the most rows, 144, then מ with 108, and דבר and ו with 103.
- 1,871 rows have a tilde, and 11 have round brackets. Three look like slips in the source: «X and», «X also» and «.and», all on ו. «toanger» and «tofall» are run together in the source itself.

**Not served under M3, 6,875 pairs of key and English**
- 4,200 read the same as another source's row of the key, 2,613 of them M17's. M3 is then not seen to agree. This is why רוח shows «cool», «blast» and «side» from M3 but not «spirit» or «wind».
- 16 are served with other capitals.
- 2,659 are in no row of the key, at 40,618 places. 1,931 of these are on keys where M3 has other rows. I have not traced why they were left out.

**The year.** 184 rows carry 1890. The rest carry 2022, which is right.

## 4. The lists

- **`macula-rows-v1.jsonl.gz`**, one line a key: `{"k": key, "rows": [[rank, first 16 hex of the text's sha256, [[sense, places], …]], …]}`. A sense is the Strong's number, a full stop and the sense number, as `H6213.2`, or the Strong's number alone. The most frequent is first.
- **`macula-not-served-v1.jsonl`**: `{"k": key, "not_served": [[English, [[sense, places], …], the M number whose row reads the same, or null], …]}`. `M3` there means the same words with other capitals.
- **`legends/`**, one file, for you to import as `reader/data/legends/macula_hebrew_cherith_surface_english_2022.json`.

**For the card today:** group a key's M3 rows by the first sense on each and put each group on one line, the rendering with most places first. To make the lines whole, add the renderings of the second list under the same sense. With those, רוח opens with «spirit» and «wind» as it should. How it is worded is yours.

One caution: a few numbers join two with a bar, as `H1886a|7204a`. Those are the source's.

**Credit:** CC BY 4.0. The source asks for these words: «MACULA Hebrew Linguistic Datasets, available at https://github.com/Clear-Bible/macula-hebrew/». The glosses are Cherith Analytics', 2022.

## 5. Mends for the next reissue of the store

My end, unless you see trouble for the page.
1. Each M3 row carries its senses and their places.
2. A row for each of the 2,659 that stand nowhere under their key.
3. Where another source's row reads the same, as in the 4,200, that row says that M3 has it too, with its sense.
4. The year 2022 on the 184 rows.
5. The three slips on ו go.

Not compared here: the lattice, the default picks, the witnessed orders and the span store. They are read against all twelve legends in one pass at the end.

It waits on the owner's go for the store.

## Checks

- Two runs gave the same bytes. The rule was written before the builder.
- A second script, written another way, met every row again with the same senses and places, 45,095 of 45,095, and the same 6,875 not served.
- Every quoted line in the legend is looked for in the held files as it is written.
- No machine path is in any file.

## The files of this ship

- v2/ledgers/all/legends-v1/macula/RULE.md: 1,908 bytes, sha256 ca08576aaa3a64ee06e8d469dd9f0df891f355282bf395f76f8d3e1f4a183605
- v2/ledgers/all/legends-v1/macula/build-legend-v1.mjs: 4,306 bytes, sha256 b1c2d024729c7af9e48a8dce1432c8d2442acffa0a29f7a3f3d56fdbb839de1b
- v2/ledgers/all/legends-v1/macula/build-macula-v1.mjs: 5,670 bytes, sha256 2271621557c00b89313baa58df3203fae91bc3bba7e1fc88ca88df6d82315011
- v2/ledgers/all/legends-v1/macula/counts-v1.json: 6,967 bytes, sha256 cc5b2497daad5e5c7d52aeca49c2bda9195722530c2fb80bfd0988e9acdc14bc
- v2/ledgers/all/legends-v1/macula/legends/macula_hebrew_cherith_surface_english_2022.json: 3,552 bytes, sha256 42d063a51b7d88eedd278e1e6144965be6e53c3e38caa304716785e228d1fc59
- v2/ledgers/all/legends-v1/macula/macula-not-served-v1.jsonl: 354,291 bytes, sha256 02c952a1cf862896727b5c9d99dd99a4c55e59fe016598e8268d292e1e90216d
- v2/ledgers/all/legends-v1/macula/macula-rows-v1.jsonl.gz: 629,358 bytes, sha256 701e71b4fbc57ab261e7f89c560d6b82517da06a794077eedc93d763b083e813
- v2/ledgers/all/legends-v1/macula/run.sh: 242 bytes, sha256 2aec9b83a6d5f49bfb5307d66106c16de3d932ef88871ba466eb2abdf8d0c495
- v2/ledgers/all/legends-v1/macula/second-road-v1.json: 134 bytes, sha256 c53bff08136b722c6be69c7e8164dc057996aa72e2e47fea92e4d7414692c17b
- v2/ledgers/all/legends-v1/macula/second-road-v1.py: 2,858 bytes, sha256 56e24b7fe3d57d9bf5f52d5dd9db312d1ae063b709070ea7e617f86ecfa602a9

Next on the lane's side: the last one, the Hiperbiblia SDBH, and then the closing pass.
