#!/usr/bin/env python3
# exact replacements in a shared file, safe beside other agents: python3 -I zedit.py <file> <edits.json> [--check]
# edits.json: [["old text", "new text", "why"], ...]; every old text must stand exactly once; all or none are made
import sys, json, fcntl, os
f, e = sys.argv[1], json.load(open(sys.argv[2], encoding="utf-8"))
with open(f + ".zlock", "w") as l:
    fcntl.flock(l, fcntl.LOCK_EX)
    t = open(f, encoding="utf-8").read(); bad = 0
    for i, x in enumerate(e):
        n = t.count(x[0])
        if n != 1: print(f"edit {i}: stands {n} times · {x[0][:90]!r}"); bad += 1; continue
        t = t.replace(x[0], x[1])
    if bad: sys.exit(f"{bad} of {len(e)} edits do not apply; nothing written")
    if "--check" in sys.argv: print(f"{len(e)} edits apply"); sys.exit(0)
    open(f + ".new", "w", encoding="utf-8").write(t); os.replace(f + ".new", f)
os.unlink(f + ".zlock"); print(f"{len(e)} edits made in {f}")
