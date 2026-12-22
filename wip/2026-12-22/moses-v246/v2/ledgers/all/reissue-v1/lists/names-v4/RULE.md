# Name rows v4: the rule

22 December 2026 AD. Corpus lane (Moses). Written before the builder ran.

**What it is.** The rows of the store of relay v246, store_version `3f355ab8a0d0`, that their own source marks a name. It takes the place of name rows v3 (relay v236). The two later lists (relay v213, 22 rows; relay v219, 6 rows) stand as they are, and no row is on two lists. The places of names v1, with v219's addition, are not touched.

1. **Names v2's rule stands:** a row is a name where every entry it carries is marked a name by its own source, and by nothing else.
2. A row that stands with the same text keeps v3's line. UBS's rows are excepted, since they carry other meanings now.
3. A row that is new, or whose text changed, or that is UBS's, is read again in its source's own file, and its marks are quoted as names v2 quotes them:
   - **UBS (M18):** the part of speech of each meaning it carries. Entries: the meanings' ids.
   - **Strong's (M14):** the part of speech of its number in Open Scriptures' edition. Entries: the numbers.
   - **BDB unabridged (M46):** the part of speech of its entry.
   - **MACULA (M3):** `class` noun and `type` proper on every word of the file that has the row's letters and its English. Entries: those words' own ids.
   - **STEP's words (M4):** a grammar code that begins Np on every run of parts with the row's letters and its English. Entries: the file, the line and the parts, in the STEP the lane is pinned to (5de0a47f). The older lines on this list are of the STEP before it.
   - **STEP's lexicon (M19):** its Morph column. Entries: its numbers.
   - **unfoldingWord (M7):** its `Part of Speech` value, which begins «Noun Proper».
   - **Davidson (M97):** two marks of his print. Where he writes «pr. name» at a sense, the mark is `printed pr. name`. Else his form for the article of a person or a place: it opens with the meaning of the name in round brackets and then says who bore it, and the mark is `printed (meaning of the name) and its bearer`. Names v2 did not read him, since the lane had only its own wording of his marks then; relay v242 typed the articles as printed. The second mark is a form of his and not a word of his, so it is written apart and can be taken off alone. Entries: the box of the article.
4. A row whose source does not say so for every entry is not marked. The store has none such, and the builder stops if it meets one.

**What must hold.** The rows of the three lists together are exactly the rows of the store that carry the mark. Two runs give the same bytes.
