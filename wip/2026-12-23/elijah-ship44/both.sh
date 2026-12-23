#!/bin/bash
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
bash $S/s24w/round1.sh translit,lines,chain,titles,door > $S/v44/round.log 2>&1
grep -q 'ROUND EXIT 0 ' $S/v44/round.log || { echo "ROUND FAILED" > $S/v44/final.state; exit 1; }
(cd $S/s13/reader && node tools/check-reading-place-v1.mjs > $S/v44/place.txt 2>&1) || { echo "PLACE FAILED" > $S/v44/final.state; exit 1; }
cd $S/v44 && bash suite.sh
