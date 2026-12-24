S=/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad; rm -f $S/v47/final.state
bash $S/v47/round47.sh translit,lines,chain,titles,door > $S/v47/round.log 2>&1
grep -q 'ROUND EXIT 0 ' $S/v47/round.log || { echo "ROUND FAILED"; exit 1; }
cd $S/s47/reader && node tools/pipeline-manifest-v1.mjs --stamp 2026-12-23 > /dev/null; git -C $S/s47 add -A; git -C $S/s47 -c user.name=Claude -c user.email=noreply@anthropic.com commit -qm "wip ship 47: round"
bash $S/v47/suite49.sh; echo DONE
