# The reissue of the store, part A: the rows themselves. Rule, written before the builder (22 December 2026 AD)

It builds mends 1 to 30, 35 and 36 of `reissue-mends-v1.md`, with `reissue-mends-v1.1.md` laid over it. The base is v236's store, store_version 376ef288c0d3. Only rows of the twelve dictionaries change. Every row of any other source stays as it is.

**The principle, from v1.1.** The text of a row is the text of its source. What is taken off, put right or noted stands beside it, in a field that says so.

## 1. The fields

They stand in the row's facts, slot 10, beside those that were there (`n`, `b`, `name`, `t`, `opens`, `collocations`, `picked_at`). Names in alphabetical order, none empty.

| field | on | what it says |
|---|---|---|
| `work` | M9, M14, M5, M46, M17, M18, M4, M19 | Strong, BDB, UBS or STEP: whose work the row is. The index says it too |
| `senses` | M3, M4, M19 | `[[sense number, places], …]`, most places first. M19: the numbers alone |
| `also` | any of the twelve | `[["M3" or "M4" or "M19", senses], …]`: that source reads the same words here, and has no row of its own |
| `shown` | M4, M33, M45 | the text without what its own source says to leave out, or without a pointing word that lost its reference. There only where it differs |
| `respelled` | M4 | our spelling where the bracket cut a word, as loyalty for loyalti<es>. It is ours |
| `nothing_shown` | M4 | 1 where nothing but bracketed words stands in the row |
| `witness` | M4 | STEP's letters for the witness, where the row is a variant reading |
| `moved` | M4 | 1 on the 20 rows where the English «the» stands behind the word, against STEP's file |
| `repeats` | M4, M33, M45 | `[rank, M]` of the row of the key that has the words of `shown` |
| `plus` | M9 | Strong's own King James list where Open Scriptures lost its + |
| `strongs_definition` | M9, M14 | Strong's own definition where the edition's differs |
| `ubs` | M18, M17 | `[[meaning id, [glosses]], …]` in UBS v0.9.2 |
| `read_at` | M18, M17 | where the meaning was read: M18 is UBS's file, M17 Hiperbiblia |
| `sense`, `stem`, `head`, `phrase`, `after` | M7, M97 | the sense's number and what stands with it in print |
| `glosses` | M7 | unfoldingWord's line as published, where the row's text is not the whole line |
| `bdb_word` | M7 | the word BDB's entry opens with, where it is another word by its letters |
| `whose` | M7, M33, M45 | whose words they are, by v240 and v242 |

## 2. The order of the work

Strong, UBS, unfoldingWord, the lexical index and biblicaltools, Davidson, BDB, MACULA, STEP. The last two ask which rows of the others still stand.

**Strong**
1. An M14 row that is entry text run on is cut where Strong's King James list begins: at the last «: » outside brackets; else at the last typed dash (`:--`, `; --`, `:-`, `; -`); else at a dash alone; else at a colon where the brackets before it do not balance; else at a colon between two brackets with no blank. The row keeps the definition, and the list is a new row at the same rank, as every other M14 pair stands. What has none of these stays whole. v237 counted 316 of 373. It missed the dash with a blank after it and the 16 rows of H3925, so 357 are cut and 16 stay.
2. The 10 rows of M9 labelled «unplaced» take the label of the King James lists.
3. `plus` goes on the M9 list row whose number has it. `strongs_definition` goes on the definition rows of H1942, H6465 and H8628.
4. The 2,913 entries of M14 with no row land by section 3.

**UBS**

5. One row for each key and definition. The definition row of M18 keeps its rank and its text. The gloss rows of M18 and the rows of M17 fold into the row of their meaning. Meanings of one key with the same definition share a row.
6. Where a meaning has only M17 rows, a row of M18 stands at the first one's rank. Where a meaning has no definition, its gloss line is the text. A definition that points to a verse has the place opened, by UBS's own key; its served row lost the place, so it is retexted.
7. A meaning with no row anywhere lands at its lemma's key if the store has that key.
8. Hiperbiblia renderings that stand nowhere are on the row of their meaning, in `ubs`. The M17 row that names no UBS meaning stays, as M17.

**unfoldingWord**

9. One row for each sense with words of its own, at each key where its entry has a row. The text is its own words joined by a semicolon and a blank. The first row of the sense keeps its rank, the rest fold. Senses of one entry with the same words share a row. A gathering sense has none. The year is BDB's 1906, but for H215, H216 and H3974.

**The lexical index, biblicaltools**

10. The text stays. `shown`, `whose`, `repeats`. The years 1890 and 2026 are taken off.

**Davidson**

11. The rows give way to the 107 printed senses of the 45 articles, each a piece of the article as printed. An old row folds into the sense that has its words. The year is 1855.

**BDB**

12. The 3,607 entries that a default pick names and that have no row land by section 3, by v236's rule for a row. They are all of the unabridged edition.

**MACULA**

13. `senses` on every row. A rendering that stands nowhere under its key lands. Where one of the twelve still has a row there with the same words, letter for letter, that row carries `also`. Where only a source outside the twelve has them, or the row that had them is folded, the rendering lands as M3's own. Where M3 has the same words in other capitals, both stand, since the text of a row is the text of its source.
14. The year 2022 on 184 rows. The three slips on ו are struck: MACULA has no such words there.

**STEP**

15. M4: `senses`, `witness`, `moved`, `shown`, `respelled`, `nothing_shown`, `repeats`. No text changes and no row is folded.
16. M4: at every place whose reading has no row of STEP's, by 13's rule: `also` on a row of the twelve with the same words, else a row of its own. A key the store does not have is made.
17. M19: the same for every Gloss whose key the store has.
18. The 403 years are taken off.

## 3. Where a landed entry stands

At the key of its headword's letters, if the store has it. Else at the key where M9 has its Strong's number. Else, a single word gets a new key. A name of two words with no key is not landed here. It is listed whole, for the span store in part B.

A landed row takes the first rank after the last one its key has used or lost. A rank that was struck is never given again. Where the source already has a row at the key with the same text and label, nothing is doubled: the facts are joined.

## 4. The ledger, mend 35

`row-ledger-v1.jsonl.gz`, one line for each row that changed, in the order of the store: `{k, was: [rank, M, hash], what, now: [[rank, M, hash], …], why, fields, year}`.

- `what` is kept, retexted, folded, gone or landed. A landed row has no `was`, a row that is gone no `now`.
- `fields` names the facts that were added or changed. `year` is `[was, now]`. `label` is there where the label changed.
- The hash is the first 16 hex of the sha256 of the row's text.

A row in no line is as it was, byte for byte.

## 5. What must hold

- Rows before, less folded, less gone, plus landed, is rows after.
- Inside a key the rows are in the order of their ranks, and no (rank, source, text) stands twice.
- No row of another source has changed.
- Every fold leads to a row that stands.
- A row's text is met in its source's own file, for every row landed or retexted.
- Two runs give the same bytes. A second script, in another language, reads the new store and the ledger, and walks from one store to the other.
- No machine path in any file.

## Added while the builder was written

The rule above stands as it was sealed. These lines come after it.

1. Step 14, the three slips on ו. The stated reason was false. MACULA's own file has the words in its `english` column, at 1 Chronicles 7:34, Ezra 10:29, 2 Chronicles 35:9 and Isaiah 65:9. The rows stay, with their senses.
2. UBS. `n` is not spread from folded rows. `collocations` and `picked_at` pass on only from a row that folds into one meaning.
3. `also` goes on the first row by rank that has the same words.
4. M4's `repeats` looks at STEP's own rows. M33's and M45's look at the rows of every source.
5. M19 lands wherever the store has the key once M4's new keys are made.
6. The senses of a landed M4 row are counted over all of STEP's text, as v241 counted the rows that stood.
7. Davidson. An old row that holds several senses folds into each of them. That is three rows. Eleven old rows were a printed sense already: they stay, and take the year and the facts.
8. A row whose only change is `work` has the reason «whose work the row is».
9. The builder goes over the bench twice. The first pass learns which keys the sections make. The second lands every entry with those keys in sight. Without it 35 entries of Strong's and UBS's were set aside for want of a key that another section made a moment later. The two passes must make the same keys.
10. The lexical index and biblicaltools are read last, so that their `repeats` see every row that landed.
11. A UBS entry with no Hebrew Strong number gives its rows no `n`.
12. A text of Strong's that two entries share has one row. The definition it shows is the first entry's. That is 35 rows.
13. A row of UBS's is a name where UBS's own part of speech is «name» for every meaning on the row. Its domains do not decide it.
