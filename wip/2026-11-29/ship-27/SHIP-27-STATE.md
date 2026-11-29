# Ship 27: one card per reading (29 November 2026)

**Shipped:** main 61c4e73a98, gh-pages 6893b5b5c3 (the merge «gh-pages follows main»). Pages run 1397 was deploying at 20:34Z.

## The owner's words it answers
- Leviticus 1:1 word 5: «the also given by more sources part is too squished and we are still serving every M/D apparently concurrently regardless of which R is selected?»
- The same word, in four photographs: «do you not see my point on the M/D?»
- «just default to the one with the best % fillout so usually STEP for now»

## What it does
Full text: `ship27-commit.txt`; the helper's notes: `ship27-helper-changes.md`.

- **One card per pressed pill.** The record box, «also given by», the headings, the intro sentences and each row's own sentences are hidden on the place card at rest. STEP's own address stays.
- **Which source.** The card shows the source ranked first by fill-out, measured over 305,431 words and recorded in `reader/data/card-source-fillout-v1.json` (made by `reader/tools/measure-card-source-fillout-v1.mjs`). Ranks: STEP 100%, MACULA 100%, then STEP's brief lexicon, Strong's, the Open Scriptures BDB and the Lexical Index at about 98%, the unabridged BDB 97%, UBS 89%, and the Unlocked Hebrew and Aramaic Lexicon 78%.
- **Head lines.** «looked up by its headword» and the variant-site line are off the head; both stay as data.
- **The lexicon's title** is on the export and the chips.

## Verification
- **The round:** 0 of 403,507 lines moved.
  - The first attempt failed at the chain step: I edited zone.html while the chain was reading the pages, and the chain refuses a page that changed under it. The second attempt passed in 497 s.
- **The comparison:** its 14 known differences hold.
- **The gate at rest against ship 26:** all checks pass, and 0 cards differ.
- **The suite at rest:** 154 of 210 pass (ship 26: 148).
  - Four new reds, all from the two lanes clashing on port 8899: contents-shut, declarations-branch, live-line-asks-its-own-word, maqaf-pair-drawn. Each passes alone.
- **Browser probes** on 8931:
  - One card on every press at Leviticus 1:1:5 (8 presses), Exodus 4:9:20 (8), Genesis 1:1:1 (6), Exodus 2:23:2 (9) and Genesis 27:3:11 (5), with 0 errors.
  - The shown card text has no sentence of ours.

## Left open (my calls, reported to the owner)
1. **The export and a ruled line can credit another source than the card shows.** The lead record follows the place answers' order. At Genesis 1:1:1, «beginning» cites UBS while the card shows the Open Scriptures BDB. Ordering the place pills by fill-out changes the lead and moves the chain, so it is a ship of its own.
2. **The yield gap.** When placeHud's `fitsHere` puts the HUD in `yield` as the card opens, the rows region keeps about 100px empty under the pills, and the one card is cut to 117 of its 256px (Leviticus 1:1:5 at 1280×900; see the PNG).
   - Without yield the rows take 260px and the card 218px.
   - Two CSS tries pushed the HUD into `tight`, which clips the pills, and both were reverted.
   - The fix is to measure the fit again once the card stands.
3. **The «no source gives this line» sentence** moved under the pills. The bare line the owner approved for the 2 no-source words will replace it.
4. **The variant-site lines** are all on the Tikkunei Zohar, which ship 28 holds off the site.
5. **Short-name entry.** `data/source-short-names-v1.json` keeps «unfoldingWord» as an unused short name.
