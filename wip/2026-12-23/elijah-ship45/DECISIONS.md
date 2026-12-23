# Ship 45: decisions of the lead (23 December 2026). They settle what the plans left open.

Already done in S/s45 by the lead: ship 44's final page; patches/rounds-beside.patch; land-v246-store.mjs (store 3f355ab8a0d0, rounds 25-28 beside the record).
Inputs pulled from the store and verified: S/v45/in/lists/facts-slot-wiktionary-v1.1.tsv, S/v45/in/lists/facts-slot-t-v1.1.tsv (so row entries need no --carried road), S/v45/in/spans-v1/spans-v1.jsonl (sha e700f6e3...).

1. THE LINE RULE. A line under a word is a reading, never an entry. A row that is an entry, a definition or a list (slot 11 names it so, or it is a UBS definition, a BDB entry, a Strong's meaning or list) stands behind every row that is a gloss, on every line and in every zone table; a UBS row reads there by its glosses. Among glosses the order stays what it is today (oldest first and its tie rules). The fuller rule (STEP's readings by number of places first) is NOT taken now: it is the owner's to rule. Where a key has nothing but entries, the line reads what it would read today by the same order.
2. The per-license columns of the zones never take an entry. No zone may be heavier than today's at rest.
3. THE WITNESSED ORDERS go to a sidecar per book, fetched only when a witnessed position is asked for (?rail=all); they leave the zones. A line there follows rule 1: where the witnessed reading is an entry, the line keeps its reading at rest and the card shows the entry pressed.
4. Witness counts everywhere go by work.
5. The lattice: new tool project-lattice-v13-v1.mjs, ZONE_LATTICE_V2 with each leader once, delta and its pin retired. The follow never carries a sense's stem onto a whole entry (kind bdb_entry).
6. Sense openings, made spaces, ledger divisions: their apply tools do not run on this store. Their checks state the law that holds now and must still be able to fail.
7. Davidson's year: the owner ruled 1848 (first edition, by the catalog) on 8 November; its writing on the rows has been held since (data/source-years-v1/HELD.json); the corpus lane's v246 rows say 1855. The store's bytes stay as shipped and HELD.json stays, saying so. The lead puts it to the owner.
8. A check that is changed keeps a real guard: say in its header what changed and why, and show it red on a broken copy.
9. The place card at rest (three placeCardOf copies) changes only for BDB's key (v247) and other dictionaries' legends.
10. The masthead title fix (plan/backlog.md 1.1, 1.2, with backlog-drafts/title-at-its-place.patch.md) rides this ship: page area.
11. The search index: a UBS row is found by each gloss; a list or gloss splits at commas and semicolons outside brackets for FINDING only; an entry is no key (page.md, the measured parts rule).

## Editing side by side
- Every file has one owner (your prompt names yours). zone.html is shared: never use Edit or Write on it, only  python3 -I S/v45/zedit.py S/s45/reader/zone.html <your-edits.json>  (locked, exact, all or none).
- Do not run the round, any browser, or any suite; the lead does. Ship 44's timing run is using the machine: one process of yours at a time, under about a minute each.
- Do not commit. Data built by a tool that the round runs is built by the lead's round; test on one or two small books (ruth, obadiah, amos) in your own copy under S/v45/work/<area>/.
- End by writing S/v45/done/<area>.md: what you changed (file, what, why), how each was proved (command and its last line), what the lead must run and in what order, and what is left.
