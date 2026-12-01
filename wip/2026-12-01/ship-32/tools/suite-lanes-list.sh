#!/bin/bash
# suite-lanes.sh over a named list of checks (LIST, one per line) on a named tree (TREE); verdicts in s32w/$SUITE/v
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad; O=$S/s32w/${SUITE:?}
T=${TREE:?}; LOCK=/dev/shm/s32$SUITE
mkdir -p $O/v $O/logs $LOCK
. $S/s32w/env.sh
cd $T/reader
list=$(sort ${LIST:?}); [ "$1" = rev ] && list=$(echo "$list" | sort -r)
echo "lane $1 start $(date -u +%FT%TZ)" >> $O/run.log
for n in $list; do
  [ -e $O/v/$n.verdict ] && continue
  mkdir $LOCK/$n 2>/dev/null || continue
  node tools/run-checks-v1.mjs --only "^${n}\$" --jobs 1 --timeout 1500 > $O/logs/$n.log 2>&1
  code=$?
  line=$(grep -E "^${n}( |\[)" $O/logs/$n.log | head -1 | cut -c1-300)
  [ -z "$line" ] && line=$(grep -E "not run here|NOT RUN" $O/logs/$n.log | head -1 | cut -c1-300)
  echo "$code $line" > $O/v/$n.verdict
  echo "$(date -u +%T) [$1] $n exit $code" >> $O/run.log
done
echo "lane $1 DONE $(date -u +%FT%TZ)" >> $O/run.log
