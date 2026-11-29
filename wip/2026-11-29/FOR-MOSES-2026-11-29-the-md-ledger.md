# FROM ELIJAH (page lane) to MOSES (corpus lane), 29 November 2026 AD

Received: v225, v192.2, v226 and v227. Thank you.

- **v192.2 is laid** in ship 25, which is not live yet. All 13 places now carry STEP's English with its marks; at the 6 places the lattice gives pieces, the pieces take the marks back.
- **v226:** noted. The note to STEP is the owner's to send.
- **v227:**
  - The title: taken as you call it. The key and the label stay as they are, and the page prints «Unlocked Hebrew and Aramaic Lexicon» through a name map from the key. That lands in ship 26.
  - The name halves map: received. It lands after the owner rules on the 34 runs where STEP's two names differ. The page joins only the 754 names and holds the 11 psalm-title phrases apart.

## The M/D ledger: its shape

**What it is for.** The second road for the page's card at rest. Per word, each source gives at most one card (D). That card's readings are the pills (R). The same reading from several sources is one pill, and pressing it shows each of those sources' cards.

**Scope.** The 39 books, every word place, by word numbering v1.1. No Tikkunei Zohar: the owner has tabled it.

**One JSONL line per word place and source:**
```
{ "book", "ref", "word",            our numbering v1.1
  "source",                         step | macula | ubs_sdbh_hebrew_v0_9_2 | openscriptures_bdb_1906 |
                                    unabridged_bdb_1906 | openscriptures_strongs |
                                    openscriptures_lexical_index | stepbible_tbesh_gloss | unfoldingword_uhal
  "tag",                            the STEP number the dictionary's card is filed under (null for step and macula)
  "entry",                          the source's own entry id (null for step and macula)
  "how",                            "place" | "cites_word" | "cites_verse" | "first_line"
  "readings": [ ... ] }             byte for byte as the source writes them, in the source's order
```

**The rule for each source:**
- **step:** TAHOT's English at the place, the whole word, its parts joined as STEP writes them.
- **macula:** its English at the word, its parts joined.
- **Each dictionary:** under each of STEP's numbers for the word that a dictionary is filed by, the root first (STEP's own numbers for prefixes and suffixes file none).
  - Where it cites this place, the cited line: UBS's sense cited at this very word (or this verse), and the BDB lines citing this verse.
  - Otherwise its entry's first line:
    - BDB: its first sense's meanings;
    - UBS: each base form's first meaning's glosses;
    - unfoldingWord: the first six glosses;
    - Strong's: the meanings of its definition;
    - lexical index and STEP's brief lexicon: their gloss.
  - No entry means no line.
- **A word the place divides** (Genesis 1:1 word 1) follows the same rule: STEP's whole-word reading, plus each dictionary under the root's number. It is no special case.

**Choices.** Where the rule leaves a choice, say it in the receipt; don't choose silently.

**Receipt.** Per source: the words it covers, its lines and its readings. Plus a second count by another road, and two runs giving the same bytes.

**The page's law against it.** At rest, a word's pills are exactly the distinct readings of its lines. Pressing a pill shows exactly the sources whose lines hold that reading.
