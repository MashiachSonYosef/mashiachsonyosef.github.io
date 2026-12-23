# Area lattice (ship 45) · IN PROGRESS, kept current as pieces finish

## For the page and the store builders: one home for the line rule's question
`tools/line-rule-v1.mjs` (new) says which store row is an entry, a definition or a list (slot 11), and puts a pool glosses first:
`isEntryRow(row)`, `glossKeys(rows, readingsOf, keyOf)`, `glossesFirst(pool, rows, readingsOf, keyOf)`. The projector uses it for every leader.
- PAGE: take the class from here in gloss-store-v1.mjs's readingPool (a pool already glosses first comes back as it was, so the projector needs no change after), and give UBS rows their glosses in the store's `readingsOf`: the projector reads UBS only through `readingsOf`/`carriersOf`, so its leaders follow by themselves. Under the page's lattice orders (sortPool: masoretic, vowels differ, cites here) the first key is the class, then Strong's sign, then the pointing's rank, as the projector's firstUnder.
- STORE: check-dictionary-kinds-v1.mjs:660 (K3g) asks `String(r[1]) === w.hg`; a word's hg is now `readingsOf(row)[0]`, so ask `st.readingsOf(r)[0] === w.hg`.

## Done
- tools/project-lattice-v13-v1.mjs (was project-lattice-v12-v1.mjs, gone), tools/lattice-v13-v1.mjs, tools/lattice-lib-v1.mjs (ZONE_LATTICE_V2), tools/line-rule-v1.mjs, tools/stems-carried-v1.mjs (keepsItsSense), data/lattice-v13/ (pin, rules, receipt). hg and hm stay WORDS on the word, as today (a gloss now, so they weigh nothing; the draft's number would have made the headword line wait for the sidecar).
- zone.html: unpackLeaders in latticeReady; the texts naming v12 (7 edits, v45/work/lattice/page1.json).
- tools/check-lattice-projection-v1.mjs: v13, new L4e, L5, L9 (line rule). Proof: v45/work/lattice/chk.sh check-lattice-projection-v1.mjs --lattice <v13> over Ruth and Genesis projected by the tree's tool: «all checks passed» (17 s). Red on broken copies: line rule off -> L4d, L9 (Ruth: 1,083 leaders and 182 hg would be entries; the zone would weigh 272 KB for 129); tampered bytes -> L3 L4 L4b L4c L4d L4e L5 L6 L8 L9.
- Weights: ruth.bin 128,543 (live 126,777), sidecar 258,966 (255,788); genesis.bin 1,027,738 (1,031,383), sidecar 1,360,025 (1,559,395), before the page's and the orders' own cuts.
