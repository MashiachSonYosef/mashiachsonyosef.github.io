#!/bin/bash
# Ship 25 (with the tabling), after the round's zones..door steps: the switches page, the lines against live, the gate
# at rest against live, the whole suite at rest in two lanes. Usage: run-ship-24.sh [from-step]
S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad
T=$S/s13; O=$S/s25w/ship25; L=$O/run.log; mkdir -p $O
cd $T/reader && . $S/s31w/env.sh
EXPECT=(--expect data/default-picks/index.json --expect data/dictionary-kinds-v1.json --expect data/audit-calls/PIN.json --expect data/form-of-pills-v1.json --expect data/spelling-bridge/PIN.json)
step() { local n=$1; shift; local t0=$(date +%s); "$@" > $O/$n.log 2>&1; local rc=$?; echo "$(date -u +%T) $n exit $rc ($(( $(date +%s) - t0 )) s)" >> $L; return $rc; }
serve() {
  curl -sf -o /dev/null http://127.0.0.1:8912/ || (cd $T && setsid nohup python3 -m http.server 8912 --bind 127.0.0.1 > /dev/null 2>&1 &)
  curl -sf -o /dev/null http://127.0.0.1:8914/reader/zone.html || (cd $S/old && setsid nohup python3 -m http.server 8914 --bind 127.0.0.1 > /dev/null 2>&1 &)
  sleep 2
}
lanes() {
  export SUITE=$1; rm -rf /dev/shm/s21$1
  (setsid nohup $S/s31w/suite-lanes.sh fwd > /dev/null 2>&1 &); sleep 3; (setsid nohup $S/s31w/suite-lanes.sh rev > /dev/null 2>&1 &)
  sleep 30; while [ "$(grep -c "^lane .* DONE" $S/s31w/$1/run.log 2>/dev/null)" -lt 2 ]; do sleep 30; done
  echo "$(date -u +%T) suite $1: $(ls $S/s31w/$1/v | wc -l) verdicts, $(grep -l '^0 ' $S/s31w/$1/v/*.verdict | wc -l) exit 0" >> $L
}
FROM=${1:-switches}; go=0
for s in switches linesdiff compare gaterest suiterest; do
  [ "$s" = "$FROM" ] && go=1; [ $go = 1 ] || continue
  case $s in
    switches) step switches timeout 1800 node tools/build-toggle-design-v1.mjs || { echo STOP >> $L; exit 1; } ;;
    linesdiff) step linesdiff node $S/s7w/lines-diff.mjs $S/old/reader $T/reader $O/lines-diff.json ;;
    compare) step compare node tools/compare-place-answers-page-with-resting-lines-v1.mjs --table $O/compare-after.tsv ;;
    gaterest) serve; step gate-rest timeout 7200 node tools/check-same-product-v1.mjs --old http://127.0.0.1:8914 --new http://127.0.0.1:8912 --diff $O/gate-rest-diff.txt "${EXPECT[@]}" ;;
    suiterest) serve; lanes suite25rest ;;
  esac
done
echo "DONE $(date -u +%FT%TZ)" >> $L
