# second-road-v1.py: 22 December 2026 AD. Corpus lane (Moses). The M33, M45 and M97 rows met again, written another way: the XML is parsed as XML, and Davidson's rows are looked for in the printed articles, whose words are looked for in the archive's own machine reading of the pages.
# usage (cwd = this folder): python -I -X utf8 second-road-v1.py <source-cache> <route-store dir> <out dir of the builder>
import sys, os, re, json, gzip, hashlib, collections, unicodedata
import xml.etree.ElementTree as ET
C, S, O = sys.argv[1:4]; fails = []; L = os.path.join(C, 'openscriptures-hebrewlexicon-2026-07-14')
def let(s): return re.sub('[^א-ת]', '', unicodedata.normalize('NFD', s))
def sq(s): return ' '.join(s.split())
def sha(t): return hashlib.sha256(t.encode()).hexdigest()[:16]
def tag(e): return e.tag.rpartition('}')[2]
def said(e): return sq(''.join(e.itertext()))
def child(e, n): return next((said(x) for x in e.iter() if tag(x) == n), '')
def xml(n): return [e for e in ET.parse(os.path.join(L, n)).getroot().iter() if tag(e) == 'entry']
strong = {e.get('id')[1:]: (child(e, 'usage'), said(e)) for e in xml('HebrewStrong.xml')}
bdb = {e.get('id'): [said(x) for x in e.iter() if tag(x) == 'def'] for e in xml('BrownDriverBriggs.xml')}
step = collections.defaultdict(set); lx = os.path.join(C, 'stepbible-data-5de0a47f-2026-11-27', 'Lexicons')
for f in os.listdir(lx):
    if f.startswith('TBESH'):
        for l in open(os.path.join(lx, f), encoding='utf8'):
            p = l.rstrip('\r\n').split('\t'); m = re.match(r'H(\d+)', p[0])
            if m and len(p) > 6 and p[6]: step[int(m[1])].add(sq(p[6]).replace(' ', ''))
index = collections.defaultdict(list); number = collections.defaultdict(list); n_entries = 0
for e in xml('LexicalIndex.xml'):
    n_entries += 1; d = child(e, 'def'); x = next((x for x in e.iter() if tag(x) == 'xref'), None); n, b = (x.get('strong'), x.get('bdb')) if x is not None else (None, None)
    if not d: continue
    w = set(); hits = [i for i, q in enumerate(bdb.get(b, [])) if q == d]
    if hits: w.add('bdb' if hits[0] else 'bdb1')
    if n in strong:
        u, a = strong[n]
        if re.match(re.escape(d) + '(?![a-z])', u): w.add('strong1')
        elif d in a: w.add('strong')
    s = d; tail = [z for z in ('Compare also', 'See also', 'Compare', 'See') if d.endswith(z)]
    if tail: s = d[:-len(tail[0])]
    s = s.rstrip('. ') if s != d else None
    o = ([e.get('id'), 'H' + n if n else None, b], w, s, d); index[let(child(e, 'w')), d].append(o); number[n].append(o)
rows = collections.defaultdict(list)
for f in sorted(os.listdir(os.path.join(S, 'shards'))):
    if f.endswith('.bin'):
        for k, rs in json.load(gzip.open(os.path.join(S, 'shards', f), 'rt', encoding='utf8')).items():
            for r in rs:
                if r[3] in ('M33', 'M45', 'M97'): rows[r[3]].append((k, r[0], r[1]))
def got(f): return [(o['k'], g) for o in map(json.loads, open(os.path.join(O, f), encoding='utf8')) for g in o['rows']]
def compare(m, f, make):
    a, mine = got(f), {(k, n): (t, make(k, t)) for k, n, t in rows[m]}; ok = 0
    if len(a) != len(rows[m]): fails.append([m, 'rows', len(a), len(rows[m])])
    for k, g in a:
        t, w = mine[k, g[0]]; good = g[1] == sha(t) and w is not None and g[2:] == w; ok += good
        if not good: fails.append([m, k, t, g[2:], w])
    return ok
def make33(k, t):
    o = index.get((k, sq(t)))
    if o: return [[x[0] for x in o], sorted(set().union(*(x[1] for x in o)))] + ([o[0][2]] if o[0][2] else [])
tools = collections.defaultdict(list)
for b in json.load(open(os.path.join(C, 'biblicaltools-2026-07-12-hebrew-word-of-day.json'), encoding='utf8'))['lexicon']:
    for i, t in enumerate([b['meaning']] + (b.get('alternate_meanings') or [])): tools[let(b['original']), sq(t)].append((b['strongs'], 'alternate' if i else 'meaning'))
def make45(k, t):
    t = sq(t); q = t.replace(' ', ''); P, W, F, N, cut = set(), set(), set(), [], None
    for h, f in tools[k, t]:
        F.add(f); N += [] if h in N else [h]; e = [x for x in number.get(h[1:], []) if x[3] == t] or [x for x in number.get(h[1:], []) if x[2] == t]
        if e: P.add('index'); W |= e[0][1]; cut = cut or (e[0][2] if e[0][3] == t else None)
        G = step[int(h[1:])]
        if q in G: P.add('step')
        elif any(q in re.split('[:,;/]', g) for g in G): P.add('step-part')
        if h[1:] in strong and t in strong[h[1:]][1]: P.add('strong')
    if N: return [N, sorted(F), sorted(P), sorted(W)] + ([cut] if cut else [])
A = json.load(open(os.path.join(O, 'davidson-articles-v1.json'), encoding='utf8'))
def latin(s): return re.sub('[^a-z]', '', s.lower())
ok97 = 0
for k, g in got('davidson-rows-v1.jsonl'):
    t = next(t for a, n, t in rows['M97'] if (a, n) == (k, g[0])); good = g[1] == sha(t) and g[2] is not None and latin(t) in latin(A[g[2]]['printed']); ok97 += good
    if not good: fails.append(['M97', k, t, g[2]])
ocr = open(os.path.join(C, 'davidson-2026-07-12', 'analyticalhebrew00davi_djvu.txt'), encoding='utf8').read()
a, z = re.search('father[ ]+of[ ]+exultation', ocr).start(), ocr.index('DCXCIII'); pages = {1: ocr[a - 3000:a + 11000], 800: ocr[z:z + 16000]}
seen = miss = 0; missing = []
for x in A:
    have = set(re.findall('[a-z]+', re.sub(r'-\s*\n\s*', '', pages[800 if x['leaf'] == 800 else 1]).lower()))
    for w in re.findall('[a-z]{4,}', re.sub(r'[֐-׿]', ' ', x['printed']).lower()):
        seen += 1
        if w not in have: miss += 1; missing.append(w)
res = {'index_entries': n_entries, 'M33_rows_agree': compare('M33', 'lexical-index-rows-v1.jsonl', make33), 'M45_rows_agree': compare('M45', 'biblicaltools-rows-v1.jsonl', make45), 'M97_rows_found_in_the_printed_articles': ok97, 'words_of_the_articles': seen, 'of_them_not_in_the_machine_reading': miss, 'fails': len(fails)}
print(json.dumps(res)); print(missing); [print(json.dumps(x, ensure_ascii=False)[:400]) for x in fails[:12]]
json.dump(res, open('second-road-v1.json', 'w', newline='\n'), indent=1)
