# usage (cwd = this folder): bash run.sh <999 footsteps> <out dir>
node --max-old-space-size=6000 build-macula-v1.mjs "$1/ledgers/work/ldmprs/source-cache/macula-hebrew-2026-07-15" ../../moses-week-2026-12-20/v236/runs/run-1/route-store "$2"
