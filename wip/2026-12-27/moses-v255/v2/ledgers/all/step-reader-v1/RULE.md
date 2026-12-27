# STEP's reader, as it shows the 39 books

27 December 2026 AD. Corpus lane (Moses). Written before the builder.

The page lane asked for STEP's own reader as a source: each piece of the Hebrew text THOT with its English vocabulary line, and the entry that opens when a word is pressed.

## The source

STEP's own program for Windows, 26.9.3, signed by STEPBible. It was unpacked, not installed, and run on one computer with no way out to the internet. Nothing was asked of the live site.

## The rule

1. **A word row is what the program's page shows.** The chapter is asked for with verse numbers, vowels, accents, the Hebrew vocabulary and the English vocabulary on. One row for each piece, in the order it stands. `strong`, `hebrew`, `vocab_hebrew` and `vocab_english` are its characters as they are, with the page's own two no-break spaces after each Hebrew piece. Nothing is tidied, and what looks like a slip stays.
2. **`verse`** is the chapter and verse of the reader's own label. The reader gives one numbering for THOT, the Hebrew one.
3. **An entry row is a part of the entry**, in the reader's order: `hebrew`, `transliteration`, `gloss`, `short`, then `meaning`, one row for each paragraph. A paragraph ends at `<br>` and before `§`. `brief` and `type` stand last. They come with the entry, and the panel does not print them under Meaning.
4. **The Online Bible definitions are left out.** STEP says of the Meaning field that it is «based on the Abridged BDB by Online Bible» and that permission should be gained from Online Bible before use. So `text` is empty and `left_out` says ONLINE_BIBLE_PERMISSION. For an entry of the type `word` or `verb` the whole of Meaning is one such row.
5. **What is STEP's own in a name's Meaning stays.** For every other type a paragraph stays if it stands in the record of the same number in STEP's names file TIPNR, CC BY 4.0. They are held together by their letters and digits only, since the two files mark references in different ways. A paragraph that opens with `§` is left out always. Any other paragraph that is not found there is left out too.
6. **A left-out row is never silent.** It keeps its place and its number, so that the page can put the next source's answer there and say that it did.
7. **Related words** stand in a file of their own: the list the program gives with the entry, and the table it groups the senses and names by.
8. **Nothing is taken** from any other text or language that the program holds.
9. **The check:** a second script in another language reads the program's raw files with no help from the program, builds every row again and holds it against the build. Two runs give the same bytes.
