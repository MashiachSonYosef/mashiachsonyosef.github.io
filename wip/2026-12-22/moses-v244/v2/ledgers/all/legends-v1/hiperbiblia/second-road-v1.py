# second-road-v1.py: 22 December 2026 AD. Corpus lane (Moses). The served M17 rows met again, written another way: from the UBS file itself, not from the list of v239, and each sense looked for on the site's own page.
# usage (cwd = this folder): python -I -X utf8 second-road-v1.py <hiperbiblia-sdbh.json> <UBSHebrewDic-v0.9.2-en.JSON> <route-store dir> <out dir of the builder>
import sys, os, re, json, gzip, hashlib, collections, unicodedata, html
H, U, S, O = sys.argv[1:5]; fails = []
def let(s): return re.sub("[^א-ת]", "", unicodedata.normalize("NFD", s))
def sq(s): return " ".join(html.unescape(s).split())
def sha(t): return hashlib.sha256(t.encode()).hexdigest()[:16]
def parts(s):
    d = 0; o = [""]
    for c in s:
        d += (c == "(") - (c == ")")
        if c == ";" and d < 1: o.append("")
        else: o[-1] += c
    return {x.strip() for x in o if x.strip()}
gl = collections.defaultdict(list)
for e in json.load(open(U, encoding="utf-8-sig")):
    for b in e["BaseForms"]:
        for m in b.get("LEXMeanings") or []:
            for s in e["StrongCodes"]: gl[re.sub("^([AH])0*", r"\1", s)].append((m["LEXID"], [sq(g) for g in m["LEXSenses"][0]["Glosses"] if g.strip()]))
pages = collections.defaultdict(list); n = 0; eight = 0; entries = 0
for r in json.load(open(H, encoding="utf8"))["records"]:
    if r["summary"].startswith("No lexicon entry"): continue
    entries += 1; body = sq(r["full_entry_text"]).split(sq(r["summary"]), 1)[1]
    pages[let(r["headword"])].append((r["id"], parts(r["summary"]), body)); seen = []
    for _, g in gl[r["id"]]:
        for x in g:
            if x.lower() not in seen: seen.append(x.lower())
        line = " · ".join(g)
        if "".join(line.split()) not in "".join(body.split()): fails.append([r["id"], "line of glosses not on the page", line])
    if len(seen) > 8 and "; ".join(seen[:8]) == sq(r["summary"]).lower(): eight += 1
    elif "; ".join(seen) != sq(r["summary"]).lower(): fails.append([r["id"], "summary"])
got = {}; left = {}
for l in open(os.path.join(O, "hiperbiblia-rows-v1.jsonl"), encoding="utf8"):
    o = json.loads(l); got.update({(o["k"], g[0], g[1]): g for g in o["rows"]})
for l in open(os.path.join(O, "hiperbiblia-not-served-v1.jsonl"), encoding="utf8"):
    o = json.loads(l); left[o["k"]] = {sq(x[0]).lower(): (set(x[1]), set(x[2]), x[3]) for x in o["not_served"]}
agree = 0; miss = 0; none = 0
for f in sorted(os.listdir(os.path.join(S, "shards"))):
    if not f.endswith(".bin"): continue
    for k, rs in json.load(gzip.open(os.path.join(S, "shards", f), "rt", encoding="utf8")).items():
        mine = [r for r in rs if r[3] == "M17"]
        if not mine: continue
        used = set(); have = {sq(r[1]).lower() for r in mine}; other = {sq(r[1]).lower() for r in rs if r[3] != "M17"}
        for r in mine:
            n += 1; ids = {i for i, p, _ in pages[k] if r[1] in p}; used |= ids; t = sq(r[1]).lower()
            w = {m for i in ids for m, g in gl[i] if t in [x.lower() for x in g]}; g = got.get((k, r[0], sha(r[1])))
            if g and g[1] == sha(r[1]) and set(g[2]) == ids and set(g[3]) == w: agree += 1
            else: fails.append([k, r[1], g, sorted(ids), sorted(w)])
        want = collections.defaultdict(lambda: (set(), set()))
        for i in used:
            for m, g in gl[i]:
                for x in g:
                    if x.lower() not in have: want[x.lower()][0].add(i); want[x.lower()][1].add(m)
        there = left.pop(k, {})
        if {x: v for x, v in want.items()} != {x: v[:2] for x, v in there.items()}: fails.append([k, "not served", len(want), len(there)])
        for x, v in there.items():
            miss += 1; none += v[2] is None
            if (v[2] is None) == (x in other): fails.append([k, x, v[2]])
if left or n != len(got): fails.append(["over", len(left), n, len(got)])
res = {"entries": entries, "summaries_that_stop_at_eight": eight, "rows": n, "rows_agree": agree, "not_served": miss, "of_them_in_no_row_of_the_key": none, "fails": len(fails)}
print(json.dumps(res)); [print(json.dumps(x, ensure_ascii=False)[:300]) for x in fails[:12]]
json.dump(res, open("second-road-v1.json", "w", newline="\n"), indent=1)
