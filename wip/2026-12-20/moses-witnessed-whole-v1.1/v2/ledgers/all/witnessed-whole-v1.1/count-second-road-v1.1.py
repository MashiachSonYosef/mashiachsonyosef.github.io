#!/usr/bin/env python3
# witnessed-whole-rule-v1.1, the second count: shares no code with the removal (Node).
# Checks, by its own reading of the files:
#   1. every file of v231's run that v231.1 carries is v231's bytes, except the touched books and the index;
#   2. each touched book, decoded, equals v231's but for the removed entries and their column's
#      order_sha256, m_sha256, removed_with_justification and amended_by, and the two sha256 are
#      the sha256 of the column's entries and credits as written;
#   3. for each removed entry, read from the v230 store and the record of kinds directly: no row
#      giving the text whole belongs to a source outside the kinds the record rests shut, and at
#      least one row gives it.
# Usage: python3 -I count-second-road-v1.1.py --v231 <dir> --v2311 <dir> --whole <route-store> --kinds <dictionary-kinds-v1.json> --out <file>
import argparse, gzip, hashlib, json, os
ap = argparse.ArgumentParser()
for f in ("--v231", "--v2311", "--whole", "--kinds", "--out"): ap.add_argument(f, required=True)
a = ap.parse_args()
sha = lambda b: hashlib.sha256(b).hexdigest()
load = lambda p: json.loads(gzip.decompress(open(p, "rb").read()))
js = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
dev = json.load(open(os.path.join(a.v2311, "DEVIATIONS-v1.json"), encoding="utf-8"))
removed = {(d["shipped"]["book"], d["shipped"]["column"], d["shipped"]["key"]) for d in dev["removed"]}
books = {b for b, _, _ in removed}
res = {"identical_files": 0, "touched_books": {}, "removed_checked": [], "faults": []}
for f in sorted(os.listdir(a.v2311)):
    if f in ("index.json", "DEVIATIONS-v1.json") or f.startswith("count-second-road"): continue
    p1, p2 = os.path.join(a.v231, f), os.path.join(a.v2311, f)
    if f[:-4] in books and f.endswith(".bin"):
        z1, z2 = load(p1), load(p2)
        for col in z1["columns"]:
            c1, c2 = z1["columns"][col], z2["columns"][col]
            gone = {k for (b, cc, k) in removed if b == f[:-4] and cc == col}
            if set(c1["entries"]) - set(c2["entries"]) != gone or set(c2["entries"]) - set(c1["entries"]): res["faults"].append([f, col, "the keys removed are not the deviations' keys"])
            for k, v in c2["entries"].items():
                if c1["entries"][k] != v or c1["m_entries"][k] != c2["m_entries"].get(k): res["faults"].append([f, col, k, "an entry changed"])
            rest1 = {x: y for x, y in c1.items() if x not in ("entries", "m_entries", "order_sha256", "m_sha256")}
            rest2 = {x: y for x, y in c2.items() if x not in ("entries", "m_entries", "order_sha256", "m_sha256", "removed_with_justification", "amended_by")}
            if rest1 != rest2: res["faults"].append([f, col, "a column field changed"])
            if gone:
                if sha(js(c2["entries"]).encode()) != c2["order_sha256"] or sha(js(c2["m_entries"]).encode()) != c2["m_sha256"]: res["faults"].append([f, col, "a column's sha256 is not its entries'"])
                if sorted(c2.get("removed_with_justification", [])) != sorted(gone): res["faults"].append([f, col, "removed_with_justification names other keys"])
        if {x: y for x, y in z1.items() if x != "columns"} != {x: y for x, y in z2.items() if x != "columns"}: res["faults"].append([f, "a book field changed"])
        res["touched_books"][f] = "differs from v231 only by the removed entries"
    else:
        if open(p1, "rb").read() == open(p2, "rb").read(): res["identical_files"] += 1
        else: res["faults"].append([f, "not v231's bytes"])
v231_files = {f for f in os.listdir(a.v231) if f.endswith(".bin") or f == "changes-v1.jsonl.gz"}
carried = {f for f in os.listdir(a.v2311) if f.endswith(".bin") or f == "changes-v1.jsonl.gz"}
if v231_files != carried: res["faults"].append(["the files carried are not v231's", sorted(v231_files ^ carried)])
kinds = json.load(open(a.kinds, encoding="utf-8"))
shut_kinds = {k for r in kinds["rests_off"] if not r.get("fact") for k in (r.get("kinds") or [])}
shut_fams = {fam for r in kinds["rests_off"] if not r.get("fact") for fam in (r.get("families") or [])}
fam_of = {key: f for f in kinds["families"] for key in f["keys"]}
idx = json.load(open(os.path.join(a.whole, "index.json"), encoding="utf-8"))
for d in dev["removed"]:
    k, t = d["shipped"]["key"], d["shipped"]["text"]
    rows = json.loads(gzip.decompress(open(os.path.join(a.whole, "shards", hashlib.sha256(k.encode()).hexdigest()[:2] + ".bin"), "rb").read())).get(k, [])
    giving = [r for r in rows if str(r[1]).strip() == t.strip() and not (len(r) > 8 and isinstance(r[8], list) and len(r[8]) == 0)]
    srcs = sorted({r[3] for r in giving})
    open_ = [m for m in srcs if not (fam_of.get(idx["m_sources"][m]["key"], {}).get("kind") in shut_kinds or fam_of.get(idx["m_sources"][m]["key"], {}).get("id") in shut_fams)]
    named = sorted(s["m"] for s in d["sources_giving_it_whole"])
    ok = bool(srcs) and not open_ and srcs == named
    res["removed_checked"].append({"book": d["shipped"]["book"], "key": k, "text": t, "sources_giving_it_whole": srcs, "all_rest_shut_by_kind": not open_, "agrees_with_the_deviation": srcs == named})
    if not ok: res["faults"].append([d["shipped"]["book"], k, "the removal is not borne out"])
res["faults_total"] = len(res["faults"])
open(a.out, "w", encoding="utf-8").write(json.dumps(res, ensure_ascii=False, indent=1) + "\n")
print(json.dumps({"identical_files": res["identical_files"], "touched": len(res["touched_books"]), "removed_checked": len(res["removed_checked"]), "faults": res["faults_total"]}))
