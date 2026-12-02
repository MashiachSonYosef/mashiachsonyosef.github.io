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
