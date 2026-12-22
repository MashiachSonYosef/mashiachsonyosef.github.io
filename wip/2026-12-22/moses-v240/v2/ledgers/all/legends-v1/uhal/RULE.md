# The unfoldingWord lexicon by its own legend: rule, written before the builder (22 December 2026 AD)

Step 1 is unfoldingWord's own word: the documents that stand beside the entries, and what every entry file says of itself. Step 2 is what a card may show from that alone. Step 3 compares what the store serves.

1. **The unit is the numbered Sense.** The file gives each sense a Definition, Glosses, Explanation and Citations. The Glosses line is one line of English equivalents for that sense. Nothing in the documents says a semicolon divides meanings, so a line is never cut into several readings.
2. **The entry names its source.** «BDB Reference» gives an entry of the Open Scriptures Hebrew Lexicon by its id, and the README says the lexicon starts from there. So each entry is laid beside the BDB entry it names, in the held copy of that lexicon.
3. **How they are laid side by side.** All `<sense>` elements of the BDB entry in the order they open, each with every `<def>` inside it, inner senses included. An entry with no `<sense>` is one sense with all its `<def>`s. Blanks are folded to one, the items of a Glosses line are what stands between semicolons, and the two lists must be the same word for word, or the entry is listed as different.
4. **Gathering senses.** Where a BDB sense holds inner senses, unfoldingWord's line for it repeats theirs. `own` is what stands in that sense and in no inner one. `gathers` names the inner senses by unfoldingWord's own numbers. A sense whose `own` is empty and which gathers others is a heading, not a reading.
5. **`bdb_label`** gives what BDB has at each level, the number or letter, or the stem where the sense opens with one. unfoldingWord left these out.
6. **`left_out`** lists the `<def>`s of a BDB entry that stand in none of its senses, where it has senses. unfoldingWord does not have them.
7. The published Glosses line is kept as it stands in the file, in `glosses`, without the line break.
8. **Rows to senses.** One line for each key of the route store (v236) that holds an M7 row. A row is met by its Strong's number, then by its text among the items of that entry's senses. The senses that hold it in `own` are named first, then the gathering ones.
9. A headword and its BDB entry's first word are compared by letters alone, the vowels and accents left out.
10. Nothing served is changed.

Amended after the first run, the same day: rule 3 counts a BDB sense written as an empty mark as a sense, since unfoldingWord counts it. Each sense now also lists `places`, the links of its Citations opened as book, chapter and verse with unfoldingWord's own book codes in small letters and its own numbering. Six links are empty in the files and give no place.
