#!/bin/bash
# the round on the ship 46 tree; usage: round46.sh <steps>
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
t0=$(date +%s); cd $S/s46/reader && . $S/s32w/env.sh
bash tools/round-v1.sh --stamp 2026-12-23 --lattice $S/mo/moses-v251/v2/ledgers/all/lattice-v13 --stems $S/v42/stems --stems-extension $S/v42/ext/row-stems-extension-v1.jsonl --default-picks $S/v45/in/picks-ledger --tahot $S/stepsrc/files --steps "$1"; rc=$?
echo "ROUND EXIT $rc after $(( $(date +%s) - t0 )) s"
