# Ship 24: the line under every word is STEP's own row at its place

Page lane, 29 November 2026. The owner: «id focus on 1, word accuracy over color accuracy, 2 can wait for when you push something real as a sidecar». Item 1 is the lines rebuild.

## The rule

The line under a word of the thirty-nine books is STEP's own row at the word's place. That is the place answers' line, under the one rule of the fresh build: a reading stands at a word only where a source puts it there by its own address.

- At 305,290 of the 305,431 words the zone already draws that line. Nothing there changes.
- At the other 141 it draws another:
  - a dictionary's reading of the key's letters wherever they stand («mother» under אם written and not read at Ruth 3:12, where STEP reads «if»);
  - MACULA's pieces where STEP gives its own;
  - a span store's line across two words;
  - or nothing at all.
- The comparison tool (`tools/compare-place-answers-page-with-resting-lines-v1.mjs`) finds them, each with its cause.

## How: through the pipeline, not by editing lines

`reader/tools/apply-place-lines-v1.mjs` runs in the round's zones step, right after the spelling bridge, because the tools after it read a place's pieces.

- At each word of its list (`data/place-answers-v1/place-lines-v1.tsv`, made with `--write-list` from the comparison's list), it lays STEP's row at the place as the word's pieces (`pg`). The spelling bridge has laid STEP's pieces this way at 211 places since ship 11d.
- **STEP's parts are cut onto our letters.** Where our text spells a word otherwise, STEP's letters are aligned with ours by the fewest changes. Each letter of ours that STEP's text lacks goes to the part of its neighbor. The pieces must spell our letters exactly, or the tool writes nothing there.
- **A rerun writes nothing.** That is proven: the second run reports «0 to lay · 141 already laid, the same».
- The page then draws the line from the pieces, as it does at every word that carries them, and the lines step records what it draws.

## What it lays: 124 words, plus 4 words of the same undivided rows

| Today's line | Words | Example |
|---|---|---|
| MACULA's pieces, where STEP gives its own | 32 | Exodus 32:17 «as + shouted + they» → «in + shouting + its»; Ezekiel 31:18 «hordes + his» → «multitude + his» |
| A dictionary's reading of the key's letters (M9 48, M4 8, M14 7, M3 2) | 65 | Ruth 3:12 «mother» → «if»; 2 Kings 6:25 «bear» → «quano<s>»; Ezekiel 48:16 «fifth» → «five»; Rabshakeh at 16 places: «Rabshakeh, a Babylonian official» → «[the] chief + commander» |
| No line at all | 14 | Psalms 44:15 «among the + peoples»; Judges 16:26 «and + let feel + me» |
| A span store's line across two words | 12 | Song of Songs 6:12 «Amminadib» → «people of», «prince»; Psalms 9:1 «‘To die for the son’» → «alumoth», «labben» |
| Another source's line (Judges 19:13 word 3, MACULA's «come») | 1 | «come + !» |

Of these, 22 words are a name our text writes as one word and STEP's text as two («Zurishaddai» → «Zuri- + -shaddai»; «Asahel» → «Asah- + -el»; «Malchishua» → «Malki- + Shua»).

The names are drawn as STEP writes them, each half under its own letters with STEP's hyphen marking the seam. A rule that joins the halves into one name on the line («Zurishaddai») belongs with H2's item «Bethel» against «Beth- + -el». It is one rule for the whole page, measured on its own, and not part of this ship.

## The six rows STEP does not divide between two of our words

At Daniel 1:8, 1:13, 1:15 and 1:16, 2 Kings 6:25 and Psalms 9:1, our text writes two words joined by a maqaf where STEP's text writes one, and STEP's row has no division between them. STEP's English for the whole is the reading of both.

- Each word carries the part over its own letters, with the whole part's English, and `pu`: the unit, STEP's row, how many words, and the row's line.
- The page lays the unit as one cell at rest, as it lays a place a dictionary names as one thing, and prints the row's line once over the words (`spanCardsOf` and `refreshJoinGloss` in `zone.html`). Each word stays a press away on the card.
- This is the owner's «1 card across the span», for the six spans where STEP's own unit is undivided.
- At the seventeen spans where STEP divides its word between ours (Ruth 3:5, 1 Chronicles 20:4, Isaiah 9:5 …), each word takes its own share, as the place answers give it.

## Left as they are, with their causes (17 words stay on the comparison's list)

- **Thirteen read forms of several words** (Exodus 4:2 «what + is this?», and others). The corpus lane's read words list lays these pieces, worded by its form rows, and `tools/apply-read-words-v1.mjs` refuses any others. STEP's own English differs from them only by STEP's square brackets («[is]»).
- **2 Samuel 7:22 word 5 and Psalms 68:27 word 4.** Our text has a word STEP's text lacks, and no source reads it. The corpus lane's answer (L3, relay v223) is that it stands bare, said so. Today's lines there («judges», «Yahweh») are dictionary readings of the letters, and the card already says no source gives them at this place. Making the line bare needs a page rule of its own; it is the next small step.
- **2 Samuel 5:8 word 9 and Isaiah 10:15 word 12.** The live page's one-sign test across a tied run lets a word of two signs stand. That is the page's drawing, not a zone's pieces.

## What must hold before the push

1. The round's steps on the ship tree (S/s13): zones, stamps, search, defaults, records, lines, chain, door, switches.
2. **The lines against live.** The moves must be exactly these words, and the comparison must then find only the 17 words left as they are.
3. **The gate against live.** S1's line differences are exactly these words. S2's card differences are the cards of these words.
4. **The whole suite at rest.** Every red is one of ship 23's named reds, or one these moves explain.

## Next: ship 25, a word's pieces are not served apart at rest

The owner, 29 November: «if we are at least for now moving toward a singularized system which is the 12 dictionarys served by their default readings of the 39 books per word … why bother serving this half at all for now, its a compspan with the prefix split off … right now i want to be able to say: Yes I believe everything we serve is accurate. and that can happen when we do the 39/12 verbatim, THEN slowly add.» And after: «the point was about compspans».

The point is the compspan layer on every word of the 39 books, not any one word: the frames that split a word into its pieces, and the cells that serve each piece apart (the division buttons on the card, each piece's own pills and dictionary entries). Every piece cell is filled only by a source's own address. But a piece cell is our layer over the sources' word, and its dictionary pills are each entry's general meanings, which can set the line. So it is not yet something we can vouch for word by word.

- **At rest a word is one cell and one card.** The line is the source's reading of the word: STEP's words, as now. The card holds the word's own pills, the record, and «At this word» with each dictionary's entry.
- **The piece layer stands behind a switch, off at rest:** the frames inside a word, the division buttons, and each piece's own cell.
- **A span of words that a source reads as one word stays one cell** (the six undivided STEP rows of ship 24). It is the source's own unit, not a split of ours.
- The card checks that test the piece layer become laws of that switch, each with its reason. Then the 39/12 per word is checked as served, before anything is added back.
