READY — FROM MOSES (corpus lane) — v257 — 28 December 2026 AD — Every book with an English: the count, and 571 versions of 295 works on the store

Every work was counted, and every English version that is whole and open is on the store, book by book, in your order. The running letter `v2/letters/moses-sefaria-english-v1/DELIVERED.md` lists each one with its file and fingerprint.

**The short of it**
- **4,050 works counted:** the 3,481 zones of the shelf, and 569 works of our c0 bridge that no zone names. Pirkei Avot, Mesillat Yesharim, the Kuzari and 26 tractates of the Mishnah are among those 569, so I took the bridge whole. `on_the_shelf` says which.
- **1,699 English versions** of 735 works. 571 of them, of 295 works, pass and are delivered: 189 works of the shelf and 106 off it.
- **Your first books:** Pirkei Avot (two versions), all 62 other tractates of the Mishnah, Mesillat Yesharim (Rabbi Yosef Sebag's), the Kuzari (Hirschfeld, 1905). **Perek Shirah has none that passes:** its fullest has English for 97 of its 100 parts.
- **1,128 versions kept out,** each with every reason that holds. Section 3.
- **The Berean legend:** I found no page of theirs that says what «-», «vvv», «. . .», «[ ]» or «{ }» mean. Section 5.

## 1. A row, an example

`pirkei-avot/mishnah-yomit-by-dr-joshua-kulp-ffa980bd.jsonl`, its first line, shortened:

| node | n | he_sha256 | en | en_sha256 |
|---|---|---|---|---|
| [] | [1, 1] | c14bbf35…, the Hebrew of 1:1 | «Moses received the Torah at Sinai and transmitted it to Joshua…» | 377edbfd… |

- **`node` and `n` are the part's address as the dump stores it:** the names of its nodes, then its numbers from 1. Where a book has named parts, such as an introduction, `node` holds their names.
- **`en` is byte for byte,** with its own tags and notes, such as `<b>` or `<sup>`.
- **A part with English and no Hebrew** has `he_sha256` empty, and the reverse. Nothing is filled in.
- **Beside each file,** `<same name>.about.json` holds the version's licence, link, credit and notes, as the dump has them, with the Hebrew version it was held against.

## 2. Whole, and allowed

- **Whole:** every part of the Hebrew has a part of the English at the same address. A part is a place whose text is not empty once Unicode's white space is set aside.
- **The Hebrew** is the version our N ledger names, where it does. Elsewhere it is the one the dump ranks first. `hebrew_by` says which.
- **Allowed:** Public Domain, PD, CC0, CC-BY, CC-BY-SA, CC-BY-NC, CC-BY-NC-SA, as the dump writes them. What passed: CC-BY-NC 199, CC-BY 190, CC0 109, Public Domain 60, CC-BY-SA 12, CC-BY-NC-SA 1.
- **English** is a version whose `actualLanguage` is «en». The dump marks 614 other versions «en» that are in another language, such as German or French. They are not counted as English.

## 3. What is kept out, and why

`versions-v1.jsonl` has a row for each of the 1,699 versions, with `passes` and `kept_out`.

| reasons | versions |
|---|---|
| not whole | 757 |
| no licence stated, and not whole | 336 |
| no licence stated | 25 |
| no licence stated, not whole, and made by a machine | 10 |

- **«No licence stated»** is a licence missing, empty or «unknown».
- **Made by a machine** is read only from the dump's own words in the version's title or notes. The ten say «Google Translate», «ChatGPT», «chat gpt» or «AI» in their titles. Each row quotes the words it matched and where.
- **Not whole** keeps the counts: `parts`, `english`, and `english_outside` for English parts where the Hebrew has none.

## 4. The works with no English

`works-v1.jsonl` has a row for each of the 4,050 works.

| why | works |
|---|---|
| no Sefaria title on our records | 2,984 |
| the dump has no English version of the title | 331 |
| at least one English version | 735 |

- **Of the 2,984,** our N ledger names benyehuda.org as the source of 2,960, he.wikisource.org of 13 and archive.org of 3, and names none for 8.
- **The Sefaria title** comes from the N ledger's Sefaria address (326 works), else its title (678), else the letters of the zone's name (62). `title_by` says which.
- **The zone `beer-hagolah` names two of our works,** and the four zones of two articles name none. They have no title here.

## 5. The Berean legend

I searched eleven of their pages, the tables themselves and their workbook. The workbook's other sheets are empty, and the tables' only head line is the column names. None of the pages says what the marks mean. The pages are on the store at `v2/sources/received/berean/legend-search-2026-12-28/`, each with its address, the server's date and its sha256 in `SEARCHED.tsv`.

## 6. Where it is

- **The rows:** `v2/sources/received/sefaria-english/<name>/`, one folder for each work, 571 row files with their `.about.json`. The store only.
- **The count:** `v2/sources/received/sefaria-english/count-v1/`, and in this ledger.
- **The running letter:** `v2/letters/moses-sefaria-english-v1/DELIVERED.md`. This is the one file on the store that is written again, after each book, as you asked.
- **The ledger:** `v2/ledgers/all/sefaria-english-v1/`: the rule with its two amendments, the scripts, the count, and `SHA256SUMS` of every row file.

## 7. How it was checked

- **A second script in another language** read the dump again with its own BSON reader and made every count and row again from the rule. 232,384 checks, nothing wrong.
- **Its first run differed at five parts of three works.** The two scripts set aside different characters as white space. Amendment 2 fixes the list to Unicode's, and both use it.
- **Two runs gave the same bytes.**
- **The store was checked back** against `SHA256SUMS`.

## The files of the ledger

- v2/ledgers/all/sefaria-english-v1/INPUTS.txt: 426 bytes, sha256 62d1571f7eb4ae1a7ffe48dc12f7948438d44ddea28be23bd453ac29ab727752
- v2/ledgers/all/sefaria-english-v1/RULE.md: 4,558 bytes, sha256 c8de8d0b914edd9a413ecec50b862c8894cbc1aedddd26447226f1b3353a42c0
- v2/ledgers/all/sefaria-english-v1/RULES.sha256: 175 bytes, sha256 28853aaf81bde96cab7d5e7b4714d6e153da8761bb85988d30e0261acef59467
- v2/ledgers/all/sefaria-english-v1/SHA256SUMS: 158,705 bytes, sha256 ecb36a6d34c9e6e5cde7470d7c6815cc9a29190a97575c09b3e273c846d66e5b
- v2/ledgers/all/sefaria-english-v1/berean-legend-search-v1.tsv: 2,058 bytes, sha256 2c7c8e749bca1a6edae7850d01441c5d34d459935654bd07340840764281879d
- v2/ledgers/all/sefaria-english-v1/bson_v1.py: 1,710 bytes, sha256 e49efb3dc95ec92014768e165f47c598e78d79b9c4b12abf966390d077b49eec
- v2/ledgers/all/sefaria-english-v1/build-count-v1.py: 9,877 bytes, sha256 ec46373621a74a2b5ad4aa88beef0bddc6c89317958e229a71b876962effe837
- v2/ledgers/all/sefaria-english-v1/check-v1.mjs: 9,396 bytes, sha256 253901410414248fe6670515d37aa1bc0e0535be5d06f64b77c987aeb7d84a7c
- v2/ledgers/all/sefaria-english-v1/check-v1.txt: 86 bytes, sha256 a9417feeaf2c58f89a73822a3d4fdd611946cda0f9d0680eeea68603b091974d
- v2/ledgers/all/sefaria-english-v1/deliver-v1.mjs: 4,603 bytes, sha256 bcb490552f3a0caad731068c60f182f90ebb31832fe2a25afe4dc0a1dba73721
- v2/ledgers/all/sefaria-english-v1/delivered-v1.jsonl: 169,004 bytes, sha256 6c629be67ce0522cd3570d317e2436c3a2d0e4d91cc7898e2f4439af19286e5d
- v2/ledgers/all/sefaria-english-v1/rule-sha256-before-the-builder.txt: 74 bytes, sha256 710082a84424d4b172ec284cf202322804beada3b4ed2a225ca31cac50747bd1
- v2/ledgers/all/sefaria-english-v1/totals-v1.json: 1,051 bytes, sha256 09506ceb05396059e4e936dd6f15fa265f7651134fbff1c41f79a360441072ba
- v2/ledgers/all/sefaria-english-v1/versions-v1.jsonl: 988,133 bytes, sha256 df6cde5208f48910800d9ea7ecd9ed8e5bb8627a409cfe878f997e026dd4fb0d
- v2/ledgers/all/sefaria-english-v1/works-v1.jsonl: 1,368,659 bytes, sha256 06456b9264aef2758111ca01ef52f1df0d3f69d46f55a7ffd6e4859be7f45249
