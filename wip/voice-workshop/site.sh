#!/bin/bash
# settle the recordings in voice/rec to the meta-chain, put them up, then the site by push.sh
set -euo pipefail
S=/tmp/claude-0/s/459129401240/scratchpad; cd $S/site; git fetch -q origin +refs/heads/main:refs/remotes/origin/main; LIVE=$(git rev-parse origin/main); [ "$(git rev-parse HEAD)" = $LIVE ] && [ -z "$(git status --porcelain)" ] || { echo "site is not the live one, clean"; exit 1; }
grep -q "ALL DONE" $S/voice/run.log && [ "$(grep -vc 'off 0 ' $S/voice/held.log || true)" = 0 ] || { echo "the recordings are not all held"; exit 1; }
cd reader; node tools/audio-chain-v1.mjs --recordings $S/voice/rec --only en,he,mix,verse,book,be; node tools/audio-chain-v1.mjs --verify
node tools/step-verse-v1.mjs --tahot $S/tahot --macula $S/store/v2/sources/received/macula/macula-hebrew.tsv.gz --stamp 2026-12-27 | cut -c1-120; node tools/meta-chain-version-v1.mjs --on $(date -u +%F) --live $LIVE; node tools/emit-zone-store-v1.mjs | tail -1 | cut -c1-140
bash $S/up.sh; cd ..; git status --short | grep -v "chain/" || true; git add -A; git -c user.name=Claude -c user.email=noreply@anthropic.com commit -qF $S/msg2.txt; git show --shortstat --format=%h HEAD; bash $S/push.sh
