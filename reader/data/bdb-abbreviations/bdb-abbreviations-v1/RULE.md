# BDB's own list of abbreviations: the rule

Corpus lane (Moses), 22 December 2026 AD. Written and hashed before the builder.

The order: a legend of BDB's abbreviations, from BDB's own list. Then: which of them stand in each row, so a card can show a key.

## The list

1. The source is the seven typed pages of English Wikisource, printed pages xiii to xix of the 1906 book. The printed text is in the public domain. Each page's revision number is kept.
2. The wiki's marks come off. A raised part is written ^{...}. Black letter is written with the letter of that style. Italics are dropped. Nothing else changes: a line stands as it was typed.
3. A paragraph of the print holds one line of the list or several. It is cut into lines at each new form. Every line has a number, in print order. Lines 878 to 892 are the signs and the note at the end.
4. Each line has its forms, as [base, raised part or null]. Optional letters in round brackets give the form with them and without them.
5. The meaning is as typed, without the comma or semicolon that parts one line from the next.
6. «Id.» means the person of the first line of the paragraph. That is resolved in a field of our own, `id_is`. The typed words stay.
7. Where the typing slipped, the line stays as typed and our reading stands beside it in `reading`, with why: `print` when the machine reading of the scanned book has it, `sense` when only the sense gives it. The print's own oddities are not touched.
8. `kind` is ours: `word` (an abbreviation of a word), `book` (a book of the Bible), `name` (a person, a work, a version, a siglum), `sign`.

## The proofreading

9. Every line is looked for in the machine reading of the scanned print, by edit distance on letters and digits only. The proof file gives both readings and the distance. The machine reading is poor on raised parts and italics, so a difference there proves nothing by itself.

## The keys of the unabridged edition

10. The unabridged edition (M46) marks its abbreviations with keys of its own: 337. Each key gets the number of its line, or null with the reason. The edition also displays its own signs for the versions and its own names for the books. Both have a table.

## In the rows

11. One line a BDB row of the store: `[key, rank, M, hash, pieces, doubts]`. A piece is `[line, as it stands, start, length, road]`. A doubt is `[as it stands, start, length, [lines it may be]]`. Start and length count UTF-16 units, as JavaScript does.
12. Road `mark`: the edition itself marked it. The line is the one of the form displayed, if that form is in the list. Else it is the key's line.
13. Where the raised part begins with a raised form of the list, the piece is the more special line, the longest first.
14. Road `raised`: another form of the list inside a raised part. Road `read`: a form in the open text that nobody marked, read by the table in `treatment-v1.json`.
15. The table decides form by form. `yes`: read wherever it stands alone. `no`: never. The rest need a condition: a digit after it or before it, a name of the list beside it, a stem before it, the letters of the sources standing together or alone in brackets. A form that can be two things is a doubt and is not guessed.
16. Not read: English words that look like a name of the list, initials of persons, points of the compass, letters that number the senses, transliterated words.
17. The text of no row changes.

## The checks

18. A second script in another language builds the pieces again from the same table and the same sources, and must agree in full. Two runs give the same bytes. Each piece must be the letters that stand at its place in the row.
