#!/usr/bin/env python3
"""make, match, fill, set live and check chains. A row is address<TAB>n<TAB>text, UTF-8, no header; text is taken byte for byte."""
import argparse, hashlib, json, os, re, sys
from collections import Counter

for stream in (sys.stdout, sys.stderr): stream.reconfigure(encoding="utf-8", errors="replace")   # a Windows console too
sha = lambda b: hashlib.sha256(b).hexdigest()

def rows(path):
    raw = open(path, "rb").read(); out = {}
    if raw.startswith(b"\xef\xbb\xbf"): sys.exit(f"{path}: begins with a byte order mark; save it as plain UTF-8")
    for i, line in enumerate(raw.split(b"\n"), 1):
        if not line: continue
        if line.endswith(b"\r"): sys.exit(f"{path} line {i}: a carriage return at the end; use single newlines")
        c = line.split(b"\t")
        if len(c) != 3 or not c[0] or not c[1].isdigit(): sys.exit(f"{path} line {i}: not address, number, text")
        a, n = c[0].decode("utf-8"), int(c[1]); c[2].decode("utf-8")
        if n != len(out.setdefault(a, [])) + 1: sys.exit(f"{path} line {i}: {a} has piece {n} where {len(out[a]) + 1} was due")
        out[a].append(c[2])
    if not out: sys.exit(f"{path}: no rows")
    return raw, out

def make(o):
    raw, r = rows(o.file)
    came = None
    if o.came:
        came = {"file": os.path.relpath(o.came, os.path.dirname(o.out) or "."), "sha256": sha(open(o.came, "rb").read())}
    new = (json.dumps({"schema": "CHAIN_V1", "source": o.source, "way": o.way, "version": o.version, "forked_from": came, "made_from_sha256": sha(raw), "links": sum(map(len, r.values())), "chain": {a: [sha(t) for t in p] for a, p in r.items()}}, ensure_ascii=False, indent=1) + "\n").encode()
    if os.path.exists(o.out) and open(o.out, "rb").read() != new: sys.exit(f"{o.out} is there and says something else. Nothing is written over: give the new version its own file, --from {o.out}")
    open(o.out, "wb").write(new)
    print(f"{o.source}, {o.way}: {len(r)} addresses, {sum(map(len, r.values()))} links")

def match(o):
    T, O = (json.load(open(f, encoding="utf-8")) for f in (o.theirs, o.ours)); t, u = T["chain"], O["chain"]; C = Counter(); show = {}
    for a in [*t, *(x for x in u if x not in t)]:
        x, y = t.get(a), u.get(a)
        if x and o.reverse: x = x[::-1]
        k = "missing in ours" if y is None else "missing in theirs" if x is None else "the same" if x == y else "the same links, another order" if Counter(x) == Counter(y) else "other links"
        C[k] += 1; show.setdefault(k, []).append(a)
    print(f"{T['source']} ({T['way']}) against {O['source']} ({O['way']}): {sum(C.values())} addresses")
    for k in ("the same", "the same links, another order", "other links", "missing in ours", "missing in theirs"):
        if C[k]: print(f"  {C[k]:>7}  {k}" + ("" if k == "the same" else ": " + ", ".join(show[k][:o.show]) + (" ..." if C[k] > o.show else "")))
    order = [a for a in t if a in u]
    if order != [a for a in u if a in t]: C["spine"] += 1; print("  the addresses themselves stand in another order")
    sys.exit(0 if set(k for k in C if C[k]) == {"the same"} else 1)

def whose(path, addresses):
    """who each address came from: the file's own credits where it was filled before, else the file itself"""
    c = path + ".credits"
    known = dict(l.split("\t", 1) for l in open(c, encoding="utf-8").read().split("\n") if l) if os.path.exists(c) else {}
    if known and set(known) != set(addresses): sys.exit(f"{c} is not the credits of {path}")
    return known or {k: path for k in addresses}

def fill(o):
    (_, a), (_, b) = rows(o.first), rows(o.second); n = 0; order = list(a); ca, cb = whose(o.first, a), whose(o.second, b)
    for i, k in enumerate(b):                       # an address only the second has goes after the one before it there
        if k not in a: prev = [x for x in list(b)[:i] if x in order]; order.insert(order.index(prev[-1]) + 1 if prev else 0, k); n += 1
    with open(o.out, "wb") as f, open(o.out + ".credits", "w", encoding="utf-8", newline="\n") as g:
        for k in order:
            for i, t in enumerate(a.get(k) or b[k], 1): f.write(b"\t".join([k.encode(), str(i).encode(), t]) + b"\n")
            g.write(f"{k}\t{ca[k] if k in a else cb[k]}\n")
    print(f"{len(order)} addresses, {n} of them whole from the second")

def lines():
    return [l.split("\t") for l in open("LIVE", encoding="utf-8").read().splitlines()] if os.path.exists("LIVE") else []

def live(o):
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", o.on): sys.exit("--on takes a date, as 2026-12-27")
    d = open(o.file, "rb").read(); c = json.loads(d); L = lines()
    if L and L[-1][1] == o.file and L[-1][2] == sha(d): sys.exit(f"{o.file} is already live")
    before = open("LIVE", "rb").read() if L else b""          # each line carries the fingerprint of all the lines before it
    with open("LIVE", "a", encoding="utf-8", newline="\n") as f: f.write(f"{o.on}\t{o.file}\t{sha(d)}\t{sha(before)}\n")
    print(f"live: {c['source']}, {c['way']}, {c.get('version') or 'no version'} ({len(L)} before it, all kept)")

def check(o):
    L = lines(); bad = []; seen = set()
    if not L: sys.exit("nothing has been set live")
    def look(f, want, why):
        if (f, want) in seen: return
        seen.add((f, want))
        if not os.path.exists(f): bad.append(f"{f} is gone ({why})"); return
        d = open(f, "rb").read()
        if sha(d) != want: bad.append(f"{f} was altered ({why})"); return
        p = json.loads(d).get("forked_from")
        if p: look(os.path.normpath(os.path.join(os.path.dirname(f), p["file"])), p["sha256"], f"{f} came from it")
    at = b""
    for i, (on, f, want, prev) in enumerate(L, 1):
        if prev != sha(at): bad.append(f"LIVE was altered before line {i}")
        at += "\t".join((on, f, want, prev)).encode() + b"\n"; look(f, want, f"live on {on}")
    print("\n".join(bad) if bad else f"{len(seen)} versions kept, none altered. Live: {L[-1][1]}, since {L[-1][0]}\nhead {sha(at)}"); sys.exit(1 if bad else 0)

p = argparse.ArgumentParser(description=__doc__); s = p.add_subparsers(dest="do", required=True)
q = s.add_parser("make"); q.add_argument("file"); q.add_argument("--source", required=True); q.add_argument("--way", required=True); q.add_argument("--version"); q.add_argument("--from", dest="came", metavar="OLDER.json"); q.add_argument("-o", "--out", required=True); q.set_defaults(f=make)
q = s.add_parser("match"); q.add_argument("theirs"); q.add_argument("ours"); q.add_argument("--reverse", action="store_true"); q.add_argument("--show", type=int, default=10); q.set_defaults(f=match)
q = s.add_parser("fill"); q.add_argument("first"); q.add_argument("second"); q.add_argument("-o", "--out", required=True); q.set_defaults(f=fill)
q = s.add_parser("live"); q.add_argument("file"); q.add_argument("--on", required=True, metavar="DATE"); q.set_defaults(f=live)
q = s.add_parser("check"); q.set_defaults(f=check)
o = p.parse_args(); o.f(o)
