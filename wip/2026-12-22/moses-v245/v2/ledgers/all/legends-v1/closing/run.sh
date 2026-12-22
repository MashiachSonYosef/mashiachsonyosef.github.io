#!/bin/bash
# usage (cwd = this folder): SRC=<source-cache folder> bash run.sh <out dir>
node --max-old-space-size=8000 build-closing-v1.mjs ../../moses-week-2026-12-20/v236/runs .. ../../moses-default-picks-v1 "$SRC/macula-hebrew-2026-07-15/macula-hebrew.tsv" ../../moses-lattice-ledger-v1/candidate ../../../site-work/mashiachsonyosef.github.io/reader/data/span-store ../../moses-dictionary-store-v1/build/dictionary-store-v1/records "$1"
