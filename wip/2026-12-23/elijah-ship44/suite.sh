#!/bin/bash
# ship 44: the whole suite in two lanes over servers that stay up for both
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
rm -rf $S/s32w/suite45 /dev/shm/s21suite45; mkdir -p $S/s32w/suite45
rm -f $S/v44/x; python3 -I -m http.server 8899 --bind 127.0.0.1 --directory $S/s13/reader > /dev/null 2>&1 & A=$!
python3 -I -m http.server 8912 --bind 127.0.0.1 --directory $S/s13 > /dev/null 2>&1 & B=$!
sleep 2
SUITE=suite45 bash $S/s32w/suite-lanes.sh fwd > $S/v44/fwd.log 2>&1 & L=$!
sleep 3
SUITE=suite45 bash $S/s32w/suite-lanes.sh rev > $S/v44/rev.log 2>&1 & M=$!
wait $L $M; kill $A $B
echo "SUITE DONE" > $S/v44/final.state
