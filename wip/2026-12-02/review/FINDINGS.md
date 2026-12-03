# Review findings after ship 32 (live main 71218dc602)

## 1. UBS definition lines stand as pills on the home page's title cards (2 December 2026)

The owner, on Jerusalem's «town»: «if UBS says formerly then it is a specific town, so town generally doesnt fit so it
was a good prune, and also red flags we had a bad cut on UBS by comma (maybe already fixed)».

- The comma cut: retired. tools/gloss-store-v1.mjs records that the page's guessed comma rule for the dictionaries
  (sense-split-v1) retired on 7 November 2026, when every store source came under a ledger. The store's UBS row for
  Jerusalem is today one reading, the whole definition line; cut at its first comma it would have given «town»
  (likely the «town» the owner remembers; not shown from history here).
- What is still wrong: the store's UBS rows (M18, declared «exact definitions and glosses») hold both UBS's glosses
  («to ponder») and its definition lines («man; ◄ son of Micah; tribe of Benjamin», Jerusalem's «town, formerly
  referred to as Salem and Jebus;◄ …»), with nothing in the row saying which. 21,732 M18 rows; 6,907 readings carry
  the definition line's marks (◄ ► = «also known as» «formerly») (tools/scan.mjs).
- The reader's card makes UBS pills from glosses only (place-card-v1.mjs meaningsOf / firstLineOf: LEXSenses Glosses);
  the definition line prints inside the entry. At rest no card in the 12 chain books carries definition-line text; the
  default picks carry none (their «formerly» is תמול's own reading).
- The home page's title card (#wcard) makes a pill of every store row: of 59 words the home page prints, 2,283 pills,
  90 of them UBS definition lines with the marks (tools/door.mjs), e.g. Ruth «woman; ◄ from Moab; ► wife of Mahlon…»,
  Amos «man; ► prophet; shepherd of Tekoa», Esther «woman whose Hebrew name was Hadassah; …». Lines without the marks
  («supreme secular and male ruler of a nation or people; …», «construction surrounded by walls…») are definitions
  too and are not in the 90.
- The tabled older card (?rail=all&card=spelling) reads the same store rows.
- Proposed (page lane): the title card takes UBS's pills as the reader's card does, from the entry's glosses, and
  prints the definition line in the record, not as a pill. Or the corpus lane marks each M18 row gloss or definition.

### The owner's ruling (2 December 2026): «can you fix the homepage to pull from the same as regular cards»

Plan (ship 33, the lead):
- tools/build-title-cards-v1.mjs (new, a round step «titles» between chain and door): for each served book, the title
  words' places in its first verse (titlePlacesOf: the rule titleLineAt already reads the definitions column by, now
  one function both use); readCards (tools/card-readings-v1.mjs) reads section 0 at rest; each title word's card kept:
  the pills in the card's order, the one pressed, the card each press shows (name), and, pressed in a second visit, the
  row each press shows (name, license, line, credit). data/title-cards-v1.json, read_off.files fingerprints.
- tools/build-front-door-v1.mjs: refuses a record not of this tree (whyNotOfThisTree); a title word with a card opens
  the recorded card; a word with no place opens with no pills and one sentence why; the store fetch leaves the card.
- Checks: check-door-word-card-v1 (and the door's others) taught; the home cards compared with the reader's.
- Words: 67 buttons, 59 keys; 48 title-word buttons over 39 books (25 with a place); 19 shelf and filing names.

06:20Z: ship 33 in progress (s13 at main 71218dc602): build-title-cards-v1.mjs written and run (25 books, 26 title words, 14 books with no place; no definition marks in any pill or row); the door builder reads it (refused unless of this tree), titleLineAt by titlePlacesOf, the card client rewritten (no store fetch); round-v1.sh gains «titles». ship33-wip.patch here. Next: round steps titles,door; then the door checks.

06:45Z: round steps titles,door passed (142 s). The door: 67 words opened, 26 cards the reader's pill for pill, 41 with no place (14 books' title words and the shelf names) say «No card: …», 0 definition marks, 0 page errors. Checks taught: check-door-word-card-v1 (laws 1, 1b; the record read again off the reader), check-made-spaces-v1 M8 (a door that prints no store row carries none of the three). The door's checks running alone (s33w/alone).

07:15Z: every check this ship touches passes or fails as on ship 32; commit text and ship33.sh in wip/2026-12-02/ship-33/; shipping.

## 2. A vowel-matched card, beside the position-matched one (3 December 2026, the owner)

«or maybe we end up offering both, its just more future work for /toggles/ if you want to add a one liner, but right
now offering a specific and absolute correct product is nice as if nothing else an exploration tool, i guess the hebrew
that doesnt match is just the definition of the card».
- Today's card stands on the word's position: STEP's tag at the place, the dictionaries answering to its number
  (matches nothing by letters). The Hebrew on a card that differs from the text is the dictionary's headword.
- A second card, matched by the full pointed form (consonants and vowels), would need no key and so could serve
  pointed texts beyond the 39. Its limits, from our data: true homonyms share vowels (כִּי «that» and כִּי «burning,
  branding», 3,769 pills parted in ship 31 by the number alone); one word wears several vowel patterns (construct,
  maqaf, pause). Ranked: position, then vowels, then letters (tabled).
- To do with the next ship that touches /toggles/: one line saying the vowel-matched card is a possible second
  card, not built (tools/build-toggle-design-v1.mjs / data/tabled-v1.json, wording kept to one plain line).

## 3. Which more dictionaries could join the place card the same way (3 December 2026, the owner)

«now that we have a pattern down presumably there are more dictionarys we could add back sooner the same way as the 12 pipeline».
Measured (tools/numbered.mjs: each store source's rows carrying the corpus lane's dictionary numbers, facts slot n):
- Numbered whole and not on the card: M17 SDBH via HiperBiblia (14,996 rows, a second copy of UBS's work; the place
  answers' sources.json lists it «left for now»). Also «left for now»: BiblicalTools (a web site), Davidson (85 rows
  from page images).
- Partly numbered: Kaikki/English Wiktionary (M25 47%, M11 40%, M13 35%, M50 38%, M69 35%), Hebrew Wiktionary (M41
  44%, M38 40%, M74 37%, M36 33%, M29 28%, …), Classical Hebrew Words (M23 15%). Open question for the corpus lane:
  are these numbers the source's own, or laid by matching spellings (which would be letter-matching in disguise)?
- Not numbered: PanLex (M21, M42), MUSE (M6, M62), ConceptNet (M1, M22), Wikipedia titles (M15), Wikidata (M10, M28,
  M48, M53), OmegaWiki (M32), WordNet (M43), DBnary (M37), Lexibank (M64): no key to a position; a vowel-matched card's.
