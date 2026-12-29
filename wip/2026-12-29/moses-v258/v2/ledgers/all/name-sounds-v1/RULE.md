# How the names are said in English, from the ISBE

29 December 2026 AD. Corpus lane (Moses). Written before the builder.

## The sources

- **The names:** `names-to-find.tsv` of the page lane, 29 December 2026 AD, 2,762 words, taken as it stands.
- **The ISBE:** *The International Standard Bible Encyclopaedia*, James Orr, general editor, 1915, as CrossWire's SWORD module `ISBE` 2.2, `ISBE.zip` from crosswire.org, which its catalogue gives as Public Domain.
- **Smith's:** *Smith's Bible Dictionary*, 1884, CrossWire's module `Smith` 1.3, `Smith.zip`, Public Domain by the same catalogue. Its catalogue entry names no Encoding, so it is read as SWORD reads it then, as Latin-1.
- **The Berean tables,** `bsb_tables.tsv` of v256, for one thing only: whether the Berean labels a word as a proper name.

## The rule

1. **A word is labelled a name by the Berean** if at least one English cell of its tables holds the word whole, with its capital, beside a Hebrew word whose parsing has «proper». A word never so labelled is sent in a file of its own, with `never a proper name in the Berean tables` or `not in the Berean tables`. It is still looked up.
2. **An entry of the ISBE is a word's own** if its key is the word in capitals, or the word in capitals and then « (» with a number and «)», as the ISBE numbers the bearers of one name. Nothing else is taken as a match: no other spelling, no likeness.
3. **How it is said** is the text of the entry's first paragraph, with its tags taken off, from its start to the first «(», «:», «;» or «.», with white space at its ends taken off. It is sent exactly as it stands, in `said`.
4. **`said_kind`** says only what `said` holds: `sound` if every word of it is made of small letters, «'», «`» and «-», with «,» or «or» between them; `sound_and_words` if its first word is such a word and others follow; `none` if it is empty or its first word is not such a word.
5. **Where an entry's `said_kind` is `none` and its first paragraph is only «See» and one link,** the entry the link names is read the same way, and sent beside it with its key. That is the source's own pointer to its other spelling. No other pointer is followed.
6. **A word with no entry of its own** is sent as missing.
7. **Smith's is read the same way.** Where it prints a sound, it is sent for the words the ISBE does not have.
8. **`where`** is the module, the entry's key, and «first paragraph».
9. **The check:** a second script in another language reads both zips again with its own reader and makes every line again. Two runs give the same bytes.

## Amendment 1

29 December 2026 AD, after the first run.

1. **Point 1 is narrowed.** A word is labelled a name only where it is the one capitalised word of an English cell beside a Hebrew word parsed «proper». «Moreover» and «Meanwhile» were labelled names because they share a cell with a name. A word seen only otherwise is `never alone beside a proper name in the Berean tables`.
2. **Point 2 is widened by the ISBE's own headings.** The ISBE heads 706 entries with more names than one, joined by «; », such as «EDOM; EDOMITES». Each of those names, with its number where it has one, is a key of that entry. A heading that only begins with the name, such as «BABYLON IN THE OLD TESTAMENT», is not.

## Amendment 2

29 December 2026 AD, after the check. The last sentence of point 5 is wrong: a «See» of the ISBE points to another entry, and that entry may be another name, as KEDEMOTH points to JAHAZ. So `see_said` is the sound of the entry it names, never this word's. It stays beside the word only as the source's pointer.
