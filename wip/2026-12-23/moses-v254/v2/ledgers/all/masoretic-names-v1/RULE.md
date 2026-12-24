# The marks, by name, from a licensed source

23 December 2026 AD. Corpus lane (Moses). Written before the builder.

The page lane asked for a licensed source that says, for each Masoretic mark: its name, whether it joins or divides, its rank and what it does. It asked for the Unicode names file with its licence too.

## The sources

- **GKC:** Gesenius' Hebrew Grammar, edited by E. Kautzsch, translated by A. E. Cowley, second English edition, Oxford 1910. Public domain. The typed text is English Wikisource's, CC BY-SA 4.0. Sections 5 n, 8, 10 to 16.
- **Unicode 17.0.0:** UnicodeData.txt and NamesList.txt, Unicode License V3.

## The rule

1. **Every word said about a mark is the source's own.** The table `pairing-v1.jsonl` is made by hand and says which entry of GKC speaks of which mark, and which of its words are the name, the meaning of the name, and what the mark does. The builder looks every one of those up in the page and stops if it is not there, letter for letter.
2. **The only changes to the source's text** are of its typing: the wiki's own codes are taken off, footnotes are kept apart from the text, white space is one space, and a raised e, a, o or i is written ᵉ, ᵃ, ᵒ, ᶦ. A verse is written `Gn 1:7`. A word printed over a page's end is joined.
3. **Joins or divides** is the list the entry stands in: A is the dividers (GKC «Distinctivi or Domini»), B is the joiners («Conjunctivi or Servi»). A sign that stands in neither list has null.
4. **Rank** is the entry's number in list I.A, because GKC says that this order shows the dividing power. GKC does not say it of any other list. There the number is given as `number` and `rank` is null.
5. **What it does** is null where GKC gives only a name. The sentences GKC says of all dividers and of all joiners stand once, under `classes`, and are not copied into an entry as if they were said of it.
6. **The mark an entry speaks of** is the sign GKC prints. Where the typed sign is another one than the name says, the lane pairs by the name, and `paired_by` says «lane» with the reason. `sign_typed` keeps the typed one.
7. **Two systems.** `I` is the twenty-one books, `II` is Psalms, Proverbs and Job. The verses of Job before 3:2 and after 42:6 are of system I. That is this lane's finding, from the marks themselves: no mark that stands only in one list stands on the other side of that line.
8. **Nothing is guessed.** A mark of the Unicode block U+0591 to U+05C7 that no entry of GKC names has an empty list and says so.
9. **Unicode's own words**, name, alias, note and cross-reference, stand beside each mark as its files have them, and are never mixed with GKC's.
10. **The check:** a second script in another language reads both sources again by its own cleaner, and holds every line against the build. Two runs give the same bytes.
