#!/bin/bash
# from her new lines to five recordings with them in, held; safe to start again
S=/tmp/claude-0/s/459129401240/scratchpad; cd $S/voice; PY=../ve/bin/python; exec 7>.run; flock -n 7 || { echo running; exit 0; }
while pgrep -f "say.py [0-3] 4" >/dev/null; do sleep 5; done; grep -l "Error" say?.log && exit 1
for i in 0 1 2 3; do nice -n 12 $PY say.py $i 4 > say$i.log 2>&1 & done; wait; grep -l "Error" say?.log && exit 1; echo "lines read $(ls new/be/*.npy | wc -l) $(ls new/en/*.npy | wc -l) $(date -u +%T)"
for i in 0 1 2 3; do nice -n 12 $PY say.py $i 4 word > sayw$i.log 2>&1 & done; wait; grep -l "Error" sayw?.log && exit 1; echo "pieces read $(ls new/word/*.npy | wc -l) $(date -u +%T)"
printf '%s\n' word berean step verse book | xargs -P 4 -I{} sh -c "nice -n 12 $PY lay.py {} > lay-{}.log 2>&1 || echo {} STOPPED"; echo "laid $(ls laid | sed 's/-.*//' | sort | uniq -c | tr '\n' ' ') $(date -u +%T)"
ls laid | sed 's/\.json//; s/-/ /' | xargs -P 3 -L1 nice -n 12 $PY heldogg.py > held.log 2>&1; echo "held $(wc -l < held.log) books, $(grep -vc 'off 0 ' held.log) with something off $(date -u +%T)"; echo ALL DONE
