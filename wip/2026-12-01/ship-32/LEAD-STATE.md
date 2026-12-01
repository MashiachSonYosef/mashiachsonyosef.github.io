# Ship 32: the lead's state (1 December 2026), kept so a reset loses nothing

## How to rebuild the ship tree from nothing
1. `git worktree add --detach $S/s13 origin/main` (main 946ce887ea, ship 31) and `$S/old` the same (live, for the gate).
2. `git -C $S/s13 apply a.patch b.patch` (this folder): helper A (card, reader) and helper B (static pages), both done.
3. The round: `cd $S/s13/reader && bash tools/round-v1.sh --stamp 2026-11-16 --steps zones,stamps,search,defaults,records,lines,chain,door`
   (no corpus downloads needed: without --lattice the sidecars stand). Expect linesdiff: exactly 21 credit-only moves
   (helper A's list, a-NOTES.md §5), no text moves.
4. `node tools/build-toggle-design-v1.mjs` from reader/, then `git rm toggles/shots/row-licence.png` (its row-license.png replaces it).
5. Gate (check-same-product-v1, old on 8914, new on 8912), suite (suite-lanes.sh fwd and rev), each new red run alone on
   s13 and on old (TREE=$S/old) to tell a pre-existing red.
6. Ship: soft reset to 946ce887ea, add -A, commit, push main; gh-pages follows main (merge with README), push.

## Where it stands
- Helpers A and B: done; their notes are a-NOTES.md and b-NOTES.md here.
- Lead: the round passed (13:00Z): zones, then stamps..door (the «records» step writes the pins the page reads; the zones step alone left 26 zones refused). Lines: 21 moved, all credit-only (PIECE:MACULA 20 and M9 1 → PIECE:TAHOT). Chain: 126,983 readings (ship 31: 133,363). Toggles built; row-licence.png removed. Gate (13:20Z): S1 lines the same; S2 10 cards differ, each only losing the Unlocked lexicon's deeper senses («utterance», «memorial», «monument», «day of Yahweh»), the pressed pill the same (gate-rest-diff.txt). 13:25Z: the suite running in two lanes (suite32).

## Decided by the helpers, for the owner
- Strong's «cut down» stays on Genesis 1:1 word 2: Strong's names no senses, and «cut down» is in his one line.
- UBS: the card reads v0.9.4, the store's rows v0.9.2; both are true of their files; the store's label shows only in two tooltips.
- Home page: 14 of 39 books show no definition (their title word is not in the first verse).

14:20Z: suite32 done in two lanes: 147 of 210 green (ship 31: 150). Reds listed in suite32-reds.txt, verdicts in suite32-verdicts.tsv.
10 of the 63 reds are the lanes' clash (ERR_CONNECTION_REFUSED at 8899). No saved red list of ship 31 exists, so the 63 are
rerun on live (S/old) in two lanes, the same way (tools/suite-lanes-list.sh, SUITE=old32 TREE=S/old LIST=suite32-reds.txt),
started 14:22Z. Next: red on both = stands as on ship 31; red only here = rerun alone on both trees, then teach or fix.

14:35Z: ship32-commit.txt drafted here (SUITE_RESULT to fill once the reds on live are known).
14:40Z: ship32.sh written here (base 946ce887ea). Nothing in s13 changed after the round (12:45Z); the suite wrote nothing tracked.

15:00Z, the owner: «its interesting to me judah can still be read as nation, but jerusalem can no longer be read as town».
Looked (Isaiah 1:1 words 8 and 9, live on 8914 and ship 32 on 8912; the cards are the same on both):
- Judah: «nation» is the Unlocked lexicon's first sense (H3063 sense 1.0: «son of Jacob and Leah; tribe; nation»), so it stays.
- Jerusalem: no source gives «town» as a reading. The Unlocked lexicon's H3389 has one sense, «Jerusalem». UBS's only
  sense has the gloss «Jerusalem»; «= town, formerly referred to as Salem and Jebus; ◄ located on Mt. Zion; territory of
  Judah; ► conquered by king David…» is its definition line, which the card shows only under «Open the whole entry».
  UBS writes «= town» for every town and «= man» for every man. No pill reads «town» on live or on ship 32.

15:05Z: old32 done (the 63 on live, two lanes): 10 green on live, 53 red on live. Of the 53, 46 fail the same ids on both
trees (stand as on live). Questioned, now run alone on s13 (rerun-alone.sh, summary in s32w/alone/summary.txt): the 10
green on live (color-channels, commentary-in-line, contents-shut, licence-leaves, live-line-asks-its-own-word,
parts-read-right-to-left: the lanes' clash on s13; kq-lead-follows-switch, nothing-unlanded, readers-faults-pairs,
source-suggested: to read) and 7 whose failures differ or clashed (entry-gate E12 new, kq-declared-weld KW0 new, form-of,
pointing-grade, no-line-under-hebrew, line-reads-the-place, proper-name). words-stand-alone: A9 red on live only.
Next: any still red alone on s13 runs alone on old; then teach or fix; then fill SUITE_RESULT and ship.

15:45Z: alone runs (alone-summary.txt). On s13 alone 7 of the 17 pass (the lanes' load or clash). Red alone on s13 and
green alone on live: kq-lead-follows-switch K7, readers-faults-pairs F1/F9. Red on both with the same lines: form-of,
pointing-grade, proper-name. nothing-unlanded: only that s13 is uncommitted. Full FAIL text diffed for every shared red:
the scenario helper gated-card-v1 (entry-gate, names-gate, sense-openings, stems-extension, dictionary-kinds) and
piece-store P5 wrote switches to the device and reloaded at rest, which ship 32 reads nothing kept at; run-cards R4
expected a run to open word by word, ship 32's item 9 opens it whole at rest; kq-declared-weld KW0 required a pair
with no place reading, the last of which (I Chronicles 23:9 word 3) ship 32 lays with STEP's row.
Taught (lead-checks.patch, applies on s13 after a.patch b.patch): K7 and the pairs check's ruleNext press the one lit
reading where none is unlit (a form the line does not read opens on its first pill, pressed; a press rules it:
probed at Amos 8:4 word 6, the line moves to «[the] humble [people] of», as on live); gated-card-v1 and piece-store P5
load under ?rail=all; R4 opens whole at rest; KW0 asks for the homograph and the plain word only (KW6 says it was not
witnessed). Next: these run alone on s13, compared with live's lines.

16:05Z: alone again on s13: kq-lead-follows-switch, readers-faults-pairs, run-cards green; kq-declared-weld and piece-store fail as on live. The five gated-card checks still could not take every source on: the first visit at rest stamps nothing now, so the reload under ?rail=all took the resting switches again. gated-card-v1 now makes both visits under ?rail=all; the five rerun.

16:25Z: the five gated-card checks, both visits under ?rail=all, fail alone exactly as on live (names-gate keep: the BSB «[was] king» beside the three, which the live page also shows under ?rail=all). Every red accounted for; the commit text has its suite section. Last: words-stand-alone alone on both trees, then ship.

16:40Z: words-stand-alone alone: the same six laws fail on both trees. The commit text is final; shipping with ship32.sh.

15:45Z (git time): shipped, main 71218dc602, gh-pages 2072065eec. Pages deploy queued; watching it.
15:47Z: Pages deployed and the live check passed. Ship 32 done.
