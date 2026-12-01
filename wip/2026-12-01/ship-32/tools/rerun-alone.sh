#!/bin/bash
# reruns each named check alone against a tree (TREE, default s13), with its own server on 8899, then stops it
T=${TREE:-/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s13}; mkdir -p /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s32w/alone
cd $T/reader && . /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s32w/env.sh
python3 -m http.server 8899 --bind 127.0.0.1 > /dev/null 2>&1 & SRV=$!
sleep 2
for c in "$@"; do
  t0=$(date +%s); timeout 1500 node tools/$c.mjs > /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s32w/alone/$c.$(basename $T).log 2>&1; rc=$?
  echo "$rc $c on $(basename $T) ($(( $(date +%s) - t0 )) s) $(grep -cE '^\s*FAIL' /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s32w/alone/$c.$(basename $T).log) FAIL lines" | tee -a /tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s32w/alone/summary.txt
done
kill $SRV
