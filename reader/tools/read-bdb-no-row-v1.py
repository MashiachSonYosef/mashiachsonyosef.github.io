#!/usr/bin/env python3
# Page lane · legend-keys-rule-v1-an-entry-shows-the-abbreviations-that-stand-in-it-by-its-own-dictionarys-list
# LEDGER: -
# no frame letter. The corpus lane's relay v247 says which of BDB's own abbreviations stand in each BDB row of the store.
# The place card also holds BDB entries that are no row of the store (4,607 of 18,818: headings of a root, entries the
# store's rounds folded away). This reads those by the lane's own rule and by its own code: second-road-v1.py, the lane's
# second reading, is taken as it stands (its bytes are pinned below) and its functions are run over the card's own files.
# No condition, table or form of it is changed here.
#
# It runs first over every BDB row and must give v247's pieces and doubts exactly, piece by piece; else it writes nothing.
# Then it runs over the entries with no row and writes them, one line an entry: {id, text, pieces, doubts}, the pieces and
# doubts in v247's own shape. What it writes was not in the lane's ship: it is made by the lane's rule and marked so
# everywhere it goes (the file's name, data/legend-keys-v1/PIN.json, the served files' by_the_rule).
#
# Usage: python3 -I tools/read-bdb-no-row-v1.py --row-entries <relay v246 row-entries-v1.4.jsonl>
#   (reads data/bdb-abbreviations/bdb-abbreviations-v1/, data/route-store/, data/place-answers-v1/page/entries/;
#    writes data/bdb-abbreviations/entries-with-no-row-v1.jsonl.gz; about 25 seconds)
import sys, os, re, json, gzip, glob, hashlib, unicodedata
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
READER = os.path.dirname(HERE)
arg = lambda k: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else sys.exit(f"missing {k}")
LANE = os.path.join(READER, "data/bdb-abbreviations/bdb-abbreviations-v1")
STORE = os.path.join(READER, "data/route-store/shards")
PAGE = os.path.join(READER, "data/place-answers-v1/page/entries")
OUT = os.path.join(READER, "data/bdb-abbreviations/entries-with-no-row-v1.jsonl.gz")
ROW_ENTRIES = arg("--row-entries")
ROAD_SHA = "2771804a577199b46a4e30a2647bcfeab124f370fb0cd1104c41c6da40a41bdf"
ROWS_SHA = "1febd2652c56a76d79644a1170499eb78a2944af3ed9fd6049b7f58d3f7f594d"

sha = lambda b: hashlib.sha256(b).hexdigest()
raw = open(f"{LANE}/second-road-v1.py", "rb").read()
if sha(raw) != ROAD_SHA: sys.exit("the lane's second-road-v1.py is not the file of relay v247")
led = open(ROW_ENTRIES, "rb").read()
if sha(led) != ROWS_SHA: sys.exit(f"{ROW_ENTRIES} is not row-entries-v1.4 of relay v246")

# the lane's functions as they stand: its reading of the command line and its two loops over files are left out
src = raw.decode("utf-8")
head, rest = src.split("LIST, STORE, CSV, LED, PIECES = sys.argv[1:6]")
rest = rest.replace("HERE = os.path.dirname(os.path.abspath(__file__))", "HERE = LIST")
tables, body = rest.split("records = {}\nfor l in open(CSV", 1)
body = "def place" + body.split("def place", 1)[1]
functions = body.split("    return pieces, doubts\n", 1)[0] + "    return pieces, doubts\n"
road = {"__name__": "road"}
exec(f"{head}\nLIST = {LANE!r}\n{tables}\nrecords = {{}}\nentries = {{}}\nwalked = {{}}\n{functions}", road)
read, records, entries, h16, u16 = (road[k] for k in ("read", "records", "entries", "h16", "u16"))
nfc = lambda s: unicodedata.normalize("NFC", s)
gz = lambda p: json.loads(gzip.open(p).read())

# the card's own entries
OS, UN = {}, {}
for f in sorted(glob.glob(f"{PAGE}/t/*.json.gz")): OS.update(gz(f)["entries"].get("openscriptures_bdb_1906", {}))
for f in sorted(glob.glob(f"{PAGE}/u/*.json.gz")): UN.update(gz(f)["entries"])
back = lambda p: p if isinstance(p, str) else p[1] if p[0] == "<" else f"<{p[0]}>{p[1]}</{p[0]}>"
for i, e in UN.items():   # the record as its edition's own file has it, past its heading, as the lane reads it
    s = nfc("".join(back(p) for p in e["k"])); a = max(s.find("</h1>"), 0)
    b = s.find("</div>", max(s.find('<div class="navigation">', a), 0)); records[i] = s[b + 6:] if b >= 0 else s

shipped = {tuple(r[:4]): r for r in (json.loads(l) for l in gzip.open(f"{LANE}/bdb-abbreviations-in-the-rows-v1.jsonl.gz"))}
of = {}; has_row = set()
for l in led.decode("utf-8").splitlines():
    o = json.loads(l)
    for r in o["rows"]:
        if r[1] in ("M5", "M46"):
            ids = [x if isinstance(x, str) else x[0] for x in r[4]]; of[(o["k"], r[0], r[1], r[2])] = r[4]; has_row.update((r[1], i) for i in ids)
            entries[(o["k"], r[0], r[1], r[2])] = r[4]

def shape(t, ps, ds):
    at = lambda a, z: (u16(t[:a]), u16(t[a:z]))
    return sorted([n, t[a:z], *at(a, z), w] for a, z, n, w in ps), sorted([t[a:z], *at(a, z), list(w)] for a, z, w in ds)

# ---- over the rows: it must be the lane's ship again
n = Counter()
for f in sorted(glob.glob(f"{STORE}/*.bin")):
    for k, rows in gz(f).items():
        for r in rows:
            if r[3] not in ("M5", "M46"): continue
            at = (k, r[0], r[3], h16(r[1])); w = shipped.get(at)
            if w is None or at not in of: sys.exit(f"the store's row {at} is not in relay v247: this is not the store it was made over")
            if shape(r[1], *read(k, r[0], r[3], r[1])) != (sorted(w[4]), sorted(w[5])): sys.exit(f"{at}: the second road does not give v247's pieces")
            n[r[3]] += 1
if sum(n.values()) != len(shipped): sys.exit(f"{sum(n.values())} rows read, relay v247 has {len(shipped)}")
print(f"over the rows: {n['M5']:,} and {n['M46']:,} give v247's pieces and doubts, piece by piece")

# ---- over the entries that are no row: an entry's text past its headword, as the store cuts a row of it
plain = lambda s: re.sub(r"\s+", " ", road["unref"](s.replace("\\&", "&"))).strip()
letters = lambda s: re.sub("[^\u05d0-\u05ea]", "", s or "")
def past(t, w):
    w = (w or "").strip(); at = t.find(w) if w else -1
    if at < 0 or not re.match(r"^\s*(?:[IVX]+\.\s*)?\[?$", t[:at]): return 0
    m = re.match(r"\](?:\s*\d+)?\s+(?=\S)" if "[" in t[:at] else r"(?:\s*\d+)?\s+(?=\S)", t[at + len(w):])
    return at + len(w) + m.end() if m else 0
out = []; c = Counter()
def put(i, M, t, got):
    ps, ds = shape(t, *got); out.append({"id": i, "text": t, "pieces": ps, "doubts": ds}); c[M] += 1; c[M, "with"] += bool(ps or ds); c["pieces"] += len(ps); c["doubts"] += len(ds)
for i in sorted(OS):
    if ("M5", i) in has_row: continue
    w = (OS[i].get("w") or [{}])[0]; t = plain(OS[i]["text"]); t = t[past(t, plain(w.get("t", "")) if w.get("at", 9) <= 4 else ""):]
    put(i, "M5", t, read(letters(w.get("t")), 0, "M5", t))
for i in sorted(UN, key=lambda x: int(x[3:])):
    if ("M46", i) in has_row: continue
    w = ((((UN[i].get("blocks") or [{}])[0].get("head")) or {}).get("headword") or {}).get("t", "")
    t = nfc(road["record"](records[i])[0].strip()); t = t[past(t, nfc(plain(w))):]
    key = (letters(w), 0, "M46", h16(t)); entries[key] = [i]
    put(i, "M46", t, read(*key[:3], t))
data = "".join(json.dumps(o, ensure_ascii=False, separators=(",", ":")) + "\n" for o in out).encode("utf-8")
open(OUT, "wb").write(gzip.compress(data, 9, mtime=0))
print(f"over the entries with no row: {c['M5']:,} of the Open Scriptures file ({c['M5', 'with']:,} with an abbreviation) and {c['M46']:,} of the unabridged ({c['M46', 'with']:,} with one): {c['pieces']:,} pieces, {c['doubts']} doubts; {len(data):,} bytes, sha256 {sha(data)[:16]}")
