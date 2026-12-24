#!/bin/bash
# ship 47: the whole suite in three lanes over servers that stay up for all of them. After a stop: RESUME=1 bash suite46.sh
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
export TREE=s47 SUITE=${SUITE:-suite49}
export LATTICE_DIR=$S/mo/moses-v251/v2/ledgers/all/lattice-v13 ROW_STEMS=$S/v42/stems/row-stems-v2.jsonl STEMS_EXTENSION=$S/v42/ext/row-stems-extension-v1.jsonl
export ROW_ENTRIES_LEDGER=$S/mo/moses-v246/v2/ledgers/all/reissue-v1/lists/row-entries-v1.4/row-entries-v1.4.jsonl ROW_ENTRIES_LISTS=$S/v45/in/lists/facts-slot-wiktionary-v1.1.tsv:$S/v45/in/lists/facts-slot-t-v1.1.tsv
rm -rf /dev/shm/s21$SUITE; [ -n "$RESUME" ] || rm -rf $S/s32w/$SUITE; mkdir -p $S/s32w/$SUITE; rm -f $S/v47/suite.state
python3 -I -m http.server 8899 --bind 127.0.0.1 --directory $S/s47/reader > /dev/null 2>&1 & A=$!
python3 -I -m http.server 8912 --bind 127.0.0.1 --directory $S/s47 > /dev/null 2>&1 & B=$!
sleep 2
bash $S/s32w/suite-lanes.sh fwd > $S/v47/fwd.log 2>&1 & L=$!
sleep 3
bash $S/s32w/suite-lanes.sh rev > $S/v47/rev.log 2>&1 & M=$!
sleep 3
bash $S/s32w/suite-lanes.sh node > $S/v47/node.log 2>&1 & N=$!
wait $L $M $N; kill $A $B
echo "SUITE DONE" > $S/v47/suite.state
