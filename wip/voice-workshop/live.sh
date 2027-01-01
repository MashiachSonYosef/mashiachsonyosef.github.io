#!/bin/bash
# a commit of scratch/site on the live one: checks, the gate, main, then gh-pages follows main. Stops at the first thing that is not right.
set -euo pipefail
S=/tmp/claude-0/s/459129401240/scratchpad; cd $S/site; R=/home/user/mashiachsonyosef.github.io
git fetch -q origin +refs/heads/main:refs/remotes/origin/main +refs/heads/gh-pages:refs/remotes/origin/gh-pages
BASE=$(git rev-parse origin/main); MAIN=$(git rev-parse HEAD); [ "$(git rev-parse HEAD~1)" = "$BASE" ] && [ -z "$(git status --porcelain)" ] || { echo "not one clean commit on the live one; stop"; exit 1; }
[ "$(cat $S/ready.ok)" = "$MAIN" ] || { echo "this commit has not passed"; exit 1; }
[ "$(git rev-parse HEAD)" = "$MAIN" ] && [ -z "$(git status --porcelain)" ]; git push -q origin $MAIN:refs/heads/main; echo "main $MAIN"
GHP=$(git rev-parse origin/gh-pages); export GIT_INDEX_FILE=$S/ghp.index; rm -f $GIT_INDEX_FILE; git read-tree $MAIN; git update-index --cacheinfo 100644,$(git rev-parse $GHP:README.md),README.md; TREE=$(git write-tree); unset GIT_INDEX_FILE
C=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree $TREE -p $GHP -p $MAIN -m "gh-pages follows main"); git push -q origin $C:refs/heads/gh-pages; echo "gh-pages $C $(date -u +%T)"
