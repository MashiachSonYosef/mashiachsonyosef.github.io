#!/bin/bash
# Ship 24, after the suite at rest: the laws of each tabled switch with the page pinned to it (one lane at a time, the
# page put back and its sha256 matched after each), then the checks to run again alone at rest. One check at a time:
# the suite's runner serves the tree on one port, and two runners at once stop each other's server.
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad; T=$S/s13/reader; O=$S/s24w/after; L=$O/run.log
mkdir -p $O/v $O/logs; cd $T && . $S/s31w/env.sh
cp -p zone.html $O/zone.html.at-rest; sha256sum zone.html > $O/zone.html.sha256
# the door again: a tabled work does not serve on the door (its family rests shut in the fold)
$S/s24w/round1.sh door > $O/door.log 2>&1; grep -q "ROUND EXIT 0" $O/door.log || { echo "STOP: the door step failed" >> $L; exit 1; }; echo "$(date -u +%T) door again" >> $L
# the rules manifest again: the checks taught this ship name rules they did not (check-manifest-prints-unguarded-v1 L5)
node tools/pipeline-manifest-v1.mjs > $O/manifest.log 2>&1; echo "$(date -u +%T) manifest again exit $?" >> $L
one() { local lane=$1 n=$2; node tools/run-checks-v1.mjs --only "^${n}\$" --jobs 1 --timeout 1500 > $O/logs/$lane.$n.log 2>&1; local rc=$?
  echo "$rc $(grep -E "^${n}( |\[)" $O/logs/$lane.$n.log | head -1 | cut -c1-200)" > $O/v/$lane.$n.verdict; echo "$(date -u +%T) [$lane] $n exit $rc" >> $L; }
lane() { local m=$1; shift; python3 -I $S/s24w/variant.py zone.html $m >> $L; for n in "$@"; do one $m $n; done
  cp -p $O/zone.html.at-rest zone.html; sha256sum -c --quiet $O/zone.html.sha256 || { echo "STOP: the page did not come back" >> $L; exit 1; }; }
lane card check-words-stand-alone-v1 check-word-address-v1 check-span-store-v1 check-run-line-follows-division-v1
lane pieces check-usable-card-v1 check-choice-memory-v1 check-compspan-coverage-v1 check-ruled-equals-first-paint-v1 check-spelling-bridge-v1
lane live check-default-spans-v1 check-landing-holds-the-card-v1
lane card+pieces check-readers-faults-cards-v1
for n in check-catalog-case-v1 check-clean-address-v1 check-spelling-bridge-v1 $(sort -u $S/s24w/server-reds.txt 2>/dev/null) $(cat $O/extra-alone.txt $O/door-checks.txt 2>/dev/null | sort -u); do one rest $n; done
echo "AFTER DONE $(date -u +%T)" >> $L
