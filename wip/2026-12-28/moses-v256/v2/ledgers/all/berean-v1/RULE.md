# The Berean tables, a row for each Hebrew word

28 December 2026 AD. Corpus lane (Moses). Written before the builder.

## The source

The Berean Standard Bible's own download files, taken from bereanbible.com on 28 December 2026 AD: `bsb_tables.tsv` (the translation tables), `bsb.txt` (the text) and `bsb_usfm.zip`. They are kept as they came, with the address, the day and the server's own headers. The licensing and terms pages of berean.bible are kept the same way.

## The rule

1. **A row for each Hebrew or Aramaic word of the tables**, that is, each table row whose `Language` is Hebrew or Aramaic and whose Hebrew cell is not empty. The rows stand in the tables' own order.
2. **Their address** is `Heb Sort`, the word's number in the Hebrew order. `BSB Sort` is its number in the English order. `Verse` is their number of the verse. All three are copied as they stand.
3. **The verse** is the reference of the tables' `VerseId` cell. The tables print it on the first row of a verse only, so a row takes the last one printed above it. It is the English numbering of the Berean Bible.
4. **The cells are copied letter for letter:** the Hebrew, the Strong's number, the English, and the quote and punctuation cells beside it. Nothing is trimmed.
5. **`english_sha256`** is the sha256 of the English cell's bytes in UTF-8.
6. **`english_kind` says what the cell holds and nothing more:** `empty`, `dash` for a cell that is «-» with its spaces, `vvv` for a cell that is «vvv» with its spaces, else `text`. Nothing is filled in.
7. **Rows that are not Hebrew words** are counted and not made rows: the empty slots, and the few rows with no Hebrew but some other cell filled, which are listed apart.
8. **Coverage** is counted for each of the 39 books, by its words and by its verses.
9. **The check:** a second script in another language reads the files again and builds every row and count. Two runs give the same bytes.
