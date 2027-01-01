#!/bin/bash
# the mix goes up: the books past the new house's room into audioberean/mix, then the new house a part at a time, its index last
set -euo pipefail
S=/tmp/claude-0/s/459129401240/scratchpad; M="He reads a verse in Hebrew, she reads it in the Berean: cut from the two readings as they stand"; T=$'\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>\nClaude-Session: https://claude.ai/code/session_01YaByYdukgpv1g24zxvj3Td'
com() { git diff --cached --quiet || git -c user.name=Claude -c user.email=noreply@anthropic.com commit -q -m "$1$T"; }
up() { for i in 1 2 3 4; do timeout 1500 git push -q origin HEAD:main 2>&1 | grep -v "negotiation\|^remote" || true; [ "$(git rev-parse HEAD)" = "$(git ls-remote origin refs/heads/main | cut -f1)" ] && { echo "up $(basename $PWD) $(git rev-parse --short HEAD) $(date -u +%T)"; return 0; }; sleep $((i*8)); done; echo "NOT UP $(basename $PWD)"; exit 1; }
if [ "${1:-}" != new ]; then cd $S/voice/rec/audioberean; git add mix; com "$M"; up; fi
if [ "${1:-}" != old ]; then cd $S/voice/rec/audiomix-berean; git remote get-url origin >/dev/null 2>&1 || git remote add origin https://github.com/MashiachSonYosef/audiomix-berean
  if git ls-remote origin refs/heads/main | grep -q .; then git fetch -q origin main; git merge-base --is-ancestor FETCH_HEAD HEAD 2>/dev/null || git reset -q --soft FETCH_HEAD; git reset -q; fi
  git add README.md; com "The Hebrew and the Berean, verse by verse"; n=0; for b in */; do git add $b; n=$((n+1)); [ $((n%6)) = 0 ] && { com "$M"; up; } || true; done; com "$M"; up; git add -A; com "The index"; up; fi; echo MIX UP
