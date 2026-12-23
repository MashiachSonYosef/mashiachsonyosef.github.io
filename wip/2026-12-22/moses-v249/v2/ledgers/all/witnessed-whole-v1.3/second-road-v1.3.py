# second-road-v1.3.py: 22 December 2026 AD. Corpus lane (Moses). The witnessed orders v1.3 made again from RULE.md, RULE-v1.1.md and RULE-v1.2.md, without the builder.
# usage: python -I -X utf8 second-road-v1.3.py <witnessed orders v1.2> <route-store of v236> <reissue run folder> <declarations-v1.json> <out dir of the builder> <file for the result>
import sys, json, gzip, glob, os, hashlib, unicodedata
from collections import defaultdict, Counter
ORD, WAS, RUN, DECL, OUT, RES = sys.argv[1:7]
h16 = lambda s: hashlib.sha256(s.encode()).hexdigest()[:16]
def store(d):
    a, v = {}, hashlib.sha256()
    for f in sorted(glob.glob(d + '/shards/*.bin')):
        b = open(f, 'rb').read(); v.update(b); a.update(json.loads(gzip.decompress(b)))
    return a, v.hexdigest()[:12]
was, v0 = store(WAS); now, v1 = store(RUN + '/route-store'); assert (v0, v1) == ('376ef288c0d3', '3f355ab8a0d0')
S = json.load(open(RUN + '/route-store/index.json', encoding='utf-8'))['m_sources']; L = json.load(open(DECL, encoding='utf-8'))['export_postures']
label = defaultdict(list)
for m, s in S.items(): label[s['label']].append(m)
work = lambda m: S[m].get('work') or m
moved = defaultdict(list)
for l in gzip.open(RUN + '/row-ledger-v1.jsonl.gz', 'rt', encoding='utf-8'):
    o = json.loads(l)
    if o.get('was'): moved[o['k'], *o['was']] = o['now']
wordy = lambda c: unicodedata.category(c)[0] in 'LN'
def bare(t):
    a = [i for i, c in enumerate(t) if wordy(c)]
    return t[a[0]:a[-1] + 1] if a else ''
tight = lambda t: ''.join(c for c in t if not c.isspace() and c != '﻿')
def within(r, t):
    r, t = tight(r), tight(t); i = r.find(t) if t else -1
    while i >= 0:
        j = i + len(t)
        if not (i and wordy(r[i - 1])) and not (j < len(r) and wordy(r[j])): return True
        i = r.find(t, i + 1)
    return False
near = [lambda r, t: r == t, lambda r, t: tight(r) == tight(t), lambda r, t: bare(r) == bare(t)]
def say(t):
    t = ' '.join(t.split()).lower()
    return t[:-1] if t.endswith('.') else t
def yr(r):
    s = str(r[4]).strip() if r[4] is not None else ''; d = ''
    for c in s:
        if not c.isascii() or not c.isdigit(): break
        d += c
    return int(d) if d else None
x = lambda r: (r[10] if len(r) > 10 else None) or {}
def credit(q, r):
    s = S[r[3]]; by = set()
    for o in q:
        if say(o[1]) == say(r[1]): by.add(o[3]); by.update(a[0] for a in x(o).get('also', []))
    e = {'lic': L[s['licensePosture']]['name'], 'm': s['label'], 'y': s['sourceYear']}
    if yr(r) is not None: e['wy'] = str(yr(r))
    return {**e, 'row': [r[0], r[3], h16(r[1])], 'by': sorted(by), 'works': sorted({work(m) for m in by})}
def signed(t):
    return t[:2] in ('X ', '+ ', '× ') or (t[:1] == '(' and t[1:].lstrip()[:1] in ('X', '×', '+') and t[1:].lstrip()[1:2] != '' and t[1:].lstrip()[1:].lstrip()[:1] == ')')
def leads(q, off):
    best = None
    for i, r in enumerate(q):
        if r[3] in off or x(r).get('nothing_shown') or x(r).get('repeats'): continue
        y = yr(r); k = (signed(r[1]), not (y is not None and y <= 1940), y is None, y or 0, r[0], i)
        if best is None or k < best[0]: best = (k, r)
    return {'text': best[1][1], **credit(q, best[1])} if best else None
C, bad = Counter(), []
for f in sorted(glob.glob(ORD + '/*.bin')):
    b = os.path.basename(f)[:-4]; A = json.load(gzip.open(f)); Z = json.load(gzip.open(f'{OUT}/witnessed-orders-v1.3/{b}.bin')); C['books'] += 1
    assert list(A['columns']) == list(Z['columns'])
    for c, a in A['columns'].items():
        z = Z['columns'][c]; assert list(a['entries']) == list(z['entries']) == list(z['m_entries'])
        for n, s in (('entries', 'order_sha256'), ('m_entries', 'm_sha256')): assert hashlib.sha256(json.dumps(z[n], ensure_ascii=False, separators=(',', ':')).encode()).hexdigest() == z[s]
        for k, t in a['entries'].items():
            C['entries'] += 1; m = a['m_entries'][k]; mine = [n for n in label[m['m']] if n in m['by']]; q = was.get(k, [])
            own = [r for r in q if r[3] in mine]; rest = [r for r in q if r[3] in m['by'] and r[3] not in mine]
            tries = [(p, g) for p in (own, rest) for g in near] + [(own if mine else rest, within)]
            r = next((r for p, g in tries for r in p if g(r[1], t)), None); assert r, (b, c, k)
            i = (r[0], r[3], h16(r[1])); to = tuple(moved.get((k, *i), [i])[0]); p = now[k]; n = [o for o in p if (o[0], o[3], h16(o[1])) == to]; assert len(n) == 1, (b, c, k); n = n[0]
            e = credit(p, n)
            if n[3] == 'M18' and n[1] != r[1]: e['words'] = r[1]
            alt = leads(p, set(e['by'])); aw = leads(p, {s for s in S if work(s) in e['works']})
            if alt: e['alt'] = alt
            if alt != aw: e['alt_by_work'] = aw
            e['built_from_row'] = True
            if e == z['m_entries'][k] and n[1] == z['entries'][k]: C['the same'] += 1
            else: bad.append((b, c, k, e, z['m_entries'][k]))
            C['value kept' if n[1] == t else 'value changed'] += 1
            C['a second reading, and none in v1.2' if alt and not m.get('alt') else 'the second reading as in v1.2' if (alt or {}).get('text') == (m.get('alt') or {}).get('text') else 'another second reading'] += 1
r = {'figures': dict(C), 'entries_that_differ': len(bad), 'examples': bad[:5]}
print(json.dumps(r, ensure_ascii=False, indent=1)); open(RES, 'w', encoding='utf-8', newline='\n').write(json.dumps(r, ensure_ascii=False, indent=1) + '\n'); sys.exit(bool(bad))
