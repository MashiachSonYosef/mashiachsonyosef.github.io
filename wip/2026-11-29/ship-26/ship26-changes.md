# Ship 26: the remaining changes (29 November 2026)

Tree: scratch `s13`, main 9b0ca3b2d2 with the divided-word patch. Nothing is committed or pushed, and round-v1.sh was not run.
Full diff: `s26w/ship26.diff` (`git -C s13 diff`).

## 1. No default to every card (done)
`reader/zone.html`
- `placeSrcOfM(mId)` sits beside `placePillM`. It maps STEP's M to "step", MACULA's to "macula", and any other M to `index.m_sources[mId].key`.
- `showPlaceCards`: only `piecesOn()` gives null (every card). Otherwise it shows the set given; an empty set shows no card. The comment over `PLACE_SHOWS` quotes the owner.
- Caller in `renderDCard`:
  - Each record maps to its place pill's source, else `placeSrcOfM(r[3])`.
  - The line no source gives (`unoffered`): the card of the source its sentence names (`whose`: STEP's, else MACULA's), or no card where it names none.

## 2. The Tikkunei Zohar (partly done: the tabled entry and the plan below)
`reader/data/tabled-v1.json`: the entry `tikkunei-zohar` was already there from ship 24, so I updated it instead of adding a duplicate.
- `why` now quotes «dont do tikkunei zohar its a waste of tokens throw it in /toggles/ take it off our live page entirely imo».
- `needs` starts with «the owner's word to take it up again».
- `reach` stays `/tikkunei-zohar/` while its pages still stand. Set it to "" when they go.

**Not done: taking it off the live site.** It needs the gate, the door, the zone store and git together, then the round. Half of it would stop the round at the door.

Today's state:
- It is in `serve-gate-receipt-v1.json` `served` (40).
- `zonesServed` follows that receipt, and so do the lines, the chain, the pointing recount and the lane state.
- The door draws no row for it (work-status «tabled»), but writes its pages.
- In git: `reader/data/zones/tikkunei-zohar.bin` (force-added), `reader/data/resting-lines/tikkunei-zohar.json.gz`, `tikkunei-zohar/` (296 pages), 296 sitemap entries, `chapter-pages-receipt-v1.json`.
- Search names no work. Its index is built from the stores.

Plan, in order:
1. `data/work-status-v1.json`: mark the Zohar off the site, either with status «off» or with «tabled» plus `served: false`. Add `ruled` with the owner's words of 29 November and a new note.
2. Gate, `tools/check-c0-refusals-v1.mjs` near line 207 (`const served = passed.filter(...)`): leave out a work the ruling file takes off, and name it in the receipt under a field of its own.
   - Everything that reads `served` or `zonesServed` then follows: lines, chain, door, zone store (`emit-zone-store-v1`: its seal moves to `zone-store-held-v1.json`).
3. Un-publish the bin by rule: `git rm --cached reader/data/zones/tikkunei-zohar.bin`. The bin stays on disk, and `.gitignore` already ignores zone bins. The gate's L4 then holds. Its resting-lines file goes the same way.
4. Door, `tools/build-front-door-v1.mjs`:
   - The WORK_STATUS loop (about line 1050) throws "marks X, which the shelf does not serve". Teach it that a work taken off must not be on the shelf.
   - Each published address (`/tikkunei-zohar/` and its 295 folios) should answer `heldPage(...)` pointing to /toggles/, as the house law says (about line 3470: «a withdrawal does not release it»). The addresses come from the chapter-pages receipt.
   - The sitemap drops them. Or the owner rules to `git rm` the pages.
5. Set `reach` to "" in `tabled-v1.json`, then rebuild /toggles/ (the switches step).
6. Run the round and the gate, then the door, the stamps and the suite.

Checks that name the Zohar:
- To teach:
  - `check-work-status-v1`: W1 «names only works the shelf serves»; W2–W4 pages stand.
  - `check-clean-address-v1`: line 198, «its pages stand at their address».
  - `check-catalog-case-v1`: C1.
  - `check-front-door-three-counts-v1`: lines 381–389.
  - `check-c0-refusals-v1`: L2–L4 and the new field.
  - `check-dictionary-kinds-v1` and `check-sign-does-not-lead-v1`: both use the Zohar as their case of an unstamped work. Each needs another case.
- Comment only: `check-held-places-v1`, `check-bookword-count-v1`.

No check hard-codes 40 works. All count from the receipt; the grep hits for 40 and «forty» are timeouts and sample sizes.

## 3. No notes at the top of cards (done)
`reader/zone.html`: the head no longer draws the pointing line («the letters only — …» and «only readings of this pointing — …»), nor the maqaf line («joined by a maqaf to … — one breath, each word its own card»). The unused `cardPos` binding is removed.

Taught: `tools/check-masorah-toggle-v1.mjs` M5 and M7 now require an empty head line. Both pass on 8912.
- M2, M4, M4b and «oldest» fail here and on the handed-over page alike. They were red before (the older card's lane).

Left for the owner: the other head lines, all of them kept:
- the ketiv/qere role lines;
- «looked up by its headword»;
- the variant site;
- the kq-of-spelling line;
- the spaced-joiner line;
- the letter mark lines.

## 4. No kept choice read at rest (done)
`reader/zone.html`: `KEPT_READ = QUERY.get("rail") === "all"` and `keptAtRest(key)`. A choice kept for a switch the page does not offer at rest is read only under `?rail=all`, where the rail shows it.
- Not read at rest:
  - the pointing (`fh.masorah`);
  - `fh.licence`, `fh.names`, `fh.signs`, `fh.nonames`, `fh.edition`;
  - `fh.def.order` (both reads), `fh.lookup`, `fh.maqaf-join` (`?maqaf=` still asks), `fh.runs`;
  - `fh.order.kq`, `fh.defaults.second`;
  - `fh.pieces` (`?pieces=on` still asks).
- The door: `tools/build-front-door-v1.mjs` no longer reads `fh.def.order`. This takes effect when the door is rebuilt.
- Kept, because the page offers them at rest or they are conveniences:
  - `fh.sources.off`, `fh.sources.shelve`, the defaults and parked markers;
  - `fh.kinds` (its press is on the card);
  - `fh.blobs`, `fh.nums`, `fh.mode`;
  - `fh.at.<book>`, `fh.dict.back`;
  - the door's `fh.door.filing` and `fh.door.ruled`.
- The chapter pages run the engine the door extracts from zone.html, so items 1, 3, 4 and 5 reach them only when the door step runs.

Checks that seed a non-default kept value and load without `?rail=all` will lose it. They belong in the «live» lane, or need `&rail=all` added:
- `fh.masorah`: disk-gloss-is-the-line, lattice-orders, ledger-divisions, line-reads-the-place, word-senses, hebrew-is-red, piece-class, pointing-gate, span-grade.
- `fh.signs`: disk-gloss-is-the-line, line-follows-card, source-switch.
- maqaf/runs: blob-precision, hud-runs, hud-toggles, run-card-forms, run-cards.
- `fh.lookup`: dictionary-toggle.
- By variable: card-opens-on-the-line, form-of, readers-faults-load, made-spaces, strongs-hedges.
- `fh.def.order` «oldest»: no change under the place card, which already waited it.

`s26w/variant.py` is ship 24's lane script updated:
- the pieces lane matches the new text;
- the live lane also sets `KEPT_READ = true`.

It was tested on a copy.

## 5. The lexicon's own title (done)
- `reader/tools/place-card-v1.mjs`:
  - `TITLES = { unfoldingword_uhal: "Unlocked Hebrew and Aramaic Lexicon" }`;
  - SRC and the credits paragraph print through it;
  - `credits("titles")` hands the map to the page.
- The block is carried into `reader/place.html` and `reader/zone.html` by `s26w/carry-block.py`.
- `reader/zone.html`: `SOURCE_TITLES = PLACE.credits("titles")` and `titleOfM(m)` are used in the d-slot foot (`mLine`), the «also given by» buttons, their titles, and the «more sources» options. No label in any data file changed.
- Taught: `check-place-card-one-place-v1` `SOURCE_NAMES`.
- Left as labels: the export's citations, the rail chip's full name, the line chip titles. The owner may want the title there too («a name that appears in more than one file must match»).

## Verified
- `node --check` passes on every inline script of zone.html (2) and place.html (1), and on the 4 tools changed.
- `check-place-card-one-place-v1`: exit 0, 22 ok, on the final tree (logs `one-place-1.log`, `-2.log`, `-3.log`).
- Playwright on 8912 (`s26w/probes/`):
  - Exodus 2:23:2: same as before, but the new title.
  - Genesis 1:1:1, and Exodus 4:9:20 with 8 pills: each press shows only its sources' cards.
  - `?pieces=on`: every card shows.
  - `?default=macula`: MACULA's own pill shows MACULA's card.
  - Leviticus 1:1:3: fresh, seeded with `fh.masorah=letters`, and seeded with 17 kept keys, it reads «Moses» the same each time, with no head notes. Under `&rail=all` with letters kept: «pull out», with STEP's card only.
  - Every line of Leviticus and Ruth (first pages) is the same fresh, seeded, and on the handed-over page.
  - place.html prints the title.
  - The Zohar's reader loads with no page error.
