# Ship 34: state, 7 December 2026

The owner's ruling: «match them, bracket ours too, when the card is clicked state the rule plainly in purple STEP LEGEND».

- The ship tree is scratch `s13`, one commit on live main bd017c8e8e: main commit 6e7b7a4df4 (local only).
- The push to main was refused with HTTP 403 after the container restarted. main and gh-pages are unchanged (main bd017c8e8e, gh-pages 052b584358).
- To finish: once a push to main is allowed again, run the push half of ship34.sh. Push 6e7b7a4df4 to main, then build "gh-pages follows main" on 052b584358, then push gh-pages.
- The commit text is ship34-commit.txt: what moved, the checks, the round.
- tools-and-page.patch is the page, tools and tabled diff against bd017c8e8e. The generated files are left out: 39 resting-lines records, 12 chain books, 929 chapter pages, title cards, engine, door.
- The suite results are in suite/:
  - reds34.txt holds the 59 reds of the two-lane run.
  - rerun-* are the checks rerun alone, on the ship tree and on live main (scratch `old`).
