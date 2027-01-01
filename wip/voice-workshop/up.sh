#!/bin/bash
# the recordings with new lines go up, the word mix's index last
S=/tmp/claude-0/s/459129401240/scratchpad; for r in audioberean audiohebrew audio audiomix-verse audiomix-book audiomix; do cd $S/voice/rec/$r || exit 1; git add -A; git diff --cached --quiet || git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "Words with two sayings said as they are meant at each place; every other sound is the one that stood here

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01YaByYdukgpv1g24zxvj3Td"; ok=0; for i in 1 2 3; do timeout 1500 git push -q origin HEAD:main 2>&1 | grep -v "negotiation\|^remote"; [ "$(git rev-parse HEAD)" = "$(git ls-remote origin refs/heads/main | cut -f1)" ] && { ok=1; break; }; sleep 10; done; [ $ok = 1 ] && echo "up $r $(git rev-parse --short HEAD) $(date -u +%T)" || { echo "NOT UP $r"; exit 1; }; done; echo ALL UP
