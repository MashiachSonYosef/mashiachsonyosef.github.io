# Ship 45: landing the reissue (v246 + v248 + v249 + v250 + v251, with v247's BDB key) on fireandhail.com

S = /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad

## The ground
- S/s45 : the ship-45 tree (branch ship45: live main a49d478e7a plus ship 44's source). The reader and its pipeline are in S/s45/reader. ALL ship-45 work happens here.
- S/s13 : ship 44, LIVE since 13:00 UTC 23 December (main 972b032c88): the page readers have now. S/old : an older baseline. S/notes-a : the notes worktree. Never write in these three.
- S/mo/moses-v246 … v252 : the corpus lane's (Moses') files, already verified against his letters, read only. Letters: S/mo/moses-vNNN/v2/letters/*/FOR-ELIJAH-vNNN.md (the long tail of each is a file list; skip it with grep -v ', sha256 '). RULE*.md beside the data say how it was made.
- S/mo-earlier/moses-v230.1 … v245 : his earlier ships (v236: the store before, with round 27 and the lists the v246 pins still need; v234: the Masoretic source; v235-v245: each dictionary's legend).
- Local git branch whole-entries-v2 (read with git show / git diff 1a712358d9 whole-entries-v2 -- reader/tools reader/zone.html): an earlier, abandoned landing of whole rows (v230.x). Its data is obsolete; its TOOL changes (row-strikes-follow, made spaces, checks) may be worth taking.
- S/v42/lattice-v12, S/v42/delta-v13-v1, S/v42/stems, S/v42/ext, S/v42/tahot-rows.gz, S/stepsrc (STEP's TAHOT files): inputs the round takes from outside the tree.
- The round: S/s45/reader/tools/round-v1.sh (its header explains every step). Pipeline docs: reader/PIPELINE.md, reader/PIPELINE-MANIFEST.md.
- Suite logs: S/s32w/suite44/logs = the baseline (ship 43, live), one log per check. Compare law by law, never check by check.

## The owner's rulings in force
1. The twelve dictionaries, one reading each for now. Follow each dictionary's own legend; no split without the source's own justification. A definition is never made smaller for looks.
2. STEP's words and signs print exactly as STEP published them, with STEP's legend; STEP supplies the easy read on the line. The object marker is two pills, [the] and <obj.>, cited.
3. Strong's and BDB whole, one pill each. UBS and unfoldingWord: one pill a meaning, the definition whole. An entry shows only the abbreviations that appear in it, expanded in the source's own words, under the entry.
4. No personality of ours on the page: sources' words, sources' names. Never print our own respelling (the store's `respelled` field) or inference as the source's.
5. Place cards read reader/data/place-answers-v1/page/ (UBS v0.9.4). The route store, the picks and place-units are UBS v0.9.2. NEVER join UBS ids between the two.
6. Witness counts go by work, not by edition.
7. placeCardOf lives in three copies that must match line for line: reader/tools/place-card-v1.mjs, reader/zone.html, reader/place.html.
8. The page must not lose the reader's place, and must stay fast.

## House rules for every agent
- American English in what we author; source text byte for byte; ids/paths kebab-case. No Hebrew letters inside tool-call string literals you author where an escape will do: use \u escapes.
- python3 -I for Python. Node tools run from S/s45/reader.
- Never contact fireandhail.com, the R2 store, or any outside service. Never push, commit, or switch branches. Never start servers on ports 8899 or 8912. Never stop a process you did not start.
- The machine has 4 cores and a check run is using two. No browser runs, no suites, no whole rounds unless your prompt says so. Measurement scripts: about a minute at most, one process at a time.
- Quote file:line for every claim about the code, and the letter's or rule's own words for every claim about the data. Where you did not verify something, say so.
- SAVE AS YOU GO: a usage limit can stop you at any moment. Write your output file early and extend it as you learn; do not hold everything for the end. If your output file already exists, read it first and carry on from it.
