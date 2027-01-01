#!/bin/bash
# when her lines are in and held, everything goes live (the owner, 1 January 2027: «push it all live when shes done»)
S=/tmp/claude-0/s/459129401240/scratchpad; while ! grep -q "ALL DONE\|STOPPED" $S/voice/run.log; do pgrep -f "voice/run.sh\|bash run.sh" >/dev/null || { sleep 15; grep -q "ALL DONE" $S/voice/run.log || { echo "her run ended early"; cat $S/voice/run.log; exit 1; }; }; sleep 10; done; cat $S/voice/run.log; grep -v "off 0 " $S/voice/held.log | head; bash $S/site.sh 2>&1 | cut -c1-240
