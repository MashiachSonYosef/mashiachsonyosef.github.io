# Ship 36: state, 12 December 2026

- The owner asked for STEP's transliteration, then: «make all 3 toggleable: hebrew on/off, english on/off, transliteration on/off, but default to hebrew english each time you open the website so no cache».
- Shipped: main cb7f61fc39, gh-pages dee84f294c. Pages deploy and the live check passed.
- Three pills open the row: Hebrew, transliteration, English. The bar's Menu holds them, and the bar itself where it is 480 pixels wide or more. Nothing is kept; ?he=off, ?en=off, ?tr=on ask for one visit.
- The transliteration is STEP's (TAHOT at 5de0a47f, CC BY 4.0), laid only where STEP's letters are the word's: 303,257 of 305,431 words. Records in reader/data/transliteration, baked by tools/bake-transliteration-v1.mjs; the round's step translit verifies them.
- It is drawn in the regular silver (the owner: «i think we should actually make the transliterations silver»).
- The English reader is not remembered again (conveniences-at-rest-rule-v2): four conveniences stay read at rest.
- Guarded by check-lines-of-a-word-v1 (8 of 8 here).
- Suite: 212 checks, 54 red; the 4 new ones pass alone (one fixed: Hebrew letters typed in the bake tool). The other 50 fail as in ship 34's suite or on live main.

## Open
- The frames (the blob lines): silver as now, or bronze. The owner relayed ChatGPT's «bronze» and is deciding; renders of Genesis 1:1 both ways are in shots/. Bronze would change the stroke default in zone.html, the color contract's our_layering, check-color-channels and the door's palette words.
- The 41 title words with no place; a first-place-in-book rule.
- Moses: are the Wiktionary dictionaries' numbers the source's own (finding 3)?
