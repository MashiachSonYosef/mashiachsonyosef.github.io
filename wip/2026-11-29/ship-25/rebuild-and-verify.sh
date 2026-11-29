#!/bin/bash
# Ship 25 with read words v1.2 (relay v192.2) and the lexicon's asked credit (relay v225): the whole round, then the
# comparison's list of known differences made again from the places' table (the 13 read forms now carry STEP's
# English), then the switches page, the lines against live, the comparison, the gate at rest, the suite at rest
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
O=$S/s25w/ship25; mkdir -p $O
$S/s24w/round1.sh records,lines,chain,door > $S/s25w/round1.log 2>&1
grep -q "ROUND EXIT 0" $S/s25w/round1.log || { echo "ROUND FAILED" >> $O/run.log; exit 1; }
cd $S/s13/reader && . $S/s31w/env.sh
node tools/compare-place-answers-with-resting-lines-v1.mjs --lines data/resting-lines --table $O/places-table.tsv > $O/places-table.log 2>&1; echo "$(date -u +%T) places-table exit $?" >> $O/run.log
node tools/compare-place-answers-page-with-resting-lines-v1.mjs --write-list --listed $O/places-table.tsv > $O/write-list.log 2>&1; echo "$(date -u +%T) write-list exit $?" >> $O/run.log
$S/s25w/run-ship-25.sh switches
