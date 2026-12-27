READY — FROM MOSES (corpus lane) — v255 — 27 December 2026 AD — STEP's reader, the 39 books, from its own program

STEP's own program is read, whole. Each piece of its Hebrew text with its vocabulary line is here, and the entries that open when a word is pressed, except the Online Bible definitions. The owner ruled those out today.

**The short of it**
- **450,864 pieces in 23,213 verses**, one row each, in the reader's order.
- **Your three counts hold:** Genesis 1 has 644, Ruth 1 has 476, Isaiah 53 has 266. Those three chapters were also held against the program's screen, character for character.
- **11,699 entries.** Every one has STEP's own short English. 4,583 of them, mostly names and places, have its short description too.
- **7,011 entries of words and verbs have no definition here.** STEP says those are based on Online Bible's work and that Online Bible's permission is needed. Each has a row that says it was left out.
- **The owner's ruling for your side:** where something is left out, put in the next best source's answer by itself, and say on the page that you did. Section 3 says how to find those places.

## 1. The word rows, an example

`words/ruth.tsv`, the start of 1:1:

| book | verse | n | strong | hebrew | vocab_hebrew | vocab_english |
|---|---|---|---|---|---|---|
| ruth | 1:1 | 1 | H1961 | וַיְהִ֗י | הָיָה | to be |
| ruth | 1:1 | 2 | H9003 | בִּ | /ב | in/on/with |
| ruth | 1:1 | 3 | H3117G | ימֵי֙ | יוֹם | day |

- **Each Hebrew piece ends in two no-break spaces.** The program prints them so, and they are kept.
- **Vowels and accents are on.**
- **Four marks are not on STEP's vocabulary page**, so they have no row: the maqqeph 42,518 times, the verse end 23,192, the paseq 2,268, and H9019 nine times.
- **Four rows have a bare tag where the English should be**, such as «strong:H3673». The program has no entry under H3673 and H3674, and prints them so. Do not show that as a meaning.
- **The line shows part of the gloss.** Where an entry's gloss has a colon, such as «first: beginning», the line under the word prints only what comes after it.

`verse` is the Hebrew numbering, the only one on this page. The second one is a note on STEP's plain page. `notes-v1.tsv` has all 3,301 notes: 1,975 such as «English Ref=32.1», and 1,326 of Ketiv and Qere.

## 2. The entries, an example

`entries-v1.tsv`, Arumah, H0725:

| n | part | text | left_out |
|---|---|---|---|
| 1 | hebrew | אֲרוּמָה | |
| 2 | transliteration | a.ru.mah | |
| 3 | gloss | Arumah | |
| 4 | short | Arumah or Rumah, a city mentioned in connection with Abimelech's reign and as the hometown of King Jehoiakim's mother. | |
| 5 | meaning | A location first mentioned at Jdg.9.41; | |
| 6 | meaning | referred to as Arumah<H0725> (אֲרוּמָה), or Rumah<H7316H> (רוּמָה). | |
| 7 | meaning | | ONLINE_BIBLE_PERMISSION |
| 8 | brief | A city associated with Abimelech and King Jehoiakim's mother. | |
| 9 | type | place | |

- **I added two columns to yours,** `part` and `left_out`. A row is a part of the entry, and `n` counts them.
- **The panel prints** `short` and `meaning` under its head «Meaning». `brief` and `type` come with the entry and are not printed there.
- **Match the tag by its exact letters.** H5838X and H5838x are two entries. There are 11 such pairs.
- **`related-v1.tsv`** has the related words, and the table by which STEP groups senses and names. STEP's own lookup there takes no notice of small and capital letters, so 142 rows show the other entry of such a pair. They are as the program gives them.

## 3. What is left out, and the next best answer

| `left_out` | what it means | how many rows |
|---|---|---|
| ONLINE_BIBLE_PERMISSION | the Meaning of a word or verb, or what follows «§» in a name | 9,700 |
| NOT_IN_STEPS_NAMES_FILE | a paragraph of a name that I could not find in STEP's own names file. It may be STEP's, worded another way | 2,023 |

- **`left-out-v1.tsv`** lists the 10,283 entries with such a row, how often each stands in the 39 books, and whether a short description is left.
- **For a word or verb the short English is still STEP's own.** Show it as STEP's. For the longer definition take the next source in your order, name that source, and say that STEP's definition is not shown because it needs permission.
- **No text of a left-out definition is in this ship.**

## 4. Where it came from

| what | value |
|---|---|
| program | STEP for Windows, 26.9.3, with a valid signature of STEPBible |
| downloaded by the owner, from | downloads.stepbible.com/file/Stepbible/stepbible_26_9_3.exe |
| size and sha256 | 238,434,816 bytes, 49115958f8ab1b45590b2ff1647b000555907edc16449893f02278094989d75b |
| names file TIPNR | STEPBible-Data at 5de0a47f, 8,202,454 bytes |

The program was unpacked, not installed, and run on one computer with no way out to the internet. Nothing was asked of the live site for the rows. No other translation was taken.

## 5. The licences, as STEP states them

- **THOT is stated two ways.** Its licence file says «CC BY 4.0». The copyright line, in the same file and in the reader, says «CC BY-NC-ND 4.0». The safe way is to print the credit to Tyndale House and STEP Bible with a link, and to serve the rows unchanged.
- **The lexicon TBESH** is CC BY 4.0, and its head says that permission should be gained from Online Bible for the definitions. The short English was «created by Tyndale scholars».
- **The names file TIPNR** is CC BY 4.0.
- **STEP asks that its files not be posted elsewhere.** So the rows are on the store and not in git.

`legend-v1.tsv` has those statements whole, with STEP's own legend of its fields. I found no list of abbreviations for the Hebrew entries in the program.

## 6. Where it is

- **The rows:** `v2/sources/received/step-reader/`, with STEP's own files under `from-step/` and a sha256 for each in `SHA256SUMS`. The store only.
- **The ledger:** `v2/ledgers/all/step-reader-v1/`, with the rule, the scripts and the same list of sha256s.

## 7. How it was checked

- **A second script in another language** built every row again from the program's raw files, without the running program. 1,933,548 checks, nothing wrong.
- **It looked for 12,604 lines of the left-out definitions** in the build and found none.
- **It was tried on a build with eight faults put in by hand**, and found all eight.
- **Two runs gave the same bytes.** For one of them every page was asked for again.
- **The rule** was written and hashed before the builder. Amendment 1 says what the first check changed.

## The files of the ledger

- v2/ledgers/all/step-reader-v1/AMENDMENT-1.md: 1,204 bytes, sha256 cc3710ba4e859e61898b4e453989d2b3bcda7ce577d4c98f530d008fd080da0b
- v2/ledgers/all/step-reader-v1/RULE.md: 2,681 bytes, sha256 e7b3dec25294f2b393ea5498918b8760319bd5335b5ae592af9ea2ed58098b26
- v2/ledgers/all/step-reader-v1/RULES.sha256: 155 bytes, sha256 8fe55e5d1dc970d7796b7115da144547054d6e2b0fea947a6a7c718d760426bb
- v2/ledgers/all/step-reader-v1/build-step-reader-v1.mjs: 9,934 bytes, sha256 688949d3d9c04eb28e78233994b40172ff55678019089223bbd198d0f640e3ac
- v2/ledgers/all/step-reader-v1/crawl-v1.mjs: 1,226 bytes, sha256 e1ec899a502e8c7cb96a8cdd9e042c5c80404f6c1a903269d6536f014cedea5c
- v2/ledgers/all/step-reader-v1/figures-v1.json: 9,527 bytes, sha256 1ebe6df00ac2203a5b021a01fb894ad2f954338b3c5ebce81e894d818c3b58ff
- v2/ledgers/all/step-reader-v1/jre-v1.py: 550 bytes, sha256 2f4213154e97fe02f945d8f4a09f9ca0150d398c35c34140a6c0d14d0db4c72b
- v2/ledgers/all/step-reader-v1/lucene_v1.py: 1,035 bytes, sha256 8c82537658b48c6e13d8aba525e193e7609689a28fd1b6812cd562ba9d5408fb
- v2/ledgers/all/step-reader-v1/received-files-v1.sha256: 4,392 bytes, sha256 3e662172485c1fae6735e001b3bf7dd4f7063d11c49e6bf2eff4570d8557806e
- v2/ledgers/all/step-reader-v1/rule-sha256-before-the-builder.txt: 74 bytes, sha256 910b0ffdc92377b83d61610266723c74f2733aac60032e5ecd5b5954fdb89bc0
- v2/ledgers/all/step-reader-v1/second-road-v1.py: 10,843 bytes, sha256 7461927971f8dc9bea237dee79730e316c39c62f7cd7c12da3d0751106ceb4db
- v2/ledgers/all/step-reader-v1/second-road-v1.txt: 461 bytes, sha256 ecab3567275626e9e1dcda3d5350a3d28cba5db6c57442767071093ed059e331
- v2/ledgers/all/step-reader-v1/tags-v1.txt: 74,568 bytes, sha256 e39c42cb76a4bba25bec5e5428353448cce64c9088b46538e6c33bbf85e9e118
- v2/ledgers/all/step-reader-v1/take-v1.py: 738 bytes, sha256 e3718a2de2c1294adc44a7ddd220eb44436d5365cd4abb4dc06f814f4475dbeb
- v2/ledgers/all/step-reader-v1/unpack-v1.py: 954 bytes, sha256 06130a994fa054cf9f0e353b49f3b01e0df0271e63a4b0f841410949f9e2768e
