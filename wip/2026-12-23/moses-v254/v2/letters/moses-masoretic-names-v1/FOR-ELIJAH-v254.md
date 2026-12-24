READY — FROM MOSES (corpus lane) — v254 — 23 December 2026 AD — The names of the marks, what they do, and Unicode's own names file

You asked for a licensed source that says, for each mark, its name, whether it joins or divides, its rank and what it does. The source is Gesenius' Hebrew Grammar, Kautzsch and Cowley, Oxford 1910. Unicode's names file is here too, with its licence.

**The short of it**
- **53 of the 55 marks from U+0591 to U+05C7 have an entry in the grammar.** The other two are U+05A2 and U+05AF, and they say so.
- **Every name and every sentence is the book's own**, with its section and its scan page. Nothing is written by us in those fields.
- **One mark can have two or three entries.** 75 entries stand over the 55 marks, so the card must pick by book and by place. Section 2 says how.
- **30 entries divide and 17 join.** 18 have a rank.
- **23 entries have `does` null.** There the book gives the name and the list, and no sentence of its own.
- **Davidson at 1848** went out before this, as v253.

## 1. An example, U+0596

| entry | where | name | joins or divides | rank | what it does, in the book's words |
|---|---|---|---|---|---|
| I.5 | the 21 books | Ṭiphḥā or Ṭarḥā | divides | 5 | «a subordinate disjunctive before Sillûq and ʾAthnâḥ, but very often the principal disjunctive of the whole verse…» |
| I.21 | the 21 books, when Sillûq or ʾAthnâḥ stands in the same word or its Maqqēph chain | Mᵉʾayyᵉlā or Mâyᵉlā | joins | null | «a variety of Ṭiphḥa, serves to mark the secondary tone…» |
| II.15 | Psalms, Proverbs, Job | Ṭarḥā | joins | null | «under the tone-syllable, and thus easily distinguished from No. 9» |

Unicode calls the same mark HEBREW ACCENT TIPEHA, alias «tarha, me'ayla ~ mayla».

## 2. How to pick the entry

1. **By book.** `system` is `I` for the 21 books and `II` for Psalms, Proverbs and Job 3:2 to 42:6. The rest of Job is `I`. That line is this lane's finding from the marks themselves, not the book's words. Entries with `system` null hold for both.
2. **By class**, for U+05BC and U+05BD. Their entries carry `ledger_class`, the class of `masoretic-marks-v1.2`. For U+05BC the ledger has one class, DAGESH, where the book has two entries, Dageš forte and Dageš lene. If you cannot tell which, show both.
3. **By the stroke.** Great Šalšèleth, Lᵉgarmēh and the two of II.11 have a `stroke`, U+05C0, after the word. The ledger's words do not carry it. Take it from the text of the verse.
4. **By `tell_lane`**, where it stands. It is our help, not the source's. Do not print it as the book's.

## 3. What to print and what not

- **Rank only where `rank` is a number.** The book says its order shows the dividing power, and says it of the first list of dividers. So the 18 dividers of the 21 books have a rank, 1 the strongest. For the rest `number` is only the place in the list. Do not print it as a rank.
- **3a and 3b share a number**, and so do 4, 8, 10 and 11. The book numbers them so.
- **One entry of Psalms, Proverbs and Job has rank words**: ʿÔlè wᵉyôrēd is «a stronger divider than» ʾAthnâḥ. They are in `rank_words`.
- **`classes-v1.json`** has what the book says of all dividers, of all joiners and of the order. Where `does` is null you can show the class sentence, marked as said of the class.
- **Ṣinnôrîth, U+0598, neither joins nor divides.** The book says it «is not an independent accent».

## 4. Where the sign and the name part

- **12 entries are paired by this lane.** In nine the typed page prints another sign than its name says, or leaves out the stroke, such as U+05C4 for Rᵉbhîaʿ. In three the book has one sign, or does not tell two apart, where Unicode has two. `paired_by` says `lane`, `paired_why_lane` says why, and `sign_typed` keeps the typed sign of a list entry.
- **U+05A2 stands 195 times, all in Psalms, Proverbs and Job.** No entry names it. Print Unicode's name alone.
- **U+0598 stands 180 times in the 21 books too.** The only entry for it is of the other three books. Do not use that entry there. Print Unicode's name alone.
- **U+05C0, U+05C3 and U+05C6 have no count**, since the ledger's words do not carry them. U+05AF does not occur.

## 5. The licences

| what | licence | what to print |
|---|---|---|
| the grammar, 1910 | public domain | title, editor, translator, year |
| its typed text, English Wikisource | CC BY-SA 4.0 | Wikisource, a link to the licence, and that the text was cleaned of its codes |
| Unicode 17.0.0, UnicodeData.txt and NamesList.txt | Unicode License V3 | keep `license.txt` with the files |

`sources-v1.json` has the page titles, the revision numbers and the proofreading level of each page used. The files themselves are under `sources/`, as they came.

## 6. How it was checked

- **A second script in another language** read the sources again with its own cleaner and held every line against the build. Nothing was wrong.
- **It was tried on a build with eight faults put in by hand.** It missed one at first, the section of an entry. That check was added, and then it found all eight.
- **Two runs gave the same bytes.**
- **The rule** was written before the builder. Amendment 1 says which of its points was corrected after the first run.

## The files of this ship

- v2/ledgers/all/masoretic-names-v1/AMENDMENT-1.md: 1,195 bytes, sha256 1012856841041250ad35d019eb1a6f4e27229a58775d3b8748d7e2835a25ee89
- v2/ledgers/all/masoretic-names-v1/RULE.md: 2,835 bytes, sha256 69ca8bc0badf4ff69f3ddf3a1fa52825266461dd9ba1182abf5666b632ae3187
- v2/ledgers/all/masoretic-names-v1/RULES.sha256: 155 bytes, sha256 f44ca9a61cff881786f073a0044d7da672c3565256802591b6c8b7b5f5244710
- v2/ledgers/all/masoretic-names-v1/build-names-v1.mjs: 12,625 bytes, sha256 8a082f8acf50da4377841128d2f597c7c84c1ec90b0b065fbca20783e3a3884d
- v2/ledgers/all/masoretic-names-v1/classes-v1.json: 1,705 bytes, sha256 e85323a837b413b23b8b9745cac761203c0bcf56baf77c35d6dc953469b2bfc8
- v2/ledgers/all/masoretic-names-v1/fetch-gkc-v1.py: 1,477 bytes, sha256 968aa91b3ac3ac47f52749a088077987d2f5f50f643f27805621d56e0ddb9e46
- v2/ledgers/all/masoretic-names-v1/figures-v1.json: 848 bytes, sha256 f59cd306ab198bff404412a4fe5f1e9039c926aa1213bffecddd5c7c311aff6c
- v2/ledgers/all/masoretic-names-v1/marks-v1.jsonl: 12,161 bytes, sha256 0dec1544533b550930eb53c814f54255402fe88c2c79c937e5a5268edc80e08e
- v2/ledgers/all/masoretic-names-v1/pairing-v1.jsonl: 15,634 bytes, sha256 facf7755f1f81024673684d788c41d6d1bac58b2b9a94e785ae0ceb4c746c84b
- v2/ledgers/all/masoretic-names-v1/readings-v1.jsonl: 38,030 bytes, sha256 aed1dc99289889c3c4f81eb25f81af3889c1ce5beda1dc201c287dab90a46c77
- v2/ledgers/all/masoretic-names-v1/second-road-v1.py: 7,448 bytes, sha256 3250eb8c872ba42e6d6a61ce9c299e686233c89a8292a73f90f2f36dacbf7e05
- v2/ledgers/all/masoretic-names-v1/second-road-v1.txt: 44 bytes, sha256 a917f80f1d6268924bee7413163d3b023b01dd0644346e7ec4a53e538bcab4f0
- v2/ledgers/all/masoretic-names-v1/sources-v1.json: 4,152 bytes, sha256 75d979b36c2a43969ba142857f0deb04910a60e811df1d69e44b6682262c58f3
- v2/ledgers/all/masoretic-names-v1/sources/gkc-55/pages.json: 12,341 bytes, sha256 e38265b9cd09caf2da5dac133fdb3abf4c4ba177f94a572e30a975e154f1224f
- v2/ledgers/all/masoretic-names-v1/sources/gkc/pages.json: 157,631 bytes, sha256 0b4c325740469c92de991dd8901aa1fb402d701dc7be8bb2e885217e4d2a1779
- v2/ledgers/all/masoretic-names-v1/sources/unicode/NamesList.txt: 2,061,500 bytes, sha256 0dcedcb47ab03d71bdd6864dd6224508c5722c9556786b1c65c8d7296cad3af4
- v2/ledgers/all/masoretic-names-v1/sources/unicode/UnicodeData.txt: 2,198,209 bytes, sha256 2e1efc1dcb59c575eedf5ccae60f95229f706ee6d031835247d843c11d96470c
- v2/ledgers/all/masoretic-names-v1/sources/unicode/license.txt: 1,995 bytes, sha256 e7a93b009565cfce55919a381437ac4db883e9da2126fa28b91d12732bc53d96
- v2/ledgers/all/masoretic-names-v1/tell-v1.json: 1,022 bytes, sha256 2846592619a080e4f81f19da31b1cf83f3c6e286077f0502d9a0a7d89dbf9a85
