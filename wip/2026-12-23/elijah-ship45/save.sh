#!/bin/bash
# copies the plans, the state and ship 45's source changes to the notes branch and pushes; safe to run at any time
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
exec 9>$S/v45/save.lock; flock 9
D=$S/notes-a/wip/2026-12-23/elijah-ship45; mkdir -p $D/plan
mkdir -p $D/done; cp $S/v45/done/*.md $D/done/ 2>/dev/null; cp $S/v45/*.py $S/v45/*.md $S/v45/*.sh $D/ 2>/dev/null
# the plans and their small drafts only: never an agent's bulk data
rm -rf $D/plan; mkdir -p $D/plan
(cd $S/v45/plan && { find . -maxdepth 2 -type f -size -200k \( -name '*.md' -o -name '*.mjs' -o -name '*.py' \); find ./legends-draft -maxdepth 1 -type f -size -200k -name '*.json' -not -name '*.tmp.*'; } | tar -T - -cf - ) | tar -xf - -C $D/plan
mkdir -p $D/review $D/look $D/stale; cp $S/v45/review/*.md $D/review/ 2>/dev/null; cp $S/v45/look/*.mjs $S/v45/look/*.txt $D/look/ 2>/dev/null; cp $S/v45/work/stale/*.py $D/stale/ 2>/dev/null
# the source (not the data) of ship 45, as a patch with the new files in it
cd $S/s45 && GIT_INDEX_FILE=$S/v45/save.index; export GIT_INDEX_FILE; rm -f $GIT_INDEX_FILE; git read-tree HEAD
git add -A reader/tools reader/zone.html reader/place.html reader/data/legends reader/PIPELINE.md 2>/dev/null
git diff --cached HEAD > $D/ship45-source.patch; unset GIT_INDEX_FILE
kb=$(du -sk $D | cut -f1); [ $kb -lt 12000 ] || { echo "the save is $kb KB: not pushed, look at it"; exit 1; }
cd $S/notes-a && git add -A wip/2026-12-23 && { git diff --cached --quiet || git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "Ship 45: work saved

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01YaByYdukgpv1g24zxvj3Td"; } && git push -q origin HEAD:claude/awesome-hypatia-2pxz43 && git log --oneline -1
