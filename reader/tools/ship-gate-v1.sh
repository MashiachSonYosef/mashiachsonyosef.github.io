#!/usr/bin/env bash
# Synthesis lane · the gate: nothing goes live that has not matched (step-verse-rule-v1; the owner, 27 December 2026: «Byte match the final
# output against the original source»). It runs both matches on the commit about to go out, and a push that calls it stops where either fails.
#   1  the subchain is the one the original rows make, each original held to its own fingerprint (tools/step-verse-v1.mjs --verify; and the one that waits, tools/step-reader-v1.mjs --verify)
#   the card: STEP's entries are the ones its file makes (tools/step-entries-v1.mjs --verify), and a card opened shows them whole (tools/check-step-card-v1.mjs)
#   a translation offered beside it is its own subchain, whole, on the page and off (tools/check-editions-v1.mjs)
#   the voices: every piece of sound settles to what the meta-chain serves, and both players say a line in its order (tools/check-meta-chain-v1.mjs G9)
#   2  the page, read off the screen in both readers, is the subchain (tools/check-step-verse-v1.mjs, four parts at once)
# usage: tools/ship-gate-v1.sh <the store's step-reader/words> <the folder of STEP's four TAHOT files> <the store's berean folder>
set -euo pipefail
cd "$(dirname "$0")/.."
[ $# = 3 ] || { echo "ship-gate-v1: it needs the originals, all three folders; without them nothing is said to match" >&2; exit 2; }
[ -z "$(git status --porcelain)" ] || { echo "ship-gate-v1: the tree is not the commit; nothing is judged" >&2; exit 2; }
node tools/check-meta-chain-v1.mjs --tahot "$2" && node tools/step-verse-v1.mjs --tahot "$2" --verify && node tools/step-reader-v1.mjs --rows "$1" --tahot "$2" --verify && node tools/step-entries-v1.mjs --rows "$1/.." --verify && node tools/check-step-card-v1.mjs && node tools/berean-v1.mjs --text "$3/2026-12-28/bsb.txt" --words "$3/rows-v1/words-v1.tsv" --verify && node tools/check-editions-v1.mjs --every || { echo "NOT SERVED: the subchain does not match the original" >&2; exit 1; }
W=$(mktemp -d); trap 'rm -rf "$W"' EXIT; P=()
for i in 1 2 3 4; do node tools/check-step-verse-v1.mjs --part "$i/4" > "$W/$i" 2>&1 & P+=($!); done
bad=0; for i in 1 2 3 4; do wait "${P[$((i-1))]}" || bad=1; done
cut -c1-400 "$W"/[1-4]
[ "$bad" = 0 ] || { echo "NOT SERVED: the page does not match the subchain" >&2; exit 1; }
echo "MATCHED: $(git rev-parse HEAD)"
