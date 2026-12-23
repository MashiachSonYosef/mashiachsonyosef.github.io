# Ship 45, areas picks (v248) and spans (v250): DONE (23 December 2026)

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad · logs and edit files: S/v45/work/picks, S/v45/work/spans

## ASKS OF OTHER AREAS
- **LATTICE (owner of tools/round-v1.sh):** the round's `--default-picks` folder is now S/v45/in/picks-ledger (it holds default-picks-v2/ and spans-v1/). Usage text: `python3 -I S/v45/zedit.py S/s45/reader/tools/round-v1.sh S/v45/work/picks/round-usage.json` (2 edits, --check passes; comments only, no command changes).
- **PAGE:** (1) the UBS pill on the run card (plan/spans.md 6a: readingsOfRow and readingsWith) and the cutNote condition; without them a run card opens on a UBS definition at 195 keys. (2) check-search's piecesOf (118) needs the same line. (3) The run card's pool: a reading a gloss row gives before one only an entry, a definition or a list gives, then the order as it was. S6 (check-span-store) and G9 (check-span-grade) now ask for exactly that. (4) zone.html has a small `spanIsEntry` beside spanLineRow, the same test as tools/line-rule-v1.mjs isEntryRow (equal on all 5,165 span rows); if you add a page-wide one, use it there.
- **LEGENDS:** plan/spans.md 6b, 6c (UBS's signs and BDB's key on the run card; «7 m. NW. of Nazareth» in b.bp.az is miles, not masculine).
- **STORE:** tools/derive-ubs-collocations-v1.mjs:204 refuses on the new pin («names no receipt_v1_2»). It is idle on this store (its facts came with v246). I did not touch it.

## PICKS: what changed
| file | what |
|---|---|
| tools/bake-default-picks-v1.mjs | reads one ledger and one rows table (v2); no mends, no follower; a row must stand as named, a pick under another source's row must be named by its `also`, the picks with no row must be the lane's list one for one, every figure of receipt-v2 must be met |
| tools/check-default-picks-v1.mjs | D1, D2, D19, D20 for v2; new D22 (the line at rest is STEP's at every word place, the one exception named); harness H2, H16, H17. Beyond the draft: D22 says «not judged here» when no record was read with this index (it passed over nothing), and a MACULA piece no longer counts as STEP's |
| data/default-picks/PIN.json | v2's pin (relays v189, v248) |
| data/default-picks/default-picks-v2/ | rule, amendment, receipt, written by the bake; default-picks-v1, v1.1, v1.2 folders removed |
| data/default-picks/*.bin, index.json, data/default-picks-receipt-v1.json | baked. In the index only store_version and each book's bytes and sha256 moved |
| PIPELINE.md | one paragraph for both areas |

Proof:
- `node tools/bake-default-picks-v1.mjs --ledger S/v45/in/picks-ledger` (43 s): exit 0, 39 books, «wrote 44 of 44 files».
- `node tools/check-default-picks-v1.mjs --node --ledger S/v45/in/picks-ledger` (38 s): «all checks passed»; D21 and D22 wait for the lines step (the 39 records name the old index).
- the same with --self-test on a copy whose records name the new index: «all checks passed»; D22 judged 305,431 places, one not STEP's (II Samuel 7:22:5 «judges» [M9]); H1-H5, H15-H17 red as they should. After the last D22 edit the laws were run again on that copy (green), the harness was not.
- `node tools/check-default-spans-v1.mjs --node --ledger S/v45/in/picks-ledger`: all passed, S2's recount now judged (1,423 lines landed).
- The page's own laws of these checks: not run (no browser here).

## SPANS: what changed
| file | what |
|---|---|
| zone.html (8 edits by zedit) | spanSays, SPAN_BY_ID and `window.__spanRow(id)` for folded ids, span rows taken whole (slots 10, 11), two lines print the row's pill; spanLineRow: a gloss before an entry (decision 1) |
| tools/land-span-store-v3.mjs (new), data/span-store-pin-v1.json (new) | the copy, and the pin of the 40 files |
| tools/apply-span-grade-v1.mjs, check-span-grade-v1.mjs | the lane's new receipt shape; G8 and G9 learn the line rule |
| tools/check-span-store-v1.mjs | S1 on v3 (every file's bytes), S3 and S6 the line rule, S7 (folded ids), S8 (a folded id opens its record, on the page) |
| tools/check-ledger-divisions-v1.mjs (D8 only), apply-ledger-divisions-v1.mjs | a record with `units` is whole and never divided |
| tools/bake-span-store-v1.mjs, bake-span-store-v2.mjs | refuse to write over v3 (both shown to stop) |
| data/span-store/, data/span-grade/ (v2; v1 removed), data/span-grade-receipt-v1.json | landed and graded with `--on 2026-12-23T11:35:00.000Z` |

Proof: land: 39 books, 2,858 places, 2,392 records, 173 folded, nothing lost. Grade: 539 rows held at 363 places; the 39 files equal the plan's trial files byte for byte. check-span-grade --node: all passed. check-ledger-divisions --only D8: ok. check-source-years Y2: ok (Y3 is red: the store area's receipt). S1, S7, S4 of check-span-store: ok. S/v45/work/spans/page.mjs: the page's scripts parse; 5,476 ids asked in 39 books, 0 do not open their record; the joined line moves off an entry to a gloss at 17 of 1,058 keys.
Shown red on broken copies: S1 (a letter, a mark, a folded id lost), S7 (a standing record folded), D8 (a mark on a whole entry), G3 (a letter), the landing (one byte in ruth.json). Not shown red, page only: S3, S6, S8, G8, G9.

## THE LEAD RUNS, IN ORDER
1. Nothing before the round: both landings stand in S/s45.
2. The round with `--default-picks S/v45/in/picks-ledger`.
3. After the round's zones step: `node tools/check-span-grade-v1.mjs --node`. If G4 is red, STEP's tags moved: `node tools/apply-span-grade-v1.mjs --on 2026-12-23T11:35:00.000Z`, then the check again, before search and lines.
4. After the lines step: `node tools/check-default-picks-v1.mjs --node --self-test --ledger S/v45/in/picks-ledger` (D21, D22 judged there).
5. In a browser: check-default-picks, check-default-spans, check-span-store, check-span-grade; and `node S/v45/plan/drafts-spans/look-span-card.mjs ezra 2:21 2` against plan/spans.md table 5b (after the page area's UBS pill).
Never run on this store: apply-ledger-divisions, bake-span-store.

## LEFT
- Strong's and BDB on the run card stand as 2 to 4 pills (plan/spans.md, question 1): off at rest, the page area's or a later ship's.
