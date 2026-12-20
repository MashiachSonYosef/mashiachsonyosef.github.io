# Ship 39: state, 20 December 2026

- The cards of a word: Word · Concordance · Experimental · Masoretic, one box of checkboxes; a fresh visit opens on Word alone.
- Built by the owner's local agent ("Duet") on branch claude/project-thread-2yh1es without a browser; reviewed, fixed and shipped here.
- Shipped: main 99f39830e1, gh-pages ff1bf70e2a.
- The review's fixes:
  - phone: the word's readings stood at no height under the stacked cards (shots/p-three.png before, shots/p-three-fixed.png after);
  - keyboard search lost focus (check-search-v1 S16);
  - the bake tool wrote when imported (check-no-import-side-effects-v1);
  - the laws that read the retired concordance table are retired, each saying why.
- New law P1b in check-study-card-v1 holds the phone fix (0px on the staged build, 153px here, as alone).
- Lost with the old table: its count by language (Hebrew and Aramaic places). Not on the new cards yet.
- The round: no resting line moved. Suite: 62 red, 54 as in ship 38, the 8 new each resolved (see ship39-commit.txt).

## Open
- Whole entries onto the site (v230, v231, v231.1 on the store, verified).
- Hebrew-off remembered between visits; the reading place held when the lines change (owner, 20 December).
- The Masoretic card waits on Moses' source (wip/2026-12-20/FOR-MOSES-2026-12-20-each-words-accent-on-its-card.md).
