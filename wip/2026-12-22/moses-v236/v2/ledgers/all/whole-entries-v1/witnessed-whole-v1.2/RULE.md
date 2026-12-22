# The witnessed orders over whole BDB entries: the rule (witnessed-whole-rule-v1.2)

22 December 2026 AD. Corpus lane (Moses), relay v236. Written before the builder ran. It amends `v2/ledgers/all/witnessed-whole-v1.1/RULE.md` (relay v231.1) and changes nothing else in it.

**What it is.** The witnessed orders as v231.1 left them, carried over relay v236, which makes every BDB row (M5 and M46) the entry it names, whole. The lane chooses nothing again: the row it chose stands, and its value is what that row holds now.

1. **What is read.** The 39 books of v231.1; the store v231.1's values stand in (with v230.3 laid, store_version `c975f4411701`); the store of v236 (`376ef288c0d3`); and round 27, which says where each BDB row went.
2. **An entry whose credit names neither M5 nor M46, in `by` or in `alt`, stays byte for byte.**
3. **Where the source credited is BDB,** the row chosen is the row of that source at that key that holds the value: its text exactly, or else its text as printed, or else its text with spaces aside, or else the value as whole words inside it; the first in the store's order. Round 27 says which row it is now. That row's text is the value, and the credit is built from it as v231's rule 3 builds one.
4. **Where the source credited is another,** and a row of a source other than BDB still gives the value whole at that key in v236's store, the value stands. Where the source credited is one that gives it, the credit's own fields stand and only the list of who else gives the same words, and the reading that leads when they are all switched off, are read again. Where it is not, because relay v230 made that source's row whole, the credit is read as the serving lane reads one, from the oldest wording that gives the value.
   Where no other source gives it any more, the value stood on a BDB row alone. That row is the row chosen, and rule 3 carries it.
5. **An entry no open row stands on** is removed and justified, as rule 6 of v231.1 has it. An entry whose chosen row cannot be found leaves its column and is named in the change list.

**What must hold.** Every value of rule 3 is, byte for byte, the text of an M5 or M46 row of v236's store at that key. No entry is added. Two runs give the same bytes.

**Amendment 1, before the first full run.** Rule 4 as first written took it that the source credited always still gives the value. A first pass stopped at Amos, the word that means «who»: 38 entries are credited to a source whose row v230 made whole, and 109 stood on a BDB row alone. Rule 4 now says what becomes of each.

**Amendment 2, before the runs of this ship.** Relay v230.3 took back the marks v230 had put at the edge of seven BDB rows. Four entries here still hold two of those texts as v230 had them («infin.:», «Ginti-»). Rule 3 finds their row with the marks at the text's edges aside, after the text with spaces aside and before whole words.
