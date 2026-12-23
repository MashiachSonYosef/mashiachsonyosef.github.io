# Backlog: what is red on the LIVE site's own check run (suite44, ship 43), apart from ship 45

STATUS: being written (first save). Tree read: S/s45/reader (ship 43 + ship 44's source).

## 0. The shape of it (first finding)
- 49 of 213 checks exit 1 in S/s32w/suite44/run.log. The same 49 were already red, with the same count of FAIL
  laws each, in every suite since ship 32 (suite32 ... suite44); see the matrix below. None of them is new at 43.
- The cause for most: ships 23, 24, 26, 32 moved the page's rest. The card at rest is the PLACE card; the spelling
  card, the divisions, the span cells, the other sources' lines, the menu and the rail are behind the address
  (?card= ?pieces= ?rail= ?dict= ...). The checks still open the page at rest and look for the old card.
- The history is written down already and must be read with this plan (both in S/notes-a, the notes branch):
  - wip/2026-11-27/ship-23/REDS-AT-REST.md: why 38 checks went red when the place card took the rest, by kind.
  - wip/2026-11-27/fresh-build/H2/laws-of-the-spelling-card.md: law by law, each PASSED with the older card forced
    (`<meta name="reader-card" content="spelling">` in zone.html's head; zone.html:5381 reads it).
  - Commit a272878127 (ship 24) adds the pieces (?pieces=on) kind; dcd53f991c (ship 26) and 71218dc602 (ship 32) add
    "no kept choice is read at rest" (zone.html:3425-3426: KEPT_READ only under ?rail=all).
- So the job is one job: every check of a tabled feature opens the page with that feature asked for by the address
  (?card=spelling, ?pieces=on, ?rail=all, ?kinds=open, ?dict=on/?cards=...), instead of finding it at rest.

## Notes as found (raw; to be put in order at the end)
- REAL FAULT 1 (code-proved, browser to confirm): the masthead title. zone.html:20895 wires a title word with
  unitId and wordPos null; openHud (13076-13086) finds no section.seg over it, so chapterNo is NaN, PLACE.chapter asks
  `<book>/NaN.json.gz`, gets a 404 and the card says «What the sources say here did not arrive. Press the word again to
  ask once more.» every time, on all 39 books. check-front-door-opens-title L6 is red for it ("no readings row", no note).
  FIX for it: (a) zone.html:20905-20908, after heT2.replaceChildren(...): while placeCardOn(), a press on a title token
  is taken in capture; places = titlePlacesOf's rule (tools/build-title-cards-v1.mjs:56-67, first section labelled 1:1,
  every token's k found as a word's k or a tahot core piece's k); with a place, go as a search's hit goes
  (zone.html:20612: same hash -> dispatch hashchange, else location.hash = `#1:1:<n>`, n = its number, marks not
  counted), which lands and opens the word's own card (openWordAt 23104); (b) without one, openHud says the home
  page's own sentence («No card: this title does not stand in its book’s first verse.», build-front-door-v1.mjs:2416)
  and asks for no file: put it just before `if (placeOn) {` at 13076, on `el.closest("#workTitle")`.
- masorah-toggle, front-door-opens-title L6, dictionary-toggle, reset-pill, menu-switches, choice-memory,
  readers-faults-rail, default-picks D4 D6 D15 D17: read; verdicts below.
- record-pinned, usable-card: «says what is standing under the word» reads .r-now, which zone.html:2010 (ship 29) does
  not draw where a pill is pressed (the pill IS the line's). Stale law. usable-card also throws at :310 on the first
  viewport, so its three other window sizes are not judged at all since ship 24.
- record-pinned «no reading was capped away» wants > 100 readings (only the older card has them).
- compspan C2: 19 cards x 20 s waiting on a hidden `.b-cut .s-pills button` (the waits, not the work, are the 396 s);
  C3 passes on nothing. ?pieces=on.  spelling-bridge B5, ruled-equals E4, choice-memory: ?pieces=on.
- words-stand-alone, word-address W2, span-store, span-grade: ?card=spelling.
- lattice-parts P4: the line now is STEP's own row at the place (ship 24). Stale law.
- rulings-under-sources: U7 U9 older card + pieces; U4: since 30 Nov (zone.html:8560-8598) the export cites only what the
  place's card gives, so a ruled reading no source gives at the OTHER place is held and said so: stale law. U1: the card
  at Obadiah 1:7:9 lights «to + you» while the line reads the ruled «to you»: open question, needs a browser.
- source-switch S1 S1f S2: the BSB's chip (ship 31) has id "BSB", no row in the zone's receipt: teach the check.
- landing-holds-the-card H3 H5, default-spans S3: `fh.defaults` kept is read nowhere since ship 24 (zone.html:5520-5524):
  ask ?default=.
- respan-projection L6: all 39 zones stand on the span LEDGER (relay v59.3, 2026-10-09), none on the template, so
  "every receipt names the same sealed file" has nothing to read: stale. State it per kind (below).
- scope-derived: a true red, ours, tools only: bake-transliteration-v1.mjs:69-76 and
  compare-place-answers-page-with-resting-lines-v1.mjs:87-88 type book slugs. Fix by the book-codes record.
- dictionary-kinds K5: the chain books no longer carry a "lifted" state (build-chain-book-v2.mjs:38-40), the law still
  asks for it: stale half. K4: older card.
- default-picks: D4/D6 Menu mirror is tabled (zone.html:2830 #tabledDefaults hidden; the Menu mirrors shown pills only,
  zone.html:23283); D15 kept source is not read; D17 order needs the older card.
- readers-faults-rail F4 F9 open b=obadiah without rail=all (the rail is hidden at rest, zone.html:19108-19111);
  F3 clicks #sensesPill, inside the hidden #tabledPills. 3 x 60 s of waiting = 180 of its 323 s.
- lanes: suite-lanes.sh runs --jobs 1, so run-checks-v1.mjs never re-runs a check stopped for time (its `JOBS > 1`).
- env.sh exports nothing, though the corpus lane's lattice, delta, stems and extension are back in S/v42: laws not judged.
