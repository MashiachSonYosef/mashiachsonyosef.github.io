#!/usr/bin/env python3
"""A second road over relay v236, sharing no code with its builder: every row before and after
accounted for by round 27, every BDB text read again from its source file, the facts, the
label slot, the ranks, and the lists against the store they are read at.
Usage: python -I verify-v236.py --base <store c975f4411701> --run <run-1> --lists <lists-1>
         --counts <counts-1> --hebrewlexicon <dir> --bdbcsv <file>
         --entries-v12 <row-entries-v1.2.jsonl> --out <file>"""
import sys, os, re, json, gzip, hashlib, csv, unicodedata
from collections import Counter, defaultdict
from html.parser import HTMLParser

A = dict(zip(sys.argv[1::2], sys.argv[2::2]))
P = os.path.join
csv.field_size_limit(1 << 30)
sha = lambda s: hashlib.sha256(s.encode("utf8") if isinstance(s, str) else s).hexdigest()
jl = lambda f: [json.loads(l) for l in open(f, encoding="utf8") if l.strip()]
gz = lambda f: json.loads(gzip.open(f).read())
bad, say, c = [], {}, Counter()


def must(ok, why, x=None):
    if not ok:
        bad.append([why, x])


def store(d, ours):
    h, m = hashlib.sha256(), {}
    for f in sorted(x for x in os.listdir(P(d, "shards")) if x.endswith(".bin")):
        b = open(P(d, "shards", f), "rb").read()
        h.update(b)
        must(b[9] == 3 or not ours, "a shard names an operating system", f)
        for k, r in json.loads(gzip.decompress(b)).items():
            must(sha(k)[:2] == f[:2], "a key stands in another shard", k)
            m[k] = r
    return m, h.hexdigest()[:12]


slot = lambda r, i: r[i] if i < len(r) else None
nfd = lambda s: unicodedata.normalize("NFD", s)   # two orders of the same marks are one spelling
nospace = lambda s: re.sub(r"\s+", "", nfd(s))
BDB = ("M5", "M46")
B, vb = store(A["--base"], False)
X, vx = store(P(A["--run"], "route-store"), True)
say["stores"] = [vb, vx]
rnd = gz(P(A["--run"], "row-strikes-round-27-v1.json.gz"))["round"]
must(rnd["store_version"] == {"was": vb, "now": vx}, "round 27 names other stores", rnd["store_version"])

# 1. every row before is a row after, a retext or a fold; every row after is one of those or landed
wrote, folded, landed = {}, {}, defaultdict(list)
for r in rnd["rows"]:
    t = (r["key"], r["rank"], r["m"])
    if r["action"] == "land":
        landed[t].append(r["row"])
    elif "folded_into" in r:
        must(t not in folded, "folded twice", t)
        folded[t] = r
    else:
        must(t not in wrote, "retexted twice", t)
        wrote[t] = r
say["round"] = {"retext": len(wrote), "folded": len(folded), "landed": sum(map(len, landed.values()))}
facts = {(o["k"], o["rank"], o["m"], o["sha"]): o for o in jl(P(A["--run"], "facts-changed-v236.jsonl"))}
usedfacts, after_bdb = set(), []
must(set(B) == set(X), "the keys moved")
for k in B:
    old, new = B[k], X[k]
    a, b = ([r for r in rs if r[3] not in BDB] for rs in (old, new))
    must(len(a) == len(b), "a row of another source went or came", k)
    for p, q in zip(a, b):
        c["other rows"] += 1
        must([slot(p, i) for i in range(10)] == [slot(q, i) for i in range(10)], "a row of another source moved", [k, q[:4]])
        fp, fq, f = slot(p, 10), slot(q, 10), (k, q[0], q[3], sha(q[1])[:16])
        if fp != fq:
            must(f in facts and facts[f]["was"] == fp and facts[f]["now"] == fq, "facts moved unsaid", [k, q[0], q[3]])
            usedfacts.add(f)
            c["other facts moved"] += 1
        must(slot(p, 11) == slot(q, 11), "a label moved", [k, q[0]])
    m_new, seen = {}, Counter()
    for r in new:
        if r[3] in BDB:
            m_new.setdefault((k, r[0], r[3]), []).append(r)
            after_bdb.append((k, r))
    for r in old:
        if r[3] not in BDB:
            continue
        t = (k, r[0], r[3])
        c["bdb before"] += 1
        if t in folded:
            f = folded[t]
            must(f["route"] == r[1], "a fold names another text", t)
            for g in f["folded_into"]:
                must((k, g["rank"], g["m"]) in m_new and g["m"] == r[3], "folded into no row", t)
            continue
        must(t in m_new, "a row went unsaid", t)
        seen[t] += 1
        if t in wrote:
            must(wrote[t]["route"] == r[1] and any(q[1] == wrote[t]["to_text"] for q in m_new.get(t, [])), "a retext is not what stands", t)
        else:
            must(any(q[1] == r[1] for q in m_new.get(t, [])), "a text moved unsaid", t)
            c["bdb unchanged"] += 1
    for t, rs in m_new.items():
        came = landed.get(t, [])
        must(len(rs) == seen[t] + len(came), "a row came unsaid", [t, len(rs), seen[t], len(came)])
        for l in came:
            must(l in rs, "a landed row is not what stands", t)
    for r in new:
        must(len(r) >= 7, "a short row", k)
        must(len(r) == 7 or r[-1] is not None, "a row ends in an empty slot", [k, r[0]])
        if slot(r, 10):
            must(list(r[10]) == sorted(r[10]), "facts out of order", [k, r[0]])
    ranks = [r[0] for r in new]
    must(ranks == sorted(ranks), "ranks out of order", k)


# 2. the source files, read here with a parser of our own
class Text(HTMLParser):
    BLOCK = {"div", "p", "hr", "br", "sense", "li", "ul", "ol", "table", "tr", "td", "th", "h2", "h3"}

    def __init__(s, drop):
        super().__init__(convert_charrefs=True)
        s.o, s.drop, s.off, s.sp, s.up, s.n = [], drop, 0, set(), set(), 0

    def handle_starttag(s, t, a):
        if t == s.drop or (t == "div" and (s.off or dict(a).get("class") == "navigation")):
            s.off += 1
        if t in s.BLOCK:
            s.sp.add(s.n)
        elif t == "sup":
            s.up.add(s.n)

    def handle_startendtag(s, t, a):
        if t in s.BLOCK:
            s.sp.add(s.n)

    def handle_endtag(s, t):
        if t in s.BLOCK:
            s.sp.add(s.n)
        if s.off and t in (s.drop, "div"):
            s.off -= 1

    def handle_data(s, d):
        if not s.off:
            s.o.append(d)
            s.n += len(d)


def read(body, drop):
    """the letters without spaces, the places among them where the source has a space or a break, and where it raises a letter"""
    p = Text(drop)
    p.feed(body)
    p.close()
    letters, gaps, ups = [], set(), set()
    raw = "".join(p.o)
    cut = [0, *sorted(p.sp | p.up), len(raw)]
    for a, z in zip(cut, cut[1:]):
        if a in p.sp:
            gaps.add(len(letters))
        elif a in p.up:
            ups.add(len(letters))
        for ch in nfd(raw[a:z]):
            if ch.isspace():
                gaps.add(len(letters))
            else:
                letters.append(ch)
    return "".join(letters), gaps, ups


xml = re.sub(r"<!--.*?-->", "", open(P(A["--hebrewlexicon"], "BrownDriverBriggs.xml"), encoding="utf8").read(), flags=re.S)
M5, M46, H1, LI = {}, {}, {}, defaultdict(list)
for m in re.finditer(r"<entry\b([^>]*)>(.*?)</entry>", xml, re.S):
    i = re.search(r'\bid="([^"]+)"', m[1])[1]
    must(i not in M5, "an entry id stands twice", i)
    M5[i] = m[2]
for row in list(csv.reader(open(A["--bdbcsv"], encoding="utf8", newline=""), delimiter="\t"))[1:]:
    M46.setdefault(row[0], row[2])
    H1.setdefault(row[0], row[1])
for m in re.finditer(r"<entry\b[^>]*>(.*?)</entry>", open(P(A["--hebrewlexicon"], "LexicalIndex.xml"), encoding="utf8").read(), re.S):
    for x in re.findall(r"<xref\b([^>]*)", m[1]):
        b, s = re.search(r'bdb="([^"]+)"', x), re.search(r'strong="(\d+)"', x)
        if b and s:
            LI[b[1]].append("H" + s[1])
cache = {}


def source(m, e):
    if (m, e) not in cache:
        cache[m, e] = read(M5[e] if m == "M5" else M46[e], "status" if m == "M5" else "h1")
    return cache[m, e]


opened = {(o["k"], o["rank"], o["m"], o["sha"], o["entry"]): o["opening"] for o in jl(P(A["--run"], "bdb-openings-v1.jsonl"))}
led = {}
for o in jl(P(A["--lists"], "row-entries-v1.3/row-entries-v1.3.jsonl")):
    for r in o["rows"]:
        must((o["k"], *r[:3]) not in led, "a row is listed twice", r)
        led[(o["k"], *r[:3])] = r
ids = lambda es: [e[0] if isinstance(e, list) else e for e in es]
pairs, usedopen = Counter(), set()
number = lambda ns: sorted(set(ns), key=lambda s: int(re.sub(r"\D", "", s) or 0))
for k, r in after_bdb:
    m, t = r[3], r[1]
    i = (k, r[0], m, sha(t)[:16])
    c["bdb after " + m] += 1
    must(r[2] == t, "the definition is another text", i[:3])
    must(all(slot(r, j) is None for j in (5, 7, 8, 9)), "a slot is not empty", i[:3])
    must(slot(r, 11) == "the entry, whole", "the label is another", [i[:3], slot(r, 11)])
    must(t and t == " ".join(t.split()), "the spaces are not plain", i[:3])
    must(i in led, "no line of the ledger", i[:3])
    if i not in led:
        continue
    F = slot(r, 10) or {}
    es = ids(led[i][4])
    if m == "M5":
        must(F.get("b") == es, "the ledger names other entries", i[:3])
    must("opens" not in F, "opens stands", i[:3])
    for e in es:
        pairs[k, m, e] += 1
        letters, gaps, ups = source(m, e)
        start = 0
        if (*i, e) in opened:
            usedopen.add((*i, e))
        if opened.get((*i, e)):
            o2 = nospace(opened[(*i, e)])
            must(letters.startswith(o2), "the opening is not the entry's", [i[:3], e, o2, letters[:40]])
            start = len(o2)
        must(nospace(t) == letters[start:], "the text is not the entry, letter for letter", [i[:3], e, next(([a[j - 20:j + 20], z[j - 20:j + 20]] for a, z in [(nospace(t), letters[start:])] for j in range(20, max(len(a), len(z)) + 1) if a[:j] != z[:j]), None)])
        c["texts read again"] += 1
        n, put = start, set()
        for ch in nfd(t):
            if ch == " ":
                put.add(n)
            else:
                n += 1
        c["spaces"] += len(put)
        c["spaces before a raised reference " + m] += len(put & ups - gaps)
        must(put <= gaps | ups, "a space the source does not have", [i[:3], e, [letters[g - 12:g + 12] for g in sorted(put - gaps - ups)[:3]]])
        c["breaks in the source with no space"] += len({n for n in gaps if start < n < len(letters)} - put)
    got = number(F.get("n", []))
    if m == "M5":
        want = number(n for e in es for n in LI.get(e, []))
    else:
        want = number(n for e in es for n in re.findall(r"H\d+", H1.get(e) or "") if n != "H0")
    if want:
        must(want == got, "the numbers are not the source's", [i[:3], es, want, got])
    elif got:
        c["numbers the source does not give " + m] += 1
must(all(v == 1 for v in pairs.values()), "an entry has two rows at a key", [p for p, v in pairs.items() if v > 1][:5])
must(usedopen == set(opened), "an opening finds no row", len(set(opened) - usedopen))
say["openings"] = {"left off": sum(1 for v in opened.values() if v), "kept": sum(1 for v in opened.values() if not v)}
before = {(k, "M5", e) for k in B for r in B[k] if r[3] == "M5" for e in r[10]["b"]}
must(before == {p for p in pairs if p[1] == "M5"}, "M5 entries came or went")
v12 = {(o["k"], "M46", e) for o in jl(A["--entries-v12"]) for r in o["rows"] if r[1] == "M46" for e in ids(r[4])}
now46 = {p for p in pairs if p[1] == "M46"}
say["entries at keys"] = {"M5": len(before), "M46": len(now46), "M46 also on row entries v1.2": len(now46 & v12), "M46 on it and not here": len(v12 - now46)}

# 3. facts, ranks, lists, counts
allrows = {(k, r[0], r[3], sha(r[1])[:16]): r for k in X for r in X[k]}
bdbfacts = {f for f in facts if f[2] in BDB}
must(set(facts) - bdbfacts == usedfacts, "a facts line finds no change", len((set(facts) - bdbfacts) ^ usedfacts))
for f in bdbfacts:
    must(f in allrows and slot(allrows[f], 10) == facts[f]["now"], "a facts line is not what stands", f)
SR, S0 = gz(P(A["--run"], "route-store/struck-ranks-v1.json.gz"))["keys"], gz(P(A["--base"], "struck-ranks-v1.json.gz"))["keys"]


def typed(s, k):
    v = s.get(k) or []
    return {int(x[0] if isinstance(x, list) else x) for x in v}


for k in S0:
    must(typed(S0, k) <= typed(SR, k), "a typed rank was lost", k)
for k in X:
    went = {r[0] for r in B[k]} - {r[0] for r in X[k]}
    must(went <= typed(SR, k), "a rank left untyped", [k, sorted(went - typed(SR, k))])
    c["ranks left with no row"] += len(went)
names = {(o["k"], o["rank"], o["m"], o["sha"]) for o in jl(P(A["--lists"], "names-v3/name-rows-v3.jsonl"))}
marked = {i for i, r in allrows.items() if (slot(r, 10) or {}).get("name")}
must(names <= marked, "a name line finds no marked row", len(names - marked))
say["names"] = {"lines": len(names), "marked rows": len(marked), "marked by the two later lists": len(marked - names)}
fifteen = {i[2] for i in led}
theirs = {i for i in allrows if i[2] in fifteen}
must(theirs == set(led), "the ledger and its rows are not one", len(theirs ^ set(led)))
for i, r in led.items():
    if i in allrows and i[2] != "M23":   # rule 5: that dictionary's numbers are the further list's
        must(list(r[5]) == ((slot(allrows[i], 10) or {}).get("n") or []), "the ledger gives another number", [i, r[4:], slot(allrows[i], 10)])
say["ledger"] = {"rows": len(led), "sources": len(fifteen)}
for d, f in (("row-entries-v1.3", "facts-slot-v1.3.tsv"), ("lists-v1.2", "facts-slot-v1.2.tsv")):
    L = [l.split("\t") for l in open(P(A["--lists"], d, f), encoding="utf8").read().split("\n") if l]
    rt, fu = L[0].index("route_text"), next(i for i, x in enumerate(L[0]) if x.startswith("facts_under"))
    for x in L[1:]:
        i = (x[0], int(x[1]), x[2], sha(x[rt])[:16])
        must(i in allrows, "a facts line finds no row", [f, x[:3]])
        if i in allrows:
            want = json.loads(x[fu]) or {}
            must(want == {q: v for q, v in (slot(allrows[i], 10) or {}).items() if q in ("n", "b") or q in want}, "a facts line gives other facts", [f, x[:3], x[fu][:80], slot(allrows[i], 10)])
    say[f] = len(L) - 1
ix = json.load(open(P(A["--counts"], "index.json"), encoding="utf8"))
must(ix["store_version"] == vx, "the index names another store")
say["rows"] = [sum(map(len, B.values())), sum(map(len, X.values()))]
by = Counter(r[3] for k in X for r in X[k])
K = ix["counts"]
must((K["keys"], K["routes"], K["shard_bytes_total"]) == (len(X), sum(by.values()), sum(os.path.getsize(P(A["--run"], "route-store/shards", f)) for f in os.listdir(P(A["--run"], "route-store/shards")))), "the index counts another store", K)
L, under = ix["ledgers"], Counter()
for name, v in L["sources"].items():
    n = sum(by[m] for m in v["m_ids"])
    under["rows"] += n
    must(v["rows"] == n, "a ledger's rows are another number", [name, v["rows"], n])
    for q, i, test in (("rows_printing_a_part", 8, bool), ("rows_no_pill", 8, lambda x: x == []), ("rows_dividing", 7, bool)):
        n = sum(1 for k in X for r in X[k] if r[3] in v["m_ids"] and slot(r, i) is not None and test(slot(r, i))) if v.get(q) else 0
        if v.get(q) is not None:
            under[q] += v[q]
            must(v[q] == n, "a ledger's " + q + " are another number", [name, v[q], n])
for q, n in under.items():
    must(L["totals"][q] == n, "a total is another number", [q, L["totals"][q], n])
say["index"] = {"keys": K["keys"], "routes": K["routes"], "under ledgers": under["rows"], "sources": len(L["sources"])}
home = os.path.basename(os.path.expanduser("~")).encode()
path = re.compile(rb"(?i)[a-z]:[/\\]+users[/\\]|/c/users/|[/\\-]" + re.escape(home) + rb"[/\\-]")
for root in (A["--run"], A["--lists"], A["--counts"]):
    for dp, _, fs in os.walk(root):
        for f in fs:
            b = open(P(dp, f), "rb").read()
            b = gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b
            must(not path.search(b), "a path of this machine", f)
out = {"what": "relay v236 read a second way", "wrong": len(bad), "wrong_by_kind": Counter(b[0] for b in bad), "first": [b for w in dict.fromkeys(b[0] for b in bad) for b in [y for y in bad if y[0] == w][:4]], **say, "counted": c}
s = json.dumps(out, ensure_ascii=False, indent=1)
open(A["--out"], "w", encoding="utf8", newline="\n").write(s + "\n")
sys.stdout.buffer.write(s[:9000].encode("utf8"))
sys.exit(1 if bad else 0)
