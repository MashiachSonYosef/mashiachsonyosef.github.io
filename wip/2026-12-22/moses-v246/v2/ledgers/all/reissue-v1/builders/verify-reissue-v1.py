#!/usr/bin/env python3
"""A second road over the reissue of the rows, sharing no code with its builder.
1. it walks from the base to the new store by the row ledger alone, and by round 28 alone;
2. it reads every landed or changed text again in its own source;
3. it asks of every source whether all it says is under its key: a row of its own, or `also` on a row with the same words.
Usage: python -I verify-reissue-v1.py --base <store 376ef288c0d3> --run <run> --src <source cache> --legends <folder of the stages> --out <file>"""
import sys, os, re, json, gzip, glob, hashlib, csv, unicodedata, html
from collections import Counter, defaultdict
from html.parser import HTMLParser

A = dict(zip(sys.argv[1::2], sys.argv[2::2]))
P = os.path.join
csv.field_size_limit(1 << 30)
sha = lambda s: hashlib.sha256(s.encode("utf8") if isinstance(s, str) else s).hexdigest()
h16 = lambda s: sha(s)[:16]
raw = lambda f: gzip.open(f).read() if f.endswith(".gz") else open(f, "rb").read()
jl = lambda f: [json.loads(l) for l in raw(f).decode("utf8").split("\n") if l.strip()]
LG = lambda v, *f: P(A["--legends"], "stage-" + v, "v2/ledgers/all/legends-v1", *f)
SC = lambda *f: P(A["--src"], *f)
slot = lambda r, i: r[i] if i < len(r) else None
fold = lambda s: " ".join(s.split())
nfd = lambda s: unicodedata.normalize("NFD", s)
nospace = lambda s: re.sub(r"\s+", "", nfd(s))
heb = lambda s: re.sub(r"[^א-ת]", "", nfd(s))
bad, say, c = [], {}, Counter()
TWELVE = {"M3", "M4", "M5", "M7", "M9", "M14", "M17", "M18", "M19", "M33", "M45", "M46", "M97"}


def must(ok, why, x=None):
    if not ok:
        bad.append([why, x])


def store(d):
    h, m = hashlib.sha256(), {}
    for f in sorted(x for x in os.listdir(P(d, "shards")) if x.endswith(".bin")):
        b = open(P(d, "shards", f), "rb").read()
        h.update(b)
        must(b[9] == 3, "a shard with another byte 9", f)
        for k, r in json.loads(gzip.decompress(b)).items():
            must(sha(k)[:2] == f[:2], "a key stands in another shard", k)
            m[k] = r
    return m, h.hexdigest()[:12]


B, vb = store(P(A["--base"], "route-store"))
X, vx = store(P(A["--run"], "route-store"))
say["stores"] = [vb, vx]
say["rows"] = [sum(map(len, B.values())), sum(map(len, X.values()))]
say["keys"] = [len(B), len(X)]
rid = lambda k, r: (k, r[0], r[3], h16(r[1]))

# 1a. by the ledger
led = jl(P(A["--run"], "row-ledger-v1.jsonl.gz"))
gone, came, kept = {}, {}, {}
for o in led:
    c["ledger " + o["what"]] += 1
    k = o["k"]
    if o["what"] in ("folded", "gone"):
        gone[(k, *o["was"])] = o
    elif o["what"] == "landed":
        must(not o.get("was"), "a landed row was something", o)
        came[(k, *o["now"][0])] = o
    else:
        must((o["was"] == o["now"][0]) == (o["what"] == "kept"), "kept and retexted are mixed", o)
        kept[(k, *o["was"])] = o
want, old = set(), {}
for k, rs in B.items():
    for r in rs:
        i = rid(k, r)
        must(i not in old, "a row of the base stands twice", i)
        old[i] = r
        if i not in gone:
            want.add((k, *kept[i]["now"][0]) if i in kept else i)
must(set(gone) <= set(old) and set(kept) <= set(old), "the ledger names a row the base does not have")
must(not want & set(came), "a landed row stood before")
want |= set(came)
new = {rid(k, r): r for k, rs in X.items() for r in rs}
must(len(new) == say["rows"][1], "a row of the new store stands twice")
must(want == set(new), "the ledger does not lead to the new store", len(want ^ set(new)))
for i, o in gone.items():
    must(i[2] in TWELVE, "a row of another source went", i)
    for t in o.get("now") or []:
        must((i[0], *t) in new, "a fold to a row that does not stand", i)
    must((o["what"] == "folded") == bool(o.get("now")), "folded with no home", i)
for i, r in old.items():
    if i in gone:
        continue
    o = kept.get(i)
    if not o:
        must(new.get(i) == r, "a row changed and the ledger does not say it", i)
        c["rows as they were"] += 1
        continue
    n = new.get((i[0], *o["now"][0]))
    if n is None:
        continue
    must(r[3] in TWELVE, "a row of another source changed", i)
    f, g = slot(r, 10) or {}, slot(n, 10) or {}
    must(sorted(q for q in {*f, *g} if f.get(q) != g.get(q)) == sorted(o.get("fields") or []), "the ledger names other fields", [i, o.get("fields")])
    must((o["year"] == [r[4], n[4]]) if o.get("year") else r[4] == n[4], "the ledger gives other years", [i, r[4], n[4], o.get("year")])
    must((o["label"] == [slot(r, 11), slot(n, 11)]) if o.get("label") else slot(r, 11) == slot(n, 11), "the ledger gives other labels", i)
    if r[6] != n[6]:
        c["headwords that moved " + r[3]] += 1
    if [slot(r, j) for j in (7, 8, 9)] != [slot(n, j) for j in (7, 8, 9)]:
        c["slots 7 to 9 that moved " + r[3]] += 1
    if r[2] != n[2]:
        c["definitions that moved " + r[3]] += 1
        must(o["what"] == "retexted", "the definition moved and the row is called kept", i)
for k, rs in X.items():
    q = [r[0] for r in rs]
    must(q == sorted(q), "ranks out of order", k)
    for r in rs:
        must(len(r) >= 7 and (len(r) == 7 or r[-1] is not None), "a short row, or one that ends in an empty slot", [k, r[0]])
        f = slot(r, 10)
        if f is not None and r[3] in TWELVE:
            must(f and list(f) == sorted(f), "facts out of order or empty", [k, r[0], f])
            for q in f:
                if f[q] in (None, [], {}, ""):
                    c["an empty fact, " + q] += 1

# 1b. by round 28, and the ranks that are left
rnd = json.loads(raw(P(A["--run"], "row-strikes-round-28-v1.json.gz")))["round"]
must(rnd["store_version"] == {"was": vb, "now": vx}, "round 28 names other stores", rnd["store_version"])
walk = set(old)
for t in rnd["rows"]:
    i = (t["key"], t["rank"], t["m"], h16(t["route"]))
    if t["action"] == "land":
        walk.add(i)
        must(new.get(i) == t["row"], "round 28 lands another row", i)
    else:
        must(i in walk and old.get(i) == t["row"], "round 28 takes a row that is not there", i)
        walk.discard(i)
        if "to_text" in t:
            walk.add((*i[:3], h16(t["to_text"])))
must(walk == set(new), "round 28 does not lead to the new store", len(walk ^ set(new)))
typed = lambda f: {k: {int(x[0]) for x in v} for k, v in json.loads(raw(f))["keys"].items()}
S0, S1 = typed(P(A["--base"], "route-store/struck-ranks-v1.json.gz")), typed(P(A["--run"], "route-store/struck-ranks-v1.json.gz"))
for k in set(S0) | set(S1) | set(B):
    now = {r[0] for r in X.get(k, [])}
    left = {r[0] for r in B.get(k, [])} - now
    must(S1.get(k, set()) == S0.get(k, set()) | left, "the ranks left empty are not those typed", [k, sorted(S1.get(k, set()) ^ (S0.get(k, set()) | left))[:5]])
    c["ranks left"] += len(left)
top = {k: max([r[0] for r in rs] + list(S0.get(k, []))) for k, rs in B.items()}
for (k, rank, m, _) in came:
    if rank <= top.get(k, 0):
        c["landed at a rank a row of the twelve had"] += 1
        must(any(r[0] == rank and r[3] in TWELVE for r in B.get(k, [])), "a landed row has a rank that was another's", [k, rank, m])

# 2. and 3. the sources
at = defaultdict(list)
for k, rs in X.items():
    for r in rs:
        at[k, r[3]].append(r)
mine_at = lambda k, m: at.get((k, m), [])
also = defaultdict(dict)  # (key, source) -> text -> what `also` gives
for k, rs in X.items():
    for r in rs:
        for m, v in (slot(r, 10) or {}).get("also", []):
            must(m in ("M3", "M4", "M19") and m != r[3], "also names another source", [k, r[0]])
            must(r[1] not in also[k, m], "one source is also on two rows of the same words", [k, r[1]])
            also[k, m][r[1]] = v
            must(not any(q[1] == r[1] for q in mine_at(k, m)), "also, and a row of its own", [k, m, r[1]])
also_at = lambda k, m: also.get((k, m), {})
changed = {(o["k"], *o["now"][0]) for o in led if o["what"] in ("landed", "retexted")}
for i in changed:
    c["texts read again " + i[2]] += 1
order = lambda d: sorted(([a, b] for a, b in d.items()), key=lambda x: (-x[1], x[0]))
same = lambda a, b: sorted(map(json.dumps, a)) == sorted(map(json.dumps, b))

# MACULA
L = open(SC("macula-hebrew-2026-07-15/macula-hebrew.tsv"), encoding="utf8", newline="").read().split("\n")
H = L[0].rstrip("\r").split("\t")
e_, t_ = H.index("english"), H.index("text")
MT = defaultdict(set)
for l in L[1:]:
    q = l.rstrip("\r").split("\t")
    if len(q) > max(e_, t_) and fold(q[e_]):
        MT[heb(q[t_])].add(fold(q[e_]))
for k, ts in MT.items():
    if k not in X:
        c["MACULA words with no key"] += 1
        say.setdefault("MACULA words with no key", []).append([k, sorted(ts)])
        continue
    mine = {r[1] for r in mine_at(k, "M3")}
    for t in ts:
        c["MACULA renderings"] += 1
        must(t in mine or t in also_at(k, "M3"), "a rendering of MACULA's is not under its key", [k, t])
for (k, m), rs in at.items():
    if m == "M3":
        for r in rs:
            if r[1] not in MT.get(k, ()):
                c["M3 rows that are no rendering of the file"] += 1
                must(rid(k, r) not in changed, "a landed M3 row MACULA does not have", [k, r[1]])
            must(r[4] == "2022" and (slot(r, 10) or {}).get("senses"), "an M3 row without its year or senses", [k, r[0]])
for o in jl(LG("v243", "macula/macula-not-served-v1.jsonl")):
    for t, v, *_ in o["not_served"]:
        got = next((r[10]["senses"] for r in mine_at(o["k"], "M3") if r[1] == t), None) or also_at(o["k"], "M3").get(t)
        must(got == v, "the senses of a rendering are another's", [o["k"], t, v, got])
base3 = {(o["k"], r[0], r[1]): r[2] for o in jl(LG("v243", "macula/macula-rows-v1.jsonl.gz")) for r in o["rows"]}
for i, r in old.items():
    if i[2] == "M3" and i not in gone:
        must(new[i][10]["senses"] == base3[i[0], i[1], i[3]], "the senses of an M3 row are not v243's", i)

# STEP, counted here again over the whole file: every run of a word's parts
runs, words, nums = defaultdict(Counter), Counter(), defaultdict(set)
BS = chr(92)
part = lambda s: [p.split(BS)[0] for p in s.split("/")]
for f in glob.glob(P(SC("stepbible-data-5de0a47f-2026-11-27"), "Translators Amalgamated OT+NT", "TAHOT*.txt")):
    for l in open(f, encoding="utf8", newline="").read().split("\n"):
        q = l.rstrip("\r").split("\t")
        if len(q) < 5 or not re.match(r"[1-9A-Z][A-Za-z0-9]{2}\.\d+\.\d+", q[0]) or "#" not in q[0]:
            continue
        hp, ep, tp = [heb(p) for p in part(q[1])], q[3].split("/"), [p.strip() for p in part(q[4])]
        if "".join(hp) and fold(q[3]):
            words["".join(hp), fold(q[3])] += 1
        if not len(hp) == len(ep) == len(tp):
            c["STEP lines of uneven parts"] += 1
            continue
        for a in range(len(hp)):
            for z in range(a + 1, len(hp) + 1):
                k = "".join(hp[a:z])
                if k not in X:
                    continue
                t = fold("/".join(ep[a:z]))
                tags = [x for x in tp[a:z] if x[:1] == "{"] or tp[a:z]
                runs[k, t]["/".join(re.sub(r"[{}]", "", x).strip() for x in tags)] += 1
                nums[k, t] |= {"H%d" % int(n) for x in tp[a:z] for n in re.findall(r"H(\d+)", x)}
must(sum(words.values()) > 300000, "STEP was not read", sum(words.values()))
for (k, t), n in words.items():
    c["STEP whole words"] += n
    if t not in {fold(r[1]) for r in mine_at(k, "M4")} and t not in also_at(k, "M4"):
        c["STEP whole words not under a key, " + ("no key" if k not in X else "a key")] += n
        if k in X and len(say.setdefault("STEP words not under their key, the first", [])) < 12:
            say["STEP words not under their key, the first"].append([k, t, n])
        elif k not in X:
            say.setdefault("STEP words with no key", []).append([k, t, n])
rows4 = {(o["k"], r[0], r[1]): r for o in jl(LG("v241", "step/tahot-rows-v1.jsonl.gz")) for r in o["rows"]}
for (k, m), rs in list(at.items()):
    if m != "M4":
        continue
    for r in rs:
        F, i = slot(r, 10) or {}, rid(k, r)
        got = F.get("senses", [])
        if i in came:
            must(same(got, order(runs[k, r[1]])), "the senses of a landed STEP row are not the file's", [k, r[1], got, order(runs[k, r[1]])])
            must(set(F.get("n", [])) == nums[k, r[1]], "the numbers of a landed STEP row are not the file's", [k, r[1], F.get("n"), sorted(nums[k, r[1]])])
        else:
            must(got == rows4[k, r[0], i[3]][3], "the senses of an M4 row are not v241's", i)
        must(r[4] == "S_NO_SOURCE_YEAR", "a STEP row with a year", i)
        s = "/ ".join(x for x in (fold(re.sub(r"<[^<>]*>", " ", re.sub(r"(?<=[A-Za-z])<[^<>]*>", "", p))) for p in r[1].split("/")) if x)
        if "<" in r[1] and not s:
            must(F.get("nothing_shown") == 1, "nothing is shown, and it is not said", i)
        elif re.search(r"<[^<>]*>", r[1]):
            must(F.get("shown", r[1]) == s, "the text shown is another", [i, F.get("shown"), s])
            c["STEP rows with brackets"] += 1
        else:
            must("shown" not in F, "shown on a row with no bracket", i)
        if "repeats" in F:
            must(any(q[0] == F["repeats"][0] and F["shown"] in (q[1], (slot(q, 10) or {}).get("shown")) for q in mine_at(k, "M4")), "repeats leads to no such row", i)
for (k, m), d in also.items():
    if m == "M4":
        for t, v in d.items():
            must(same(v, order(runs[k, t])), "the senses of STEP on another's row are not the file's", [k, t, v, order(runs[k, t])])

# the lexicon of STEP
for l in open(glob.glob(P(SC("stepbible-data-5de0a47f-2026-11-27"), "Lexicons", "TBESH*"))[0], encoding="utf8", newline="").read().split("\n"):
    if not re.match(r"H\d+[A-Za-z]?\t", l):
        continue
    q = l.rstrip("\r").split("\t")
    d, g = re.match(r"(H\d+[A-Za-z]?) =", q[1])[1], fold(q[6])
    for k in {heb(x) for x in q[3].split(",")} - {""}:
        if not g or k not in X:
            c["lexicon glosses with no key or no words"] += 1
            continue
        c["lexicon glosses"] += 1
        got = next((r[10]["senses"] for r in mine_at(k, "M19") if fold(r[1]) == g), None) or also_at(k, "M19").get(g) or []
        must(d in got, "a gloss of the lexicon is not under its key", [k, d, g, got])

# Strong, as Hebrew Wikisource typed it
wiki, whole = {}, {}
for i in range(9):
    p = re.split(r"(?m)^==\s*(\d+)\s*==\s*$", open(SC("wikisource-strongs-2026-07-12", "SRCEXP-0037-H%d-strongs.wikitext.txt" % i), encoding="utf8").read())
    for n, b in zip(p[1::2], p[2::2]):
        whole["H" + n] = b
        t = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", b).replace("'''", "").replace("''", "")
        wiki["H" + n] = nospace(html.unescape(html.unescape(t)))
seen14 = set()
for (k, m), rs in at.items():
    if m != "M14":
        continue
    for r in rs:
        N = (slot(r, 10) or {}).get("n", [])
        seen14 |= set(N)
        if rid(k, r) in changed:
            for n in N:
                must(nospace(r[1]) in wiki[n], "a text of Strong's is not in his entry", [n, r[1][:80]])
            must(any(nospace(r[2]) in wiki[n] for n in N), "a definition of Strong's is in none of his entries", [N, r[2][:80]])
nokey = defaultdict(set)
for o in jl(P(A["--run"], "no-key-in-the-store-v1.jsonl")):
    nokey[o["m"]].add(o["id"])
    if heb(o["word"]) in X:
        c["set aside, and its word is a key now " + o["m"]] += 1
        say.setdefault("set aside, and its word is a key now", []).append([o["m"], o["id"], o["word"]])
say["Strong entries with no row"] = sorted(set(whole) - seen14 - nokey["M14"], key=lambda n: int(n[1:]))[:40]
c["Strong entries with no row"] = len(set(whole) - seen14 - nokey["M14"])
must(not nokey["M14"] & seen14, "an entry of Strong's both landed and set aside", sorted(nokey["M14"] & seen14)[:5])


# BDB, the unabridged file, by a parser of our own
class Text(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True)
        s.o, s.off = [], 0

    def handle_starttag(s, t, a):
        if t == "h1" or (t == "div" and (s.off or dict(a).get("class") == "navigation")):
            s.off += 1

    def handle_endtag(s, t):
        if t in ("h1", "div") and s.off:
            s.off -= 1

    def handle_data(s, d):
        if not s.off:
            s.o.append(d)


M46 = {}
for row in csv.reader(open(SC("unabridged-bdb-2026-07-14/unabridged-BDB-Hebrew-lexicon.csv"), encoding="utf8", newline=""), delimiter="\t"):
    if row:
        M46.setdefault(row[0], row)
opened = {(o["k"], o["rank"], o["m"], o["sha"]): o for o in jl(P(A["--run"], "bdb-openings-v1.1.jsonl"))}
must(set(i for i in opened) <= set(new), "an opening line on a row that does not stand", len(set(opened) - set(new)))
ent46 = set()
for i in came:
    if i[2] != "M46":
        continue
    o = opened.get(i)
    if not o:
        must(False, "a landed entry of BDB's with no opening line", i)
        continue
    p = Text()
    p.feed(next(x for x in M46[o["entry"]] if "<" in x))
    p.close()
    letters, a = nospace("".join(p.o)), nospace(o.get("opening") or "")
    must(letters == a + nospace(new[i][1]), "a text of BDB's is not the entry, letter for letter", [i[:3], o["entry"], letters[:60], a[:30], new[i][1][:60]])
    n = {x for x in re.findall(r"H\d+", M46[o["entry"]][1] or "")} - {"H0"}
    must(set((slot(new[i], 10) or {}).get("n", [])) == n, "the numbers are not the entry's", [i[:3], slot(new[i], 10), sorted(n)])
    ent46.add(o["entry"])
picked = {x[0] for o in jl(LG("v245", "closing/place-units-v1.jsonl.gz")) if o[5] for x in o[5] if x[2] == 0}
must(picked == ent46 | nokey["M46"] and not ent46 & nokey["M46"], "the entries of BDB's that a pick names are not all accounted for", len(picked ^ (ent46 | nokey["M46"])))
say["BDB entries landed, set aside"] = [len(ent46), len(nokey["M46"])]

# UBS
Us = {m["id"]: {"H%d" % int(re.match(r"H([0-9]+)", x)[1]) for x in e["strong"] if x[0] == "H"} for e in jl(LG("v239", "ubs/ubs-meanings-v0.9.2.jsonl.gz")) for m in e["meanings"]}
U = {m["id"]: m for e in jl(LG("v239", "ubs/ubs-meanings-v0.9.2.jsonl.gz")) for m in e["meanings"]}
where = defaultdict(set)
mark = lambda s: nospace(re.sub(r"\{N:[^}]*\}", "", re.sub(r"\{[LAD]:([^<}]*)(?:<[^}]*)?\}", r"\1", html.unescape(s))).replace("\u200e", ""))
for (k, m), rs in at.items():
    if m == "M17":
        c["M17 rows that stay"] += len(rs)
    if m != "M18":
        continue
    for r in rs:
        F = slot(r, 10) or {}
        must(F.get("ubs") and F.get("read_at") and F.get("work") == "UBS" and r[4] == "2023", "a row of UBS's without its marks", [k, r[0], F])
        if rid(k, r) in came:
            must(set(F.get("n", [])) == set().union(*(Us[d] for d, _ in F["ubs"])), "the numbers of a landed UBS row are not its entry's", [k, r[0], F])
        if not F.get("n"):
            c["UBS rows whose entry has no number"] += 1
            must(not any(Us[d] for d, _ in F["ubs"]), "a UBS row with no number, and its entry has one", [k, F])
        if F.get("ubs"):
            must(bool(F.get("name")) == all(U[d].get("part_of_speech") == "name" for d, _ in F["ubs"]), "the name mark of a UBS row is not its meanings'", [k, r[0], F])
        for d, g in F.get("ubs", []):
            u = U[d]
            must(k not in where[d], "a meaning stands on two rows of a key", [k, d])
            where[d].add(k)
            must(g == u["glosses"], "the glosses are not UBS's", [k, d, g, u["glosses"]])
            t = u.get("def") or u["gloss_line"]
            t = re.sub("^[‎ ]*=", "", html.unescape(t))
            if "{S:" in t:
                bits = [mark(x) for x in re.split(r"\{S:\d+\}", t)]
                must(re.fullmatch(".+".join(map(re.escape, bits)), nospace(r[1])), "a definition with a place is another text", [k, d, r[1][:160], t[:160]])
            else:
                must(mark(t) == nospace(r[1]), "a definition is another text", [k, d, r[1][:120], t[:120]])
where = {d: v for d, v in where.items() if v}
must(set(U) == set(where) | nokey["M18"], "a meaning of UBS's is nowhere", [len(set(U) ^ (set(where) | nokey["M18"])), sorted(set(U) ^ (set(where) | nokey["M18"]))[:4]])
say["UBS meanings, on rows, set aside"] = [len(U), len(where), len(nokey["M18"])]
for o in led:
    if o["what"] == "folded" and o["was"][1] == "M17":
        for t in o["now"]:
            must(t[1] == "M18" and "M17" in new[(o["k"], *t)][10]["read_at"], "a row of Hiperbiblia's folds where its reading is not named", [o["k"], o["was"], t])

# unfoldingWord and Davidson
E = {e["n"]: e for e in jl(LG("v240", "uhal/uhal-senses-v1.jsonl.gz"))}
sen = set()
for (k, m), rs in at.items():
    if m == "M7":
        for r in rs:
            F = r[10]
            c["M7 rows"] += 1
            for s in F["sense"]:
                must(any(x["sense"] == s and "; ".join(x["own"]) == r[1] for x in E[F["n"][0]]["senses"]), "a text of unfoldingWord's is not its sense's", [k, r[1], s])
                sen.add((k, F["n"][0], json.dumps(s)))
for k, n in {(k, n) for k, n, _ in sen}:
    for s in E[n]["senses"]:
        if s["own"]:
            must((k, n, json.dumps(s["sense"])) in sen, "a sense of unfoldingWord's is not under the key", [k, n, s["sense"]])
D = json.load(open("davidson-senses-v1.json", encoding="utf8"))
dv = {(a["key"], s["text"]) for a in D for s in (a if a.get("senses") else next(x for x in D if x["key"] == a["as"]))["senses"]}
got = Counter((k, r[1]) for (k, m), rs in at.items() if m == "M97" for r in rs)
must(dv == set(got) and max(got.values()) == 1, "Davidson's rows are not his printed senses", list(dv ^ set(got))[:5])
say["Davidson senses, rows"] = [len(dv), len(got)]
must(all(r[4] == "1855" for (k, m), rs in at.items() if m == "M97" for r in rs), "a row of Davidson's with another year")
for (k, m), rs in at.items():
    if m in ("M33", "M45"):
        for r in rs:
            q = (slot(r, 10) or {}).get("repeats")
            twin = [x for x in X[k] if x is not r and "shown" in (slot(r, 10) or {}) and x[1] == r[10]["shown"]]
            must(bool(q) or not twin, "another row has the words shown, and it is not said", [k, r[0], [x[:2] + [x[3]] for x in twin][:2]])
            if q:
                c["repeats " + m] += 1
                must(any([x[0], x[3]] == q and x[1] == r[10].get("shown", r[1]) for x in X[k]), "repeats leads to no such row", [k, r[0], q])

ix = json.load(open(P(A["--run"], "route-store/index.json"), encoding="utf8"))
must(ix["store_version"] == vx and (ix["counts"]["keys"], ix["counts"]["routes"]) == (say["keys"][1], say["rows"][1]), "the index is of another store", [ix["store_version"], ix["counts"]])
home = os.path.basename(os.path.expanduser("~")).encode()
path = re.compile(rb"(?i)[a-z]:[/\\]+users[/\\]|/c/[u]sers/|[/\\-]" + re.escape(home) + rb"[/\\-]")
for dp, _, fs in os.walk(A["--run"]):
    for f in fs:
        b = open(P(dp, f), "rb").read()
        must(not path.search(gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b), "a path of this machine", f)
first = [b for w in dict.fromkeys(b[0] for b in bad) for b in [y for y in bad if y[0] == w][:3]]
s = json.dumps({"what": "the reissue of the rows read a second way", "wrong": len(bad), "wrong_by_kind": Counter(b[0] for b in bad), "first": first, **say, "counted": c}, ensure_ascii=False, indent=1)
open(A["--out"], "w", encoding="utf8", newline="\n").write(s + "\n")
sys.stdout.buffer.write(s.encode("utf8"))
sys.exit(1 if bad else 0)
