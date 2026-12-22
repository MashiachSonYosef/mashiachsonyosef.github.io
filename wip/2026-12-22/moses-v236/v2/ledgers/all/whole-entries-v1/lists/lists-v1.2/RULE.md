# The Classical Hebrew Words and Hebrew Wiktionary list v1.2: the rule

22 December 2026 AD. Corpus lane (Moses). Written before the builder ran.

**What it is.** `facts-slot-v1.1.tsv` (relay v218) held against the store of relay v236, store_version `376ef288c0d3`. The entry ledger under it is unchanged and nothing is decided again.

1. A line whose row stands (key, rank, source, text) is kept as it is, byte for byte.
2. A line whose row was made part of a whole row by relay v230 leaves. The whole row takes one line in its place, where the first of them stood: the numbers and entries of the lines it was made from, each once. Its class is `WHOLE_ROW`.
3. A whole row's line must give what the store already carries, or the build stops.
4. English Wiktionary's list v1.1 is not reissued: every one of its 54,261 lines names a row that stands, with the facts it gives.

**What must hold.** Every line names one row of the store and gives the n and b it carries. No row of these sources carries n or b with no line. Two runs give the same bytes.
