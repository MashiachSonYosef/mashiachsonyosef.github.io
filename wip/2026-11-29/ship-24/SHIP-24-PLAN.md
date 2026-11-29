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

## In the same push: the tabling (the owner: «i would just cancel your current push, merge them together and then push»)

The owner, 29 November: «our layer is maximalist readiness, which is different from needing served … id table it. and what would be really helpful is memory, which means putting all this shit we are removing on our /toggles/ page as a placeholder … the link to letter matched book definitions, the prefix breakdowns with definitions, the future toggle potentials … even put tikkunei zohar over there for now imo, we want our real website to be served accurately right now then add slowly».

**The site serves the thirty-nine books, word by word.** Under each word goes the source's reading of the whole word. On its card go the word's own readings, the record, and each of the twelve dictionaries' entries as the dictionary gives it. Nothing else is served on the reader or the front door until it is checked as accurate.

**Everything else is tabled, not lost.** The maximal layer was built for readiness, not to be served now. It leaves the reader and the front door, and the switches page (`/toggles/`) keeps it as the project's memory. Each tabled thing has one entry there: what it is, what it holds, why it is tabled, and what it needs before it comes back.

- **Readings matched by spelling**: the older card, every reading any dictionary files under the word's letters. Its switch moves to `/toggles/`.
- **A word's pieces served apart**: the compspan layer of prefix, root and suffix breakdowns, each with its own cell, readings and definitions.
- **The Tikkunei Zohar**: it leaves the front door and is listed on `/toggles/`.
- **The reader's other content switches**: word senses, the concordance, and the other default sources' lines. Each is measured first: is it a reading served by a source's own address, or a layer of ours?
- **What is planned and not built**: the sources to bring back by rule (BiblicalTools, the SDBH as HiperBiblia gives it, ETCBC's glosses), the shelving by who composed a dictionary, the other works of the library, joining a name's halves on the line, and the title cards read at their place.

The first step is an inventory of what the live reader serves today beyond the thirty-nine books word by word. Each item is read for what it serves before it is moved. The card checks that test a tabled feature become laws of its switch, each with its reason.

### What the tabling changes, as built (S/s13)

- **`reader/zone.html`:**
  - The content switches stand in a wrapper nothing unhides, so they are not on the row and not in the menu. They are: readings matched by spelling, the concordance, word senses, and the other sources' lines (MACULA, UBS, BDB) with their note.
  - A choice kept on a device before the tabling is no longer read for them. The address still asks for one load (`?card=`, `?dict=`, `?senses=`, `?default=`).
  - The menu's link to `/toggles/` is gone. The page is reached by its address.
  - **A word's own card stands on the whole word:**
    - the division row and the piece cells are not drawn (`#hud.whole-word`);
    - the card no longer opens on the core piece;
    - a card of several words keeps each word a press away;
    - `?pieces=on` draws the pieces again.
- **`data/work-status-v1.json`:** the Tikkunei Zohar is «tabled». `tools/build-front-door-v1.mjs` draws no row for a tabled work. Its pages stand at their address and say so under the title.
- **`data/tabled-v1.json`:** one entry per tabled thing (what it is, why it waits, what it needs, how to reach it now). `tools/build-toggle-design-v1.mjs` draws it first on `/toggles/`. It covers the 3,400 other works and the other dictionaries as written entries.
- **Not done here:** the chapter numbers in gold. They are listed under «planned» on `/toggles/`, because the color record says nothing but the Masoretic marks is gold, and that change has its own checks.

### One layer on every word (the owner, 29 November: «we only need 1 compspan layer on each card now unless the 12 dictionaries disagree … maqaf i assume is 2 words still so just make sure the "weld" compspan isnt offered again»)

- **The frame of a pressed word is one frame.** With the pieces tabled, `divisionFor` gives no division, so the word is one piece, framed whole, with STEP's reading «in + beginning» under it. `?pieces=on` cuts it as before. (Photographed: `S/s24w/gen1-word-rest.png` beside `gen1-word-pieces.png`.)
- **A span the span store matches by the words' letters is not laid at rest.** Genesis 12:8 «Beth-», «-el» now stands as two words, each reading its own place. Under the place card none of the books' span store places is laid (Genesis 169 rested, Daniel 27). Under `?card=spelling` they are laid as before. The weld of maqaf words is not offered at rest: maqaf words stand as words (words-stand-alone since ship 10a), and a word's card has no division row.
- **The one exception is STEP's own word across two of ours** (the six undivided rows). It stays one cell, because it is the source's word, not a weld of ours.
- **The quick review the owner asked for («12 or less»)** holds: across 305,431 words, no card names more than 9 sources. Those are STEP, MACULA, and seven dictionaries: STEP's brief lexicon, Strong's, the shorter and the full BDB, the UBS dictionary, the Lexical Index, and unfoldingWord. The counts: 222,031 words name 9 sources, 64,741 name 8, 12,564 name 7, 30 name 6, 6,062 name 3 (mostly particles STEP gives its own numbers), 1 names 2, and 2 name none (the two words no source reads).
- **The lines step before these two changes** (stopped after it, to put them in): 126 lines moved over 128 words in 23 books. STEP's own line went from 304,494 to 304,616; MACULA's pieces from 53 to 20; Strong's by letters −48. No other line moved.

### The blobs come back, the division buttons stay tabled (the owner, 29 November, later)

«its fascinating to me that their full word form (AB, bereshit) includes our A+B automatically. so basically we could still blob it … with no need from us to add the compspan pill at all.»

STEP's reading of the whole word, «in + beginning», carries STEP's own division: STEP gives the letters of each part. So the frame round each piece of a pressed word is the source's own cut of its own reading, not a layer of ours. `divisionFor` cuts it again at rest.

What stays tabled is ours: the card's offer of other divisions (the whole form, the root alone, the prefix alone) and each piece's own cell with the dictionaries' meanings. The page changed, so the lines, chain books and door were made again before the gate.

Two more facts from the end review:

- The only lines under more than one word are the six STEP rows, each two words joined by a maqaf.
- At 10 places STEP marks כֵּן of «עַל־כֵּן» as «<thus>», and the page now shows it. A letter-matched span hid it before.

## The checks on the final page (29 November, morning)

- **The lines against live:** 137 words move, all to STEP's own reading (M9 48, MACULA's pieces 33, no line 14, M4 12, STEP's own again 9, M14 7, M19 6, M17 4, M3 2, M33 2). The comparison passes with its 27 listed words.
- **The gate against live (two reds, both explained):**
  - S1: the lines that differ are exactly the moved words it samples (Lamentations 3:25, Ruth 3:5, 3:12, 3:17, Zephaniah 2:9), each on both readers.
  - S2: 14 first cards open on the whole word («*and + these») where the old card opened on the core piece («*these | those»). Photographed, Exodus 1:1's card has STEP, MACULA and UBS reading at the place, the BSB suggested, and the seven dictionaries' own entries under H0428 (`S/s24w/exodus1-new.png`).
- **A page fault the suite found:** opening the menu threw (`insertBefore`). `paintMenu` puts each mirror before the next one, starting from the menu's link. With the link gone, a new mirror's `nextSibling` (null) equaled the start (null), so it was never put in, and the next insert failed. Mended: a mirror not yet in the menu is put in. On the mended page, the menu holds English reader, framed, card numbering, reset, and the commentary.
- **The chain books follow the card at rest.** Ship 23 built them with the page pinned to the card matched by spelling. This round builds them from the place card: 148,098 links at rest where the old card gave 512,247. Built from the old card, they would serve the letter-matched readings this ship tables.
- **Three laws move with the tabling:**
  - A11 (relay v181's lines over several words) reads STEP's undivided units whole: Daniel 1:13 and 1:15.
  - W2 (the status on the door): a tabled work has no row.
  - check-words-stand-alone-v1 tests the span store's cells, laid only under the card matched by spelling. It joins that card's laws.
- The page's comments said «ship 25» for the tabling, from when it was planned as its own ship. They now say ship 24. The book pages copy them, and the door rebuilds them.

## The suite at rest, and the laws of the tabled switches (29 November, morning)

The whole suite at rest: 210 checks, 145 pass. Ship 23's 38 named reds stand as they were, and no check went green. Every one of the 27 that went red is accounted for in `suite-triage.tsv`:

- **Laws the tabling moves, taught and passing:**
  - A11 (STEP's undivided units read whole);
  - W2, catalog-case C1, clean-address and three-counts (a tabled work has no row and no link on the door);
  - spelling-bridge B3 (57 held places the place lines lay, STEP's row by the later rule);
  - run-line-follows-division (no run reads whole any more, so the words stand as words);
  - the rules manifest, emitted again (12 unguarded).
- **Two real faults, mended:**
  - the menu's mirrors (`insertBefore`, above);
  - the door's Kabbalah shelf resting open with nothing readable in it. A tabled work now does not serve on the door (`rowServes`), so the family rests shut in the fold.
- **The suite's shared server stopped under eight checks** (once by my own run beside the lanes). Each passes run alone.
- **Laws of a tabled switch**, run with the page pinned to that switch (`variant.py`) and put back by its sha256 after each lane (`after-suite.sh`). All pass:
  - the card matched by spelling: words-stand-alone, word-address, span-store;
  - the pieces: usable-card, choice-memory, compspan-coverage, ruled-equals-first-paint, spelling-bridge;
  - both: readers-faults-cards C10;
  - a choice kept on the device, with the card matched by spelling: landing-holds-the-card, default-spans S3.

One finding for the record. Under BDB chosen, ship 23 drew 87 of BDB's units across words as one line. Those units are laid by the same span machinery that the place card now rests. So the other sources' lines, as they stood, need the card matched by spelling too. The two are tabled together.

Not new: check-front-door-opens-title stays red, as in ship 23 (the door's title card still opens a card matched by spelling, handoff item 3).

## Shipped (29 November, 06:55 UTC)

main a272878127, gh-pages 4f4e30bdf3 («gh-pages follows main»), Pages run 1394, live check 92 green («the live site is this build»). check-nothing-unlanded-v1 passes on the shipped tree. The live-tree copy (S/old) stands at a272878127.
