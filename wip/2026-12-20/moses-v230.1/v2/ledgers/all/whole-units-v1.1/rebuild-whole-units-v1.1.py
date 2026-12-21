#!/usr/bin/env python3
# whole-units-rule-v1: every dictionary served by its own units, never smaller.
#
# The owner, 19 December 2026: «lets not force a definition to be smaller just
# for aesthetics»; «we want to parse every dictionary exactly by its own rules
# so if strong likes long winded run on sentences let him». RULE.md beside this
# file says, per dictionary, what its own unit is and where that is written.
#
# Road A of the count (the second road is count-by-the-page-v1.mjs). This tool
# reads the served route store and the served dictionary store, both untouched,
# and for every route row decides:
#   whole    the row prints one of its dictionary's own units, whole;
#   smaller  the row prints a piece smaller than its dictionary's own unit,
#            by one of the build's three cutting roads: a catalog route cut out
#            of the dictionary's field (route text a proper part of it), a
#            division the ledger wrote (row[7]), or a part the print slot names
#            (row[8] holding texts);
#   hidden   the print slot names no pill (row[8] == []): nothing prints, so
#            nothing is smaller; counted apart, left as it is.
# and writes the rebuilt store: every smaller row replaced by the unit it was
# cut from, byte for byte as the dictionary has it, labeled with the field it
# came from (slot 11), duplicates of one source at one key folded into the
# first. Deterministic: same inputs, same bytes (gzip mtime 0, sorted keys
# where order is ours, the store's own order where it is the store's).
#
# Usage: python3 -I rebuild-whole-units-v1.py --store reader/data/route-store
#          --dict reader/data/dictionary-store --out <dir>
import argparse, collections, gzip, hashlib, html, io, json, os, re, sys

ap = argparse.ArgumentParser()
ap.add_argument("--store", required=True)
ap.add_argument("--dict", required=True)
ap.add_argument("--out", required=True)
a = ap.parse_args()

RULE_ID = "whole-units-rule-v1-every-dictionary-by-its-own-units-never-smaller"
LABEL_SLOT = 11

idx = json.load(open(os.path.join(a.store, "index.json"), encoding="utf-8"))
MS = idx["m_sources"]
def fam(m):
    s = MS.get(m) or {}
    return s.get("ledger") or s.get("key") or "?"

def sha(b): return hashlib.sha256(b).hexdigest()
def shard_of(k): return hashlib.sha256(k.encode("utf-8")).hexdigest()[:2]

# ---------- the dictionary store's own records (the sources as the lane copied them)
import unicodedata
def letters(k): return "".join(c for c in unicodedata.normalize("NFD", k) if "\u05d0" <= c <= "\u05ea")
NEED = {"M9", "M5", "M46"}
_recs = collections.defaultdict(list)
for _name in sorted(os.listdir(os.path.join(a.dict, "shards"))):
    _body = json.loads(gzip.decompress(open(os.path.join(a.dict, "shards", _name), "rb").read()))
    for _k, _e in _body.items():
        for _r in _e["records"]:
            if _r.get("m") in NEED: _recs[(_k, _r["m"])].append(_r)
    del _body
def records(k, m):
    """the dictionary store's records of source m under the letters of k (LETTERS KEY v1.1)"""
    return _recs.get((letters(k), m), [])

# v230.1 (RULE.md beside this file, amendment 1): an M46 record is also read under its OWN headword, the first
# <bdbheb> or <bdbarc> of its body after the navigation line. The store files some records elsewhere: BDB9638,
# Aramaic לְבוּשׁ, stands under לא, the first <bdbheb> of its line being the next record's cross-reference.
HEAD_RE = re.compile(r"<(bdbheb|bdbarc)>(.*?)</\1>", re.S)
_own_m46 = collections.defaultdict(list)
MISFILED_M46 = []
for (_k, _m), _rs in sorted(_recs.items()):
    if _m != "M46": continue
    for _r in _rs:
        _D = _r.get("D") or ""
        _body = _D.split("</div>", 1)[1] if "</div>" in _D else _D
        _h = HEAD_RE.search(_body)
        _own = letters(html.unescape(re.sub(r"<[^>]*>", "", _h.group(2)))) if _h else ""
        if _own:
            _own_m46[_own].append(_r)
            if _own != _k:
                _b = re.search(r"bdbid\('(BDB[0-9]+)'\)", _D)
                MISFILED_M46.append([_b.group(1) if _b else "?", _k, _own])
def records_m46(k):
    """v230's records under k, then every M46 record whose own headword has k's letters; one record once"""
    out, ids = [], set()
    for r in records(k, "M46") + _own_m46.get(letters(k), []):
        b = re.search(r"bdbid\('(BDB[0-9]+)'\)", r.get("D") or "")
        i = b.group(1) if b else id(r)
        if i in ids: continue
        ids.add(i); out.append(r)
    return out

def strip_tags(t): return re.sub(r"<[^>]*>", "", t)

# ---------- Strong's, the Open Scriptures file (M9): <meaning> and <usage>
def strongs_os_units(k):
    out = {}
    for m in ("M9",):
        for r in records(k, m):
            D = r.get("D") or ""
            mid = re.search(r'<entry id="([^"]+)"', D)
            if not mid: continue
            n = mid.group(1)
            mm = re.search(r"<meaning>(.*?)</meaning>", D, re.S)
            uu = re.search(r"<usage>(.*?)</usage>", D, re.S)
            out[n] = {
                "meaning": html.unescape(strip_tags(mm.group(1))) if mm else None,
                "usage": html.unescape(strip_tags(uu.group(1))) if uu else None,
            }
    return out

# ---------- BDB, the Open Scriptures file (M5): each <def> is a definition
def bdb_os_defs(k):
    out = collections.OrderedDict()
    for r in records(k, "M5"):
        D = r.get("D") or ""
        mid = re.search(r'<entry id="([^"]+)"', D)
        eid = mid.group(1) if mid else None
        for d in re.findall(r"<def>(.*?)</def>", D, re.S):
            t = html.unescape(strip_tags(d))
            out.setdefault(t, eid)
    return out

# ---------- BDB unabridged (M46): its marked stretches, and its numbered points
MARK_RE = re.compile(r"<(highlightword|highlight)>(.*?)</\1>", re.S)
POINT_RE = re.compile(r"<b>\s*([0-9]+|[a-z]|[α-ω])\.\s*</b>")
def text_of(h):
    h = h.replace("\\&emsp;", " ").replace("&emsp;", " ")
    h = re.sub(r"<br\s*/?>", " ", h)
    t = html.unescape(strip_tags(h))
    return re.sub(r"\s+", " ", t).strip()
def bdb_unabridged(k):
    marks, points = [], []
    for r in records_m46(k):
        D = r.get("D") or ""
        bdb = re.search(r"bdbid\('(BDB[0-9]+)'\)", D)
        bid = bdb.group(1) if bdb else "?"
        for _, inner in MARK_RE.findall(D):
            t = text_of(inner)
            if t and t not in marks: marks.append(t)
        body = D.split("</div>", 1)[1] if "</div>" in D else D  # after the navigation line
        cuts = [mm for mm in POINT_RE.finditer(body)]
        head = text_of(body[: cuts[0].start()] if cuts else body)
        if head: points.append((bid, "head", head))
        # a point runs from its marker to the next marker of any level
        for i, mm in enumerate(cuts):
            end = cuts[i + 1].start() if i + 1 < len(cuts) else len(body)
            points.append((bid, mm.group(1), text_of(body[mm.start(): end])))
    return marks, points

# ---------- the SDBH as HiperBiblia gives it (M17): its summary's items
def split_top(t, sep):
    out, depth, cur, i = [], 0, "", 0
    while i < len(t):
        c = t[i]
        if c == "(": depth += 1
        elif c == ")": depth = max(0, depth - 1)
        if depth == 0 and t.startswith(sep, i):
            out.append(cur); cur = ""; i += len(sep); continue
        cur += c; i += 1
    out.append(cur)
    return [x.strip() for x in out if x.strip()]

# ---------- Strong's, the Hebrew Wikisource edition (M14): body, then «:» and the King James list
def m14_split(D):
    depth, last = 0, -1
    for i, c in enumerate(D):
        if c in "([": depth += 1
        elif c in ")]": depth = max(0, depth - 1)
        elif c == ":" and depth == 0 and i + 1 < len(D) and D[i + 1] == " ": last = i
    if last < 0: return [(D, "entry text (no «:» before a King James list)")]
    return [(D[:last], "definition with its derivation (Strong's text before «:»)"),
            (D[last + 2:], "King James usage list (after «:», PLAN OF THE BOOK item 6)")]

# ---------- what a row prints today (the page's readingsWith, without the made spaces)
def facts(r): return r[10] if len(r) > 10 and isinstance(r[10], dict) else {}
def prints(r):
    if facts(r).get("opens"): return []          # a numbered sense's opening words: a note
    t = str(r[1] or "")
    if len(r) > 8 and isinstance(r[8], list): return [str(x) for x in r[8]]
    cuts = r[7] if len(r) > 7 and isinstance(r[7], list) else []
    if not cuts: return [t.strip()] if t.strip() else []
    out, frm = [], 0
    for i in cuts: out.append(t[frm:i]); frm = i + 1
    out.append(t[frm:])
    return [x.strip() for x in out if x.strip()]

GENERIC_FIELD = {  # what the row's own text is, for the sources whose route text is one field whole
    "openscriptures_strongs": None, "wikisource_strongs_explicit_forms": None,
    "openscriptures_bdb_1906": None, "unabridged_bdb_1906": None, "hiperbiblia_sdbh": None,
}
# sources whose definition field is the unit and whose cut rows go back to it
DEF_FIELD_IS_UNIT = {"classical_hebrew_words": "gloss (the record's one gloss field)",
                     "davidson_1855_manual_source_image_reviewed_v1": "definition (as the review wrote it from the printed page)"}
# sources whose definition field holds several of the source's own units, the route being one of them
ITEMS_OF_DEF = {"kethoneth_yoseph_1887_source_image_reviewed": "one expansion of the abbreviation",
                "omw_hebrew_pwn30": "the synset's definition (its examples follow in quotes)",
                "omw_hebrew_oewn2025_permanent_sense_key_bridge": "the synset's definition (its examples follow in quotes)"}

WORDS = lambda t: re.sub(r"[\W_]+", "", str(t))

def classify_and_rebuild(k, r):
    cls, why, units = _classify(k, r)
    if cls == "unplaced":
        divided = len(r) > 7 and isinstance(r[7], list) and len(r[7]) > 0
        part = len(r) > 8 and isinstance(r[8], list) and len(r[8]) > 0 and r[8] != [str(r[1] or "")] and not (len(r[8]) == 1 and WORDS(r[8][0]) == WORDS(r[1]))
        if divided or part:
            return ("smaller", ("divided" if divided else "a part printed") + "; the row's own text is kept whole (" + why + ")", [(str(r[1] or ""), "the row's own text, whole (" + why + ")")])
    return cls, why, units

def _classify(k, r):
    """-> (class, reason, [(new_route, label)])"""
    m, R, D = r[3], str(r[1] or ""), str(r[2] or "")
    f = fam(m)
    p = prints(r)
    divided = len(r) > 7 and isinstance(r[7], list) and len(r[7]) > 0
    part = len(r) > 8 and isinstance(r[8], list) and len(r[8]) > 0 and r[8] != [R]
    hidden = len(r) > 8 and isinstance(r[8], list) and len(r[8]) == 0
    if part and len(r[8]) == 1 and WORDS(r[8][0]) == WORDS(R):
        part = False  # the print drops marks only (a source's markup, a stop), never a word: not smaller
        if not divided:
            return ("whole", "the print slot drops marks only, never a word", [(R, None)])
    if facts(r).get("opens"):
        return ("note", "opens a numbered sense: printed as a note, not a pill", [(R, None)])
    if hidden:
        return ("hidden", "the print slot names no pill", [(R, None)])

    if f == "openscriptures_strongs":
        units = strongs_os_units(k)
        nums = facts(r).get("n") or []
        cand = [units[n] for n in nums if n in units] or list(units.values())
        norm = lambda s: re.sub(r"\s+", "", s)  # the store's own spaces (made where a tag stood) are not the source's: compare without any
        for u in cand:
            us = u["usage"]
            if us is not None and (R == us or D == us or norm(R) == norm(us) or norm(D) == norm(us) or (divided and norm(R) in norm(us))):
                cls = "smaller" if (divided or part or norm(R) != norm(us)) else "whole"
                why = "the King James list divided into renderings" if divided else ("cut" if cls == "smaller" else ("" if R == us else "same words; the store had spaces the source does not"))
                return (cls, why, [(us, "King James usage list (<usage>), not a definition")])
        for u in cand:
            mt = u["meaning"]
            if mt is None: continue
            if R == mt or norm(R) == norm(mt):
                cls = "smaller" if (divided or part) else "whole"
                return (cls, "divided" if cls == "smaller" else ("" if R == mt else "same words; the store had spaces the source does not"), [(mt, "meaning (<meaning>), whole")])
        for u in cand:
            mt = u["meaning"]
            if mt is not None and norm(R) in norm(mt):
                return ("smaller", "a gloss cut out of the meaning sentence", [(mt, "meaning (<meaning>), whole")])
        return ("unplaced", "no Strong's record field holds it", [(R, "unplaced")])

    if f == "wikisource_strongs_explicit_forms":
        parts = m14_split(D) if D else [(R, "entry text")]
        whole = any(R == t for t, _ in parts)
        cls = "whole" if (whole and not divided and not part) else "smaller"
        return (cls, "" if cls == "whole" else "a rendering cut out of the King James list" if R in parts[-1][0] else "cut", parts)

    if f == "openscriptures_bdb_1906":
        defs = bdb_os_defs(k)
        if R in defs:
            cls = "smaller" if (divided or part) else "whole"
            return (cls, "divided" if cls == "smaller" else "", [(R, "definition (<def>)")])
        hold = [d for d in defs if R in d]
        if hold:
            return ("smaller", "cut out of a definition", [(hold[0], "definition (<def>)")])
        return ("unplaced", "no <def> holds it: kept as the store has it", [(R, "unplaced: the entry holds no <def> with these words")])

    if f == "unabridged_bdb_1906":
        marks, points = bdb_unabridged(k)
        bare = {x.rstrip(":;,. "): x for x in marks}
        if R not in marks and R in bare:
            cls = "smaller" if (divided or part) else "whole"
            return (cls, "a marked stretch divided" if cls == "smaller" else "the stretch's own closing mark left off, as the store had it", [(R, "marked gloss (<highlight>/<highlightword>), its closing mark left off")])
        if R in marks:
            cls = "smaller" if (divided or part) else "whole"
            return (cls, "a marked stretch divided" if cls == "smaller" else "", [(R, "marked gloss (<highlight>/<highlightword>)")])
        hm = [x for x in marks if R in x]
        if hm:
            return ("smaller", "part of a marked stretch", [(hm[0], "marked gloss (<highlight>/<highlightword>)")])
        hp = [(b, n, t) for b, n, t in points if R in t]
        if hp:
            b, n, t = hp[0]
            return ("smaller", "a stretch of running text, inside a numbered point", [(t, f"numbered point {n} of {b}" if n != "head" else f"the entry's head, before its first point ({b})")])
        return ("unplaced", "no marked stretch or point holds it", [(R, "unplaced")])

    if f == "hiperbiblia_sdbh":
        items = split_top(D, "; ") if D else [R]
        if R in items:
            cls = "smaller" if (divided or part) else "whole"
            return (cls, "divided" if cls == "smaller" else "", [(R, "gloss (one item of the entry's summary)")])
        hold = [x for x in items if R in x]
        if hold:
            return ("smaller", "cut out of a gloss", [(hold[0], "gloss (one item of the entry's summary)")])
        return ("unplaced", "no summary item holds it", [(R, "unplaced")])

    if f in DEF_FIELD_IS_UNIT and D and R != D and R in D:
        return ("smaller", "cut out of the definition field", [(D, DEF_FIELD_IS_UNIT[f])])
    label = ITEMS_OF_DEF.get(f)
    if divided or part:
        return ("smaller", "divided" if divided else "a part printed", [(R, label)])
    return ("whole", "", [(R, label)])

# ---------- run
rows_out = []
counts = collections.defaultdict(collections.Counter)
examples = collections.defaultdict(list)
new_shards = {}
read_shard_names = sorted(os.listdir(os.path.join(a.store, "shards")))
for name in read_shard_names:
    body = json.loads(gzip.decompress(open(os.path.join(a.store, "shards", name), "rb").read()))
    nb = {}
    for k in body:  # the store's own key order
        out, seen = [], {}
        WS = lambda t: re.sub(r"\s+", "", t)
        served_bytes = {}
        for r0 in body[k]:
            served_bytes.setdefault((r0[3], WS(str(r0[1] or ""))), r0)
        for r in body[k]:
            m = r[3]; f = fam(m)
            cls, why, units = classify_and_rebuild(k, r)
            pr = prints(r)
            c = counts[f]; c["rows"] += 1; c[cls] += 1; c["pills_" + cls] += len(pr)
            if cls == "smaller" and len(examples[f]) < 400:
                examples[f].append({"key": k, "m": m, "prints": pr, "unit": [u for u, _ in units], "why": why})
            changed = [u for u, _ in units] != [str(r[1] or "")] or (cls == "smaller")
            rows_out.append([k, m, r[0], cls, why, pr, [[u, l] for u, l in units]])
            for u, l in units:
                if not changed:
                    nr = list(r)
                else:
                    nr = list(r)
                    while len(nr) < 11: nr.append(None)
                    same = served_bytes.get((m, WS(u)))
                    if same is not None and same is not r:
                        # the store already serves this unit under this source here: take its bytes and its made spaces
                        nr[1] = str(same[1]); nr[9] = same[9] if len(same) > 9 else None
                    elif WS(u) == WS(str(r[1] or "")):
                        pass  # the same words; the store's own bytes and made spaces stand
                    else:
                        nr[1] = u
                        nr[9] = None  # made spaces named places in the old text
                    nr[5] = None  # not a piece any more
                    nr[7] = None; nr[8] = None
                while len(nr) < LABEL_SLOT + 1: nr.append(None)
                nr[LABEL_SLOT] = l
                fold = (m, nr[1])
                if fold in seen:
                    counts[f]["folded_into_an_earlier_row"] += 1
                    continue
                seen[fold] = True
                out.append(nr)
        nb[k] = out
    new_shards[name] = nb

# ---------- write, deterministically
def gz(b):
    bio = io.BytesIO()
    with gzip.GzipFile(fileobj=bio, mode="wb", mtime=0, compresslevel=9, filename="") as g: g.write(b)
    return bio.getvalue()
os.makedirs(os.path.join(a.out, "route-store", "shards"), exist_ok=True)
shard_sums = {}
routes_total = 0
for name, nb in sorted(new_shards.items()):
    b = gz(json.dumps(nb, ensure_ascii=False, separators=(",", ":")).encode("utf-8"))
    open(os.path.join(a.out, "route-store", "shards", name), "wb").write(b)
    shard_sums[name] = sha(b)
    routes_total += sum(len(v) for v in nb.values())
nidx = dict(idx)
nidx["whole_units"] = {
    "rule_id": RULE_ID,
    "the_owners_words": ["lets not force a definition to be smaller just for aesthetics",
                         "we want to parse every dictionary exactly by its own rules so if strong likes long winded run on sentences let him"],
    "rule": "v2/ledgers/all/whole-units-v1/RULE.md",
    "built_from": {"route_store_version": idx.get("store_version"), "dictionary_store": "reader/data/dictionary-store"},
    "label_slot": LABEL_SLOT,
    "what": "every row prints one unit of its own dictionary, whole: a piece the build cut out of a dictionary's field is replaced by the field's unit it was cut from, byte for byte as the dictionary store's record has it; no row carries a division (row[7]) or a part print (row[8] holding texts); a row whose print slot names no pill is left as it was; slot 11 names the field each row's text is",
    "routes": routes_total,
    "amendment_1": {"rule": "v2/ledgers/all/whole-units-v1.1/RULE.md, amendment 1", "what": "an M46 record is also read under its own headword (its first <bdbheb> or <bdbarc>), where the dictionary store files it elsewhere"},
}
nidx["store_version_whole_units"] = sha(json.dumps(shard_sums, sort_keys=True).encode())[:12]
open(os.path.join(a.out, "route-store", "index.json"), "w", encoding="utf-8", newline="\n").write(json.dumps(nidx, ensure_ascii=False, indent=1) + "\n")
open(os.path.join(a.out, "rows-v1.jsonl.gz"), "wb").write(gz(("\n".join(json.dumps(x, ensure_ascii=False) for x in rows_out) + "\n").encode("utf-8")))
cj = {"rule_id": RULE_ID, "road": "A: the build's three cutting roads, each dictionary's own unit",
      "by_dictionary": {f: dict(sorted(c.items())) for f, c in sorted(counts.items())},
      "totals": dict(sorted(sum((c for c in counts.values()), collections.Counter()).items())),
      "rebuilt_routes": routes_total, "shard_sha256": shard_sums,
      "m46_records_filed_under_another_key_than_their_own_headword": len(MISFILED_M46), "m46_misfiled_first_40": MISFILED_M46[:40]}
open(os.path.join(a.out, "counts-v1.json"), "w", encoding="utf-8", newline="\n").write(json.dumps(cj, ensure_ascii=False, indent=1) + "\n")
open(os.path.join(a.out, "examples-v1.json"), "w", encoding="utf-8", newline="\n").write(json.dumps({f: v for f, v in sorted(examples.items())}, ensure_ascii=False, indent=1) + "\n")
print(json.dumps(cj["totals"]))
