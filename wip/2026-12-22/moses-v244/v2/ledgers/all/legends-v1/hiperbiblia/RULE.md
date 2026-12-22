# The Hiperbiblia SDBH by its own legend: rule, written before the builder (22 December 2026 AD)

Step 1 is the site's own word: its page for an entry, the credit printed on it, and its article on SDBH. Step 2 is what a card may show from that alone. Step 3 compares what the store serves.

1. **The site's own unit is the sense.** On an entry's page each sense has a box: its domain, its part of speech, the definition, and the renderings of that sense on one line with a middle dot between them. The line above the boxes, the summary, has no sense on it.
2. **The meanings.** Each page is compared with UBS v0.9.2 as listed in v239 (`ubs-meanings-v0.9.2.jsonl.gz`): for each entry under the page's Strong's number, each meaning in order as domains, part of speech, definition, glosses. Blanks and invisible marks are set aside, and a link is read as the Hebrew word it points to, as the site prints it. A page is whole when nothing is left over. Pages that are not whole are listed with what differs.
3. **The summary** is compared with the page's renderings in order, each counted once whatever its capitals, first with no limit and then with a limit of eight.
4. **Rows to senses.** A row of M17 is met under its key by the entries whose headword has the key's letters and whose summary holds the row's text as one item, items being parted at semicolons outside round brackets. Its senses are the meanings of those entries which list it as a gloss, whatever the capitals. They are named by UBS's own numbers in v0.9.2, the numbers of v239's list.
5. **Not served.** For each entry that has a row, the renderings on its page that are in no M17 row of the key, with their senses and the M number of any other row of the key that reads the same.
6. Pages that say «No lexicon entry found» are no entries.
7. Nothing served is changed.
