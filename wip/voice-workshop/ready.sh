#!/bin/bash
# a commit of scratch/site on the live one: checks, the gate, main, then gh-pages follows main. Stops at the first thing that is not right.
set -euo pipefail
S=/tmp/claude-0/s/459129401240/scratchpad; cd $S/site; R=/home/user/mashiachsonyosef.github.io
git fetch -q origin +refs/heads/main:refs/remotes/origin/main +refs/heads/gh-pages:refs/remotes/origin/gh-pages
BASE=$(git rev-parse origin/main); MAIN=$(git rev-parse HEAD); [ "$(git rev-parse HEAD~1)" = "$BASE" ] && [ -z "$(git status --porcelain)" ] || { echo "not one clean commit on the live one; stop"; exit 1; }
python3 -I -m http.server 8899 --bind 127.0.0.1 --directory $S/site/reader > /dev/null 2>&1 & A=$!; python3 -I -m http.server 8912 --bind 127.0.0.1 --directory $S/site > /dev/null 2>&1 & B=$!; sleep 1
(cd reader; node tools/run-checks-v1.mjs --only "check-(meta-chain|hear|listen|chapter-pages|page-fetches|docs-name-what-is-here|manifest-prints-unguarded|nothing-hard-wired|scope-derived|ledger-declared|clean-address|front-door-opens-title|reading-place|line-reads-the-place|words-stand-alone|color-channels|toggle|published|spoken-order)" --jobs 3 --timeout 2400 > $S/checks.log 2>&1) || true; kill $A $B; tail -3 $S/checks.log; grep "FAIL" $S/checks.log | head || true
grep -q "all 18 passed" $S/checks.log && [ -z "$(git status --porcelain)" ] || { echo "not pushed"; exit 1; }
ST=$S/store/v2/sources/received; bash reader/tools/ship-gate-v1.sh $ST/step-reader/words $S/tahot $ST/berean > $S/gate.log 2>&1 || { tail -5 $S/gate.log | cut -c1-300; echo "the gate says no"; exit 1; }; tail -1 $S/gate.log
echo $MAIN > $S/ready.ok; echo "READY $MAIN $(date -u +%T)"
