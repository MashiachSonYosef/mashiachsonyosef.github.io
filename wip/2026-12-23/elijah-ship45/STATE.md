# Ship 45 state (update at every step)
- [x] Moses' v246-v252 extracted to S/mo and verified: 536 of 536 files match the letters.
- [x] S/s45 made: branch ship45 on a49d478e7a + ship 44's source patch.
- [x] Workflow 1 (map): stopped by the 5-hour limit with drafts that run; plans in plan/*.md. The store is landed in S/s45 (3f355ab8a0d0). Decisions: DECISIONS.md. Builders write done/<area>.md.
- [x] Implementation DONE 12:31 UTC (all six done/*.md written). Safety commit: branch ship45-wip in S/s45. Round: S/v45/round45.sh <steps>, zones step started 12:33 (S/v45/round-zones.log), then stamps,search,defaults,translit,records,lines,chain,titles,door one after another; what to run between is in done/*.md «lead runs». Implementation was: workflow run wf_2256493c-559, script /root/.claude/projects/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/workflows/scripts/ship45-build-wf_2256493c-559.js (resume with resumeFromRunId; builders also carry on from done/<area>.md)
- [ ] Round, checks, compare, ship

## Ship 44 (goes live first)
- Its first full run caught a fault in my own hold; rewritten (S/v44/zone-ship44.html is the page as it now stands). S/v44/both.sh: rebuild, place check x3, suite45 in three lanes; resumable (rerun the lanes of S/v44/suite.sh WITHOUT its rm line). State: S/v44/final.state.
- Then: lawdiff vs S/s32w/suite44/logs, commit with S/v44/ship44-commit.txt, S/v44/push-44.sh, confirm Pages + live check.
- After workflow 1 ends: copy S/v44/zone-ship44.html and tools/check-reading-place-v1.mjs over S/s45's (S/s45 has the first, faulty hold).
