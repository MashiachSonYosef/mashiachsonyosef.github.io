# Each dictionary by its own rules, its units never cut smaller (whole-units-rule-v1)

19 December 2026. The ask: the serving lane's letter `wip/2026-12-19/FOR-MOSES-2026-12-19-each-dictionary-by-its-own-rules.md` on the notes branch `claude/awesome-hypatia-2pxz43` (commit 3e9ab157bc). Corpus lane (Moses), v230. Written and committed before the runs of this ship (`run-1/`, `run-2/`). It is the rule this morning's trial run on the same branch followed (`wip/2026-12-19/each-dictionary-whole/`), set down again unchanged in substance, so the runs of this ship stand on a rule that was in the tree before they started.

## The owner's words

- «lets not force a definition to be smaller just for aesthetics»
- «we want to parse every dictionary exactly by its own rules so if strong likes long winded run on sentences let him»

## The rule

1. **The unit served is the smallest unit the dictionary itself marks, never smaller.** A dictionary's marks are its own numbering, its own field boundaries, and its own separators where it says what they separate. Where it marks nothing inside a definition, the whole definition is the unit, however long.
2. **A field that is not a definition is served whole and named for what it is.** Strong's King James usage list is the King James list, not a definition.
3. **Byte for byte.** A rebuilt unit is the dictionary's own text as the served dictionary store holds the record (`reader/data/dictionary-store`), with markup tags taken out and nothing else changed. Where the route store already serves that same unit under the same source at the same key, its bytes (and its made spaces, which close at print) are kept, so a unit is never served twice.
4. **Three roads cut a row today, and each is undone where it falls inside a unit:**
   - a catalog route that is a proper part of the dictionary's field (the route text is a piece of the definition field);
   - a division the ledger wrote (`row[7]`);
   - a part the print slot names (`row[8]` holding texts).

   A print slot that drops only marks (a source's markup, such as Wiktionary's `''italics''`, or a closing stop) and no word is not a cut and stays. A print slot that names no pill (`row[8] == []`) prints nothing, so nothing is smaller; it stays as it is and is counted apart. The words that open a numbered sense, which print as a note (sense-openings-rule-v1), are not a pill and are counted apart.
5. **Every rebuilt row says which field its text is** (slot 11 of the row).

## Per dictionary

Each entry gives: what the dictionary treats as one entry; what it treats as one sense or one definition, by its own marks; which fields are something else; and the unit served. Quotes in «» are the dictionary's own words, or its file's own field names, as `reader/data/dictionary-kinds-v1.json`, the corpus lane's declarations (`reader/data/ledgers-v1/<source>/declaration.json`) and the records in the dictionary store hold them. Where a quote is the lane's report of a source rather than the source, it says so.

### Strong's Hebrew dictionary (1890)

**Open Scriptures file, HebrewStrong.xml (M9).**
- Entry: one `<entry id="H…">`.
- Inside the entry the file has its own fields: `<source>` (the derivation), `<meaning>` (the definition) and `<usage>` (the King James list). Inside `<meaning>`, `<def>` tags mark glosses within the sentence. The lane's declaration: «a meaning field whose glosses are tagged and a usage field that holds the King James list; it carries no key to its signs (no schema file and no documentation file in the copy)».
- Unit: the `<meaning>` sentence whole. Strong's numbers no senses inside it; its semicolons join clauses of one definition. The `<def>` tags are the file's markup of words inside that sentence, not definitions of their own. The brief names this unit for Strong's: «its meaning sentence».
- Something else: `<usage>`, served whole and labeled «King James usage list (<usage>), not a definition». `<source>` is a derivation and was never served.

**Hebrew Wikisource edition (M14).**
- Entry: one `==N==` section, one line of Strong's text.
- The print's own key, as the lane's declaration reports it from the scan's front matter: «PLAN OF THE BOOK, item 6 … (after the punctuation-mark :-- come the renderings of the Authorized Version, conveniently condensed)». This is the lane's report of the front matter; the scan text is on the lane's machine and not in this tree. The edition writes that mark as «:».
- Unit: the text before that «:» (Strong's derivation and definition; the edition does not mark the derivation apart), whole.
- Something else: the text after «:», served whole and labeled «King James usage list».

### Brown-Driver-Briggs (1906), the Open Scriptures edition (M5)

- Entry: one `<entry id="…">`; senses `<sense n="1">`, `<sense n="a">`.
- The edition's own documentation, as the lane's declaration quotes it (HebrewLexicon.pdf and BdbSchema.xsd at commit 21c9add): «the def element holds a definition that BDB sets in bold or in italics», and «Normally, each in a series of definitions will have a separate» element.
- Unit: one `<def>`, whole. So «gods», «angels» are whole units here, while «cause» cut out of «cause to grow», or «collect» and «assemble» divided out of «collect, assemble», are smaller.

### Brown-Driver-Briggs (1906), the unabridged edition (M46)

- Entry: one record (`BDB430`), README line 1: «# The Brown-Driver-Briggs Hebrew and English Lexicon».
- Its marks: numbered points (`<b>1.</b>`, `<b>a.</b>`); inside them, marked stretches. The lane's declaration: «its tags show the structure only: the entry's main gloss (highlightword), its marked glosses and translations of verse phrases (highlight)».
- Unit: one marked stretch (`<highlightword>` or `<highlight>`), whole. Where this edition marks «rulers, judges» as one stretch, that stretch is the unit. A text that stands in no marked stretch belongs to its numbered point, and the point is the unit.
- A stretch whose closing mark (a colon or stop inside the tag) the store left off is the same words: not counted smaller, not respelled.

### STEP's TAHOT (M4) and MACULA (M3)

- Entry: one word at one place. TAHOT's own header names the field: «Translation». MACULA's field is the English beside one morph surface.
- Unit: that field whole. TAHOT has no smaller rows; its 341 rows that print no pill stay as they are. MACULA has 5 rows whose print dropped words.

### STEP's TBESH (M19)

- Entry: one extended Strong's number. Its field description for the gloss: «These were created by Tyndale scholars».
- Unit: the Gloss field whole. Its colon («belly: abdomen») is inside one gloss; the file does not say it separates two.

### The UBS Dictionary of Biblical Hebrew (M18)

- Entry: one `MainId`. Its record's own fields: `LEXMeanings[]`, each with `LEXSenses[]`, each with `DefinitionShort` and `Glosses[]`.
- Unit: one `DefinitionShort`, whole; one item of `Glosses[]`, whole. A semicolon inside a `DefinitionShort` is inside the unit.

### The SDBH as HiperBiblia gives it (M17)

- Entry: one page. Its summary line after «EN» lists the entry's glosses; the lane's declaration: «every route is one item of it, the items parted by its semicolons outside round brackets», and in the senses part «a middle dot … parts the renderings of one sense there».
- Unit: one item of the summary (one gloss of one sense), whole. So SDBH's «judges» at אלהים is a whole unit. A row cut out of an item, or an item divided at a comma, is smaller.

### Classical Hebrew Words (M23)

- Entry: «one record for each headword and homonym number, each with one field gloss» (the lane's declaration, describing its copy).
- Unit: the gloss field whole.

### Davidson's Analytical Hebrew and Chaldee Lexicon (M97)

- Entry: one word, as the lane's review wrote its definition «from the printed page».
- Unit: that definition whole (its «I. … II. …» numbering stays inside it as written; the review did not part it).

### The Open Scriptures Hebrew Lexical Index (M33)

- Unit: its row's text whole. A print that dropped «Compare» dropped a word, so it is counted smaller.

### The unfoldingWord Hebrew-Aramaic Lexicon (M7)

- The lane's declaration: «each sense with a Glosses field whose items stand between semicolons». README: a gloss is «English translation equivalents in one or a few words».
- Unit: one item of a Glosses field. No row is smaller today.

### The BiblicalTools Living Lexicon (M45)

- No self-description. Unit: its row's text whole.

### Kethoneth Yoseph (1887) (M184)

- «a hand-book of Hebrew abbreviations, with their explanations in Hebrew and English». Unit: one explanation of an abbreviation (the review joins an abbreviation's several explanations with semicolons, and each is its own). A comma inside one explanation is inside the unit.

### English Wiktionary's Hebrew and Aramaic entries, as Kaikki gives them (M11, M13, M25, M50, M69; M60, M72, M177)

- Entry: one record, «"lang": "Hebrew"» or «"lang": "Aramaic"». Its own fields: `senses[]`, each with `glosses[]`.
- Unit: one item of `glosses[]`, whole. Commas, semicolons and colons inside one gloss are inside the unit.

### English Wiktionary's translation tables (Kaikki, DBnary) (M34, M78, M103, M37)

- One translation under one English entry and one sense label. Unit: the English headword field whole. No row is smaller.

### Hebrew Wiktionary (five partitions)

- Its own name «ויקימילון». Unit: one English translation as the entry gives it. A comma inside it is inside the unit.

### PanLex (M21, M42)

- Its table header: «id langvar txt txt_degr meaning langvar_uid». Unit: one `txt` (or one definition) whole.

### ConceptNet 5.7 (M1, M22)

- «The source has no entries: it holds edges between a Hebrew node and an English node» (the lane). Unit: one English node. No row is smaller.

### OmegaWiki (M32)

- Unit: one DefinedMeaning's definition, whole.

### MUSE (M6, M62)

- «each line of its two files is two columns split by a tab» (the lane). Unit: the English column. No row is smaller.

### Hebrew Wikipedia's titles (M15)

- Unit: the English title as the langlinks table holds it. «Tancred (disambiguation)» is the title; «Tancred» alone is smaller.

### Wikidata's Hebrew lexemes (M2, M61, …; M10, M28, …)

- Unit: one sense gloss, whole. A slash or comma inside a gloss is inside it.

### Hebrew WordNet (M43, M57)

- «Hebrew Wordnet»; «WordNet Release 3.0»; «Open English Wordnet». Unit: the synset's definition, whole. A synset's gloss holds the definition and then its examples in quotes; the examples are not a definition and were never served.

### Lexibank (M64)

- «Lexibank Analysed v2.2». Unit: one Concepticon gloss whole: «THUNDER (VERB)», «LONGING (WISH)».

## Not done here

- The dictionaries beside the store (the Jastrow overlay, the Samaritan overlay) and the span store's records: not rebuilt in this run. They are outside `reader/data/route-store`.
- The witnessed orders: the corpus lane shipped them as texts and credits (`reader/data/witnessed-orders-v2.7`). Where a shipped text was a piece, the lane has to ship them again over whole rows. See the letter, FOR-ELIJAH-v230.md.
