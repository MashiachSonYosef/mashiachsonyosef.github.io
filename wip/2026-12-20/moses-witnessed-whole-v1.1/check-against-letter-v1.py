#!/usr/bin/env python3
# Checks every file of the v231.1 ship against the bytes and sha256 its letter lists.
# Run from the folder that holds v2/ (this staged folder, or a copy pulled back from the store):
#   python3 check-against-letter-v1.py
# Prints one line per file that differs or is missing, then a total. Exit code 0 only when all match.
import hashlib, os, re, sys
letter = os.path.join("v2", "letters", "moses-witnessed-whole-v1.1", "FOR-ELIJAH-v231.1.md")
pat = re.compile(r"^- (v2/\S+): ([\d,]+) bytes, sha256 ([0-9a-f]{64})$")
want = [pat.match(l).groups() for l in open(letter, encoding="utf-8") if pat.match(l)]
bad = 0
for path, size, digest in want:
    if not os.path.isfile(path):
        print("MISSING", path); bad += 1; continue
    b = open(path, "rb").read()
    if len(b) != int(size.replace(",", "")) or hashlib.sha256(b).hexdigest() != digest:
        print("DIFFERS", path); bad += 1
extra = []
for root, _, fs in os.walk(os.path.join("v2", "ledgers", "all", "witnessed-whole-v1.1")):
    for f in fs:
        p = os.path.join(root, f).replace(os.sep, "/")
        if p not in {w[0] for w in want}: extra.append(p)
for p in extra: print("NOT IN THE LETTER", p)
print(f"{len(want)} files listed, {len(want) - bad} match, {bad} missing or different, {len(extra)} not listed")
sys.exit(0 if bad == 0 and not extra else 1)
