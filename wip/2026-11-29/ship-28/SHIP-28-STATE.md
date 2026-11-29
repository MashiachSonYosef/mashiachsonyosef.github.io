# Ship 28: the Tikkunei Zohar held off the site (29 November 2026)

**Shipped:** main d95892c96d, gh-pages 711cf446c9 (the merge «gh-pages follows main»).

## The ruling
The owner, 29 November 2026: «btw dont do tikkunei zohar its a waste of tokens throw it in /toggles/ take it off our live page entirely imo».

## How
One status in data, `data/work-status-v1.json`: «held». Every builder and check reads it. The commit message, `ship28-commit.txt`, has the full list.

- **Held page.** The work's own address and its 295 chapter addresses (296 in all) show one held page, with noindex and no sitemap entry. It says the work is held and points to /toggles/ (see `the-held-page.html`).
- **What is no longer served.**
  - The zone bin and the resting-lines record are out of the tree. The bin stays on disk, ignored; both are in history at dcd53f991c, and the record's «kept» field has their sha256 and sizes.
  - The zone store no longer pins the work.
  - /toggles/ lists it as held and no longer links to it.
- **Census and counts.**
  - The census keeps the work's row, marked held and linking only to /toggles/.
  - The door's counts say 39 books serving, with the held work counted apart.

## Built by
A helper did the build in worktree s28 (from dcd53f991c). I folded it onto ship 27 with `git apply -3`, which applied cleanly, then ran the round (records, lines, chain, door), the switches page, the gate and the suite.

## Verification
- **Lines:** only the Zohar's 98,082 lines are gone. In the 39 books, 0 moved, and every word has a line.
- **Chain:** 124,295 links at rest, unchanged.
- **Comparison:** its 14 known differences hold.
- **Gate:** every check passes against ship 27.
- **Suite:** 156 of 210 pass (ship 27: 154). Four reds were new:
  - no-line-under-hebrew and search: the port clash on 8899; each passes alone.
  - hebrew-is-red H3: its only witness was the Zohar, whose 1,559 drawn lines quoted Hebrew in their English, against 0 such lines in the 39 books. It now reads the resting-lines records and says it has nothing to judge.
  - masoretic-gold G4: it opened the held zone, which is still on disk. It now takes only served works.
  - dictionary-kinds K4 and K5 stand as on ship 27.
