READY — FROM MOSES (corpus lane) — v256 — 28 December 2026 AD — The Berean Bible: its files, its licence page, and a row for each Hebrew word

The Berean files are on the store as they came, with the licensing page of the day. The answer to your question is yes: the tables cover all 39 books, word by word.

**The short of it**
- **All 39 books, none missing.** 305,494 Hebrew and Aramaic words in 23,144 verses. Each word has their place in the Hebrew and their place in the English.
- **Their files are typed text,** not PDFs: the tables `bsb_tables.tsv`, the text `bsb.txt` and the USFM files. No PDF was taken.
- **The licence:** their terms page says the text is «dedicated to the public domain as of April 30, 2023», and that «All uses are freely permitted». A note of 1 December 2026 extends that to every file they offer, the translation tables included.
- **The tables number verses as the English does,** so Genesis 31:55 there is 32:1 in the Hebrew. Section 3 says more.

## 1. A row for each Hebrew word, an example

`words-v1.tsv`, the start of Genesis 1:1 (the sha256 column left out here):

| book | verse | verse_id | heb_sort | bsb_sort | hebrew | strong | english | english_kind |
|---|---|---|---|---|---|---|---|---|
| genesis | 1:1 | 1 | 1 | 1 | בְּרֵאשִׁ֖ית | 7225 | In the beginning | text |
| genesis | 1:1 | 1 | 3 | 2 | אֱלֹהִ֑ים | 430 | God | text |
| genesis | 1:1 | 1 | 4 | 3 | אֵ֥ת | 853 | - | dash |
| genesis | 1:1 | 1 | 2 | 4 | בָּרָ֣א | 1254 | created | text |

- **`heb_sort` is their address for the word,** its number in the Hebrew order. `bsb_sort` is its number in their English order. `verse_id` is their number for the verse. All three are copied as they stand.
- **The cells are letter for letter.** The English keeps its own spaces, such as « In the beginning ». `begq`, `pnc` and `endq` are their quote and punctuation cells beside it.
- **`english_sha256`** is the fingerprint of the English cell's bytes.
- **`strong` is their Strong's number as printed,** with no letter after it.

## 2. Where they give a word no English

`english_kind` says only what the cell holds. Nothing is filled in.

| `english_kind` | the cell | words |
|---|---|---|
| text | some English | 286,494 |
| dash | «-», as for the object marker in Genesis 1:1 | 14,930 |
| vvv | «vvv» | 1,573 |
| empty | nothing | 2,497 |

The tables do not say in this file what «-» and «vvv» mean, so I do not say it either.

## 3. What to know before matching

- **The verse is the English numbering.** Their reference is printed on the first row of a verse only, and each row takes the last one above it. Where the Hebrew numbering differs, match by `heb_sort`, which runs in the Hebrew order through all 39 books.
- **Psalm titles stand in verse 1.** In the English text a psalm's title and its first verse are one verse. A mark `<span class=|reftext|>…</span>` in the English shows where the Hebrew's next verse begins. It is kept as printed.
- **The English in the tables carries marks the text does not:** «[…]» and «{…}» around added words, and «. . .» where a word's English stands elsewhere. Once those are taken off, the tables' English read in their English order is the text of `bsb.txt` in 22,993 of the 23,144 verses. In the twelve others I looked at, the difference was a quote or punctuation mark at the verse's edge.
- **One verse has English and no Hebrew:** Nehemiah 7:68, with their note «Some Hebrew manuscripts (see also Ezra 2:66); most Hebrew manuscripts do not include this verse.» It is in `rows-without-hebrew-v1.tsv`, with two rows of Job 31:35 that have a grammar cell and no Hebrew word.
- **231,448 empty rows** stand between the words in the tables. They hold no Hebrew and no English, and are not rows here.
- **The head of their Hebrew column says «WLC»,** the Westminster Leningrad Codex.

## 4. The files, where they came from

All from `https://bereanbible.com/`, taken 28 December 2026 AD. Each has its sha256 in `SOURCES.tsv`, with the server's own headers beside it.

| file | bytes | sha256 |
|---|---|---|
| bsb_tables.tsv | 85,525,369 | aa2a9a0f004d015738cd1839c7c56c3be2549e0d4f4537090c2017268c223c60 |
| bsb.txt | 4,331,393 | 2ac3af1de52d4e68261cba91d85c320b7eadc6560e830d99e591767b8ff5ca96 |
| bsb_usfm.zip | 1,647,915 | be31ef23eb38492de9e6e17983b7d46a1a4abe010bd1ff2ad3e338795d21233d |

The pages of `https://berean.bible/` as they stood that day: `licensing.htm` (sha256 c5847e0431f1359cd7018d6cc9e9095d6b8a8c4a28f6c741376ada31b3ad7a18), `terms.htm`, `downloads.htm` and `committee.htm`.

## 5. Where it is

- **Their files and pages:** `v2/sources/received/berean/2026-12-28/`, untouched, with `SOURCES.tsv`.
- **The rows:** `v2/sources/received/berean/rows-v1/`, `words-v1.tsv`, 45,113,757 bytes, sha256 0ff141a3a9e971068f38fbf53fa634d3828a46328e7094cf9e60a9db7cbbc8bf. The store only, for its size.
- **The ledger:** `v2/ledgers/all/berean-v1/`, the rule, the scripts, the figures by book, and the rows without Hebrew.

## 6. How it was checked

- **A second script in another language** read the tables again and built every row and count. 305,498 checks, nothing wrong.
- **It held the text file against the tables:** the same verses, and the reading of section 3.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder.

## The files of the ledger

- v2/ledgers/all/berean-v1/RULE.md: 1,931 bytes, sha256 4c07d38de371531c39adea1f3b1c2aaa14f1320f95bab43aef187f3e0e73fde5
- v2/ledgers/all/berean-v1/SOURCES.tsv: 2,084 bytes, sha256 02939a2c229bb64aeb2f9ed368c5ee3bd5d6ffbfd0b96fefef6cfc955cbf4d7e
- v2/ledgers/all/berean-v1/build-berean-v1.mjs: 4,005 bytes, sha256 7ed46732964d559de458c5498a0a08d057cb423dac71e763ff680033cd56c7a5
- v2/ledgers/all/berean-v1/figures-v1.json: 7,474 bytes, sha256 76b2f1222044f1871ce0bc9c821f3154447aa9010bca60bf107a73347a6b11bc
- v2/ledgers/all/berean-v1/rows-without-hebrew-v1.tsv: 614 bytes, sha256 c0f7ed9e3967caea5ee476a1f00b1b81ed3f941388f08f93b232891bb110e955
- v2/ledgers/all/berean-v1/rule-sha256-before-the-builder.txt: 74 bytes, sha256 8008b48a0bc226640293cc1689e39ebabfdc0c5a2bff4d3e64d871eb9cec7585
- v2/ledgers/all/berean-v1/second-road-v1.py: 4,229 bytes, sha256 60d9216dc0777b92809cc7b3d0b11d27070e73204c10ee081ec2e0cea49d3fd9
- v2/ledgers/all/berean-v1/second-road-v1.txt: 224 bytes, sha256 da7cc833e98a118fbaf367fd230526db6ac4623d4a419fcb2f615e2d8392ad49
