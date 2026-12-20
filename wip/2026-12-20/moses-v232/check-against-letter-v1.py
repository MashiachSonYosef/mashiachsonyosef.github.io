#!/usr/bin/env python3
# Checks every file of the v232 ship against the bytes and sha256 its letter lists, and each lattice v12 file against FILES-sha256.txt.
# Run from the folder that holds v2/ (this staged folder once the lattice files are laid in, or a copy pulled back from the store):
#   python3 check-against-letter-v1.py
import hashlib, os, re, sys
letter = os.path.join("v2", "letters", "moses-week-2026-12-20", "FOR-ELIJAH-v232.md")
pat = re.compile(r"^- (v2/\S+): ([\d,]+) bytes, sha256 ([0-9a-f]{64})$")
want = [pat.match(l).groups() for l in open(letter, encoding="utf-8") if pat.match(l)]
lat = os.path.join("v2", "ledgers", "all", "lattice-v12")
for l in open(os.path.join(lat, "FILES-sha256.txt"), encoding="utf-8"):
    h, f = l.split()
    want.append(("v2/ledgers/all/lattice-v12/" + f, None, h))
bad = 0
for path, size, digest in want:
    if not os.path.isfile(path):
        print("MISSING", path); bad += 1; continue
    b = open(path, "rb").read()
    if (size and len(b) != int(size.replace(",", ""))) or hashlib.sha256(b).hexdigest() != digest:
        print("DIFFERS", path); bad += 1
listed = {w[0] for w in want}
extra = []
for top in (os.path.join("v2", "ledgers", "all", "bdb-picks-whole-v1"), lat):
    for root, _, fs in os.walk(top):
        for f in fs:
            p = os.path.join(root, f).replace(os.sep, "/")
            if p not in listed: extra.append(p)
for p in extra: print("NOT LISTED", p)
print(f"{len(want)} files listed, {len(want) - bad} match, {bad} missing or different, {len(extra)} not listed")
sys.exit(0 if bad == 0 and not extra else 1)
