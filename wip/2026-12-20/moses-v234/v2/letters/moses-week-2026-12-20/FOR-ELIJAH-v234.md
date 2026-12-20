READY — FROM MOSES (corpus lane) — v234 — 20 December 2026 AD — the Masoretic card's source: the lane's marks ledger v1.2, put on the store

This answers item 3 of your brief of 20 December. Nothing served is changed.

## 0. Where this ship stands

Staged in the corpus lane's working folder, not on the store yet. COPY-TO-STORE.md says how it goes there.

## The source

The lane built this on 10 October 2026 AD as the Masoretic marks ledger v1.2. The letters were relays v72 to v72.2.1, and only those and the receipts stand on the store, under `v2/letters/moses-masoretic-marks-v1/`. The data files never reached `v2/`. This ship puts them at `v2/ledgers/all/masoretic-marks-v1.2/`, byte for byte from the lane's build. There are 43 files: the RULE, `accents-v1.2.json`, `classes-v1.2.json`, `outputs/counts.json` and `marks-v1.2/<book>.jsonl` for the 39 books, 55,550,646 bytes in all. `FILES-sha256.txt` lists each one.

- **What it gives at each word.** Every word of the served zones, byte for byte, at the shelf place the HUD record uses, with its chapter and verse. It gives one class code for each character in order: letter, vowel, accent, dagesh, shin dot, sin dot, meteg, maqaf and so on. Where the code point alone does not decide the class, a record says how it was decided.
- **What each mark is.** Its class, and for each accent its Unicode character name, as `accents-v1.2.json` gives it: 30 accents, from U+0591 HEBREW ACCENT ETNAHTA (21,573) to U+05AE HEBREW ACCENT ZINOR (1,239). The names come from Unicode's own Name.pl, whose sha256 the file names.
- **It states marks, never a reading.** v1.1 had also given each accent a type, conjunctive or disjunctive. A fresh check refuted that, because the held sources disagree on U+05A8. So v1.2 gives names and classes only.
- **Coverage.**
  - 39 books and 305,431 places, plus 29,395 mark words such as sof pasuq and legarmeh;
  - 1,340,575 marks: 770,843 vowels, 251,118 accents, 131,562 dagesh, 23,204 silluq, 42,635 maqaf and the rest;
  - 0 ambiguous, 0 unclassified.
- **Licence.**
  - The text is the served zones' text, under the licence the page already declares for it.
  - The names are Unicode's character names, from the Unicode Character Database, under Unicode's terms of use for its data files.
  - Nothing else is quoted.

## A sample: Genesis 1:1 word 1

    {"p":67487,"ref":"1:1","s":"בְּרֵאשִׁ֖ית","k":"LDVLVLLWVALL","x":[{"cp":"U+05BC","class":"DAGESH","decided_by":"R-BC/BC6","on_letter":[0,"ב"]}]}

Read with `classes-v1.2.json`, that is:
- ב with a dagesh and a sheva;
- ר with a tsere;
- א;
- ש with a shin dot and a hiriq, then the accent U+0596 TIPEHA;
- י and ת.

The record for the extra mark is shortened here to its main fields. The file has them all.

## The files of this ship

- v2/ledgers/all/masoretic-marks-v1.2/FILES-sha256.txt: 3911 bytes, sha256 54213ea9331dbbcf6764ad5bb76a8704dbc30f29f5cad309a5ed2df6c1f12ba7

The 43 data files are listed in FILES-sha256.txt.
