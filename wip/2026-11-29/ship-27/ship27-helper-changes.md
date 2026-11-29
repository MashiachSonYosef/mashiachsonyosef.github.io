# Ship 27, the page lane: one card per reading (29 November 2026)

Tree: scratch `s13`, on main dcd53f991c. Nothing is committed. The diff is `s27w/ship27.diff` (14 files changed, 2 new). Logs and probes are in `s27w/ship27/`.

## What the owner asked
- **One card per reading.** Leviticus 1:1 word 5: «do you not see my point on the M/D?». A pressed pill shows ONE card under the pills, with no record box, no section headings and no intro sentences.
- **Which card.** «just default to the one with the best % fillout so usually STEP for now». The ranking is measured and kept as data, not typed into the page.
- **Small calls, from the page lane.** The lexicon's title «Unlocked Hebrew and Aramaic Lexicon» also goes in the export and the source chips. The card head loses «looked up by its headword» and the variant-site line. The ketiv/qere buttons stay.

## What changed
- **`reader/tools/place-card-v1.mjs`**, carried line for line into `reader/place.html` and `reader/zone.html`. It adds data only and no new words:
  - «At this word» is `data-part="here"`, and on a word with two forms each row carries `data-form`.
  - Each box of «In the dictionaries» has `data-part="entries"` and `data-tag`, plus `data-fault` if its file failed.
  - Each pill carries `tag` (the number a dictionary's pill was found under; none for a UBS entry found by MACULA's form) and `fi` (its form, on a word with two forms).
- **`reader/zone.html`**, place card at rest (a listing exists and `?pieces=on` is off):
  - The record box (`.d-slot`) is hidden and stays empty. `renderDCard` still builds the record off the page, so `selectedRecordRef`, the line and the export keep working.
  - `showPlaceCards` takes the pressed pill's sources, `[{src, tag, fi}]`, and shows exactly one listing row. It hides every `h3`, `.form-h` and `.say`. The credits (the short line and «Whose words these are») stay at the foot.
  - Which source: the best fill-out rank (`placeRankOf`, read from the new data file, fetched by `filloutReady` on the first place card). A tie, an unranked source, or a file that has not landed falls back to the order the listing draws.
  - Which row:
    - STEP and MACULA: their row at this word, the pill's own form on a ketiv/qere word.
    - A dictionary: its «In the dictionaries» row under the pill's number when that row shows a record. Otherwise its row at this word. While that number's box is still waiting for its file, no card shows.
  - No pill pressed means no card shows.
  - For checks: `window.__placeCard.card` holds `{src, part, tag, form, m, label, name, year}`, and `__placeCard.shows` holds the one source.
  - The sentence on a line that no source gives used to sit in the record box. It now stands in the readings band until a pill is pressed.
  - The export prints `titleOfM` (the title) for the source line, the Sources list and «also attested by». The citation is still keyed by the store's label.
  - The rail chips (the source chip and the kinds chip) wear the title for a key that `SOURCE_TITLES` titles.
  - The head no longer prints «looked up by its headword» or «variant site — …» with its «Read from …». Both survive only as head data (`data-headword`, `data-form-key`, `data-variant-site`, `data-variant-from`).
- **New `reader/tools/measure-card-source-fillout-v1.mjs`** writes **`reader/data/card-source-fillout-v1.json`**.
  - Method: the place card's own block draws every word of the 929 chapter files in Node, using a stand-in document and fetching from disk.
  - A source "gives a card" at a word when it has a listing row with a reading line that shows at rest. Rows saying "no entry" do not count, and neither do records held behind a press.
  - A tie goes to the card's own order (STEP, MACULA, then the index's dictionaries).

## Fill-out ranking (305,431 words, 39 books)
| rank | source | words | share |
|---|---|---|---|
| 1 | STEP | 305,430 | 100.00% |
| 2 | MACULA | 305,424 | 100.00% |
| 3 | STEP's brief lexicon | 299,368 | 98.01% |
| 4 | Strong's (tie with 3) | 299,368 | 98.01% |
| 5 | BDB, Open Scriptures | 299,338 | 98.01% |
| 6 | Lexical Index | 299,338 | 98.01% |
| 7 | BDB unabridged | 296,810 | 97.18% |
| 8 | UBS | 273,111 | 89.42% |
| 9 | Unlocked Hebrew and Aramaic Lexicon | 238,564 | 78.11% |

## Verified in a browser (served on 8912; `s27w/onecard-probe.mjs`, `ship27/probe-final.log`)
Every press showed exactly 1 visible card, 0 headings, 0 intros, an empty and hidden record box, no «also given by», and the credits button.

| word | presses | the card each press showed |
|---|---|---|
| Leviticus 1:1:5 | 8 | «Yahweh» → STEP; «LORD» → MACULA (rank 2, ahead of the brief lexicon); «YHWH» → UBS |
| Exodus 4:9:20 | 8 | |
| Genesis 1:1:1 | 6 | |
| Exodus 2:23:2 | 9 | |
| Genesis 27:3:11 (ketiv/qere) | 5 | Each half shows STEP's row for its own form |

The other modes are unchanged:
- `?pieces=on` shows all 10 cards, the headings and the record box.
- `?card=spelling` shows no listing and the record box.

Title probe:
- Pressing «take in hand» at Exodus 4:9:20 shows the Unlocked Hebrew and Aramaic Lexicon's card.
- The export prints `source: [2] Unlocked Hebrew and Aramaic Lexicon` and `- [2] cc_by_sa_4_0 — Unlocked Hebrew and Aramaic Lexicon`.
- The rail chip and its label wear the title.

Other checks:
- Both pages' scripts parse.
- `check-place-card-one-place-v1` passes (P1–P20).

## Checks that read the record box (or the removed head lines), with the reader on 8899
**Taught; each passes alone:**
- `check-citations-v1`: C10/C11 read `__placeCard.card`.
- `check-english-license-v1`: the card's store label. It had gone vacuous («record unread»).
- `check-pill-whole-v1`: the one card stands.
- `check-variant-site-v1`: no head note, and the record rides the head's data.
- `check-card-channels-v1`: C3 is met on the older card, through one more load with `?card=spelling`.
- `check-reading-rows-v1`: the «whole» state opens the one card's entry.
- `check-clean-address-v1`: detail only.

**Taught and back to their baseline reds:**
- `check-record-pinned-v1`: only the ship-25 law «pills > 100» stays red.
- `check-usable-card-v1`: it crashed on a null `.att`. It now gives the same two division FAILs and the same later timeout as at rest on ship 26.

**Taught but not verifiable:**
- `check-dictionary-toggle-v1` D9 now reads the head's data. The check times out earlier, as it did at baseline.
- `tools/verify-zone.mjs` (not in the suite) stops earlier, at hidden divisions, which dates from ship 24.

**Not taught; red at baseline with the same FAILs after this change:**
- made-spaces M10/M11, overlays O6, span-store S2/S3/S5, strongs-hedges H5, word-senses W3–W6, run-card-forms R1–R11.
- The gated-card helpers' users: entry-gate, names-gate, sense-openings, stems-extension. Place pools carry no notes, so `notes.where` does not change.
- Their record-box laws judge store rows, legends or slots that the place card does not show.

**Still green, rerun:**
- kq-graded, kq-lead-follows-switch, readers-faults-pairs, readers-faults-place
- card-numbering, root-card-credit, row-and-card-name-sources, ruled-split-fits, v-volume-in-card, blanks-pill
- export, every-reading-licensed, licence-names, licence-carried
- hud-runs, run-cards, hud-toggles
- door-license-in-card, door-word-card, page-fetches
- source-switch S1b now passes (the rest of that check was already red).

## Decisions for the owner
1. **The export and a ruled line credit the pill's lead record in the place answers' order** (STEP, MACULA, UBS, the BDBs, then the others). The card shows the best fill-out source. These match whenever STEP or MACULA gives the pill, but not for some pills that only dictionaries give. At Genesis 1:1:1:
   - «beginning»: the export cites UBS (M18), the card shows Open Scriptures BDB (M5).
   - «day» at Exodus 2:23:2: the export cites BDB (M5), the card shows the brief lexicon (M19).

   The fix is to rank place pills by fill-out in `EARLIEST_FIRST`. That would change the lead and the pill titles, so it needs a gate S2 entry and a chain rebuild. Not done.
2. **The variant site.** variant-site-rule-v1 says the mark opens a record. Now the record's sentence is in data only, and the reader sees nothing. Today 244 raw sites stand, all in the Tikkunei Zohar, and none is carried yet.
3. **Strong's and STEP's brief lexicon tie exactly** (299,368 words). The card's order breaks the tie, so the brief lexicon ranks first.
4. **STEP's link («STEPBible-Data») was on the record box's foot.** On the place card it is now one press away, in «Whose words these are». The short credit line names Tyndale House and STEPBible.org without the link.
5. **The unfoldingWord chip now wears the full 35-character title.** `data/source-short-names-v1.json` still says «unfoldingWord», and that entry is now unused.
6. **The «no source gives this line» sentence** moved from the record box to the readings band. Keep it, or drop it as commentary?
