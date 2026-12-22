# second-road-v1.py: 22 December 2026 AD. Corpus lane (Moses). The closing pass counted again, written apart from the builder and in another language. It reads the stores itself and holds the builder's lists to them.
# usage: python -I -X utf8 second-road-v1.py <v236 runs> <default picks> <macula tsv> <lattice folder> <legend stages folder> <the builder's out folder>
import sys, json, gzip, glob, hashlib, csv, unicodedata as U
from collections import defaultdict, Counter
RUNS, PICKS, TSV, LAT, STAGES, OUT = sys.argv[1:7]
bad, said = Counter(), {}
def h(s): return hashlib.sha256(s.encode()).hexdigest()[:16]
def jl(p): return [json.loads(l) for l in open(p, encoding='utf8') if l.strip()]
def gz(p): return json.loads(gzip.open(p).read())
def same(name, a, b):
    said[name] = [a, b]
    if a != b: bad[name] += 1

byhash = {}
for p in sorted(glob.glob(RUNS + '/run-1/route-store/shards/*.bin')):
    for k, rows in gz(p).items():
        d = byhash.setdefault(k, {})
        for r in rows: d.setdefault(h(r[1]), []).append(r)
def under(k): return byhash.get(k) or byhash.get(k.rstrip('־')) or {}
C = json.load(open(OUT + '/counts-v1.json', encoding='utf8'))['counts']
PU = defaultdict(dict)
for b, p, *rest in jl(OUT + '/place-units-v1.jsonl'): PU[b][p] = rest

# ---- the default picks: the rows they name, and their units
T = [r for f in ('default-picks-v1/rows-v1.jsonl', 'default-picks-v1.1/rows-added-v1.1.jsonl', 'default-picks-v1.2/rows-added-v1.2.jsonl') for r in jl(PICKS + '/' + f)]
up = [t[3] in byhash.get(t[0], {}) for t in T]
mend = defaultdict(dict)
for f in ('1.1/step-mend-v1.1', '1.2/step-mend-v1.2', '1.2/bdb-mend-v1.2'):
    for o in jl(PICKS + '/default-picks-v' + f + '.jsonl'): mend[o['book'], o['p']].update({k: v for k, v in o.items() if k in ('step', 'bdb')})
mac = {}
for r in csv.DictReader(open(TSV, encoding='utf8', newline=''), delimiter='\t', quoting=csv.QUOTE_NONE):
    n, s = r['strongnumberx'], r['sensenumber']
    mac[r['xml:id']] = [''.join(c for c in U.normalize('NFD', r['text']) if '\u05d0' <= c <= '\u05ea'), ('H' + n + ('.' + s if s else '')) if n else '']
N, G, P, places = Counter(), Counter(), Counter(), 0
for b in PU:
    for g in jl(PICKS + '/default-picks-v1/' + b + '.jsonl'):
        g.update(mend.get((b, g['p']), {})); places += 1
        q = PU[b].get(g['p'])
        if q is None: bad['a place missing'] += 1; continue
        st, bd = g.get('step') or [], g.get('bdb') or []
        ma, ub = (g.get('macula') or [None, []])[1], [x for w in g.get('ubs') or [] for x in w[2]]
        for name, rows in [('step ' + s[1], s[5]) for s in st] + [('macula', m[3]) for m in ma] + [('ubs', u[3]) for u in ub] + [('bdb', x[4]) for x in bd]:
            P[name] += 1; ok = sum(up[i] for i in rows); N[name] += ok; G[name] += len(rows) - ok
        if [s[2] if s[1] == 'r' else [s[2], s[1]] for s in st] != q[0]: bad['step units'] += 1
        if [mac[m[0]] for m in ma] != [x[:2] for x in q[1]]: bad['macula units'] += 1
        if [u[1] for u in ub] != [x if isinstance(x, str) else x[0] for x in q[2]]: bad['ubs units'] += 1
        if [x[1] for x in bd] != [x[0] for x in q[3]]: bad['bdb units'] += 1
K = C['picks']; same('places', places, K['places'])
for name in sorted(P):
    a = K['step'][name[-1]] if name.startswith('step') else K[name]
    same('picks ' + name, P[name], a['picks']); same('rows that stand ' + name, N[name], a.get('rows_named_that_stand', 0)); same('rows that stand no longer ' + name, G[name], a.get('rows_named_that_stand_no_longer', 0))
bdb = {o['entry'] for o in jl(RUNS + '/run-1/bdb-openings-v1.jsonl')}
no = [x[0] for b in PU.values() for q in b.values() for x in q[3] if x[0] not in bdb]
same('bdb picks whose entry has no row', len(no), K['bdb']['its_entry_has_no_row']); same('bdb entries with no row', len(set(no)), K['bdb']['entries_with_no_row'])

# ---- how often the first row by rank is of the place's own unit, from the lists of v239 and v243
LG = '/v2/ledgers/all/legends-v1/'
def lines(p): return [json.loads(l) for l in gzip.open(p, 'rt', encoding='utf8')]
def units(p, at): return {o['k']: sorted((r[0], r[1], {x[0] if at == 2 else x for x in r[at]}) for r in o['rows']) for o in lines(p)}
def tally(name, picks, U_):
    n = Counter()
    for k, u in picks:
        rows = U_.get(k, [])
        if len({tuple(sorted(r[2])) for r in rows}) < 2: continue
        n['several'] += 1; n['first'] += u in rows[0][2]
    same(name + ' picks on a key with several units', n['several'], K[name]['on_a_key_with_several_units']); same(name + ' first row by rank is of the unit', n['first'], K[name]['the_lowest_rank_is_of_the_unit'])
tally('macula', ((x[0], x[1]) for b in PU.values() for q in b.values() for x in q[1]), units(STAGES + '/stage-v243' + LG + 'macula/macula-rows-v1.jsonl.gz', 2))
ub = units(STAGES + '/stage-v239' + LG + 'ubs/ubs-row-meanings-v1.jsonl.gz', 3); home = defaultdict(list)
for k in byhash:
    for r in ub.get(k, []):
        for u in r[2]:
            if k not in home[u]: home[u].append(k)
lemma = {m['id']: ''.join(c for c in U.normalize('NFD', e['lemma']) if 'א' <= c <= 'ת') for e in lines(STAGES + '/stage-v239' + LG + 'ubs/ubs-meanings-v0.9.2.jsonl.gz') for m in e['meanings']}
tally('ubs', ((lemma[x] if lemma[x] in home[x] else home[x][0], x) for b in PU.values() for q in b.values() for x in q[2] if isinstance(x, str)), ub)

# ---- the witnessed orders
IS = {'M9', 'M14', 'M5', 'M46', 'M4', 'M19', 'M3', 'M18', 'M17', 'M97', 'M33', 'M7', 'M45'}
w = Counter()
for p in glob.glob(RUNS + '/witnessed-1/*.bin'):
    for col, v in gz(p)['columns'].items():
        for k, m in v['m_entries'].items():
            alt = m.get('alt') or {}
            for place, t, by in (('first', v['entries'][k], m.get('by') or []), ('second', alt.get('text'), alt.get('by') or [])):
                if t is None: continue
                w[col, place, 'readings'] += 1
                if not IS & set(by): continue
                rows = byhash.get(k[:-1] if k.endswith('\u05be') else k, {}).get(h(t), [])
                w[col, place, 'met' if any(r[3] in by and r[3] in IS for r in rows) else 'met_under_another_source' if rows else 'not_met'] += 1
for (c, pl, n), v in sorted(w.items()): same(f'{c} {pl} {n}', v, C['witnessed'][c][pl].get(n, 0))
same('readings not met, in the list', sum(v for (c, pl, n), v in w.items() if n == 'not_met'), len(jl(OUT + '/witnessed-not-met-v1.jsonl')))

# ---- the lattice
lab = {v['label']: m for m, v in json.load(open(RUNS + '/run-1/route-store/index.json', encoding='utf8'))['m_sources'].items() if m in IS}
cards = defaultdict(set)
for p in sorted(glob.glob(LAT + '/routes-*-v12.jsonl.gz')):
    for l in gzip.open(p, 'rt', encoding='utf8'):
        o = json.loads(l)
        for c in o['routes']:
            for s in c.get('sources') or []:
                if s in lab: cards[lab[s]].add((o['key'], c['text']))
listed = defaultdict(set)
for k, m, left in jl(OUT + '/lattice-cards-now-inside-v1.jsonl'):
    for x, rows in left:
        listed[m].add((k, x))
        for r in rows:
            if not any(q[0] == r[0] and q[3] == m for q in under(k).get(r[1], [])): bad['a card said to be inside a row that is not there'] += 1
for m, s in sorted(cards.items()):
    a = C['lattice']['by_source'][m]
    met = sum(any(r[3] == m for r in under(k).get(h(t), [])) for k, t in s)
    same('lattice cards ' + m, len(s), a['cards']); same('lattice met ' + m, met, a.get('met', 0))
    if not listed[m] <= {(k, h(t)) for k, t in s}: bad['a listed card not in the lattice'] += 1
print(json.dumps({'held_side_by_side': said, 'numbers_held': len(said), 'wrong': dict(bad)}, ensure_ascii=False, indent=1))
