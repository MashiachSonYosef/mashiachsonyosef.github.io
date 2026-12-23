# Ship 45, area orders (v249, the witnessed orders v1.3): DONE (23 December 2026). No browser was run.

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad · edits and proofs: S/v45/work/orders (O below)

## THE DESIGN (narrower than the draft, by decisions 1 to 3)
- Only the three witnessed columns leave the zone, for data/zones/<book>.orders.bin, and the BAKE writes it, not regloss. The license columns, characters, corpus and the table's alternates stay in the zone: since the line rule they are light, and no switch waits on a fetch.
- A witnessed reading that a gloss row of the key also gives leads the line under its order (columns). One that only an entry, a definition or a list gives moves no line: the sidecar names its row [rank, M] (entries), the line keeps its reading, and the word's card opens on that row's pill, pressed.
- gloss_m gains alt_by_work (what leads with every edition of the reading's works off; only where it is another than alt; null where nothing is left). `by` keeps its meaning: the sources a switch removes.

## WHAT CHANGED
| file | what |
|---|---|
| data/witnessed-orders-whole-v1.3/ (new, 2.9 MB) | v1.3 by the rows it names, 39 books, 105,498 entries; read back over the store every column meets the lane's two sums; the lane's RULE.md beside it. data/witnessed-orders-v2.7/ removed |
| tools/witnessed-orders-v1.mjs, tools/zone-orders-v1.mjs (new) | the shipped input's one reader; the sidecar's shape, writer and reader |
| tools/import-witnessed-orders-v1.mjs | reads the lane's folder, refuses what does not come back letter for letter |
| tools/bake-witnessed-order-v1.mjs | rule v3: entries by row, second readings drawn at rest, the sidecar, emitted_from.orders_sidecar with its sha256 |
| tools/gloss-m-v1.mjs | workOf, worksOf, secondReadings, alt_by_work |
| tools/regloss-zone.mjs | the witnessed part is gone; it refuses a zone baked over another store, or one that still holds the columns |
| tools/zones-on-disk-v1.mjs, check-sidecars-all-named, check-lane-state | .orders.bin registered, as a sidecar with no Hebrew a reader opens; emit-zone-store needed no change |
| zone.html (24 edits: O/page.json, O/p2.json) | the loader (asked for when one of the three is pressed, refused over another store); second readings by source and by work (secondNow); the card opens on the witnessed entry (pill `data-witnessed`); «also given by N more sources» and the export's other witnesses count by work, another edition of the work cited being no further source; the three positions' own words |
| tools/check-witnessed-order-v1.mjs | rewritten, W0 to W7; its header says what changed and why. W3 to W7 open the older card under ?rail=all (W4, W5 were red since the place card) |
| tools/check-orders-registered-together-v1.mjs | reads the sidecar with the zone; new O4 |
| check-sign-does-not-lead (G4), check-dictionary-kinds (K3), check-made-spaces (M9), check-sense-openings (O6), check-zone-single-pass-receipts | read the witnessed columns in the sidecar; K3 also asks alt_by_work and that a named row rests open |
| tools/type-witnessed-drops-v1.mjs | removed: nothing is dropped or credited again any more |
| PIPELINE.md, round-v1.sh (one comment) | said |

## PROOF
- Import: «imported 39 books · 105,498 entries by their rows, every column read back as the lane wrote it».
- All 39 books baked (O/all, O/bake-all.log), no refusal: 35,838 / 37,541 / 29,383 stand, 110/98/69 print no pill, 1/1/2,457 refused for the sign, more than one source 7/34/4,496, more than one work 6/33/204: the plan's own expected figures. On a line 28,603 / 27,258 / 13,371; an entry the card opens on 7,235 / 10,283 / 16,012. The 39 sidecars are 808 KB in all, the largest Isaiah, 78,739 bytes.
- Bytes, live => now, before the lattice step: ruth 126,768 => 105,275 (sidecar 4,734); amos 202,535 => 164,499 (7,732); genesis 1,031,383 => 889,024 (30,677); ruth.commentary 112,647 => 107,253.
- `node tools/check-witnessed-order-v1.mjs --node --zones O/z --zone ruth` (and amos, genesis): «W0 to W2 green; the page not judged». check-orders-registered-together --zones O/z: «all checks passed». check-sign-does-not-lead --zones O/z --only ruth,amos: «all checks passed». In a tree of these two books: K3's zone laws, M9, O6 and L6 ok.
- O/break.mjs: nine broken copies of Ruth and one of the shipped input, each turns W0, W1, W2, O4 or G4 red as it should; nothing broken, nothing red. Not shown red: K3's, M9's and O6's new reading of the sidecar, and all page laws.
- O/pagefns.mjs, the page's own functions lifted and run on ruth and amos: layOrders lays what the module reads; under each position every key of the column reads it, no other moves, an entry's line rests; back to oldest the table is as it was; a sidecar of another store is refused; with a reading's sources off, and with their works off, the line reads what the store leads with (4,000 and 6,496 each, 0 part).
- The bake then regloss over their own output: the same bytes, zone and sidecar (ruth, amos). The page's scripts parse.

## THE LEAD RUNS, IN ORDER
1. The round as area lattice wrote it; nothing before it for this area. Its zones step bakes and carries the sidecars home, its records step pins them. The input stands imported; do not import again.
2. After the zones step: `node tools/check-witnessed-order-v1.mjs --node --zone all` (exit 3 is its green: the page is not judged) and `node tools/check-orders-registered-together-v1.mjs`.
3. After the records step: check-zone-store, check-sidecars-all-named, check-lane-state.
4. In a browser: check-witnessed-order (whole), check-source-switch, check-card-opens-on-the-line, check-page-fetches.
5. `node tools/pipeline-manifest-v1.mjs` (new rule names, two new modules, one tool gone).
6. When committing: .gitignore ignores the zones' bins, so `git add -f reader/data/zones/*.orders.bin` (39 files), or the page finds them pinned and gets a 404; and add reader/data/witnessed-orders-whole-v1.3/, with the removal of v2.7.
Until the round has run, the three positions are dead on every book: the live zones name no sidecar.

## TO LOOK AT IN A BROWSER
- /amos/?rail=all&card=spelling, «witnessed here»: the lines move after one fetch; a word whose witnessed reading is a whole entry of Brown-Driver-Briggs keeps its line and its card opens on that pill, scrolled into view.
- A word both of Strong's lists give: «also in another edition of the same work», or the count without the second edition.

## LEFT, AND DOUBTS
- When the pressed pill is an entry and the line reads something else, nothing on the card says why but the position's own hover text on the rail.
- The rail's own counts («N sources, all on», «N dictionaries») still count switches, one a source key, not works: they are not witnesses, and check-readers-faults-rail holds the two counts to the chips. The draft changed them; I did not. The lead's call.
- rowOfText, readingsOfText and mIdsOfLabel in tools/gloss-store-v1.mjs have no caller left; the file is another area's.
- data/toggle-queue-v1.json (September's plan) still names v2.7's files; nothing runs from it.
