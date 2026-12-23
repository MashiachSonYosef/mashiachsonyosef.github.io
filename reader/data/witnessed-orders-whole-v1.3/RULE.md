# The witnessed orders v1.3: the rule

22 December 2026 AD. Corpus lane (Moses). Written before the builder.

The orders of v1.2 say, book by book, which reading of a word is the one its place agrees with. That choice stands. What changes is the row each reading stands on: every entry now names a row of the reissued store `3f355ab8a0d0`, gives that row's whole text, and counts its witnesses by work.

## 1. What is read

The 39 books and the index of v1.2 (relay v236); the store v1.2 stands on, `376ef288c0d3`; the reissued store, `3f355ab8a0d0`; its row ledger, `row-ledger-v1.jsonl.gz`, which says where each row went; and the names of the licences.

## 2. The first reading

1. **The row that was chosen.** Among the rows at the key in the older store, of the source the credit names: the first that holds the value, by its text exactly; or else its text with spaces aside; or else its text with the marks at its edges aside; or else the value as whole words inside it.
2. **Where it is now.** The row ledger says. A row the ledger does not list is unchanged. A row that became several goes to the first of them in the ledger's order.
3. **The value** is the whole text of that row. An entry whose row is gone leaves its column and is named in `dropped-v1.3.jsonl`.
4. Where the row is now a UBS meaning and was one of its glosses, the gloss stands beside it in `words`, because the row's text is the definition.

## 3. The credit

5. `lic`, `m` and `y` are the licence, the name and the year of the row's own source. `wy` is the row's own year, only where the row has one.
6. `row` is `[rank, M, hash]`, the hash being the first 16 hex of the sha256 of the row's text.
7. `by` is every source that says these words at this key: the source of every row there with the same words, and every source those rows name in `also`. The same words are the same letters with runs of spaces made one, capitals aside and one closing full stop aside.
8. `works` is `by` counted by work: Strong's two editions are one, and so are BDB's two, STEP's two and UBS's two. A source with no work named is its own.

## 4. The second reading

9. `alt` is the reading that leads when every source in `by` is off. The rows left stand in the page's order: Strong's sign last («X », «+ », «× » at the head), then the rows of 1940 or older, then by year, no year last, then by rank, then as they stand in the store. Rows that say `nothing_shown` or `repeats` do not lead. A row leads only by its own source, so a row whose source is on `by` is out even when another source in its `also` is not.
10. `alt_by_work` is the same with every source of every work in `works` off. It is there only where it is another row than `alt`. Where nothing is left it is null.
11. Both have the whole text of the row, and the fields of section 3.

## 5. What must hold

12. No entry is added, and none changes its row but by the ledger.
13. Every row named stands in the store by key, rank, M and hash, and every text is that row's text.
14. A second script in another language makes the same entries from this rule. Two runs give the same bytes. No file names a machine path.
