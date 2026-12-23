# second-road-v1.py — 23 December 2026 AD. Corpus lane (Moses). Makes both files again from RULE.md and holds them against the build.
# usage: python -I -X utf8 second-road-v1.py <v0.9.2 json> <v0.9.4 json> <build folder>
import sys, json, re, os
from collections import defaultdict
F2, F4, RUN = sys.argv[1:4]
HV, VH = 'ֹו', 'וֹ'
def norm(s): return ' '.join((s or '').replace(HV, VH).split())
def strong(e): return sorted(c for c in set(e['StrongCodes']) if re.fullmatch(r'[HA]\d{4}[a-z]?', c))
def load(f):
    with open(f, encoding='utf-8-sig') as h: return json.load(h)
def facts(m):
    s = [x for x in m['LEXSenses'] if x['LanguageCode'] == 'en'][0]
    return dict(id=m['LEXID'], d=(norm(s['DefinitionShort']), norm(s['DefinitionLong'])), g=tuple(norm(x) for x in s['Glosses'] or []), raw=s['Glosses'] or [], r=frozenset(m['LEXReferences'] or []))
def meanings(e): return [facts(m) for b in e['BaseForms'] for m in b['LEXMeanings']]
old, new = load(F2), load(F4)
index, words = {}, defaultdict(list)
for e in new:
    index[(norm(e['Lemma']), frozenset(e['StrongCodes']))] = e; words[norm(e['Lemma'])].append(e)
assert len(index) == len(new)
def pick(xs, ys, ok):
    """one to one: for each x the y with most shared, only if it is alone at the top, and only if x is alone at the top for y"""
    best = {}
    for x in xs:
        l = [(len(x['r'] & y['r']), y['id']) for y in ys if ok(x, y)]
        if l:
            top = max(n for n, _ in l); at = [i for n, i in l if n == top]
            best[x['id']] = (top, at[0] if len(at) == 1 else None)
    out = {}
    for x, (n, y) in best.items():
        if y is None: continue
        if all(not (m >= n and z == y) for w, (m, z) in best.items() if w != x): out[x] = (y, n)
    return out, best
mine, used, seen = [], set(), set()
for e in old:
    t = index.get((norm(e['Lemma']), frozenset(e['StrongCodes'])))
    if t is None and not strong(e) and len(words[norm(e['Lemma'])]) == 1: t = words[norm(e['Lemma'])][0]
    xs, ys = meanings(e), meanings(t) if t else []
    if t: assert t['MainId'] not in seen; seen.add(t['MainId'])
    full, got, asked = {y['id']: y for y in ys}, {}, set()
    for by, ok in (('definition and glosses', lambda x, y: x['d'] == y['d'] and x['g'] == y['g']),
                   ('definition', lambda x, y: any(x['d']) and x['d'] == y['d']),
                   ('glosses', lambda x, y: x['g'] == y['g'] and x['r'] & y['r'])):
        taken = {y for y, _, _ in got.values()}
        res, best = pick([x for x in xs if x['id'] not in got], [y for y in ys if y['id'] not in taken], ok)
        for x, (y, n) in res.items(): got[x] = (y, n, by)
        asked |= set(best)
    taken = {y for y, _, _ in got.values()}; used |= taken
    for x in xs:
        o = {'from': x['id'], 'to': None, 'by': None, 'word': e['Lemma'], 'strong': strong(e), 'glosses': x['raw']}
        if x['id'] in got:
            y, n, by = got[x['id']]; o.update(to=y, by=by, references=[len(x['r']), len(full[y]['r']), n])
        else:
            c = [(len(x['r'] & y['r']), y) for y in ys if y['id'] not in taken and x['r'] & y['r']]
            if x['id'] in asked: o['asked'] = True
            if c:
                n = max(k for k, _ in c); y = [y for k, y in c if k == n][0]
                o['candidate'] = {'id': y['id'], 'glosses': y['raw'], 'references': [len(x['r']), len(y['r']), n]}
        mine.append(o)
def lines(f):
    with open(os.path.join(RUN, f), encoding='utf-8') as h: return [json.loads(l) for l in h]
built = lines('ubs-ids-v0.9.2-to-v0.9.4-v1.jsonl'); wrong = 0
for a, b in zip(mine, built, strict=True):
    asked = a.pop('asked', False); und = b.pop('undecided', False)
    if a != b or (und and not asked): wrong += 1; print('differs', a, b)
fresh = [{'id': m['id'], 'word': e['Lemma'], 'strong': sorted(set(e['StrongCodes'])), 'glosses': m['raw'], 'references': len(m['r']), 'entry': 'in both versions' if e['MainId'] in seen else 'new'} for e in new for m in meanings(e) if m['id'] not in used]
f = lines('ubs-meanings-only-in-v0.9.4-v1.jsonl')
if f != fresh: wrong += 1; print('the second file differs')
to = [b['to'] for b in built if b['to']]
if len(to) != len(set(to)): wrong += 1; print('a meaning of v0.9.4 is named twice')
print(f'{len(built)} lines and {len(f)} lines made again, {len(to)} joined, {wrong} wrong'); sys.exit(1 if wrong else 0)
