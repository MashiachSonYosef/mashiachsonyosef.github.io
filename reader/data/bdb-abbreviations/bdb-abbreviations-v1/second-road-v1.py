#!/usr/bin/env python3
"""A second road over the BDB abbreviations in the rows. It shares no code with build-rows-v1.mjs.
It reads the same list, tables, treatment, store, row entries and csv, works in code points and finds each row at the END of its entry.
Usage: python -I second-road-v1.py <list folder> <store with shards/> <csv> <row entries> <pieces file .jsonl.gz> [--show N]"""
import sys, os, re, json, gzip, hashlib, unicodedata, html
from collections import Counter

LIST, STORE, CSV, LED, PIECES = sys.argv[1:6]
HERE = os.path.dirname(os.path.abspath(__file__))
P = os.path.join
load = lambda f: json.load(open(f, encoding="utf8"))
T, R = load(P(HERE, "tables-v1.json")), load(P(HERE, "treatment-v1.1.json"))
LINES = {o["n"]: o for o in load(P(LIST, "bdb-abbreviations-v1.json"))["lines"]}
KEYS = load(P(LIST, "keys-of-the-unabridged-edition-v1.json"))["keys"]
h16 = lambda s: hashlib.sha256(s.encode("utf8")).hexdigest()[:16]
nfc = lambda s: unicodedata.normalize("NFC", s)
cat = unicodedata.category


def die(why, x=None):
    print("stop:", why, repr(x)[:500])
    sys.exit(2)


L = lambda c: c != "" and cat(c)[0] == "L"
M = lambda c: c != "" and cat(c)[0] == "M"
W = lambda c: c != "" and cat(c)[0] in "LM"
D = lambda c: c != "" and cat(c) == "Nd"
fold = lambda s: "".join(c for c in unicodedata.normalize("NFD", s).lower() if L(c) or D(c) or c == "§")

# ---- the forms
plainline, anyline, special = {}, {}, {}
for n, o in LINES.items():
    if o["kind"] == "sign":
        continue
    for b, r in o.get("forms_read") or o["forms"]:
        if not b:
            continue
        anyline.setdefault(b, []).append(n)
        if r is None:
            plainline.setdefault(b, n)
        elif [r, n] not in special.setdefault(b, []):
            special[b].append([r, n])
for b, n in R["aliases"].items():
    anyline.setdefault(b, []).append(n)
    plainline.setdefault(b, n)
line_of = lambda b: plainline.get(b) or anyline[b][0]
kind = lambda n: LINES[n]["kind"]
name_forms = {b for b, a in anyline.items() if any(kind(n) == "name" for n in a)}
u16 = lambda s: len(s.encode("utf-16-le")) // 2


def pattern(b):
    """the letters of a form; None between two of them is a space that may stand there or not"""
    out = []
    for i, c in enumerate(b):
        nxt = b[i + 1] if i + 1 < len(b) else ""
        if c == " ":
            out.append(None)
            continue
        out.append(c)
        if (cat(c) == "Nd" or c == ".") and L(nxt):
            out.append(None)
    return out


bylead = {}
for b in anyline:
    bylead.setdefault(b[0], []).append((b, pattern(b)))
for a in bylead.values():
    a.sort(key=lambda x: (-u16(x[0]), x[0]))


def fits(t, i, end, pat):
    for p in pat:
        if p is None:
            if i < end and t[i] == " ":
                i += 1
        elif i < end and t[i] == p:
            i += 1
        else:
            return -1
    return i


def raised(t, i, end, bases, samecase):
    best = None
    for b in bases:
        for r, n in special.get(b, []):
            want = fold(r)
            if not want:
                continue
            j, rest, first = i, want, ""
            while j < end and rest:
                f = fold(t[j])
                if f and not first:
                    first = t[j]
                if not rest.startswith(f):
                    break
                rest = rest[len(f):]
                j += 1
            if rest:
                continue
            if r.endswith(".") and j < end and t[j] == ".":
                j += 1
            nxt = t[j] if j < end else ""
            if want != "§":
                if D(want[-1]) and D(nxt):
                    continue
                if not (want.isascii() and want.isdigit()) and W(nxt) and not (r.endswith(".") and u16(want) >= 3):
                    continue
            if samecase and first != r[0]:
                continue
            if best is None or u16(want) > best[0]:
                best = (u16(want), n, j)
    return best


SHUT = set("`‰‡ʾʿ’'")
AFTER = set("`‰‡ʾʿ")
NUMBERED = {"f", "ff", "t.", "f."}


def scan(t, a, end, road):
    out, i = [], a
    ch = lambda j: t[j] if a <= j < end else ""
    while i < end:
        c, p = t[i], ch(i - 1)
        ok = c in bylead and not (W(p) or p in SHUT and p)
        if ok and p == "-":
            j = i - 1
            while W(ch(j - 1)):
                j -= 1
            ok = t[j:i - 1] in name_forms
        if not ok:
            i += 1
            continue
        got = None
        for b, pat in bylead[c]:
            if D(p) and b not in NUMBERED:
                continue
            z = fits(t, i, end, pat)
            if z < 0:
                continue
            q = ch(z)
            if M(q):
                continue
            if not b.endswith("."):
                if L(q) or q and q in AFTER:
                    continue
                if q and q in "’'" and L(ch(z + 1)) and not (ch(z + 1) == "s" and not L(ch(z + 2))):
                    continue
            if q == "-" and W(ch(z + 1)):
                j = z + 1
                while W(ch(j)):
                    j += 1
                if t[z + 1:j] not in name_forms:
                    continue
            got = dict(a=i, z=z, b=b, road=road, letters=False, done=False)
            break
        if got is None and not D(p):
            z = i
            while z < end and z - i < 3 and t[z] in "JEPDHR":
                z += 1
            while z - i >= 2 and W(ch(z)):
                z -= 1
            if z - i >= 2:
                got = dict(a=i, z=z, b=t[i:z], road=road, letters=True, done=False)
        if got:
            out.append(got)
            i = got["z"]
        else:
            i += 1
    return out


# ---- the words beside a form
STEM = re.compile(r"(?:Qal|Niph[`'’]?(?:al)?|Pi[`'’]?(?:el)?|Pu[`'’]?(?:al)?|Hiph[`'’]?(?:il)?|Hoph[`'’]?(?:al)?|Hithp?[`'’]?(?:a[`'’]?el)?|Po[`'’]?(?:lel|lal|el|al)?|Pt|act|pass|[Pp]articiple|reflexive|reflex|refl)\.?,? (?:and |or |& )?$")
ORDINAL = re.compile(r"(?:^|[ (])(?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|half|one|two|three|a|in|A)[ -]$")
VERSE = re.compile("^ ?(?:(?:" + "|".join(T["books_of_the_edition"]) + ") ?)?[0-9]")
num = lambda s: re.match(r" ?[0-9]", s) is not None
WORDS = ("both", "all", "chiefly", "only", "and", "so", "or")
GAPS = {"", " ", ", ", " & ", "-", "; "}


def only_sources(s):
    """nothing but letters of the sources and small words between them"""
    i = 0
    if not s:
        return False
    while i < len(s):
        w = next((w for w in WORDS if s.startswith(w, i) and not L(s[i + len(w):i + len(w) + 1])), None)
        if w:
            i += len(w)
        elif s[i] in " &,;+?":
            i += 1
        elif s[i] in "JEPDHR" and not (i + 1 < len(s) and cat(s[i + 1]) == "Ll"):
            i += 1
        else:
            return False
    return True


LEAD = re.compile(r"(?:(?:both|all|chiefly|only|so) )?")
opens_with_sources = lambda s: re.match(LEAD.pattern + r"[JEPDHR]+(?: [JEPDHR]+)*[;,]", s) is not None
so_far_sources = lambda s: re.fullmatch(LEAD.pattern + r"[JEPDHR ]*", s) is not None


def bracket(t, i):
    depth, a = 0, None
    for j in range(i - 1, -1, -1):
        if t[j] in ")]":
            depth += 1
        elif t[j] in "([":
            if depth == 0:
                a = j + 1
                break
            depth -= 1
    if a is None:
        return None
    depth = 0
    for j in range(i, len(t)):
        if t[j] in "([":
            depth += 1
        elif t[j] in ")]":
            if depth == 0:
                return a, t[a:j]
            depth -= 1
    return a, t[a:]


# ---- the unabridged edition: every record as one run of letters, each with its mark and whether it is raised
BLOCK = re.compile(r"</?(?:p|div|hr|br|table|tr|td|ul|li)\b[^>]*>")
TAG = re.compile(r"(<[^>]*>)")
REF = re.compile(r"&(#x[0-9A-Fa-f]+|#[0-9]+|[A-Za-z]+);")
NAMED = dict(amp="&", lt="<", gt=">", quot='"', apos="'", nbsp=" ", emsp=" ", ensp=" ", thinsp=" ")


def unref(s):
    def one(m):
        x = m.group(1)
        if x[0] == "#":
            return chr(int(x[2:], 16) if x[1] in "xX" else int(x[1:]))
        return NAMED.get(x, m.group(0))
    return REF.sub(one, s)


def record(s):
    s = BLOCK.sub(" ", s)
    s = re.sub(r"<sup>(?=[^<]*<ref\b)", " <sup>", s)
    text, marks, sups, stack, sup, gap = [], [], [], [], None, True
    for x in TAG.split(s):
        if x.startswith("<") and x.endswith(">"):
            if x.startswith("<lookup"):
                m = re.search(r"bdbabb\('([^']*)'\)", x)
                stack.append([unref(m.group(1)), len(text)] if m else None)
            elif x.startswith("</lookup"):
                m = stack.pop() if stack else None
                if m:
                    marks.append((m[0], m[1], len(text)))
            elif x == "<sup>":
                sup = len(text)
            elif x == "</sup>" and sup is not None:
                sups.append((sup, len(text)))
                sup = None
            continue
        for c in unref(x):
            if c.isspace() or c == "﻿":
                if not gap:
                    text.append(" ")
                gap = True
            else:
                text.append(c)
                gap = False
    return "".join(text), marks, sups


records = {}
for l in open(CSV, encoding="utf8", newline="").read().replace("\r\n", "\n").split("\n"):
    c = nfc(l).split("\t")
    if re.fullmatch(r"BDB[0-9]+", c[0]):
        s = "\t".join(c[2:])
        i = s.index("</h1>")
        i = s.index("</div>", s.index('<div class="navigation">', i)) + 6
        records[c[0]] = s[i:]
entries = {}
for l in open(LED, encoding="utf8"):
    if l.strip():
        o = json.loads(l)
        for r in o["rows"]:
            entries[(o["k"], r[0], r[1], r[2])] = r[4]
walked = {}


def place(t, ids):
    for e in ids:
        e = e[0] if isinstance(e, list) else e
        if not e.startswith("BDB") or e not in records:
            continue
        if e not in walked:
            walked[e] = record(records[e])
        whole, marks, sups = walked[e]
        w = whole.rstrip(" ")
        if w.endswith(t):
            o = len(w) - len(t)
            if o and w[o - 1] != " " and w[o - 1] not in "])>׃:,.;" and not W(w[o - 1]) and not D(w[o - 1]):
                continue
            mk = [(k, a - o, b - o) for k, a, b in marks if a >= o]
            sp = [(a - o, min(b - o, len(t))) for a, b in sups if a >= o]
            return mk, [s for s in sp if s[1] > s[0]]
    return None


SIGNS = T["signs_of_the_edition"]


def read(k, rank, m, t):
    X, own_sup, taken, pieces, doubts = R[m], [], [], [], []
    marks = []
    if m == "M46":
        got = place(t, entries.get((k, rank, m, h16(t)), []))
        if got is None:
            die("a row does not meet its entry", (k, rank))
        marks, own_sup = got
        clean = []
        for key, a, b in marks:
            b = min(b, len(t))
            s = t[a:b]
            a, b = a + len(s) - len(s.lstrip(" ")), b - (len(s) - len(s.rstrip(" ")))
            if b > a:
                clean.append((key, a, b))
        marks = sorted(clean, key=lambda x: (x[1], -x[2]))
    holding = lambda i: any(a <= i < b for a, b in own_sup)
    free = lambda i: not any(a <= i < b for a, b in taken)

    def tail(sign, i):
        for q, n in T["raised_of_the_signs"].get(sign, []):
            j = i
            if t[j:j + 1] == ":":
                j += 1
            if t[j:j + 1] == " ":
                j += 1
            if (len(q) > 1 or j == i) and t.startswith(q, j) and not W(t[j + len(q):j + len(q) + 1]):
                return n, j + len(q)
        return None

    for key, a, b in marks:
        s = None if holding(a) else next((x for x in own_sup if a < x[0] <= b), None)
        z = s[0] if s and s[0] < b else b
        while z > a and t[z - 1] == " ":
            z -= 1
        shown, line = t[a:z], KEYS[key]["line"]
        end = z
        sign = next((x for x in SIGNS if shown.startswith(x)), None)
        if sign:
            line = SIGNS[sign][1]
            q = tail(sign, a + len(sign))
            if q:
                line, end = q
        else:
            f = next((x for x in (shown, re.sub(r"\.$", "", shown), shown + ".", re.sub(r"[’']s$", "", shown)) if x in anyline), None)
            under = next((x[2] for x in T["displayed_under_key"] if x[0] == shown and x[1] == key), None)
            hand = under if under is not None else T["displayed"].get(shown)
            keyline = line
            if hand is not None:
                line = hand
            elif not isinstance(keyline, list) and f and keyline not in anyline[f]:
                line = line_of(f)
            bases = [f, key] + ([b2 for b2, a2 in anyline.items() if hand in a2] if hand is not None else [])
            q = raised(t, s[0], s[1], [x for x in dict.fromkeys(bases) if x in special], False) if s else None
            if q:
                line, end = q[1], q[2]
        taken.append((a, max(z, end)))
        if isinstance(line, list):
            doubts.append((a, end, line))
        elif line is not None:
            pieces.append((a, end, line, "mark"))
    if m == "M46":
        for x in SIGNS:
            i = t.find(x)
            while i > -1:
                if free(i):
                    n, end = tail(x, i + len(x)) or (SIGNS[x][1], i + len(x))
                    taken.append((i, end))
                    if n is not None:
                        pieces.append((i, end, n, "raised" if holding(i) else "read"))
                i = t.find(x, i + 1)
    edges = sorted({0, len(t)} | {x for s in own_sup for x in s} | {x for s in taken for x in s})
    C = []
    for a, b in zip(edges, edges[1:]):
        if free(a):
            C += scan(t, a, b, "raised" if holding(a) else "read")

    def reach(z):
        return next((b for a, b in own_sup if a <= z <= b), z)

    def beside(c, spans):
        for a, z in spans:
            if a >= c["z"]:
                x, y = c["z"], a
            elif z <= c["a"]:
                x, y = z, c["a"]
            else:
                continue
            if t[x:y] in GAPS or (reach(x) <= y and t[reach(x):y] in GAPS):
                return True
        return False

    def drop(a, z):
        for c in C:
            if a <= c["a"] < z:
                c["done"] = True
        pieces[:] = [p for p in pieces if not a <= p[0] < z]
        doubts[:] = [p for p in doubts if not a <= p[0] < z]

    def accept(c, line):
        c["done"] = True
        end, q = c["z"], None
        if m == "M46" and c["road"] == "read":
            s = next((s for s in own_sup if s[0] == end), None)
            q = raised(t, s[0], s[1], [c["b"]], False) if s else None
        elif m == "M5" and t[end:end + 1] == " ":
            q = raised(t, end + 1, len(t), [c["b"]], True)
            j = end + 1
            while j < len(t) and W(t[j]):
                j += 1
            w = t[end + 1:j]
            own = R["raised_that_are_names"].get(w)
            sp = next((n for r, n in special.get(c["b"], []) if fold(r) == fold(w)), None) if own else None
            if sp and (q is None or q[2] <= j):
                q = None
                drop(end + 1, j)
                doubts.append((end + 1, j, [own, sp]))
        if q:
            drop(end, q[2])
            line, end = q[1], q[2]
        pieces.append((c["a"], end, line, c["road"]))

    named = lambda what: [(a, z) for a, z, n, _ in pieces if kind(n) == what]

    def sigla(c):
        if t[c["z"]:c["z"] + 1] == ".":
            return False
        b = bracket(t, c["a"])
        if b and (only_sources(b[1]) or opens_with_sources(b[1]) and so_far_sources(t[b[0]:c["a"]])):
            return True
        if any(beside(c, [(o["a"], o["z"])]) for o in C if o is not c and (o["letters"] or o["b"] in tuple("JEPDHR")) and t[o["z"]:o["z"] + 1] != "."):
            return True
        return re.search(r"(?:^|[ (])in $", t[max(0, c["a"] - 40):c["a"]]) is not None

    for c in C:
        if len(c["b"]) in (2, 3) and set(c["b"]) <= set("JEPDHR"):
            b = bracket(t, c["a"])
            if b and only_sources(b[1]):
                c["letters"] = True
    again = True
    while again:
        again = False
        for c in C:
            if c["done"]:
                continue
            b, left, right = c["b"], t[max(0, c["a"] - 40):c["a"]], t[c["z"]:c["z"] + 12]
            if c["letters"]:
                c["done"], again = True, True
                if sigla(c):
                    pieces.extend((c["a"] + i, c["a"] + i + 1, line_of(x), c["road"]) for i, x in enumerate(b))
                continue
            w = None
            if c["road"] == "raised":
                w = X["raised_road"]["forms"].get(b)
            if w is None:
                w = X["forms"].get(b)
            if w is None:
                w = X["book"] if kind(line_of(b)) == "book" else "yes"
            if isinstance(w, dict):
                w = next((x["then"] for x in w["but"] if re.search(x.get("left", ""), left) and re.search(x.get("right", ""), right)), w["else"])
            hand = next((x[2] for x in T["doubts_at"] if x[0] == b and k in x[1]), None)
            if hand and len(hand) > 1:
                w = hand
            if w in ("near", "book"):
                if w == "book" and num(right) or beside(c, named("name" if w == "near" else "book")):
                    accept(c, line_of(b))
                    again = True
                continue
            again = True
            if isinstance(w, list):
                if len(w) > 1:
                    c["done"] = True
                    doubts.append((c["a"], c["z"], w))
                else:
                    accept(c, w[0])
                continue
            line = line_of(b)
            verdict = {
                "yes": lambda: line,
                "no": lambda: None,
                "digit_after": lambda: line if num(right) else None,
                "digit_before": lambda: line if re.search(r"[0-9] ?$", left) and not (b == "f" and left.endswith(" ") and re.match(r" [a-z]", right) and not (L(right[2:3]) or right[2:3] == ".")) else None,
                "range_after": lambda: line if re.match(r" ?[0-9]+:[0-9]", right) else None,
                "stem_before": lambda: line if STEM.search(left) else None,
                "septuagint_before": lambda: line if re.search(r"(?:𝔊|ᵐ5)(?: ?[AB])? ?$", left) else None,
                "not_ordinal_before": lambda: None if ORDINAL.search(left) else line,
                "not_note": lambda: None if re.search(r"[0-9§] ?$", left) else line,
                "not_locus": lambda: None if re.search(r"1\. ?$", left) else line,
                "verse_or_see": lambda: [813, 814] if VERSE.match(right) else 814,
                "gender_or_following": lambda: 259 if re.search(r"[0-9] ?$", left) else 258,
                "with_point": lambda: line if right[:1] == "." else None,
                "not_deuteronomy": lambda: [169, 212] if re.match(r" ?[0-9]+:[0-9]", right) else line,
                "sigla": lambda: line if sigla(c) else None,
            }[w]()
            if verdict is None:
                c["done"] = True
            elif isinstance(verdict, list):
                c["done"] = True
                doubts.append((c["a"], c["z"], verdict))
            else:
                accept(c, verdict)
    return pieces, doubts


theirs = {}
for l in gzip.open(PIECES, "rt", encoding="utf8"):
    o = json.loads(l)
    theirs[tuple(o[:4])] = o[4:]
n, bad = Counter(), []
for f in sorted(os.listdir(P(STORE, "shards"))):
    if not f.endswith(".bin"):
        continue
    for k, rows in json.loads(gzip.open(P(STORE, "shards", f)).read()).items():
        for r in rows:
            m, t = r[3], r[1]
            if m not in ("M5", "M46"):
                continue
            n["rows " + m] += 1
            at = [0]
            for c in t:
                at.append(at[-1] + (2 if ord(c) > 0xFFFF else 1))
            ps, ds = read(k, r[0], m, t)
            mine = [sorted([n1, t[a:z], at[a], at[z] - at[a], road] for a, z, n1, road in ps), sorted([t[a:z], at[a], at[z] - at[a], ln] for a, z, ln in ds)]
            i = (k, r[0], m, h16(t))
            other = theirs.pop(i, None)
            if other is None:
                bad.append([i, "no line"])
                continue
            n["pieces"] += len(mine[0])
            n["doubts"] += len(mine[1])
            if mine != [sorted(other[0]), sorted(other[1])]:
                bad.append([i, [x for x in mine[0] if x not in other[0]], [x for x in other[0] if x not in mine[0]], [x for x in mine[1] if x not in other[1]], [x for x in other[1] if x not in mine[1]]])
            else:
                n["rows that agree"] += 1
print(json.dumps({**n, "lines without a row": len(theirs), "rows that differ": len(bad)}))
if "--show" in sys.argv:
    for b in bad[:int(sys.argv[sys.argv.index("--show") + 1])]:
        print(json.dumps(b, ensure_ascii=False)[:600])
sys.exit(1 if bad or theirs else 0)
