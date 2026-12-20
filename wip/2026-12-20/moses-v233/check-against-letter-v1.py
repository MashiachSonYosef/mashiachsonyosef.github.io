#!/usr/bin/env python3
# Checks every file of the v233 ship against the bytes and sha256 its letter lists.
# Run from the folder that holds v2/ (this staged folder, or a copy pulled back from the store):
#   python3 check-against-letter-v1.py
import hashlib, os, re, sys
letter = os.path.join("v2", "letters", "moses-week-2026-12-20", "FOR-ELIJAH-v233.md")
pat = re.compile(r"^- (v2/\S+): ([\d,]+) bytes, sha256 ([0-9a-f]{64})$")
want = [pat.match(l).groups() for l in open(letter, encoding="utf-8") if pat.match(l)]
bad = 0
for path, size, digest in want:
    if not os.path.isfile(path):
        print("MISSING", path); bad += 1; continue
    b = open(path, "rb").read()
    if (len(b) != int(size.replace(",", ""))) or hashlib.sha256(b).hexdigest() != digest:
        print("DIFFERS", path); bad += 1
listed = {w[0] for w in want}
extra = []
for top in (os.path.join("v2", "ledgers", "all", "twelve-dictionaries-review-v1"),):
    for root, _, fs in os.walk(top):
        for f in fs:
            p = os.path.join(root, f).replace(os.sep, "/")
            if p not in listed: extra.append(p)
for p in extra: print("NOT LISTED", p)
print(f"{len(want)} files listed, {len(want) - bad} match, {bad} missing or different, {len(extra)} not listed")
sys.exit(0 if bad == 0 and not extra else 1)
