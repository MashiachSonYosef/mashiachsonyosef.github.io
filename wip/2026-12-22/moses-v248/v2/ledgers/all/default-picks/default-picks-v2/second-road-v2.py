# second-road-v2.py: 22 December 2026 AD. Corpus lane (Moses). The row lists of default picks v2 made again from RULE.md and RULE-v1.1.md, without the builder.
# usage: python -I -X utf8 second-road-v2.py <default picks folder> <word numbering folder> <STEP of 14 July> <STEP pinned> <macula-hebrew.tsv> <reissue run folder> <out dir of the builder> <file for the result>
import sys, json, gzip, glob, os, hashlib, unicodedata
from collections import defaultdict, Counter
PICKS, NUM, OLDER, PIN, TSV, RUN, OUT, RES = sys.argv[1:9]
def jl(f):
    with (gzip.open if f.endswith('.gz') else open)(f, 'rt', encoding='utf-8', newline='\n') as h: return [json.loads(l) for l in h.read().split('\n') if l]
fold = lambda s: ' '.join((s or '').split())
letters = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s) if 'א' <= c <= 'ת')
BASE = PICKS + '/default-picks-v1'
# the store as one flat list; a row is a tuple (key, rank, M, hash)
facts, text, bykey, total = {}, {}, defaultdict(list), 0
for f in sorted(glob.glob(RUN + '/route-store/shards/*.bin')):
    for k, q in json.loads(gzip.open(f).read()).items():
        for r in q:
            n = (k, r[0], r[3], hashlib.sha256(r[1].encode()).hexdigest()[:16]); total += 1
            facts[n] = r[10] if len(r) > 10 and r[10] else {}; text[n] = fold(r[1]); bykey[k].append(n)
assert total == len(facts) == 528388
means, tb_own, tb_also = defaultdict(set), defaultdict(set), defaultdict(set)
for n, x in facts.items():
    if n[2] == 'M18':
        for u in x.get('ubs', []): means[u[0]].add(n)
    if n[2] == 'M19':
        for e in x.get('senses', []): tb_own[e].add(n)
    for a in x.get('also', []):
        if a[0] == 'M19':
            for e in a[1]: tb_also[e].add(n)
entry = {o['entry']: (o['k'], o['rank'], 'M46', o['sha']) for o in jl(RUN + '/bdb-openings-v1.1.jsonl') if o['m'] == 'M46'}
says = lambda n, m: any(a[0] == m for a in facts[n].get('also', []))
def under(keys, test):
    for k in keys:
        q = [n for n in bykey.get(k, []) if test(n)]
        if q: return q
    return []
# STEP's lines
def tahot(d):
    for p, _, fs in os.walk(d):
        for f in sorted(fs):
            if f.startswith('TAHOT ') and f.endswith('txt'):
                with open(os.path.join(p, f), encoding='utf-8', newline='\n') as h: yield f.split(' - ')[0].strip(), [l.rstrip('\r') for l in h.read().split('\n')]
pin = {}
for _, ls in tahot(PIN):
    for l in ls:
        c = l.split('\t')
        if '#' in c[0] and len(c) > 3: pin.setdefault(c[0], (c[1], fold(c[3])))
older = {n: [l.split('\t')[0] for l in ls] for n, ls in tahot(OLDER)}
mac = {}
with open(TSV, encoding='utf-8', newline='\n') as h:
    c = h.readline().rstrip('\r\n').split('\t'); I = {n: i for i, n in enumerate(c)}
    for l in h:
        e = l.rstrip('\r\n').split('\t')
        if len(e) < 5: continue
        g = lambda n: e[I[n]] if I[n] < len(e) else ''
        mac[e[0]] = (letters(g('text')), 'H' + g('strongnumberx') + ('.' + g('sensenumber') if g('sensenumber') else '') if g('strongnumberx') else '')
old = jl(BASE + '/rows-v1.jsonl') + jl(PICKS + '/default-picks-v1.1/rows-added-v1.1.jsonl') + jl(PICKS + '/default-picks-v1.2/rows-added-v1.2.jsonl')
mend = defaultdict(dict)
for f in ('1.1/step-mend-v1.1', '1.2/step-mend-v1.2', '1.2/bdb-mend-v1.2'):
    for o in jl(f'{PICKS}/default-picks-v{f}.jsonl'): mend[o['book'], o['p']].update({k: v for k, v in o.items() if k not in ('book', 'p')})
new = [tuple(r) for r in jl(OUT + '/default-picks-v2/rows-v2.jsonl')]
C, bad, used, none, P = Counter(), [], set(), Counter(), {}
C['rows in the table'] = len(new); C['rows of the table that stand'] = sum(n in facts for n in new); assert len(set(new)) == len(new)
def meet(src, where, want, got):
    C[src + ' lists'] += 1; got = [new[i] for i in got]; used.update(got)
    if want != got: bad.append((src, where, want[:3], got[:3]))
    else: C[src + ' the same'] += 1
    if not got: none[src] += 1
for f in sorted(glob.glob(BASE + '/*.jsonl')):
    b = os.path.basename(f)[:-6]
    if b == 'rows-v1': continue
    num = {':'.join(o['address'].rsplit('.', 1)): o for o in jl(f'{NUM}/{b}.jsonl') if o.get('address')}
    A, B = jl(f), jl(f'{OUT}/default-picks-v2/{b}.jsonl'); assert len(A) == len(B)
    for a, z in zip(A, B):
        a = {**a, **mend.get((b, a['p']), {})}; assert a['p'] == z['p'] and list(a) == list(z); C['places'] += 1; P[b, a['p']] = z
        w = letters(num[a['p']]['s']); lines = [pin.get(older[t['file']][t['line'] - 1]) for t in ((num[a['p']].get('tahot') or {}).get('tied') or [])]
        for s, t in zip(a.get('step') or [], z.get('step') or [], strict=True):
            assert s[:5] + s[6:] == t[:5] + t[6:]; words = fold(s[4])
            if s[1] == 'r':
                its = [letters(''.join(p.split('\\')[0] for p in c[0].split('/'))) for c in lines if c and c[1] == words][:1]
                keys = [w] + (its or [old[i][0] for i in s[5]])
                want = under(keys, lambda n: n[2] == 'M4' and text[n] == words) or under(keys, lambda n: text[n] == words and says(n, 'M4'))
            else:
                q = tb_own.get(s[2]) or tb_also.get(s[2]) or set()
                if not q and words:
                    q = {n for L in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ' for n in tb_own.get(s[2] + L, set()) | tb_also.get(s[2] + L, set()) if text[n] == words}
                    q = {n for n in q if n[2] == 'M19'} or q
                v = letters(s[6][1]) if len(s) > 6 and s[6] else None
                want = sorted(q, key=lambda n: (n[0] != v, n[0] != w, n[0], n[1]))
            meet('STEP ' + s[1], (b, a['p'], s[0]), want, t[5])
        if a.get('macula'):
            assert a['macula'][0] == z['macula'][0]
            for s, t in zip(a['macula'][1], z['macula'][1], strict=True):
                assert s[:3] + s[4:] == t[:3] + t[4:]; k, u = mac[s[0]]; words = fold(s[2])
                same = [n for n in bykey.get(k, []) if text[n] == words]
                want = [n for n in same if n[2] == 'M3' and u in [e[0] for e in facts[n].get('senses', [])]] or [n for n in same if n[2] == 'M3'] or [n for n in same if says(n, 'M3')]
                meet('MACULA', (b, a['p'], s[0]), want, t[3])
        for p, q in zip(a.get('ubs') or [], z.get('ubs') or [], strict=True):
            assert p[:2] == q[:2]
            for s, t in zip(p[2], q[2], strict=True):
                assert s[:3] + s[4:] == t[:3] + t[4:]; h = letters(p[1])
                meet('UBS', (b, a['p'], s[1]), sorted(means.get(s[1], ()), key=lambda n: (n[0] != w, n[0] != h, n[0], n[1])), t[3])
        for s, t in zip(a.get('bdb') or [], z.get('bdb') or [], strict=True):
            assert s[:4] + s[5:] == t[:4] + t[5:]; meet('BDB', (b, a['p'], s[1]), [entry[s[1]]] if s[1] in entry else [], t[4])
assert used == set(new); C['picks with no row in the list'] = len(jl(OUT + '/picks-with-no-row-v2.jsonl')); assert C['picks with no row in the list'] == sum(none.values())
# the other ledgers that lean on the picks
J = jl(PICKS + '/jastrow-default-v1/rows-jastrow-v1.jsonl'); C['Jastrow rows'] = len(J); C['Jastrow rows that stand'] = sum(tuple(r) in facts for r in J)
shown = 0
for o in jl(PICKS + '/spans-v1/spans-v1.jsonl'):
    C['spans'] += 1; z = P[o['book'], o['p']]; n, i = o['n'], o['id']
    if o['source'] == 'step': ok = any([s[1], s[2]] == i and s[0] == n for s in z['step'])
    elif o['source'] == 'ubs': ok = any(p[0] == o['piece'] and s[0] == n and s[1] == i for p in z.get('ubs') or [] for s in p[2])
    elif o['source'] == 'bdb': ok = any(s[0] == n and i in (s[1], [s[1], s[2]]) for s in z.get('bdb') or [])
    else: ok = any(p[0] == o['piece'] or p[0] in (i or []) for p in (z.get('macula') or [0, []])[1])
    C['spans whose pick stands'] += ok
    if not ok and shown < 4: shown += 1; print(o['source'], n, o['piece'], i, json.dumps(z, ensure_ascii=False)[:400])
res = {'figures': dict(C), 'lists_that_differ': len(bad), 'examples': bad[:8]}
print(json.dumps(res, ensure_ascii=False, indent=1)); open(RES, 'w', encoding='utf-8', newline='\n').write(json.dumps(res, ensure_ascii=False, indent=1) + '\n')
sys.exit(bool(bad))
