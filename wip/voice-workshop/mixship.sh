#!/bin/bash
# the Hebrew and Berean mix into the site: settle, meta-chain, the round, one commit. Pushes nothing.
set -euo pipefail
S=/tmp/claude-0/s/459129401240/scratchpad; cd $S/site; git fetch -q origin +refs/heads/main:refs/remotes/origin/main; LIVE=$(git rev-parse origin/main); [ "$(git rev-parse HEAD)" = $LIVE ] || { echo "not on the live one"; exit 1; }
cd reader; node tools/audio-chain-v1.mjs --recordings $S/voice/rec; node tools/audio-chain-v1.mjs --verify
node tools/step-verse-v1.mjs --tahot $S/tahot --macula $S/store/v2/sources/received/macula/macula-hebrew.tsv.gz --stamp 2026-12-27 | cut -c1-120; node tools/meta-chain-version-v1.mjs --on $(date -u +%F) --live $LIVE; node tools/emit-zone-store-v1.mjs | tail -1 | cut -c1-140; date -u +%T
bash tools/round-v1.sh --stamp 2026-12-27 --steps lines,chain,titles,door > $S/round.log 2>&1 || { tail -5 $S/round.log; echo "ROUND STOPPED"; exit 1; }; tail -2 $S/round.log; date -u +%T
cd ..; git status --short | awk '{print $2}' | sed 's#/[^/]*$##' | sort | uniq -c | sort -rn | sed -n 1,20p; git add -A; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qF $S/msg-mix.txt; git show --shortstat --format=%h HEAD; echo "BUILT"
