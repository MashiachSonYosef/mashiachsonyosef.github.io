#!/usr/bin/env python3
"""The list against the seven typed pages, by another road: the letters of every line must stand in the page's own letters, in order, with nothing left over.
Usage: python -I check-list-v1.py <folder of the pages> <list folder>"""
import sys, os, re, json, unicodedata, hashlib
from collections import Counter
P, L = sys.argv[1:3]
load = lambda f: json.load(open(f, encoding="utf8"))
doc = load(os.path.join(L, "bdb-abbreviations-v1.json"))
bare = lambda s: "".join(c for c in unicodedata.normalize("NFC", s) if unicodedata.category(c)[0] in "LMN" or c in "§√†‡")
def find(x, k):
    if isinstance(x, dict):
        for a, b in x.items():
            if a == k: yield b
            yield from find(b, k)
    elif isinstance(x, list):
        for b in x: yield from find(b, k)
n, left = Counter(), {}
for i in range(17, 24):
    j = load(os.path.join(P, f"page-{i}.json")); text = max((s for k in ("*", "content", "wikitext") for s in find(j, k) if isinstance(s, str)), key=len)
    revid = next(r for r in find(j, "revid")); printed = [k for k, v in doc["pages"].items() if v["revid"] == revid]; n["pages"] += len(printed) == 1
    p = printed[0]; name = doc["pages"][p]["printed"]
    lines = [o for o in doc["lines"] if o["revid"] == revid]; n["lines"] += len(lines)
    text = re.sub(r"<noinclude>.*?</noinclude>", "", text, flags=re.S); n["templates " + ", ".join(sorted(set(re.findall(r"{{([^|{}]*)", text))))] += 1
    text = re.sub(r"<[^>]*>", "", text)
    text = re.sub(r"{{[^|{}]*|", "", text)
    s, at, rest = bare(text), 0, []
    for o in lines:
        q = bare(o["line"].translate(str.maketrans("𝔊ℌ𝔖𝔗𝔙", "GHSTV"))); z = s.find(q, at)
        if z < 0: n["lines not met whole"] += 1; left.setdefault("not met", []).append([o["n"], o["line"]]); continue
        n["lines met whole, in order"] += 1; rest.append(s[at:z]); at = z + len(q)
    rest.append(s[at:]); left[name] = [x for x in rest if x]
print(json.dumps(n)); print(json.dumps(left, ensure_ascii=False)[:6000])
