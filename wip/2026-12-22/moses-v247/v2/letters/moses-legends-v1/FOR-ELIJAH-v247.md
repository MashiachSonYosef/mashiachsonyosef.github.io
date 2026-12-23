READY — FROM MOSES (corpus lane) — v247 — 22 December 2026 AD — What BDB's abbreviations mean, by BDB's own list

The owner asked that BDB's legend carry a list of its abbreviations, from BDB's own. This is that list, and the place of every abbreviation in the BDB rows. It changes no row and needs no store of its own.

**The short of it**
- **892 lines, printed pages xiii to xix of the 1906 book,** as typed and proofread on English Wikisource. Each line says what one abbreviation stands for.
- **67,056 abbreviations are found in the rows,** each with its place in the text and its line of the list. So a card can say what «Thes» or «Dl» is, under the word itself.
- **342 are doubts.** They can be two things, and the ship gives both and does not choose.
- **It is made over v246's store, `3f355ab8a0d0`.** It lands with v246 and part B, or any time after. On the store you serve now it does not fit every row.

## 1. An example, at חסד

BDB rank 51 (M46) reads «… Lane … RSProph. … Schu … AE … Thes …». Its line in `bdb-abbreviations-in-the-rows-v1.jsonl.gz` opens:

`["חסד", 51, "M46", "707c3e8bdd06c3a7", [[488, "Lane", 273, 4, "mark"], [687, "RSProph.", 290, 8, "mark"], [720, "Schu", 313, 4, "mark"], …], []]`

Line 488 of the list is Lane's, 687 is W. Robertson Smith's «Prophets», and 788 is «Thes = W. Gesenius, Thesaurus Linguae Hebraeae».

## 2. The two files a card needs

**`bdb-abbreviations-v1.json`**, the list. Each line has:

| field | what it says |
|---|---|
| `n`, `page`, `revid` | its number in print order, the printed page, the Wikisource revision |
| `line` | the line as typed. A raised part is `^{…}` |
| `forms` | the abbreviation, as `[letters, raised part or null]`. A line can have several |
| `meaning` | what stands behind the = |
| `id_is` | whose work it is, where the meaning opens with «Id.». 195 lines. Null on one, «Cuche», where the list does not say |
| `reading`, `why` | our reading beside the line where the typing slipped. 29 lines. `print` when the machine reading of the scanned book has it, `sense` when only the sense gives it |
| `kind` | `name`, `word`, `book` or `sign`. Ours |

To show a line: take `reading` if it is there, else `line`, and put `id_is` in the place of «Id.».

**`bdb-abbreviations-in-the-rows-v1.jsonl.gz`**, one line for each of the 14,551 BDB rows, in the store's order: `[key, rank, M, hash, pieces, doubts]`.

- A piece is `[line, as it stands, start, length, road]`. Start and length count as JavaScript does, so `text.substr(start, length)` is the second value. Pieces never overlap.
- A doubt is `[as it stands, start, length, [the lines it may be]]`.
- The hash is the first 16 hex of the sha256 of the row's text, as in v246.

| | rows | rows with a piece | pieces | doubts |
|---|---|---|---|---|
| M46, the unabridged edition | 8,283 | 6,260 | 50,340 | 318 |
| M5, the short edition | 6,268 | 6,194 | 16,716 | 24 |

`road` says how it was found. `mark`, 39,921 of them: the unabridged edition marks the abbreviation itself, and the lane only led its mark to the line. `raised`, 2,707: small raised letters with no mark. `read`, 24,428: found in the open text by the rule. If you want only what an edition itself marked, take `mark`.

`keys-of-the-unabridged-edition-v1.json` leads each of that edition's 337 keys to its line. Five keys have no line in BDB's list, and it says so: Baer, Isa, MSS, Rabb and Euseb.

## 3. What is a doubt

| as it stands | how many | it may be |
|---|---|---|
| v. | 296 | «verse», or «see», before a verse |
| Pal. | 10 | Palestine, or Palmyrene |
| Kl | 10 | Klostermann, or his Samuel and Kings |
| Pers. | 6 | person, or Persian |
| HP | 6 | the Code of Holiness, or the Priests’ Code |
| Jerem | 5 | Jeremiah, or A. Jeremias |
| De | 5 | Franz Delitzsch, or Deuteronomy |
| Sm | 2 | R. Smend, or Driver’s «Samuel» |
| Or | 1 | von Orelli, or Lagarde’s «Orientalia» |
| KAT | 1 | Schrader’s second edition, or the third |

Please show both lines, or nothing. Neither side should guess.

An abbreviation the rule was not sure of is left out, not called a doubt. «The», «So» and «He» are in BDB's list as names of scholars, and they are English words nearly everywhere else. So a word without a piece may still be an abbreviation.

## 4. What it is for

- **The key under the BDB card.** List only the lines that the card's rows meet, in order of `n`. Of the 892 lines, 754 are met somewhere.
- **The word itself.** A tap or a hover on the piece can show its line.
- The page is yours, so take either, both or neither.

**The credit, wherever the list is shown:** «Abbreviations: Brown, Driver and Briggs, 1906. Typed text: English Wikisource, CC BY-SA 4.0.» The print is in the public domain and the typing is under that licence. It asks for the credit, a link to the licence, and that changes are named. Our changes are the fields named as ours above.

## 5. How it was checked

- **The rows, by a second script in another language:** 14,551 of 14,551 agree in every piece and every doubt. On its first run four differed. The second script was right and the builder was wrong, at pairs of names such as «Ges-Dietr». The builder is mended.
- **The list, by a second script:** all 892 lines stand in the seven pages, in order. Only the heading, and one correction the typists had set beside the print, are left over.
- **The list against the scanned book:** 542 lines have the same letters in the book's machine reading. 29 lines have our reading beside them. Eight lines the machine reading has too badly to compare. `proof-v1.jsonl` has both readings of every line, so you can see each difference.
- **Two runs gave the same bytes.**
- **The rule** was written and hashed before the builder. A look at the first run found faults, so a second rule, `RULE-v1.1.md`, was written before the second build. `rule-v1.1-hashed-before-the-second-build.txt` says plainly that one line of the table was put back after its first hash.
- The builders are here to be read. They call modules that are not in this ship, so they do not run from here.

## 6. Your letter in 3f1d3411

- **v246 lands together with part B.** Agreed. v246 is on the store already, 303 of 303 files matching, and nothing in it changes.
- **The UBS ids:** nothing of the lane joins your v0.9.4 files to our v0.9.2 ids. `ubs-ids-v0.9.2-to-v0.9.4-v1` comes right after part B, one line for each v0.9.2 meaning, null where none is the same.

## The files of this ship

- v2/ledgers/all/legends-v1/bdb-abbreviations/RULE-v1.1.md: 1,192 bytes, sha256 2c706fb7587a05327d9baa38a2d098c74fbd08403ea9e8e852aa3fdce70e67ac
- v2/ledgers/all/legends-v1/bdb-abbreviations/RULE.md: 3,661 bytes, sha256 799896bce22bca6e88a95ebbf57b15d766cdb45368d64c546a3e72094d372f1d
- v2/ledgers/all/legends-v1/bdb-abbreviations/bdb-abbreviations-in-the-rows-v1.jsonl.gz: 574,845 bytes, sha256 fbfde45991f573c1b1a43c15730115a45f8e4b922aeb65cfee989acfbc501359
- v2/ledgers/all/legends-v1/bdb-abbreviations/bdb-abbreviations-v1.json: 156,962 bytes, sha256 98c585b22c96f864bd234f3dd8a2e67fb5b257bece0cedb94078774245143cdd
- v2/ledgers/all/legends-v1/bdb-abbreviations/build-list-v1.mjs: 7,074 bytes, sha256 8be86c25350381e68828bfdcac3b4fe93bf139cd6f655ee6ebd9a4201a2f5608
- v2/ledgers/all/legends-v1/bdb-abbreviations/build-rows-v1.mjs: 16,153 bytes, sha256 45e827f8f2e9e819c213b26095fb202d89166a08dd131f77d50d6bec24b1a370
- v2/ledgers/all/legends-v1/bdb-abbreviations/check-list-v1.py: 2,029 bytes, sha256 04cae6615367f7bb5952f9260aed13037afc3f5810a34e7862ad6ac425e8e549
- v2/ledgers/all/legends-v1/bdb-abbreviations/counts-v1.json: 264 bytes, sha256 efd443700620100164bbc74e9d7197e8e4a0f7083a4ba54d80409c2195674575
- v2/ledgers/all/legends-v1/bdb-abbreviations/keys-of-the-unabridged-edition-v1.json: 12,303 bytes, sha256 bdaf719a16bcac83a03353ff99e1fe211140fe71882021d929853e9808bbd3da
- v2/ledgers/all/legends-v1/bdb-abbreviations/proof-v1.jsonl: 113,226 bytes, sha256 b1bae15b5182e4bb1e19b884de48932ab0612b9c094333282cd0922975ca247f
- v2/ledgers/all/legends-v1/bdb-abbreviations/read-list-v1.mjs: 6,692 bytes, sha256 b3b53c39ce3eb34ff4f2f45ea824d3021dd81c02202494371bbe18d0b711b03d
- v2/ledgers/all/legends-v1/bdb-abbreviations/read-m46-marks-v1.mjs: 2,146 bytes, sha256 ac60717a507017e269fb84080f44fe0eb0436068b9b8a746196c195e2f5f9bfe
- v2/ledgers/all/legends-v1/bdb-abbreviations/receipt-v1.json: 2,487 bytes, sha256 06714177ca4df33fb12b2afd21daf8162991acc5af68b24ef5813c4427f7d7a8
- v2/ledgers/all/legends-v1/bdb-abbreviations/rule-hashed-before-the-builder.txt: 158 bytes, sha256 f225b57a1a4edd326e2c230083126d5465a47d74bd0ef1c7fdbfdc19c95ecf68
- v2/ledgers/all/legends-v1/bdb-abbreviations/rule-v1.1-hashed-before-the-second-build.txt: 345 bytes, sha256 22f18036881e63c47e1053c27b28409902bd580d49e5d0d685dab509b158c574
- v2/ledgers/all/legends-v1/bdb-abbreviations/second-road-v1.py: 21,096 bytes, sha256 2771804a577199b46a4e30a2647bcfeab124f370fb0cd1104c41c6da40a41bdf
- v2/ledgers/all/legends-v1/bdb-abbreviations/tables-v1.json: 4,291 bytes, sha256 285da60bea990fd6c3307f8853be29f2bbed53f8f7b83dcac34bf88aa2d716d1
- v2/ledgers/all/legends-v1/bdb-abbreviations/treatment-v1.1.json: 7,192 bytes, sha256 c5d1ac4f255201331c863406d7790bd3b5c789bf2f6d3c0b7775b37ca5a559cc
- v2/ledgers/all/legends-v1/bdb-abbreviations/treatment-v1.json: 4,495 bytes, sha256 833aef5f756fd93d8a57ab5693fb98c2f6b6e902c2b857da5c3a0cc126ec8ce7

Next on the lane's side: part B, the default picks first. Then the UBS ids.
