# usage (cwd = this folder): bash run.sh <999 footsteps> <out dir>
node --max-old-space-size=6000 build-hiperbiblia-v1.mjs "$1/ledgers/work/ldmprs/source-cache/hiperbiblia-sdbh-2026-07-12/hiperbiblia-sdbh.json" ../ubs/ship/ubs-meanings-v0.9.2.jsonl.gz ../../moses-week-2026-12-20/v236/runs/run-1/route-store ../ubs/ship/ubs-row-meanings-v1.jsonl.gz "$2"
