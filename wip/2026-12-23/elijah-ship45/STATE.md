# Ship 45 state (update at every step)
- [x] Moses' v246-v252 extracted to S/mo and verified: 536 of 536 files match the letters.
- [x] S/s45 made: branch ship45 on a49d478e7a + ship 44's source patch.
- [ ] Workflow 1 (map): run wf_e7db7611-d36, script /root/.claude/projects/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/workflows/scripts/ship45-map-wf_e7db7611-d36.js; plans in S/v45/plan/*.md (copied to the notes branch)
- [ ] Implementation by area
- [ ] Round, checks, compare, ship

## Ship 44 (goes live first)
- Its first full run caught a fault in my own hold; rewritten (S/v44/zone-ship44.html is the page as it now stands). S/v44/both.sh: rebuild, place check x3, suite45 in three lanes; resumable (rerun the lanes of S/v44/suite.sh WITHOUT its rm line). State: S/v44/final.state.
- Then: lawdiff vs S/s32w/suite44/logs, commit with S/v44/ship44-commit.txt, S/v44/push-44.sh, confirm Pages + live check.
- After workflow 1 ends: copy S/v44/zone-ship44.html and tools/check-reading-place-v1.mjs over S/s45's (S/s45 has the first, faulty hold).
