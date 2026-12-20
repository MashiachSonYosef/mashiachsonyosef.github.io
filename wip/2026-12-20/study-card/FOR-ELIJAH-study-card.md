# For Elijah: the cards of a word (Word · Concordance · Experimental · Masoretic)

Branch `claude/project-thread-2yh1es`, three commits over main at `a7453f1ca` (ship 38). Nothing on `main` or `gh-pages` was touched. Built and staged by the page lane's builder; yours to review and ship.

**Read this first.** This machine has no browser: Playwright's browser download is blocked here, and installing one another way was refused. So every law that opens the page, the round's lines, chain, titles and door steps, and the screenshots could not run. The page code was written and syntax-checked, never seen drawn. The tree laws pass. Please run the browser laws and the round before shipping, and treat the page as unreviewed by eye. The commands are at the end.

## What the owner asked (20 December 2026)

1. Three cards per clicked word, each behind its own checkbox, in one box like the lines of a word box.
2. Then four: «Word · Concordance · Experimental · Masoretic». A fresh visit opens on Word alone. Side by side on wide screens, stacked on phones with Word on top. Masoretic waits on the corpus lane's source.
3. «Match on STEP's full tag including its letter: H1254A and H1254B are different words and never share a concordance.»
4. The Concordance card, exactly: «thats our approved concordence card, step concordenced for us». First «this book» (its places in verse order), then «elsewhere» (every other book by canonical order, each with its count). Each place shows our verse number and STEP's own English there, byte for byte. A press goes to the verse. The Word card does not change. He gave four test cases.
5. Experimental: «today's character-matching scheme as built, unchanged, over every source in the store and every text, not only the 12 dictionaries and the 39 books. Sources the owner switched off (data/source-defaults-v1.json) stay off.» Label: «experimental: matched by letters, not definitions».
6. Retire the old concordance card on /toggles/ with a note saying what replaced it.

## What changed

**The index** (`reader/tools/bake-step-tag-places-v1.mjs`, output in `reader/data/step-tag-places-v1/`, 2.2 MB in 174 shards)
- The bake reads the place answers (`data/place-answers-v1/page/<book>/<chapter>.json.gz`).
- For every word, its main piece is the part STEP marks as the root (the part's third field). A prefix tag (H9xxx) never counts. The key is STEP's full tag string, letter and all.
- A place is `[book index, our verse label, word number with marks not counted, STEP's English]`. The English is the parts' English joined by STEP's own slash: Joshua 17:15 reads «and/ you will cut down».
- Totals: 11,413 tags and 299,375 places. 6,090 words have no root part, so they stand under no tag. 33 words carry two root tags. 11 pairs whose two forms share a tag count as one place.
- Shards are filed by the tag's number divided by 50, like `page/entries/t/`. A shard loads only when the Concordance card opens.
- `--verify` rebuilds in memory and compares byte for byte.

**The page** (`reader/zone.html`)
- The box `#cardsBox` stands in the row right after the lines box: Word, Concordance, Experimental, Masoretic. Masoretic is disabled.
- It uses the lines box's own `.line-box` and `.line-btn` styles. The last checked box is grayed and can't be unchecked.
- The Menu mirrors the box right after the lines box (`.menu-cards`). The bottom bar does not carry it.
- Nothing is kept on the device. `?cards=word,concordance,experimental` asks for one load.
- The Word card's own code is untouched. The other checked cards are drawn into one `.cards-slot` once per open:
  - **Wide** (`min-width: 50rem`): the slot goes into a new fixed sheet, `#cardsHud`, that stands at the Word card's right with their tops aligned. Where the window has no room at the right, the Word card is nudged left so the order holds. A card the reader dragged stays where they put it.
  - **Phone:** the slot is appended last inside `#hud` (`cards-under`), and the sheet scrolls as one. The Word card is still fitted alone: `fitBandsNow` now wraps the old body (renamed `fitBandsBare`) and hides the slot while it fits.
  - **Word unchecked:** the slot is the card (`word-off`). The head stays, so the card can still be moved and shut.
- **Concordance card:** STEP's tag with its total, then «this book» open in verse order with the pressed place marked, then «elsewhere» by book in the record's order, each book a `<details>` with its count. A place in this chapter is a hash link. Any other place links to its chapter page. The STEPBible-Data (TAHOT, CC BY 4.0) credit is printed at the foot.
- **Experimental card:** `poolFor(key, { everyKind: true })`. That is the older card's pool, with the dictionaries that rest shut lifted and `sourcesOff` (which includes source-defaults) still applied. A word of another text asks its own bin. Each reading shows with its sources' names and the license chip.
- **Colors:** bronze for heads and borders, silver for counts and labels, `--sel` and the press wash for what is pressed, tekhelet for STEP's English.
- **Concordance hud retired:**
  - Its table is no longer drawn. `renderDictTab` is left defined but unreached, so you can delete it.
  - `?dict=on`, the hud's pill on the rail, and a search's hit now check the Concordance card.
  - The reset pill puts the cards back to Word alone.

**/toggles/**
- `reader/data/tabled-v1.json`: the concordance entry gets `retired` with the owner and the date, plus a note naming the Concordance and Experimental cards. Its `reach` is emptied.
- `tools/build-toggle-design-v1.mjs` prints that note.
- `toggles/index.html` was patched by hand to the exact line the builder would print, because the builder needs a browser. Please rebuild it to confirm.

**The check** (`reader/tools/check-study-card-v1.mjs`, RUN: page)
- I1: the index is byte for byte what the bake makes, and its counts are its places.
- I2: the full tag, sampled over the first verse of every book.
- C1: the owner's four test cases, kept in `reader/data/study-card-cases-v1.json` (in a data file, so the check names no book).
- B1 to B3: the box and its order, the Menu, the fresh visit, and the last box that can't be unchecked.
- W1 to W4 (1280 by 900, the first verse's third word): side by side and in order, the Concordance counted against the index, the Experimental's label and sources, and a press going to its verse.
- P1 and P2 (412 by 915): stacked with Word on top, and Word unchecked.
- R1: the retirement.
- E1: no page errors.
- `--shots <folder>` saves the wide and phone screenshots.

`PIPELINE-MANIFEST.md` is emitted again: 202 rules declared, 190 named by a check, 12 unguarded.

## Check results here

| check | result |
|---|---|
| check-study-card-v1 | I1, I2 and C1 pass. It stops at the browser launch, so B, W, P, R and E were not run. |
| C1, the owner's cases | Genesis 1:1 word 2, H1254A: this book 11, elsewhere 42 in 11 books. Isaiah 40:26 word 6: 21 and 32. Joshua 17:15 word 11: 2 («and/ you will cut down», «and/ you will cut down/ it») and 51. 2 Samuel 12:17 word 11, H1254B: 1 and 1, at 1 Samuel 2:29 («by/ fattening/ yourselves»). All four match. |
| check-manifest-prints-unguarded-v1 | passes after the manifest was emitted again |
| check-place-card-one-place-v1 | passes (22 assertions); the place card block is untouched |
| check-toggle-projection-v1, check-woven-name-v1, check-sign-does-not-lead-v1 | pass |
| check-scope-derived-v1 | fails S1 as on main: `bake-transliteration-v1.mjs` and `compare-place-answers-page-with-resting-lines-v1.mjs` name a work. Neither file is mine, and my files name none. |
| check-work-status-v1, check-zone-store-v1 | their tree laws pass, then they stop at the browser launch |
| every page check touched: color-channels, menu-switches, lines-of-a-word, dictionary-toggle, concordance-counts-the-line, readers-faults-*, hud-toggles and others | not run: no browser |

Expect check-dictionary-toggle-v1 and check-concordance-counts-the-line-v1 to fail on purpose, since they test the retired table. Retire them or teach them the Concordance card.

One count note: the place answers' own tag counts (`page/entries/t/`, `n`) are higher than this index for 135 tags, by 1 to 3 each (H0224 «Urim»: 8 against 7). The index counts only our text's words. I found all 7 of our Urim places. The likely cause is rows STEP has at places no word of ours meets, but I did not verify that.

## The round

`bash tools/round-v1.sh --stamp 2026-11-16 --steps translit,lines,chain,titles,door`
- translit: 39 works, every record of this tree.
- lines: «round-v1: the resting lines were not read» (no browser). The round stopped there, before the door. It wrote nothing, and the tree was clean after it.
- So whether any resting line moved is **not confirmed here**. The cards add nothing at rest, so I expect no line to move, but please confirm with the round on a machine with a browser. That same run renames the engine and rewrites the chapter pages. Until then the change lives only in `reader/zone.html`.

## Screenshots

None. There was no browser to take them with. Once the browser runs, this writes both:

```
cd reader
node tools/check-study-card-v1.mjs --shots ../wip/2026-12-20/study-card/
```

It saves `wide-1280x900.png`, `phone-412x915.png` and `phone-412x915-scrolled.png` for the first verse's third word with all three cards checked. The first served zone is Genesis, so that is Genesis 1:1 word 3.

## To run before shipping

```
cd reader
node tools/bake-step-tag-places-v1.mjs --verify
node tools/run-checks-v1.mjs --only 'check-(study-card|lines-of-a-word|menu-switches|color-channels|hud-toggles|readers-faults-(cards|load|place)|dictionary-toggle|concordance-counts-the-line|manifest-prints-unguarded|place-card-one-place)-v1$'
bash tools/round-v1.sh --stamp 2026-11-16 --steps translit,lines,chain,titles,door
node tools/build-toggle-design-v1.mjs   # /toggles/ from the builder, in place of the hand patch
```

Things I'd look at first by eye:
- Wide: the Word card being nudged left each frame while `#cardsHud` stands beside it, and whether the clamp fights that.
- Phone: the `#hud.place` sheet with `height: auto` under `cards-under`.
- `word-off`, with only the head showing above the slot.

## After Moses's review (20 December 2026)

Moses ran the review on a Windows machine with Node 23 and pushed nothing. His points, sorted:

**Fixed on this branch**
- The index is now compared JSON for JSON, unzipped, in both `bake-step-tag-places-v1.mjs --verify` and check I1. A machine whose zlib writes other gzip bytes of the same JSON (his point 1) now passes. I tested this by recompressing one shard at another level: verify still says OK.
- With no address, check-study-card now opens the first case's book from `data/study-card-cases-v1.json` (Genesis), not the first served zone (Amos). The book is still never named in the check. Run alone, it needs a server on 127.0.0.1:8899, or pass an address (point 2).
- check-menu-switches no longer presses the retired concordance pill. M3 and M4 drop `dictPill` (point 4). Their default-sources parts were already red at ship 38 and are unchanged.
- check-dictionary-toggle-v1 and check-concordance-counts-the-line-v1 are retired with the concordance hud (deleted, so git keeps them). Points 7 and 10.
- `data/ledger-index-v1.json` and `PIPELINE-MANIFEST.md` are emitted again: 202 rules declared, 190 named by a check, 12 unguarded. default-picks-rule-v1 is still guarded by other checks.

**Already red at ship 38:** readers-faults-cards C2, C4, C9 and C10 (point 5), and menu-switches' default-sources parts (point 4).

**Machine-only:** the gzip bytes (point 1, now tolerated). color-channels and hud-toggles fail three at a time and pass alone (point 6).

**Confirmed by his run:** every other study-card law passed on Amos and on Genesis (point 3). The round exited 0 with no resting line moved, 305,425 lines before and after (point 8). The toggles builder wrote toggles/index.html byte for byte the same as the hand patch (point 9).

**Still open: point 11.** On the phone, the word's card had no readings. Nothing on this branch fixes that: the branch held only the three commits above when he ran it. It still needs to be reproduced. Is it a fresh visit or with the cards checked, which word, and does ship 38 do the same?
