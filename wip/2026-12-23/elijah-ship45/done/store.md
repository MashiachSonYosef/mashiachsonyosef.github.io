# Ship 45, area store: DONE (23 December 2026)

## Landed
- names v4 (list, rule, receipt), names v3 (rule, receipt), row entries v1.4 (rule, receipt, moves) and v1.3 (rule, receipt), lists v1.2 (list, rule, receipt), pointer map v1.5 and v1.6, with the three PIN.json of v246. Script: v45/work/store-land-lists.sh.
- apply-name-rows: 24,156 of 24,156 marked, 0 rows move. apply-row-entries: 256,450 rows of 15 sources and both lists, 0 rows move. Store stays 3f355ab8a0d0. Receipts and index name the runs.
- apply-ubs-collocations: 0 rows move, 1,706 of 2,646 stand (940 folded). bake-form-of-pills: 1,982 of 2,140 resolved, 301 by a ruled print, 5 fold at rest. emit-store-manifest run (store-pinned passes).
- check-store-continuity: C1 passes since the rounds beside the record are read. C3 now recounts the 62 folds that leave no hole of their own (61 at a rank a row holds, 1 at a rank its round had just taken); new C3b: every rank a fold took is typed or held. Red on a copy whose struck-ranks record lost one line (v45/work/break-c3.mjs).
- Break harness: v45/work/brk.sh <name> makes a tree with its own tools and linked data; replace a file there and run its check.
- tools/gloss-store-v1.mjs (zedit, two additive edits): FACTS_OF_THE_REISSUE (v246's 19 fields, each with its sources) and reissueFactOn. No tool writes them; setFacts still refuses them.
- tools/row-strikes-follow-v1.mjs: restsOf(name) follows a fold to the rows that hold its words now; a fold's answer carries its text. NEW tools/folded-rows-v1.mjs: foldedRows({store, follow}), holdsWords(row, text): shared by the checks below.
- check-store-continuity C6 (new): 168,717 folds since 2882324f8ff3, every one led to a row that stands; 60 pieces not letter for letter (M5 6, M46 51, M97 3), held by count.
- check-entry-gate E2: the reissue's facts by name, source and shape, and on every row of the sources that carry them. With the ledger and lists given, E5, E14, E16 are judged whole and pass. E7, E8, E15 wait on the lead's projection.
- check-names-gate N7: 17 rows stand, 9 folded since and their words found. check-form-of F9: the lane's last word on each of the 458 (v1.6: 301 ruled, 156 served, 1 unresolved).
- v45/work/noderun.sh <check> [args] runs a check's node laws alone (the browser half says SKIPPED).
- check-audit-calls: A4, A6, A7, A9, A12 pass. A row a round since made whole must have its words in a row that stands; A9's 42 openings: 38 letter for letter in their entry, 4 word by word (lines 1, 8, 10, 14). A12 reads a folded line at the meanings that took it (71 of 7b; 192 of 7d are UBS's own meanings now).
- check-landings G4: folded/retexted lines checked by their words; 2 rows may carry more STEP letters than their landing named (v1.4 read them itself).
- check-fold-strike-landing F4: 626 acted on since, all 626 with their words in the row that took them.
- check-words-back W2, W4, W7: 740 + 49 rows followed into their whole entries (18 and 14 word by word, 37 with their Hebrew in the order of BDB's file, all of the status «settled by the witness»); W7 judged on the record as it stood when the round had run. W8 passes over the lattice area's projected Ruth and Genesis; over the 39 books it is red until the round projects them.
- check-entry-gate E7, E8, E15: green over projected Ruth and Genesis (E7 but for Genesis' read words, which the round's read-words step lays).
- picked_at (UBS's collocations) against picks v2: 10,026 picks, 0 stale, 4 places missing on 2 rows (יגר rank 16 at genesis 31:47:5; גיא rank 31 at jeremiah 19:6:16, joshua 15:8:19, 18:16:16).
- made spaces: data/made-spaces/PIN.json reads one list now, Strong's M9 in relay v230.3's reissue (data/made-spaces/made-spaces-v230.3/, the list the served closes were laid from); relay v178's (M46) stands under no_longer_read, v188.1's under replaces, words_back stays for check-words-back. check-made-spaces M1-M9 pass: M3 (4,865 rows carry closes; 740 words-back rows inside their entries), M4 (the index's record is its last run's, of 20 November, held to that run's receipt; the apply tool does not run on this store), M5 (M9's counts are the receipt's exactly, no round since having touched a row of the source).
- check-sense-openings: O3 (2,008 openings in their whole entries: 1,783 letter for letter, 216 word by word, 9 neither, as known; no row marked), O4 (the index's record is its last run's, as its receipt has it), new page law O10 in place of O7-O9 while no row is marked.
- check-ledger-divisions D3 for a store of whole units: every row read, none divided, a print slot is exactly the print step's (514 no pill, 112 their own words with the file's marks off); 8 M4 and 2 M3 rows print where the step gave no pill, held by count.
- check-dictionary-kinds K6: 1,706 rows carry the category, 940 folded lines read at the meanings that took their gloss. K3's laws wait on the round's zones and sidecars.
- check-source-years: apply-source-years run (0 years move), Y1-Y5 pass; HELD.json says what v246's rows carry (1855), the owner's 1848 and that the choice is his.
- Every law above shown red on broken copies (v45/work/break-all.mjs in a tree of brk.sh: one row's words lost, a fact of no name, a wrong work, a division slot, a close taken off, an `opens` laid, an index total moved, a pointer resolved otherwise, a collocation taken off; the record and a retired list tampered for W7 and M1).
- apply-ledger-divisions and apply-sense-openings now refuse in words on a store of whole entries (either would cut or mark one); apply-made-spaces refuses already. PIPELINE.md: one paragraph.
- check-ledger-divisions D5 picks a row whose pill is its own text (a UBS meaning's text is its definition).

## State of the area's checks, node laws, on the tree at 12:10 (v45/work/mine.log)
Green: store-pinned, store-continuity (12), names-gate N1-N7, form-of F0-F15 (node), ledger-divisions D1-D4, D8, made-spaces M1-M9, sense-openings O1-O6, fold-strike-landing, audit-calls, landings, source-years, own-pointing, route-store-exact-k, every-reading-licensed; entry-gate E1-E6, E14, E16; dictionary-kinds K1, K2, K6; words-back W1-W7.
Red until the round lays zones and sidecars over this store: words-back W8, entry-gate E7 E8 E15, dictionary-kinds K3. Proof they settle: over the lattice area's projected Ruth and Genesis W8, E8, E15 are green and E7 too but for Genesis' 2 read words, which the round's read-words step lays.

## The lead runs, in order
1. Nothing before the round for the store: lists, pins, records and manifest stand. Do NOT run apply-ledger-divisions, apply-sense-openings, apply-made-spaces, strike-rows, apply-route-delta.
2. If tools/gloss-store-v1.mjs or data/names change again: `node tools/bake-form-of-pills-v1.mjs`, then `node tools/check-form-of-v1.mjs` (F13 counts the fold over the store's readings; the page area's glosses for UBS moved it from 5 to 2 pills already).
3. The round. Its records step pins the store again (emit-store-manifest).
4. After the round, the node laws: `v45/work/noderun.sh check-words-back-v1.mjs`, `check-entry-gate-v1.mjs`, `check-dictionary-kinds-v1.mjs`; for E5, E7's second half and E16 whole:
   ROW_ENTRIES_LEDGER=S/mo/moses-v246/v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/row-entries-v1.4.jsonl
   ROW_ENTRIES_LISTS=S/v45/in/lists/facts-slot-wiktionary-v1.1.tsv:S/v45/in/lists/facts-slot-t-v1.1.tsv
   LATTICE_DIR=<the v13 folder>
5. In a browser (never run here): entry-gate's card laws, names-gate N8 N9, form-of's card laws, ledger-divisions D5 D6 D7, made-spaces M10 M11, sense-openings O10 (new), dictionary-kinds K4 K5. The words each presses were found in the data for D5-D7, O10 and M10.

## Left, and doubts
- 4 places on 2 UBS rows of the collocation category where picks v2 picks the row and its picked_at does not name the place, so its reading rests shut there: genesis 31:47:5 (יגר rank 16), jeremiah 19:6:16, joshua 15:8:19, joshua 18:16:16 (גיא rank 31). A corpus-lane mend of the shards, not ours.
- One landed UBS row (שלישי rank 4, «thirty») is a meaning UBS marks with a collocation, and carries no mark.
- MACULA rows landed by v246 that are no words and would print as pills: ה rank 124 «?» (713 places), אם rank 155 «?», חליל rank 33 «`», ה ranks 139, 140 «(2019a=1886a+6483)», «(6997a=1886a+6997)». None stood in the store of ship 43. They are its file's own. Question for the lead / the owner.
- 2 UBS rows carry an empty gloss at the end of their list (עקב rank 63, שפט rank 46): the page must make no pill of it.
- tools/derive-ubs-collocations-v1.mjs refuses on picks v2's pin and its source files are not here: idle.
- Superseded lists kept in the tree that no pinned read needs now (names v1 and v2 rows, row entries v1 to v1.2, the two older entry lists): 6.6 MB. A later ship may drop them; the made spaces' older lists are still read by M1 as the record.
