# The span store v3: the rule

22 December 2026 AD. Corpus lane (Moses). Written before the builder.

The span store holds the entries of two words or more, at every place where the words stand together. v2.1 has pieces of entries. The reissued store `3f355ab8a0d0` has whole ones, and it could not take 499 entries, nearly all because their headword is two words and no key of the store is. This store takes both.

**A run** is the letters of the words, in order. Its gaps may be a space or a maqaf, so one run can stand under more than one ink key. Every key of a run has the same records, as in v2.1.

## 1. What stands

1. Every key, every place and every `row_id` of v2.1 stands, but where 9 folds a record into another. Then the `row_id` is in `folded` of the record that stands for it.
2. The records of the sources outside the twelve dictionaries stand as the page serves them, letter for letter.
3. The 32 closed-up entries that v2.1 withheld stay withheld.

## 2. The records of the twelve

4. v245 says for each record which unit of its source it is or was cut from. The record's text is now the whole text of that unit, made as v246 makes a row:
   - BDB, both editions: the entry, its opening headword left off as in v246. The openings are in a list of their own.
   - Strong by Open Scriptures: the meaning, or the King James list. Strong by Wikisource: the entry before the King James list, or the list.
   - UBS: the definition, or the gloss line where UBS has no definition, with the glosses in the facts. Both UBS sources are one, M18, and `read_at` says who had it.
   - unfoldingWord: the sense's own words.
   - STEP's lexicon, the lexical index and biblicaltools: the text it had, which was whole.
5. A record cut from several units becomes one record for each text. The first keeps the `row_id`.
6. The facts, the label and the year are those v246 gives such a row. The marks the page had put on the cut rows of the twelve are not carried, because nothing is cut now.
7. **An entry that stands is there with all its units.** Where a run has a unit of Strong by Open Scriptures or of unfoldingWord, and the entry's own headword is that run, the entry's other units come with it: the other half of Strong, the other senses of unfoldingWord.

## 3. The entries that come in

8. Every entry of Strong by Wikisource, of UBS and of BDB unabridged whose headword is two words or more comes in, if its words stand somewhere in the text. That takes in the entries that the store had no key for, the 20 BDB records that the page held back because they were cut, and the few that have a row in the store under one word. An entry whose headword is written with a bracket, a comma or a slash is two headwords, and is left out and listed.

## 4. One record for one text

9. At one run, records of one source with the same text and the same label are one record. The first stands, the others are named in `folded`, and their numbers, senses, units and headwords go to it. It is a name only if all of them were.
10. Records of two sources are never joined.

## 5. The places

11. **A place** is a row of words, one after another in one verse, whose letters are the words of the run in order. No prefix on the first word, and no word that has both a written and a read form. The key has the gap as our text writes it. This is v2.1's own rule, and it must give all 2,845 of its places and no others for its own runs.
12. `inside_of` is the longest place that holds this one, `contains` the places inside it, `overlaps` the places that cross it, all worked out again over all the places.
13. An entry of 8 that stands nowhere is listed, with the places where only a prefix on its first word stops it.

## 6. The order

14. Names first, then phrases, as in v2.1. A record that stood keeps its order. A new one is a name if its source marks it a name or, in BDB, a people. New ones go after those that stood, by source and then by unit. Then the records are numbered from 1.
15. A new record's `row_id` is the first 16 hex of the sha256 of the source, a bar and the unit, such as `M46|BDB18` or `M14|H1032 King James`.
16. Each record of the twelve names its units in `units`.

## 7. The grade

17. The span grade of v169 is worked out again over the new store by its own rule and its own builder, in the same line shape. The page's `held` is made from it and is not in this store.

## 8. The check

18. A second script in another language makes the runs, the places and the units again from this rule, and holds every text against the rows of the reissued store, and against the list of entries with no key.
19. Two runs give the same bytes.
