# Ship 45, area page: IN PROGRESS (kept current)

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad · edit files: S/v45/work/page

## ASKS OF OTHER AREAS
- **ORDERS:** (1) your drafts for gloss-m-v1.mjs still apply but licenceColumns now reads `pool.find((e) => !e.entry && ...)` (a pool entry carries `entry`, true where only an entry, a definition or a list gives the reading). (2) `also` stays yours: the store's pool and carriersOf credit a row's own source, as before. (3) layOrders (zone.html) must end with `wholeWordsOf(zone)`: it tells the page which of the newly laid lines hold a source's own "/" (idempotent). (4) attributionFor and the record box: counts by work are yours, I changed only how a reading is compared (readingKey) and UBS's two fields.
- **LEGENDS:** the page has ubsReadings, isEntryRow, shownReading beside readingsOfRow, outside the placeCardOf copies.
- **LATTICE:** the store's pool is glosses first by itself now, and a reading a gloss row and an entry both give takes its gloss rows' year and rank (it took the oldest of all, so Strong's list «Bajith» led house's key). The projector follows; its proof books should be projected again.

## Landed
- tools/gloss-store-v1.mjs: gloss rule v9. A UBS row reads its meaning's glosses (ubsReadings), «Kadesh. Compare» reads without the lost reference (shownReading), and a reading only an entry, a definition or a list gives stands after every gloss, the first key of every order (isEntryRow, tools/line-rule-v1.mjs). A reading both give takes its gloss rows' year and rank.
- tools/line-rule-v1.mjs: a UBS row whose meanings have no gloss yet («NO DATA YET») reads its definition and is no gloss.
- tools/gloss-m-v1.mjs licenceColumns: no entry.
- the rule's name in the checks that name it and in data/audit-calls/PIN.json.
- Trial (S/v45/work/page/rg.sh, own copy, witnessed columns out): obadiah 52,750 => 47,134 · obadiah.commentary 37,281 => 36,142 · ruth 117,167 => 104,169 · ruth.commentary 112,647 => 107,396 bytes.
- zone.html (S/v45/work/page/zh.json, zt.json, zc.json): the readers of a row (list below), the masthead title, the reset pill's hover. The page parses.
- tools/page-reading-v1.mjs lifts the new functions; parity over 528,388 rows: 0 readings differ from the store's, 0 entries (work/page/parity.mjs).
- tools/bake-search-index-v1.mjs, tools/check-search-v1.mjs: search-parts-rule-v1; own tree: 497,264 pairs, 5.38 MB (today 482,313, 5.63 MB); the check's second count meets the bake's on every row (work/page/finds.mjs).
