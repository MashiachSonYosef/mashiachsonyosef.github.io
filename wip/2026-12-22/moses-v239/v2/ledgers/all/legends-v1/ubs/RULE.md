# The UBS dictionary by its own legend: rule, written before the builder (22 December 2026 AD)

Step 1 is UBS's own word: the README of the open dictionary, and what UBS shows and says on its own site. Step 2 is what a card may show from that alone. Step 3 compares what the store serves.

1. **UBS's own unit is the lexical meaning** (LEXMeanings in its file). Each has one short definition and a list of glosses beside it. A definition's signs mark parts of that one definition.
2. **The parts.** The short definition is cut at = ► ◄ ≈ and nowhere else, as UBS's own site cuts it. Each part takes the site's own English label. = Description, ► Function, ◄ Source, ≈ Association. Where the meaning has one lexical domain and its name holds «Names of People», ► is Social role/status and ◄ is Lineage/ancestry. A closing semicolon and the blanks at a part's ends go.
3. **What stands before the first sign** («literally: …; hence:», «meaning unsure;») is kept in its own field, `before`. UBS's site leaves it out. A definition with no sign stands whole in `before`.
4. **The tags.** A link `{L:word<…>}` is given as its word, a cited work `{A:name}` as its name. A Scripture reference is opened to its place by the README's own key, as 1 Chronicles 3:19. A footnote tag is dropped from the parts. `def` keeps the field byte for byte.
5. **The glosses** are listed as UBS lists them. `gloss_line` joins them with a comma and a blank, as UBS's site does.
6. **Two files of meanings**, one shape: v0.9.2, which the store's rows were made from, and v0.9.4, the pinned one. One line for each entry (MainId). UBS renumbers between versions, both the entry (MainId) and the meaning (LEXID). So each file is read only with its own numbers, and nothing is joined across the two by number.
7. **Rows to meanings.** One line for each key of the route store (v236) that holds an M18 row. A row is met first by the entry row-entries v1.3 names for it, then by its text inside that entry in v0.9.2: the definition without its opening =, or one gloss. All meanings of the entry that hold the text are named. A row whose text is not found is listed with none.
8. Nothing served is changed.

Amended after the first run, the same day: rule 4 opens a Scripture reference instead of dropping it, since «according to of Pedaiah» does not read. The served rows had dropped it, so rows are met with it left out, and with spaces and invisible marks set aside. Rule 6 first said only the meaning's number moves. The entry's number moves too.
