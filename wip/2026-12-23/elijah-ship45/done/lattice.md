# Ship 45, area lattice: DONE (23 December 2026). No browser was run.

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad · work and proofs: S/v45/work/lattice (W below)

## ASKS OF OTHER AREAS
- **ORDERS:** (1) round-v1.sh already carries `$WORK/zones/$b.orders.bin` home beside the zone where regloss wrote one; if you name the file otherwise, change that line by zedit, then `chmod +x` it (zedit drops the mode). (2) check-sign-does-not-lead-v1.mjs is yours where it reads the witnessed input and the order columns: G4 still reads data/witnessed-orders-v2.7, and G2 reads zone.gloss_orders, which your sidecar takes out of the zone.
- **LEGENDS:** nothing.
- **PAGE, STORE:** your files have one line each from me: `unpackLeaders(...)` around every reading of a `.lattice.bin` whose leaders are read. Keep it.

## THE ROUND (the lead runs this, once ORDERS and LEGENDS are done)
```
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
cd $S/s45/reader && bash tools/round-v1.sh --stamp 2026-12-23 \
  --lattice $S/mo/moses-v251/v2/ledgers/all/lattice-v13 \
  --stems $S/v42/stems --stems-extension $S/v42/ext/row-stems-extension-v1.jsonl \
  --default-picks $S/v45/in/picks-ledger \
  --tahot $S/stepsrc/files
```
Earlier rounds of this container used the house stamp 2026-11-16; the stamp is the day the zones say they were projected on, so this one needs its own. The lattice step is 5 to 40 s a book, 0.6 to 1.2 GB of memory.

After the zones step, with the lane's files named so nothing is skipped:
```
export LATTICE_DIR=$S/mo/moses-v251/v2/ledgers/all/lattice-v13 ROW_STEMS=$S/v42/stems/row-stems-v2.jsonl STEMS_EXTENSION=$S/v42/ext/row-stems-extension-v1.jsonl
node tools/check-lattice-projection-v1.mjs        # about 10 s a book
node tools/check-stems-carried-v1.mjs ; node tools/check-stems-extension-v1.mjs --node
node tools/check-read-words-v1.mjs ; node tools/check-entry-gate-v1.mjs ; node tools/check-sign-does-not-lead-v1.mjs
```
In a browser: check-lattice-orders, check-masorah-toggle, check-first-reading-is-sorted, check-line-follows-card, check-pointing-grade, check-names-pill, check-source-switch, check-stems-extension (whole).

## WHAT CHANGED
| file | what |
|---|---|
| tools/project-lattice-v13-v1.mjs (new; v12's tool is gone) | reads lattice v13 only as the bytes its receipt names; a card is a row of the store, proved, else refused; no delta, no lost tag; the line rule in every leader (rule 9); stems by followStems; takes v12's name off each zone's list of writers |
| tools/lattice-v13-v1.mjs (new), data/lattice-v13/ (new) | the one reading of the lane's files; the pin, rules, receipt, second road |
| tools/lattice-lib-v1.mjs | ZONE_LATTICE_V2: each leader once (leadersTable, packLeaders, unpackLeaders); a key's record counts its cards, card n the store's row n (cardOfRow, cardsIn); no fingerprints |
| tools/line-rule-v1.mjs (new) | the one home of «is this row an entry, a definition or a list»; the page builder added UBS's meanings with no gloss and Davidson |
| tools/stems-carried-v1.mjs | keepsItsSense (bdb_entry never followed) and followStems (retexts, folds, names of no row) |
| zone.html (15 edits: W/page1.json, page2.json) | unpackLeaders in latticeReady; ROW_PLACE and cardOfRow in the three places that asked a fingerprint; texts naming v12 |
| tools/apply-read-words-v1.mjs, read-words-v1.mjs, data/read-words/PIN.json | the zone must stand on v13's positions; dead latticeRead gone |
| tools/check-lattice-projection-v1.mjs | v13: L3 against the lattice's own stacks, L4e letters, L5 card = row by source, rank and hash, L9 the line rule |
| check-stems-carried (C3), check-stems-extension (B3, B4, B6, `--node`), check-sign-does-not-lead (G2), check-first-reading-is-sorted, check-pointing-grade, emit-pointing-grade-recount, verify-v-ledger-v2, check-entry-gate (E7's file), check-dictionary-kinds (K3g), check-sense-openings, check-masorah-toggle, check-names-gate, check-names-pill, check-same-product, check-source-switch | v13, V2, the line rule; each header says what and why where a law moved |
| tools/round-v1.sh | --lattice is the v13 folder (an older one is refused in words), --lattice-delta gone, picks' usage text, the orders sidecar's line |
| build-front-door-v1.mjs, PIPELINE.md, TOGGLE-PIPELINE-v1.md, names-gate-v1.mjs, readmit-sources-v1.mjs | texts that named v12 or the delta |
| retired | data/lattice-delta/, lattice-delta-v1.mjs, check-lattice-delta-v1.mjs, project-lattice-v12-v1.mjs |

## PROOF
- Ruth and Genesis, over the page builder's reglossed zones, final tools: `check-lattice-projection-v1.mjs --lattice <v13>`: «all checks passed» (21,908 words against the lattice's stacks, 139,447 cards = rows, 75,465 lines judged). Same bytes on a second run (Ruth).
- Bytes, live => now: ruth.bin 126,768 => 105,824, sidecar 255,788 => 99,947; genesis.bin 1,031,383 => 888,326, sidecar 1,559,395 => 782,199; jonah sidecar 179,968 => 67,365.
- All 39 books projected with no refusal (W/log-*.txt; most with the tool as it stood an hour before its last three changes; Ruth, Jonah and Genesis with the last).
- Jeremiah, Nehemiah, Proverbs: the same check passed. The 15 books of the read words: apply-read-words, then check-read-words R1 to R5 and R9 green; a zone still on v12 is refused in words.
- check-stems-carried «all checks passed»; check-stems-extension --node «the node laws hold» (22,913 lines find their row, 8,574 folded away); check-sign G0 to G3 green on Ruth and Genesis, G4 waits on ORDERS.
- The page's own functions lifted and run: cardOfRow = the module's on 139,447 rows; unpackLeaders = the module's (3 to 43 ms a book); the page's scripts parse.
- Shown red on broken copies (W/red): the line rule off (L3, L4d, L9: 1,242 leaders and 243 hg of Ruth would be entries), a key's count off by one (L4, L5), tampered bytes (L3 L4 L4b L4c L4d L4e L5 L6 L8 L9), one sense's stem on a whole entry (C3), a folded row's stem lost (B4), the ledger's old zone (apply-read-words). Not shown red: L2, L7, check-first-reading-is-sorted (page), the edits to other areas' checks.

## CALLS I MADE, FOR THE LEAD TO KNOW
1. hg and hm stay words on the word, as today; the draft's number would have made the headword line wait for the sidecar. They are glosses now, so they weigh nothing.
2. hg steps past a card that rests shut to the next open one. Until now such a word carried none (31 words of Genesis); in v13 a shut card heads the stack at 2,584 words of Genesis, and 2,048 of them would have lost the line they read today.
3. Under «only this pointing», with the leader's sources switched off, the next line may be an entry where the rows the pointing keeps hold nothing else (decision 1's last sentence, taken of the kept rows): 158 kinds of place in Genesis over 200 characters, the longest 5,504. Bare would contradict the card, which shows the entry.
4. A fold gives its stems to the row that says its words now. 358 folded UBS and SDBH rows name a stem the surviving row does not (SDBH «to divide», qal, into a UBS meaning named piel and niphal): without it the page would withhold readings it shows today.
5. A sidecar answers for the one store it was projected over. Any later change of the store needs the round's lattice step, or «cites here» and names as sound go quiet (check-lattice-projection L5 is red then).

## LEFT
- The stems are now the largest part of a small sidecar (38 % of Jonah's): their ids still hold each row's words. Naming them by row number would take most of it; a later ship.
- data/toggle-queue-v1.json (a plan of September) still names the v12 tool in its notes; nothing runs from it.
