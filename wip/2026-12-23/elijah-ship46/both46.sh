S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad; rm -f $S/v46/final.state
bash $S/v46/round46.sh translit,lines,chain,titles,door > $S/v46/round.log 2>&1
grep -q 'ROUND EXIT 0 ' $S/v46/round.log || { echo "ROUND FAILED"; exit 1; }
cd $S/s46/reader && node tools/pipeline-manifest-v1.mjs --stamp 2026-12-23 > /dev/null; git -C $S/s46 add -A; git -C $S/s46 -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "wip ship 46: round"
bash $S/v46/suite48.sh; echo DONE
