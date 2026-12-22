# second-road-v1.py: 22 December 2026 AD. Corpus lane (Moses). The served M4 and M19 rows met again, written another way: every run of every word is put in one table first, and the rows then look themselves up.
# usage (cwd = this folder): python -I -X utf8 second-road-v1.py <stepbible-data folder> <route-store dir> <out dir of the builder>
import sys, os, re, json, gzip, hashlib, itertools, collections, unicodedata
D, S, O = sys.argv[1:4]; BS = chr(92); fails = []
def let(s): return ''.join(ch for ch in unicodedata.normalize('NFD', s.partition(BS)[0]) if '\u05d0' <= ch <= '\u05ea')
def sq(s): return ' '.join(s.split())
def lines(sub, head):
    for f in sorted(os.listdir(os.path.join(D, sub))):
        if f.startswith(head):
            with open(os.path.join(D, sub, f), encoding='utf8', newline='') as h: yield from (l.rstrip('\r\n').split('\t') for l in h)
served = collections.defaultdict(list)
for f in sorted(os.listdir(os.path.join(S, 'shards'))):
    if f.endswith('.bin'):
        for k, rs in json.load(gzip.open(os.path.join(S, 'shards', f), 'rt', encoding='utf8')).items():
            for r in rs:
                if r[3] in ('M4', 'M19'): served[r[3], k].append(r)
keys = {k for m, k in served if m == 'M4'}
table = collections.defaultdict(collections.Counter); whole = set(); extra = collections.defaultdict(collections.Counter); marks = collections.defaultdict(set)
def add(he, en, tg, mark):
    he, en, tg = [let(x) for x in he.split('/')], en.split('/'), [x.partition(BS)[0].strip() for x in tg.split('/')]
    if not len(he) == len(en) == len(tg): return
    n = len(he)
    for a, b in itertools.combinations(range(n + 1), 2):
        k = ''.join(he[a:b])
        if k not in keys: continue
        cut = tg[a:b]; root = [t for t in cut if ('{' in t if '{' in ''.join(tg) else not re.match(r'H9\d\d\d', t))] or cut
        x = (k, sq('/'.join(en[a:b]))); t = '/'.join(q.translate({123: None, 125: None}).strip() for q in root)
        if mark: extra[x][t] += 1; marks[x].add(mark)
        else:
            table[x][t] += 1
            if b - a == n: whole.add(x)
words = 0
for e in lines('Translators Amalgamated OT+NT', 'TAHOT'):
    if len(e) < 8 or not re.match(r'\S+#\d+=', e[0]): continue
    words += 1; add(e[1], e[3], e[4], '')
    p = [x.partition(BS)[0].strip() for x in e[4].split('/')]
    if p[-1] == 'H9010':
        en = e[3].split('/'); at = [i for i, x in enumerate(en) if x.strip() == '<the>']
        if at and at[0] < len(en) - 1: add(e[1], '/'.join(en[:at[0]] + en[at[0] + 1:] + ['<the>']), e[4], 'moved')
    for piece in re.findall(r'[A-Z][A-Za-z+]*= [^"]*"[^"]*" \([^()]*\)', e[6]):
        h = re.search(r'\(([^()"]*)\) "', piece); add(h.group(1), piece.split('"')[1], piece[piece.rindex('(') + 1:-1].split('=')[0], piece.split('=')[0])
    for piece in re.findall(r'([A-Z][A-Za-z+]*)= *([^ ¦;=]+)', e[7]): add(piece[1], e[3], re.sub('[{}]', '', e[4]), piece[0].lower())
def cut(t):
    t = re.sub(r'([A-Za-z])<[^<>]*>', lambda m: m.group(1), re.sub('i<es>', 'y', t)); out = [sq(re.sub(r'<[^<>]*>', ' ', p)) for p in t.split('/')]; return '/ '.join(p for p in out if p) or None
def sha(t): return hashlib.sha256(t.encode()).hexdigest()[:16]
agree = 0; got = {}
for l in open(os.path.join(O, 'tahot-rows-v1.jsonl'), encoding='utf8'): o = json.loads(l); got[o['k']] = o['rows']
for (m, k), rs in served.items():
    if m != 'M4': continue
    if len(got.get(k, [])) != len(rs): fails.append([k, 'rows']); continue
    for r, g in zip(rs, got[k]):
        x = (k, sq(r[1])); mine = table.get(x); mk = None
        if not mine: mine = extra.get(x, {}); mk = ','.join(sorted(marks.get(x, ())))
        ok = g[0] == r[0] and g[1] == sha(r[1]) and g[2] == cut(r[1]) and dict(g[3]) == dict(mine) and mine and (mk is not None or g[4] == int(x in whole)) and (g[6] if len(g) > 6 else None) == mk
        agree += bool(ok)
        if not ok: fails.append([k, r[1], g[2:], dict(mine), mk])
lex = collections.defaultdict(list); glosses = {}
for e in lines('Lexicons', 'TBESH'):
    if len(e) > 6 and re.fullmatch(r'H\d+[A-Za-z]?', e[0]):
        d = e[1].split(' ')[0]; glosses[d] = sq(e[6])
        for w in {let(x) for x in e[3].split(',')} - {''}: lex[w, sq(e[6])].append(d)
agree19 = 0; got = {}
for l in open(os.path.join(O, 'tbesh-rows-v1.jsonl'), encoding='utf8'): o = json.loads(l); got[o['k']] = o['rows']
for (m, k), rs in served.items():
    if m != 'M19': continue
    for r, g in zip(rs, got[k]):
        ok = g == [r[0], sha(r[1]), lex[k, sq(r[1])]] and g[2]; agree19 += bool(ok)
        if not ok: fails.append([k, r[1], g])
senses = json.load(open(os.path.join(O, 'step-senses-v1.json'), encoding='utf8'))
mine = {d: o['gloss'] for d, o in senses.items() if o['gloss'] is not None}
if mine != glosses: fails.append('senses')
res = {'words': words, 'M4_rows_agree': agree, 'M19_rows_agree': agree19, 'entries_agree': len(glosses), 'fails': len(fails)}
print(json.dumps(res)); [print(json.dumps(x, ensure_ascii=False)[:300]) for x in fails[:12]]
json.dump(res, open('second-road-v1.json', 'w', newline='\n'), indent=1)
