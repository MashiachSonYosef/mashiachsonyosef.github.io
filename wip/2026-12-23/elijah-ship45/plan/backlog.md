# Backlog: what is red on the LIVE site's own check run, apart from ship 45, and the Masoretic card

Read from: S/s32w/suite44 (ship 43, live: logs of 23 Dec 03:18 to 04:50), S/s13/reader/build/check-logs (the same laws'
whole output), S/s45/reader (ship 43 + ship 44's source; all line numbers are this tree's zone.html unless a tool is named).
Drafts beside this file: `backlog-drafts/older-card-v1.mjs` (syntax-checked, `asked()` run once), and
`backlog-drafts/title-at-its-place.patch.md`. No browser was run. "BROWSER" marks a verdict that one must confirm.

## 0. The answer in short

- 49 of 213 checks exit 1. The same 49 have been red since ship 32: I compared the number of red laws
  in each check over suites 32, 34, 36, 38, 39, 42, 43, 44 and 45 (still running), and the ship commits say the laws are the
  same ones. The few differing counts I did not trace (the commits name lanes that lost their server). Nothing is new at ship 43.
- **One real fault a reader meets** behind them, on all 39 books: the masthead title's card (section 1). A second, small one
  was found beside a red: the reset pill's hover names switches that are not on the page.
- **Two true reds that are ours but no reader's:** check-scope-derived-v1 (two tools type book names) and
  check-nothing-unlanded-v1 (says only "this tree is not pushed yet"; green after the push).
- **46 stale checks.** They look for something ships 23 to 39 tabled or retired: the older card (readings matched by
  spelling), a word's pieces, the other sources' lines, a choice kept on the device, the concordance hud. The page is as the
  owner ruled it. 34 only need to ASK for the tabled thing by the address, 4 need that and a law restated, 7 need a law restated, and
  one is retired.
- **No check is red only because it is slow.** compspan's 1,500 s happened once in nine suites, else it takes about 397 s (why it hung is not in the log); the 397 s is itself 19
  waits of 20 s on a hidden button. Section 5 lists the slow ones.
- The history is written down, and this plan stands on it: S/notes-a `wip/2026-11-27/ship-23/REDS-AT-REST.md` and
  `wip/2026-11-27/fresh-build/H2/laws-of-the-spelling-card.md` (law by law: each PASSED with the older card forced, 28
  Nov); commit a272878127 (ship 24: the pieces and kept-choice kinds passed pinned); a272878127..71218dc602 for the rest.

## 1. Real faults, with the fix

### 1.1 The book's title in the masthead opens a card that says it did not arrive (all 39 books)
- **What a reader sees:** on /amos/ (any book), press the Hebrew title at the top. The card shows the word and «What the
  sources say here did not arrive. Press the word again to ask once more.» Pressing again says it again, always.
- **Why:** the title is wired with no section and no place (20895: `wireWord(built, t, src, null, null)`). openHud counts it a
  word of the place card (12632 `placeOn`), finds no `section.seg` over it (13077), so `chapterNo` is NaN (13080), and
  `PLACE.chapter(BOOK, NaN)` asks `data/place-answers-v1/page/<book>/NaN.json.gz` (4515), a 404, whose catch prints that
  sentence (13088). The comment at 4482-4484 says a title word opens what it opened before; the code never made it so.
  REDS-AT-REST.md left it as «the masthead card's is the next step»; the step was not taken.
- **Which red says it:** check-front-door-opens-title-v1 L6, «0 reading(s) on daniel, no readings row» (no note either: the
  sentence stands in the status line, outside `.b-read`). BROWSER: one press on /amos/ confirms the sentence and the 404.
- **Fix** (exact text in `backlog-drafts/title-at-its-place.patch.md`; the home page's rule, so both surfaces answer alike):
  1. 12632: `placeOn` only for a word inside `section.seg`; a new `titleNoPlace` for `#workTitle .he-t`.
  2. Just before `if (placeOn) {` (13076): `titleNoPlace` prints the home page's own sentence, «No card: this title does not
     stand in its book’s first verse.» (tools/build-front-door-v1.mjs:2416), and returns.
  3. After 20907: a capture listener on the title row. With a place (titlePlacesOf's rule, tools/build-title-cards-v1.mjs:56-67)
     the press goes to `#1:1:<n>` exactly as a search's hit does (20612), which lands and opens the word's own card.
  4. The comment at 4482-4484 restated.
- **Measured now, no browser:** the page's rule as drafted gives a place in 25 books and none in 14, and equals
  data/title-cards-v1.json (`books[*].words[*].at/n`, `no_place`) in every book.
- **Proof:** check-front-door-opens-title-v1 restated (section 4.1), check-suggested-title-v1, check-word-address-v1,
  check-reading-place-v1 (ship 44's), check-page-fetches-v1.

### 1.2 The reset pill's hover names switches that are not there
- **What a reader sees:** on a computer, resting on «reset» in the row or the Menu: «... the concordance hud off, word senses
  off, the dictionaries that rest shut, shut again, the line as it rests on the STEP pill, and each source’s second back to
  the one chosen for the book ...». None of those stands on the page since ship 24 (they sit in `#tabledPills` 2790 and
  `#tabledDefaults` 2830, which nothing unhides).
- **Fix:** 2814, the `title` attribute only. NEW: `the switches of this row back to their default (each word’s Hebrew and
  English, the Word card alone, English reader off, framed off, card numbering on, licensed pills only off) and every reading
  picked on this page forgotten`.
- Proof: check-menu-switches-v1 M2 (the mirror copies the title, 23323), check-audit-calls-v1.
- **Not a fault, but a question for the owner (section 9.1):** «default» is not how a visit opens. A fresh visit opens framed
  ON and numbering OFF; reset puts framed OFF and numbering ON (SWITCHES_DEFAULT 20380, his words of 18 October). So
  «reset» is pressable on a page nobody touched, and pressing it changes the page (check-reset-pill R1's own log:
  `disabled:false`, `blobs:true, nums:false`).

## 2. The one mechanism for the stale checks

Add `reader/tools/older-card-v1.mjs` (draft written). It gives:
- `asked(url, OLDER, PIECES, KEPT)`: sets `card=spelling`, `pieces=on`, `rail=all` on an address, hash kept.
- `restOnOlderCard(ctx)`: serves zone.html with `<meta name="reader-card" content="spelling">` before `</head>` (the page
  documents this road at 4485-4488 and reads it at 5381). **Needed wherever a check presses reset:** reset puts the card
  back to CARD_REST (20460), so with the address alone a reset would leave the older card.

Three facts every edit must respect:
1. A kept choice (`localStorage` fh.*) is read only under `?rail=all` (3425-3426), in the first load too. The
   conveniences are the exception (keptForEase, 3436): the numbers, the reading place, the way back, the shelving.
2. The first rail load forgets some keys once: `fh.signs` and `fh.nonames` unless `fh.parked-2026-10-24` is set (3937), and a
   kept `fh.masorah=keep` unless `fh.pointing-stands-2026-11-06` is set (3459). A check that seeds before the first load must
   set those two keys; one that loads, seeds and reloads need not.
3. `fh.defaults`, `fh.senses`, `fh.dict`, `fh.card` are read nowhere, rail or not (5520-5524, 4354-4357, 11717, 5382-5386):
   ask `?default=`, `?senses=`, `?cards=`, `?card=`.
Each edited check says in its header which tabled feature it holds: `// TABLED: <ids of data/tabled-v1.json>`
(spelling-card, pieces, spans-by-letters, concordance, word-senses, other-lines), so the suite can say «laws of the page at
rest» and «laws of what is tabled» apart, and a red of the first kind is seen at once.

## 3. The 49, one by one

Verdicts: ASK = stale ground, open with the feature asked for; RESTATE = stale law, new wording in section 4; RETIRE; OURS.
«Passed forced» = it passed with the older card forced on 28 Nov (the H2 list), so after the edit any red is news.

| check | red laws (suite44) | verdict and exact edit | proof |
|---|---|---|---|
| choice-memory | throws at :46, waits for a hidden `.s-pills` | ASK pieces. :12 `asked(defaultZoneUrl(), PIECES)` | alone |
| compspan-coverage | C2 (19 cards «did not open»: the wait takes the first match in the page, the hidden division) | ASK pieces: `const URL = asked(defaultZoneUrl(), PIECES)`. Also C3 passes on nothing: count only cards that opened, and fail when none did | alone, timed |
| ruled-equals-first-paint | E4 twice | ASK pieces: :48 add `"pieces=on"` to `asked` | alone |
| spelling-bridge | B5 | ASK pieces: :331 `&pieces=on`; B5's «as a first visit opens it» becomes «with a word's pieces asked for (?pieces=on)» | alone |
| usable-card | 3 laws, then throws at :310; its other 3 window sizes unjudged | RESTATE 4.2; two passes: at rest, and with pieces | alone, 4 windows |
| record-pinned | «says what is standing» x10; «no reading capped» | RESTATE 4.2; the >100 law ASK OLDER + `kinds=open` | alone |
| masorah-toggle | M2 M4 M4b, M5's second half | ASK older + kept: :82 and :203 `&card=spelling&rail=all`. (M4b's failure is the same ground: the kept «oldest» and the kept sources off were not read) | alone |
| pointing-gate | G2 G5 G6 | ASK older + kept + pieces: :187 | alone |
| pointing-grade | P5b | ASK older: :191 | alone |
| piece-class | C2 C3 | ASK older + kept + pieces: :110 | alone |
| piece-store | P3 to P7, P9 | ASK older + pieces in `land` (:248), + kept for P5 | alone |
| read-form-offsets | R3 | ASK older + pieces: :114 | alone |
| read-words | R7 R8 | ASK older + pieces: :384 | alone |
| span-grade | G6 G9 | ASK older + kept: :325 | alone |
| span-store | S2 S3 S5 | ASK older: :156, :338. (Since ship 24 the place lines gave the last runs STEP's rows: if S2 still counts places «whose line reads whole», take ship 24's wording of check-run-line-follows-division D1) | alone, BROWSER |
| words-stand-alone | A2 A3 A4 A6 A8 A9 | ASK older in `urlFor` (:89); A1 and A5 stay at rest; :353's page keeps `rail=all` | alone |
| word-address | W2 | RESTATE 4.3 | alone |
| run-card-forms | R1 R2 R5 R6 R10 R11 | ASK older + kept + pieces: :116 (its kept `fh.maqaf-join` is not read at rest; or `&maqaf=maqaf`) | alone |
| rulings-under-sources | U7 U9; U1; U4 | U7 U9 ASK older + pieces (query of `open`, :295); U1 U4 RESTATE 4.4 | alone, BROWSER for U1 |
| readers-faults-cards | C2 C9 C10 | ASK. C2 `b=ruth&card=spelling` (its `.d-also` witness line is the older card's record box); C9 `b=ruth&rail=all&card=spelling&pieces=on`; C10 `b=genesis&card=spelling&pieces=on` (passed so at ship 24) | alone |
| readers-faults-rail | F9 F4 F3 | ASK. F9, F4: `b=obadiah&rail=all` (the rail and the sources row are hidden at rest, 19108-19111, 19866; ship 32's ruling). F3: `b=obadiah&rail=all&card=spelling` and press the rail's own row, `#railRows .row[data-toggle="senses"] button` not lit, instead of `#sensesPill` | alone |
| entry-gate | E9 E10 E11 E13 E15 | ASK, one edit for five checks: gated-card-v1.mjs `const at = ...` add `&card=spelling` | alone |
| names-gate | N8 N9 | the same edit | alone |
| sense-openings | O7 O8 | the same edit | alone |
| stems-extension | B5 B8 | the same edit | alone |
| dictionary-kinds | K4 (two), K5 | K4 ASK: `restOnOlderCard` (it presses reset, :890) on :838 :997 :1077 :1139 :1174 :1203, and gated-card. K5 RESTATE 4.5 | alone |
| form-of | F3 F7 F8 F11 F13 F14 | ASK older + kept on `c.url`/`pick.url` (:389 :580 :716); F14 seeds before the first load, so add the two «forget once» keys (section 2, fact 2) | alone |
| made-spaces | M10 M11 | ASK older + kept: :695 :787 | alone |
| strongs-hedges | H5 | ASK older + kept: :225 | alone |
| ledger-divisions | D5 | ASK older + kept: :337 | alone |
| overlays | O6 | ASK older: :96, :180 (they have rail=all) | alone |
| proper-name | N4 N5 | ASK older: :139 (it has rail=all) | alone |
| kq-declared-weld | KW1 KW7 | `restOnOlderCard` (:187 presses reset) on :100 | alone |
| word-senses | W3 to W6 | `restOnOlderCard` (:391 presses reset) on :317 :415 :465, `kinds=open` kept | alone |
| disk-gloss-is-the-line | L1 | ASK older + kept: :85 | alone |
| lattice-orders | «first pill says the same» twice | ASK older + kept: :61 | alone |
| witnessed-order | W4 W5 | ASK older + kept: :227 | alone |
| source-switch | S1 S1f S2; S2b to S7 | S1 S1f S2 RESTATE 4.6 (the BSB's chip); the rest ASK older + kept: :113 | alone |
| lattice-parts-in-card | P4 | RESTATE 4.7 | alone |
| default-picks | D4 D6 D15 D17 | RESTATE 4.8 | alone |
| default-spans | S3 under three sources | ASK: :187-188 drop the kept key, `&default=${x}&card=spelling` (ship 24: the units across words are laid by the older card's cells) | alone |
| landing-holds-the-card | H3 H5 | ASK: H3 `&default=ubs` for the kept key; H5 open with `&default=macula` and its book file held, then tap the word (the pill is tabled) | alone |
| menu-switches | M3 M4 | RESTATE 4.9 | alone |
| reset-pill | throws at :113 | RESTATE 4.10 | alone |
| dictionary-toggle | throws at :154 | RETIRE 4.11 | the skip line |
| front-door-opens-title | L6 | the real fault 1.1; RESTATE 4.1 | alone |
| respan-projection | L6 | RESTATE 4.12 | tree check, no browser |
| scope-derived | S1 | OURS 4.13 | tree check, no browser |
| nothing-unlanded | «44 owed» | nothing: it compares the tree with the pushed branch. Run it after the push, or read it as «owed: this ship» | after the push |

## 4. The laws restated

4.1 **front-door-opens-title.** L4 with `?t=open` a card stands open. L5 where the title stands in the first verse (25 books by
data/title-cards-v1.json), the card is the card of that word: the word `1:1:<n>` is the pressed one and its pills are the
record's `books[<slug>].words[i].pills[*].t`, in order (try the first book and the one with a title of two words). L6 where it
does not (`no_place`, 14 books), the card says «No card: this title does not stand in its book’s first verse.» and nothing
else. L8 (new) no press of a title asks for a file named NaN, and no title's card says «did not arrive» (all 39, press only).
The old L6 (oldest source first) is the older card's: keep it with `card=spelling`.

4.2 **«says what is standing under the word»** (record-pinned :61, :79; usable-card `noNow`). Since ship 29 the reading row `.r-now` is not
drawn where the readings already say it (CSS 2005-2010). New law: *the card says once what stands under the word: its pressed
pill, in view, reads the line, or, where no pill is the line's, the reading row says it.* Code: `nowSaid = visible(.r-now .v)
? its text : the text of the .r-pills button[aria-pressed=true] whose box is inside the card`, and fail when both are visible.
In usable-card also: at rest skip the division and block laws where `#hud.whole-word` stands (1800, 12645) and the
`wbDiv` part at :308; run the whole check a second time with `PIECES` for them. Print the window sizes judged and fail under 4.

4.3 **word-address W2.** At rest: `#1:4:7` opens the word's own card, its head `1:4:7`, and no cell joins it (words-stand-alone).
With `card=spelling`: the span's card, its head `1:4:7–8`, as before.

4.4 **rulings-under-sources.** U4: since 30 November the file cites what the place's card shows (8560-8598). New U4: *the export of
the verse at the other place cites the ruled reading where a source gives it there, and else holds the word and says «the line
here, «...», is a reading no source gives at this place».* Its case is right as the data stands: at Obadiah 1:5:4 MACULA reads
«to you», at 1:7:9 «against you» (page/obadiah/1.json.gz), so nothing gives «to you» there. U1: the pressed pill at 1:7:9 is
STEP's «to + you» while the ruled words are «to you»: compare with the « + » between parts read as a space. BROWSER: look at
that card once; if the pressed pill is right, the law is the stale part.

4.5 **dictionary-kinds K5.** The chain holds one state, at rest (tools/build-chain-book-v2.mjs:38-40; amos's `read_off.states` =
`rest`). Drop every «lifted» clause (:1280, :1282, :1287, :1301, and the law's words at :1304) and say so.

4.6 **source-switch S1, S1f, S2.** The BSB is a chip since ship 31 (19646): key `bsb`, id `BSB` (data/source-suggested/index.json
`m.label`). It never carries the line at rest, so it costs nothing. Add its id to `ovIds`, `bsb` to `ovKeys`, and `|BSB` to S1's id
pattern.

4.7 **lattice-parts P4.** The line at Daniel 4:31 now prints STEP's row at the place («and + [the] + Most High + the»), ship 24's
rule. New P4: *the band composes nothing on the line: the line is the place's own row, credited to its source, or bare.* Read
the credit off the line's chip (`.g-lic[data-line]`) and compare the words with the zone word's `pg`. The old P4 stays with
`card=spelling&rail=all` (it keeps «oldest first»).

4.8 **default-picks.** D4: the four pills stand in the wrapper nothing unhides (`#tabledDefaults[hidden]`), STEP lit, no note,
nothing kept, and the Menu holds none of them. D6: drop the two Menu presses (:2057-2066); «kept over a reload» becomes *kept on
the device and not read: after a reload the page rests on STEP*; `?default=` for one load as is. D15: «at load under a kept source»
becomes *at load under `?default=ubs`, and not at all where a source is only kept*. D17: add `query: "&card=spelling"` to both
opens (:2246, :2248): a kept order waits for the older card (6729-6734).

4.9 **menu-switches.** M3's list is `modeEn, blobPill, numsPill, licensedPill`, read off the row (every `.blob-btn`/`.mode-btn` shown but
`resetPill`), and each checkbox of the two boxes that is not disabled. M4: after reset, English false, framed false, numbering
true, licensed false, the lines Hebrew and English, Word alone, reset «default» and disabled. Drop `dictPill` and `default-*`.

4.10 **reset-pill.** R4 drops «the concordance hud off». R5 becomes: *with Concordance and Experimental checked (press `#cardsConc`,
`#cardsExp`), a reading picked on the word's card is counted, and reset puts the line back and the cards back to Word alone.*
R6 drops the two `#dictPill` presses and, since 1.1, picks on the title's word at its place: the title's own line is checked to be
back. R1's last part (the default sources) presses pills by `click()` in the page and stays.

4.11 **dictionary-toggle.** Retire it as its two sisters were (check-reading-language-v1:24): after the imports print `SKIPPED — retired:
the concordance hud and its table were retired on 20 December 2026 at the owner's word; the Concordance card is held by
check-study-card-v1 (I1 I2 C1 W2 W4 R1), the way back by check-conveniences-at-rest-v1` and `process.exit(3)`.

4.12 **respan-projection L6.** All 39 zones carry `emitted_from.span_ledger` (relay «corpus lane v59.3», stamp 2026-10-09), none the
template. New L6: *one source across the shelf: every template receipt names the same sealed file, and every ledger receipt
the same relay, rule and schema, each the file of its own book.* Judge each half only where it has a receipt; fail where a zone
has neither or the two kinds are mixed. Ship 45's spans may re-stamp these: write it after ship 45's receipts are in.

4.13 **scope-derived.** (a) tools/bake-transliteration-v1.mjs:69-76: `STEP_BOOKS` read from data/place-answers-v1/book-codes-v1.json
(`books[].step` to `books[].book`), checked now: all 39 pairs equal the typed table. (b) tools/compare-place-answers-page-with-
resting-lines-v1.mjs:87-88: move the 12 rows of `ALSO` to `data/place-answers-v1/lines-standing-alone-v1.tsv` (book, verse, entry)
and read them. Then re-emit the pipeline manifest.

## 5. The slow ones

| check | seconds | why | do |
|---|---|---|---|
| compspan-coverage | 314 to 401, once 1,500 | 19 cards x 20 s on a hidden first match (`waitForSelector` with two selectors takes the first in the page) | `pieces=on` removes the waits; the one 1,500 s run named nothing: watch it once |
| press-paints-before-seen | 746 to 1,233 green; 1,500 stopped at ship 43 | by its header: the largest work and the smallest, built whole and scrolled end to end, three sources and STEP pressed in turn | split in two runs by its own `WORKS` (the largest; the smallest), or keep it among the tabled laws, run when that code moves. The default sources are tabled |
| lattice-projection | 178 to 678 green | not read | leave; clock 1,500 |
| card-opens-on-the-line | about 415 green | not read | leave; clock 1,500 |
| rulings-under-sources, readers-faults-rail | about 326 each | rail: three 60 s waits on hidden elements | the edits above take rail to about 140 |
- run-checks-v1.mjs stops a check at 600 s by default and re-runs one stopped for time only when `JOBS > 1` (its `stopped.length
  && JOBS > 1`). The lanes run `--jobs 1`, so they never do. Fix in S/s32w/suite-lanes.sh: a check whose log holds «no verdict in»
  gets no verdict file on the first pass and is run once more after both lanes end. And let a check state its own clock
  (`// CLOCK: 1500` beside `// RUN:`), read by the runner, so press-paints is not red under the default.
- S/s32w/env.sh exports nothing. The corpus lane's files are back: add `LATTICE_DIR=$S/v42/lattice-v12`, `ROW_STEMS=$S/v42/stems/
  row-stems-v2.jsonl`, `STEMS_EXTENSION=$S/v42/ext/row-stems-extension-v1.jsonl`, and `LATTICE_DELTA_DIR` to an unpacked copy of
  $S/v42/delta-v13-v1 (its files are .gz; not tried). Laws now «not judged» are then judged: lattice-delta D3 D4, lattice-projection
  L4c, entry-gate E7, stems-carried C3, stems-extension B2 B3 B4 B6 B7. After ship 45 they must be its own versions, or they
  will be red for the wrong reason.

## 6. Order of work

Alone means: `node tools/run-checks-v1.mjs --only "^check-<name>-v1$" --jobs 1 --timeout 1500`, compared law by law with
S/s32w/suite44/logs and the whole output in build/check-logs.

1. With ship 45, small and reader-facing: 1.1 and 1.2, with 4.1 taught in the same commit.
2. After ship 45 is live (its store, spans and lattice move the older card's rows, and its page work edits the same files):
   a. older-card-v1.mjs, then gated-card-v1.mjs (4 checks and part of a fifth by one line). Run those five alone.
   b. The ASK rows, one group at a time, each check alone on S/s13's port and tree as S/s32w/rerun-alone2.sh does. Pass = every
      law it named red is ok, and no law it passed is now red. A law still red under the older card is news: read it, do not teach it.
   c. The RESTATE rows, then 4.11, 4.12, 4.13.
   d. Teach the restated law to fail first: run it once on a copy with the thing broken (for 4.2 hide the pressed pill; for 4.9 unwire a
      mirror; for 4.1 take the listener out).
   e. The runner and env.sh changes; the manifest; the whole suite in two lanes. Expected: check-nothing-unlanded-v1 alone red before
      the push, and only what ship 45 itself moves.
3. Then the Masoretic card.
Nothing here touches a line, a pill or a zone but 1.1 and 1.2; check-place-card-one-place-v1 must stay green (no edit falls inside
placeCardOf).

## 7. Verdicts that need a browser

- 1.1: the sentence and the 404 on a title press; then the fixed press on Amos (a place), Song of Songs (two words), Daniel (none),
  on /amos/ and on a later chapter's page, at rest and with `?t=open` (whether the place answers' index is always here before
  that press was not proved).
- 4.4 U1: Obadiah 1:7:9 after «to you» is pressed at 1:5:4.
- Every ASK row: «passed forced» is from 28 to 29 November; ships 26 to 43 came after (one card per reading, signs printed, place
  lines, whole Strong's and BDB, UBS and unfoldingWord by meaning). The likeliest to need more than the address: span-store S2,
  words-stand-alone A2 A9, source-switch S3 to S7, dictionary-kinds K4 (UBS's collocation row), form-of F13.

## 8. The Masoretic card (after ship 45)

### 8.1 What v234 is
- S/mo-earlier/moses-v234 holds a letter, FILES-sha256.txt and COPY-TO-STORE.md. **The 43 data files (55.5 MB) are NOT on this
  machine**, and the letter says «Staged in the corpus lane's working folder, not on the store yet».
- It is the ledger the page already uses. data/masoretic-marks-v1.json (every mark gold, relay v72.2.1) names its sources by hash, and
  classes-v1.2.json, counts.json and all 39 book files are the same bytes as v234's list (compared now, 39 of 39).
- What it gives at each word: `{p, ref, s, k, x}`: the served word byte for byte, one class code a character, and `x` for each mark
  whose class was decided by a rule (`decided_by`, `on_letter`). accents-v1.2.json: 30 accents and their Unicode names.
  305,431 places, 29,395 mark words, 0 ambiguous.

### 8.2 What it does not give, and the owner asked for
The owner's ask of 20 December (S/notes-a/wip/2026-12-20/FOR-MOSES-2026-12-20-each-words-accent-on-its-card.md): how the accents
«group the words», and «the masoretic vowel pointings on each word and what they mean as a 3rd toggleable card». v234 «states marks,
never a reading»: v1.1's joining/dividing was withdrawn «because the held sources disagree on U+05A8». So it has:
- no joining or dividing, no rank of a divider;
- nothing said of what a vowel, dagesh, shva or meteg marks;
- names for the 30 accents only (no names for the vowels and other signs);
- Unicode's name is the name of a CODE POINT, not of the accent at that place. In the ask's own words, «the same code point is a
  different accent by system and by position». The card must not say «this accent is X» from it.
**So v234 alone can carry a card that lists the marks on the word by Unicode's names, and cannot carry the card the owner described.**

### 8.3 The license chain
1. The word and its marks: Miqra according to the Masorah, Hebrew Wikisource by way of Sefaria, CC BY-SA (no version stated by the
   provider: data/mam-restore-v5-rights-v1.json). Already on every page with its credit; the card prints the page's own word.
2. The names: the letter says they come from «Unicode's own Name.pl». Name.pl is not Unicode's file. It is Perl's: on this machine
   /usr/share/perl/5.38.2/unicore/Name.pl opens «machine-generated by lib/unicore/mktables from the Unicode database, Version 15.0.0»
   and «INTERNAL PERL USE ONLY». The names should be read from Unicode's own UnicodeData.txt (or NamesList.txt), its version and
   sha256 pinned, and compared with accents-v1.2.json.
3. Unicode's terms: the letter says «under Unicode's terms of use for its data files» and quotes nothing. Needed: the license text byte
   for byte, its version, and its copyright line, kept in the tree; a new posture in data/license-postures-v1.json (none of the 19
   names Unicode); the notice on the card's foot. From memory, not checked here: the Unicode License permits this and asks that its
   notice go with the data.
4. The classes (dagesh or mappiq, meteg or silluq, legarmeh or paseq, qamats qatan) are the lane's own decisions by its RULE. Ruling 4
   (no inference of ours printed as a source's) means the card prints the code point's Unicode name («HEBREW POINT DAGESH OR MAPIQ»)
   and does not print our class, unless a source is quoted for it.
5. A source for joining, dividing, rank and what each vowel marks: none held. To ask Moses: candidates in the public domain by age are
   Gesenius-Kautzsch-Cowley (1910), its sections on the vowels, dagesh, mappiq, maqqef, meteg and the accents of both systems, and
   Wickes's two treatises on the accents (1881, 1887). Named from memory, not verified: he must check the edition, its date and that it
   covers both systems. One source, its own names and classes, and where sources disagree (U+05A8), that source's, credited.

### 8.4 What to ask Moses for (one ship)
- the 43 files of v234, or only RULE, classes, accents and counts if the page needs no per-place class (8.5);
- names for all 52 mark code points of `gold.places` and the 3 of `gold.mark_words`, from Unicode's own file, with its license text;
- `accent-at-place`: per word, the accents by the chosen source's name for that system (21 books; Psalms, Proverbs and Job's verse),
  joining or dividing, the divider's rank, and the source's sentence for each mark's meaning, once per mark, not per place; keyed by
  book, verse, our word number, with the word's bytes; differences marked; counted twice.

### 8.5 The build, once the source is here
- **Stage A, possible from names alone** (only if the owner wants a card that names and does not explain): data/masoretic-names-v1.json,
  55 code points to name, about 4 KB, with the license; made by tools/bake-masoretic-names-v1.mjs from the pinned Unicode file. No
  per-place file: the page reads the marks off the word it already prints.
- **Stage B, the owner's card:** data/masoretic-card-v1/index.json (the source's names, classes, ranks, sentences, credit, license) and
  data/masoretic-card-v1/<book>/<chapter>.json.gz (per word, which of them stand on it), fetched when the card opens, as
  data/step-tag-places-v1/ is. An `Object.keys` count against the lane's receipt.
- **The page** (zone.html): 2742 `cardsMas` loses `disabled` and its «waits» title; 11741-11742 `CARD_KINDS` and `CARDS_REST` gain `mas` (off);
  11748 the address reads `masoretic`; 11897-11903 `drawCardsSlot` draws `mas-card` third and last (the box's order); `cardsSlot.dataset.made`
  and the `extra` test in mountCards (11905-11922) count it; 11975 `cardsBtns.mas`; 20455 reset's list gains it; 2732-2740 and 11736-11738 the
  comments. drawMasCard follows drawConcCard: a heading, one line saying what it is in the source's words, each letter with its marks in the
  word's order (red letters, gold marks), each mark's name and what the source says of it, the source's credit and license at the foot, and
  the plain «did not answer» line for a failed file. It states marks and never groups the verse for the reader.
- **Checks:** check-study-card-v1 B1 (Masoretic pressable), B2 (nothing asked at rest), B3, W1, P1; new laws: every mark of the sampled words is
  on the card once and in order; every name and sentence is the source file's byte for byte; the counts by class equal the ledger's
  counts.json; the license stands on the card and in the credits; both systems sampled (a psalm and a prose verse); Ezekiel 38:22, the
  owner's verse, by name in data/study-card-cases-v1.json. check-licence-names, check-every-reading-licensed, check-hebrew-is-red,
  check-color-channels, check-page-fetches.
- U+034F (the grapheme joiner, 652 places) is a mark in the ledger and is no Masorete's sign. The card should leave it out and say nothing.

## 9. Open questions

1. Owner: should «reset» put the page back to how a visit opens (framed on, numbering off), or to his October list (framed off, numbering on)?
2. Owner: the Masoretic card from names alone now (Stage A), or wait for a source that says what each mark does (Stage B)?
3. Lead: may the laws of tabled features run only when that code or the store moves, so a ship's suite is the laws of the page at rest?
4. Moses: the source for 8.3.5; the Unicode file and its license text; whether v234 was ever copied to the store.
5. U1's pressed pill (4.4).
- reading place: just after opening, a scroll can go ~50 px too far (seen on ship 54 too, 1 of 3 runs; check-reading-place P7).

## The playlist of the 39 (OWNER, 26 Dec 2026: «one idea for next time we update, not immediate: the full 39 reader like a playlist you can drag them into an order you want and it even meta caches»)
- Not now: rides the next update. All 39 books in one list, dragged into any order; the player goes on from book to book in it.
- Kept on the device: the order, the place in it, the way of listening (as fh.he, heard-in, heard-show are kept). «meta caches» read as this; also the books' lengths and chapter lists held, so the list opens at once.
- To mind: the next book must be in hand before this one ends (screen locked: a phone lets nothing start again after a silence); dragging by finger must not fight the page's scroll, and needs up/down for those who cannot drag; word-mix books stand in three repositories (index `at`).
- Show pictures before building.
- OWNER, same day: «maybe even chapters mixed up if you want to go crazy with jt»: a list can also hold single chapters, from any books, in any order (each book is one sound file; the index says where each chapter begins, so a chapter is a stretch of it).
- OWNER's example: «like isaiah 33 then ruth 15» (Ruth has 4 chapters: 1, or 1:5, meant; verse stretches could be items too).
- DESIGN MADE 26 Dec (owner: «same as always layered … list of books, drag and drop or click on … save at the bottom … a toggle at the top for granularity like book/chapter … feel free to design it out now»): v59/playlist/src.html (working, tried by touch: try.mjs). A Playlist row in the player opens a layer: Books | Chapters above; Tanakh at the left, his list at the right; press or drag across; a grip, and up/down/out under a pressed row; Save. NOT built into the site: waits for the owner's word.

## «my is shepherd» (seen 26 Dec, Psalms 23:1)
- Where STEP writes [is], [are] with a word that carries my, your, his, the joined English puts the owner first: «my is shepherd», «your is name». 428 places in voice/mix/text (my is 76, your is 67, my are 57). Read aloud and shown so in the player's lines. Look at the rule that joins the pieces, then record only the lines it changes.
- SHARING A PLAYLIST (owner, 26 Dec: «is there a way to create a unique URL they could permanently save the ordering and share it with someone?»): yes, the order is written in the link itself, after a #, by the site's own ids (…#isaiah-33.ruth-1.psalms-23.leviticus), so no server and nothing to expire; a run of chapters as a range; a very long mixed list in a short code (two characters an item). A changed order is a new link, the old one keeps the old order. Opening another's link never writes over one's own list: play it, or save it as mine. A Share button beside Save (the phone's own share sheet, else copy). Ids in links can then never change.
- WHERE IT STANDS (owner, 26 Dec: «and mixer would probably be collapsed or advanced setting on normal pages and default on splash page»): read as the playlist mixer. On a book's page: folded away, a Playlist line under More, the player otherwise as it is now; it shows in the player's head only while a playlist is playing. On the splash page: open by default, and there a shared link opens. One list kept on the device for both. (This replaces the always-shown Playlist row of the first design.)
- FINAL FORM (owner, 26 Dec: «which i think is our final form. access without even opening a book. the mixer on the home page is huge»): the home page carries the audiobook card with the mixer open, under «find a book»; play there opens the player there, no book page needed. Drawn on the real home page: v59/home2.mjs, pictures sent. The player must then get a chapter's Hebrew words itself (on a book's page it takes them from the page), and the place at its head opens the book there.
