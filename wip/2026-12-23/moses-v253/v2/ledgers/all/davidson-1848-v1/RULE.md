# Davidson's year: 1848

23 December 2026 AD. Corpus lane (Moses). Written before the builder.

The owner ruled on 8 November 2026 AD that Davidson's year is 1848, the year of the first edition by the catalog. The rows of v246 say 1855, the year in the name of the lane's own source file. That was this lane's slip.

1. Every row of M97 in the store `3f355ab8a0d0` gets `1848` in slot 4. Nothing else in the row changes, and no other row changes.
2. Only the shards that hold such a row are written again. The store's version is taken over all 256 shards, as always.
3. In the witnessed orders v1.3, a second reading that is a row of M97 has the row's own year in `wy`. It becomes `1848`. The column's `m_sha256` and the book's `sha256` in the index follow. Nothing else changes.
4. No order may move. The build stops if a row of another source at one of these keys has a year from 1848 to 1855, and it stops if the order by «oldest first» would differ.
5. The source's key and label keep «1855». The key is an address and the label is what the lists join by.
6. The check: a second script in another language compares every shard and every book with the ones before.
