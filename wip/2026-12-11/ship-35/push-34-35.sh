#!/bin/bash
# Ships 34 and 35, committed in scratch s13 on live main bd017c8e8e: push main, then gh-pages follows main.
set -euo pipefail
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
cd $S/s13
git fetch -q origin +refs/heads/main:refs/remotes/origin/main +refs/heads/gh-pages:refs/remotes/origin/gh-pages
BASE=bd017c8e8e41517d72ee604e345aafd7d791cee8
[ "$(git rev-parse origin/main)" = "$BASE" ] || { echo "origin/main moved past our base; stop"; exit 1; }
[ "$(git rev-parse HEAD~2)" = "$BASE" ] || { echo "HEAD is not ships 34 and 35 on the base; stop"; exit 1; }
[ -z "$(git status --porcelain)" ] || { echo "the tree is not clean; stop"; exit 1; }
MAIN=$(git rev-parse HEAD)
git push -q origin $MAIN:refs/heads/main
echo "main $MAIN"
GHP=$(git rev-parse origin/gh-pages)
export GIT_INDEX_FILE=$S/s34w/push-ghpages.index
rm -f $GIT_INDEX_FILE
git read-tree $MAIN
git update-index --cacheinfo 100644,$(git rev-parse $GHP:README.md),README.md
TREE=$(git write-tree)
unset GIT_INDEX_FILE
C=$(git -c user.name=Claude -c user.email=noreply@anthropic.com commit-tree $TREE -p $GHP -p $MAIN -m "gh-pages follows main")
git push -q origin $C:refs/heads/gh-pages
echo "gh-pages $C"
git fetch -q origin +refs/heads/main:refs/remotes/origin/main +refs/heads/gh-pages:refs/remotes/origin/gh-pages
echo "origin/main $(git rev-parse --short origin/main) · origin/gh-pages $(git rev-parse --short origin/gh-pages)"
