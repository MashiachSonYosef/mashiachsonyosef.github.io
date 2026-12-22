# second-road-v1.py: 22 December 2026 AD. Corpus lane (Moses). The served M3 rows met again, written another way: the served rows are read first, and the table is then walked once, each line looking for its row.
# usage (cwd = this folder): python -I -X utf8 second-road-v1.py <macula-hebrew folder> <route-store dir> <out dir of the builder>
import sys, os, re, csv, json, gzip, hashlib, collections, unicodedata
D, S, O = sys.argv[1:4]; fails = []
def let(s): return re.sub('[^א-ת]', '', unicodedata.normalize('NFD', s))
def sq(s): return ' '.join(s.split())
def sha(t): return hashlib.sha256(t.encode()).hexdigest()[:16]
served = {}; others = collections.defaultdict(set)
for f in sorted(os.listdir(os.path.join(S, 'shards'))):
    if f.endswith('.bin'):
        for k, rs in json.load(gzip.open(os.path.join(S, 'shards', f), 'rt', encoding='utf8')).items():
            for r in rs:
                if r[3] == 'M3': served[k, sq(r[1])] = (r[0], r[1])
                others[k].add(sq(r[1]).lower())
places = collections.defaultdict(collections.Counter); left = collections.defaultdict(collections.Counter); n = 0
csv.field_size_limit(10 ** 8)
with open(os.path.join(D, 'macula-hebrew.tsv'), encoding='utf8', newline='') as h:
    for e in csv.DictReader(h, delimiter='\t', quoting=csv.QUOTE_NONE):
        n += 1; x = (let(e['text']), sq(e['english']))
        if all(x): (places if x in served else left)[x]['.'.join(p for p in ('H' + e['strongnumberx'] if e['strongnumberx'] else '', e['sensenumber']) if p)] += 1
got = {}; agree = 0
for l in open(os.path.join(O, 'macula-rows-v1.jsonl'), encoding='utf8'):
    o = json.loads(l); got.update({(o['k'], g[0]): g for g in o['rows']})
if len(got) != len(served): fails.append(['rows', len(got), len(served)])
for (k, t), (rank, text) in served.items():
    g = got.get((k, rank)); w = places.get((k, t)); ok = bool(g and w) and g[1] == sha(text) and dict(map(tuple, g[2])) == dict(w) and [y for _, y in g[2]] == sorted(w.values(), reverse=True); agree += ok
    if not ok: fails.append([k, t, g, dict(w or {})])
mine = {(k, t): dict(w) for (k, t), w in left.items()}; theirs = {}; none = 0
for l in open(os.path.join(O, 'macula-not-served-v1.jsonl'), encoding='utf8'):
    o = json.loads(l)
    for t, s, by in o['not_served']:
        theirs[o['k'], t] = dict(map(tuple, s)); none += by is None
        if (by is None) == (t.lower() in others[o['k']]): fails.append([o['k'], t, by])
if mine != theirs: fails.append(['not served', len(mine), len(theirs)])
res = {'lines_of_the_table': n, 'rows_agree': agree, 'not_served_agree': sum(theirs.get(x) == w for x, w in mine.items()), 'of_them_in_no_row_of_the_key': none, 'fails': len(fails)}
print(json.dumps(res)); [print(json.dumps(x, ensure_ascii=False)[:300]) for x in fails[:12]]
json.dump(res, open('second-road-v1.json', 'w', newline='\n'), indent=1)
