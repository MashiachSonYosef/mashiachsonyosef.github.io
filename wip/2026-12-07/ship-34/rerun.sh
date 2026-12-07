#!/bin/bash
# rerun the named checks alone, one at a time, in the given tree (s13 or old)
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
T=$S/$1; shift; O=$S/s34w/rerun/$(basename $T); mkdir -p $O
. $S/s32w/env.sh
cd $T/reader
for n in "$@"; do
  node tools/run-checks-v1.mjs --only "^${n}\$" --jobs 1 --timeout 1500 > $O/$n.log 2>&1
  echo "$? $(grep -E "^${n}( |\[)" $O/$n.log | head -1 | cut -c1-200)" | tee -a $O/verdicts.txt
  cp build/check-logs/$n.log $O/$n.full.log 2>/dev/null
done
echo RERUN-DONE
