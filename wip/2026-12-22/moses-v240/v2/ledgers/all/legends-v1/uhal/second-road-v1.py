# second-road-v1.py — 22 December 2026 AD. Corpus lane (Moses). Checks the two lists of build-uhal-v1.mjs another way: line by line through the entry
# files, a real XML reader for BDB, and the served rows met by headword instead of Strong's number.
# usage (cwd = this folder): python -I -X utf8 second-road-v1.py <en_uhal/content> <BrownDriverBriggs.xml> <v236 route-store dir> <out dir>
import sys, os, re, json, gzip, hashlib, unicodedata, xml.etree.ElementTree as ET
from collections import defaultdict
D, X, STORE, OUT = sys.argv[1:5]
NS = '{http://openscriptures.github.com/morphhb/namespace}'
fold = lambda s: ' '.join(s.split())
bare = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s) if 'א' <= c <= 'ת')
words = lambda el: [fold(''.join(d.itertext())) for d in el.iter(NS + 'def')]
bdb = {e.get('id'): e for e in ET.parse(X).getroot().iter(NS + 'entry')}
listed = {o['n']: o for o in map(json.loads, open(os.path.join(OUT, 'uhal-senses-v1.jsonl'), encoding='utf8'))}
rows = {o['k']: o['rows'] for o in map(json.loads, open(os.path.join(OUT, 'uhal-row-senses-v1.jsonl'), encoding='utf8'))}
c = dict(entries=0, senses=0, glosses_lines_differ=0, places_differ=0, not_BDBs_words=0, own_words_differ=0, gathers_differ=0, left_out_differ=0, not_listed=0, extra_listed=0,
         rows=0, rows_not_listed=0, rows_with_other_readings=0, listed_rows_not_served=0)
by_word = defaultdict(list)
for f in sorted(os.listdir(D)):
    n = 'H' + str(int(f[1:-3])); o = listed.get(n); c['entries'] += 1
    if not o: c['not_listed'] += 1; continue
    ref, senses, field = None, [], None
    for line in open(os.path.join(D, f), encoding='utf8').read().splitlines():
        if line.startswith('* BDB Reference:'): ref = line.rsplit('/', 1)[1].rstrip(') ')
        elif line.startswith('### Sense '): senses.append({'g': '', 'p': []}); field = None
        elif line.startswith('#### '): field = line[5:].rstrip(': ')
        elif senses and field == 'Glosses' and line.strip(): senses[-1]['g'] += line
        elif senses and field == 'Citations': senses[-1]['p'] += [f'{b.lower()} {a}:{v}' for b, a, v in re.findall(r'/book/(\w+)/(\d+)/(\d+)', line)]
    L = o['senses']; c['senses'] += len(senses); lists = [[fold(x) for x in s['g'].split(';') if x.strip()] for s in senses]
    if [s['g'] for s in senses] != [s['glosses'] for s in L]: c['glosses_lines_differ'] += 1
    if [s['p'] for s in senses] != [s.get('places', []) for s in L]: c['places_differ'] += 1
    own = lists
    if ref:
        e = bdb[ref]; S = list(e.iter(NS + 'sense')); T = S or [e]; num = {id(s): i for i, s in enumerate(T)}
        if [words(s) for s in T] != lists or o.get('bdb') != ref: c['not_BDBs_words'] += 1
        # own words: a sense's words less those of the senses directly inside it, taken from the end of the list so that order is kept
        parent = {id(ch): p for p in e.iter() for ch in p}; own = [[] for _ in T]; loose = []
        for d in e.iter(NS + 'def'):
            p = parent[id(d)]
            while p is not e and p.tag != NS + 'sense': p = parent[id(p)]
            t = fold(''.join(d.itertext()))
            if id(p) in num: own[num[id(p)]].append(t)
            else: loose.append(t)
        inner = [[L[num[id(z)]]['sense'] for z in s.iter(NS + 'sense') if z is not s] for s in T] if S else [[]]
        if inner != [s.get('gathers', []) for s in L]: c['gathers_differ'] += 1
        if loose != o.get('left_out', []): c['left_out_differ'] += 1
    if own != [s['own'] for s in L]: c['own_words_differ'] += 1
    for s, w in zip(L, own): by_word[unicodedata.normalize('NFC', o['word'])].append((n, s['sense'], w))
c['extra_listed'] = len(listed) - (c['entries'] - c['not_listed']); served = set()
for f in sorted(os.listdir(os.path.join(STORE, 'shards'))):
    if not f.endswith('.bin'): continue
    for k, rs in json.load(gzip.open(os.path.join(STORE, 'shards', f), 'rt', encoding='utf8')).items():
        for r in rs:
            if r[3] != 'M7': continue
            c['rows'] += 1; h = hashlib.sha256(r[1].encode()).hexdigest()[:16]; served.add((k, r[0], h)); m = [x for x in rows.get(k, []) if x[0] == r[0] and x[1] == h]
            if len(m) != 1: c['rows_not_listed'] += 1; continue
            want = sorted({(n, s) for w in r[6] for n, s, own in by_word[unicodedata.normalize('NFC', w)] if r[1] in own})
            if want != sorted((m[0][2], s) for s in m[0][3]): c['rows_with_other_readings'] += 1; c.setdefault('other', []).append([k, r[0], r[1], want, m[0][2:4]])
c['listed_rows_not_served'] = sum((k, x[0], x[1]) not in served for k, v in rows.items() for x in v)
s = json.dumps(c, ensure_ascii=False, indent=1) + '\n'; open(sys.argv[5] if len(sys.argv) > 5 else 'second-road-v1.json', 'w', encoding='utf8', newline='\n').write(s); print(s)
