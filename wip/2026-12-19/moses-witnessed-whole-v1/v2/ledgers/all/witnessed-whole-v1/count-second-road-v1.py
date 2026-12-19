#!/usr/bin/env python3
# witnessed-whole-rule-v1, the second count: shares no code with the reissue (Node).
# Reads the shipped orders, the reissued orders and the v230 store's shards directly, and
# for every shipped entry checks, by its own reading:
#   - an unchanged value keeps the lane's credit verbatim;
#   - a reissued value that changed is, byte for byte, the text of a row of the v230 store at that key
#     whose source the reissued credit names in `by`;
#   - the shipped text stands in that value as whole words (spaces aside, no letter or
#     digit touching it);
# and counts per column: unchanged, made whole, dropped, and any entry that fails a check.
# Usage: python3 -I count-second-road-v1.py --shipped <dir> --reissued <dir> --whole <route-store> --out <file>
import argparse, gzip, hashlib, json, os, re, unicodedata
ap = argparse.ArgumentParser()
for f in ("--shipped", "--reissued", "--whole", "--out"): ap.add_argument(f, required=True)
a = ap.parse_args()
shards = {}
def rows_at(k):
    s = hashlib.sha256(k.encode("utf-8")).hexdigest()[:2]
    if s not in shards:
        shards[s] = json.loads(gzip.decompress(open(os.path.join(a.whole, "shards", s + ".bin"), "rb").read()))
    return shards[s].get(k) or []
def closed(t, places):
    if not places: return t
    out, at = "", 0
    for c in places:
        if c >= at: out += t[at:c]; at = c + 1
    return out + t[at:]
def printed(r):
    places = r[9][0] if len(r) > 9 and isinstance(r[9], list) and r[9] and r[9][0] else None
    return closed(str(r[1]), places)
flat = lambda t: re.sub(r"\s+", "", t)
def is_word_char(ch): return bool(ch) and (unicodedata.category(ch)[0] in ("L", "N"))
def held(text, value):
    f, w = flat(value), flat(text.strip())
    i = f.find(w)
    while i >= 0:
        if not is_word_char(f[i - 1] if i > 0 else "") and not is_word_char(f[i + len(w)] if i + len(w) < len(f) else ""): return True
        i = f.find(w, i + 1)
    return False
counts, faults = {}, []
for name in sorted(x for x in os.listdir(a.shipped) if x.endswith(".bin")):
    sh = json.loads(gzip.decompress(open(os.path.join(a.shipped, name), "rb").read()))
    re_ = json.loads(gzip.decompress(open(os.path.join(a.reissued, name), "rb").read()))
    for col, c in sh["columns"].items():
        rc = re_["columns"][col]; C = counts.setdefault(col, {"shipped": 0, "unchanged": 0, "made_whole": 0, "dropped": 0, "faults": 0})
        extra = set(rc["entries"]) - set(c["entries"])
        for k in sorted(extra): faults.append([name, col, k, "a key the shipped column does not hold"]); C["faults"] += 1
        for k, text in c["entries"].items():
            C["shipped"] += 1
            if k not in rc["entries"]: C["dropped"] += 1; continue
            v, M = rc["entries"][k], rc["m_entries"].get(k) or {}
            if v == text:
                if M != (c["m_entries"].get(k)): faults.append([name, col, k, "an unchanged entry whose credit is not the lane's"]); C["faults"] += 1
                C["unchanged"] += 1; continue
            ok_row = any(str(r[1]) == v and r[3] in (M.get("by") or []) for r in rows_at(k))
            ok_held = isinstance(text, str) and (v == text or held(text, v) or any(str(r[1]) == v and held(text, printed(r)) for r in rows_at(k)))
            if not ok_row: faults.append([name, col, k, "the value is no row of a credited source"]); C["faults"] += 1
            if not ok_held: faults.append([name, col, k, "the shipped text does not stand in the value as whole words"]); C["faults"] += 1
            if v == text: C["unchanged"] += 1
            else: C["made_whole"] += 1
res = {"road": "the second count: shipped, reissued and the v230 store read directly in Python", "by_column": counts, "faults": faults[:200], "faults_total": len(faults)}
open(a.out, "w", encoding="utf-8").write(json.dumps(res, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(counts), "faults", len(faults))
