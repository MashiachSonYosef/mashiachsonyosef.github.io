# Ship 45, area v250: the span store v3 and the span grade v2 (plan; saved as it is made)

STATUS: in progress. Sections marked TODO are not written yet.
Helper (read only): S/v45/plan/spans-lib.py.

## 0. Read so far
- Letter: S/mo/moses-v250/v2/letters/moses-reissue-v1/FOR-ELIJAH-v250.md; rules: RULE.md, RULE-v1.1.md beside the data.
- Page fact (S/s45/reader/zone.html:6572): a span-store place is laid as a cell ONLY where cardPref is "spelling" (?card=spelling, or the «readings matched by spelling» pill). At rest (place card, zone.html:5381-5387) every place is `rested`; its words open place cards. So the run card of Ezra 2:21 exists only on the older card. What IS at rest from the span store: data/search-index (bake-search-index-v1.mjs:169-) and span-store/index.json as an input of the resting-lines record (bake-resting-lines-v1.mjs:68).
- Page fact (zone.html:7317): the card takes `r.slots.slice(0, 9)`, so the facts (slot 10) and the label (slot 11) of v3 never reach a card row as the code stands.
- New shape measured over the 39 books: slots 7 long 1,336, 8 long 210, 9 long 24 (the non-twelve, unchanged), 11 long 1,835, 12 long 1,760 (the twelve); slots 7,8,9 null on all of the twelve; slot 11 (label) only on M14, M9, M5, M46.
- The older card (zone.html) builds a span pool in poolFor (10797-11390): rows from overlayRowsFor (7317), held rows out (11087-11094), kinds that rest shut out (11131), grouped by readingsOfRow + readingKey (11195-11215), sorted by oldestFirst (tier <=1940, dated, year, rank). It has NO branch for `ubs`, `work`, label or a legend: the pill prints row text whole, the record under it prints slot 2 whole. No legend is drawn for BDB/UBS on this card (only sense-legend for Jastrow 14959, step-legend 15358-15369).
- spanLineRow (5996) = FIRST row of the key in store order: in v3 that is M18 at Bethlehem, now a UBS definition («town; ◄ territory of Judah; ...»), where v2.1 read «Bethlehem». Six call sites print it (13526, 13581, 14679, 16086, 11525, 11694).
- check-span-store-v1.mjs S1 (line ~160) reads ix.counts.places.value and ix.counts.books.value; v3's index has plain numbers and no counts.books: S1 goes red. slotsOk (~143) allows at most 9 slots: red on 3,595 rows.
- apply-span-grade-v1.mjs and check-span-grade-v1.mjs G1 want receipt.outputs[0] and a separate verify-receipt; v2's receipt has `output` (one object) and `verifier` inside: needs a small change in both.
- DRAFT RUN DONE (S/v45/plan/drafts-spans/: copied v3 files, draft PIN.json, patched tool copy; made by drafts-spans/tools/make-draft-tools.py): apply-span-grade over v3 with the new pin: 2,858 places, 11,611 rows, held 539 rows at 363 places (305 hold every row), otherwise 260 + silent 279; «the store is the one the lane read»; 28 book files move. (v2.1: 473 rows at 351 places.)
- Measured old vs v3: 1,698 -> 2,392 row ids; 173 gone, every one of them named in exactly one `folded` under the same key; 0 old places lost, 13 new; the outside sources' records are the same but for slot 0 (652 key-rows compared, 0 differ).
- No file of the site outside data/span-store and data/span-grade names any old row id (rg over S/s45), and no address of the page carries one (zone.html QUERY/hash readers listed).
- project-hud-runs, project-run-cards, check-run-cards, span-slice, apply-span-ledger do NOT read the span store (they read the lane's HUD record, run-card ledger, COMPspan template and span ledger): nothing of v250 touches them.
