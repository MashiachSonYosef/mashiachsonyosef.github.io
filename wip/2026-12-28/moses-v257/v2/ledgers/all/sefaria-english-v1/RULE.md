# Every book with an English, from the Sefaria dump

28 December 2026 AD. Corpus lane (Moses). Written before the builder.

## The sources

- **The shelf:** the 3,481 zones of the serve gate, `serve-gate-receipt-v1.json` on main (`passed` and `refused`).
- **Our work id:** the `work_id` of the c0 bridge `current-c0-location-source-bridge-2026-07-10.csv.gz` whose last part is the zone's name.
- **What our records say of each work's source:** the N ledger `n-ledger-current-materialized-c0-2026-07-10-held149-wikisource-source-proof-part1.csv`, by `n_work_id_seed`.
- **The texts:** the Sefaria dump of 14 July 2026, `dump_small.tar.gz` (sha256 c3b2821e…), its `texts.bson`, read by the BSON format. Nothing is downloaded.

## The rule

1. **The Sefaria title of a work** is found in this order, and the way it was found is written beside it: the title in the N ledger's Sefaria address, read as the longest title of the dump that opens that address; else the N ledger's `n_title_seed` equal to a title of the dump, small and capital letters aside; else a title whose letters and digits, with apostrophes taken off, are the zone's name. A work with none of these has no Sefaria title here, and its row says so with the source our records name.
2. **An English version** is a version of that title whose `actualLanguage` is `en`. A version marked `en` with another `actualLanguage` is not English and is counted apart.
3. **The Hebrew** of a work is the version the N ledger names in `source_he_version_title`, where the dump has it. Else it is the Hebrew version the dump ranks first by `priority`, and then by its place in the dump. The row says which.
4. **A numbered part** is a place in the text whose string is not empty once white space is set aside. Its address is its path through the text as the dump stores it: the names of its nodes, then its numbers counted from 1.
5. **`parts`** is the number of the Hebrew's parts. **`english`** is how many of those have a part in the English version at the same address. **`english_outside`** counts the English's parts where the Hebrew has none.
6. **Whole** means `english` equals `parts`, and `parts` is more than nought.
7. **The licence** is the version's `license` as written. Missing is written as missing.
8. **Passes** a version that is whole, whose licence is one of: Public Domain, PD, CC0, CC-BY, CC-BY-SA, CC-BY-NC, CC-BY-NC-SA, and that the dump does not say was made by a machine.
9. **Made by a machine** is read only from the dump's own words, in the version's title, short title and notes: «machine», «Google Translate», «ChatGPT», «chat gpt», «GPT», «Claude», «LLM», «artificial intelligence» as words, small and capital letters aside, and «AI» as a word in capitals. The row quotes what matched, and where.
10. **Kept out** is every English version that does not pass, with each reason that holds: `no_licence_stated` (missing, empty or «unknown»), `licence_not_open` (any other value), `not_whole`, `made_by_a_machine`.
11. **The rows of a version that passes:** one line for each address of the Hebrew's parts and of the English's parts, in the English's own order and then the Hebrew's: the nodes, the numbers, the Hebrew's sha256 (empty where the Hebrew has none), the English byte for byte, and its sha256 (empty where the English has none). A sha256 is of the string's UTF-8 bytes as stored.
12. **Beside each row file** stand the version's licence, link and credit, as the dump has them.
13. **The order of delivery:** Pirkei Avot; the Mishnah; Mesillat Yesharim; the Kuzari; Perek Shirah; then the rest, fewest parts first.
14. **The check:** a second script in another language reads the dump again with its own reader, and builds every count and row again. Two runs give the same bytes.

## Amendment 1

28 December 2026 AD, after the first count. Pirkei Avot, Mesillat Yesharim, the Kuzari and 26 tractates of the Mishnah, which the letter names first, are works of the c0 bridge but not zones of the serve gate. So the count takes every work of the bridge: the 3,481 zones, and each work of the bridge that no zone names, under its own name. `on_the_shelf` says which.

## Amendment 2

28 December 2026 AD, after the first check. «White space» in point 4 is Unicode's White_Space list and nothing else: U+0009 to U+000D, U+0020, U+0085, U+00A0, U+1680, U+2000 to U+200A, U+2028, U+2029, U+202F, U+205F and U+3000. A part that holds only a byte-order mark and a line end is not empty. The two roads had read it two ways, at five parts of three works.
