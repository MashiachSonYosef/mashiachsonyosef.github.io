# second-road-v1.py: 23 December 2026 AD. Corpus lane (Moses). Every shard and book of the build against the ones before.
# usage: python -I -X utf8 second-road-v1.py <old shards> <old witnessed> <build>
import sys, os, gzip, json, hashlib
S, W, B = sys.argv[1:4]
wrong = rows = n = 0
v = hashlib.sha256()
def raw(f):
    with open(f, 'rb') as h: return h.read()
def rd(f): return json.loads(gzip.decompress(raw(f)).decode('utf-8'))
def H(b): return hashlib.sha256(b).hexdigest()
def bad(*a):
    global wrong
    wrong += 1; print(*a)
for f in sorted(os.listdir(S)):
    p = os.path.join(B, 'shards', f); has = os.path.exists(p); old = rd(os.path.join(S, f))
    v.update(raw(p if has else os.path.join(S, f)))
    mine = [r for l in old.values() for r in l if r[3] == 'M97']
    if bool(mine) != has: bad('shard', f)
    for r in mine: r[4] = '1848'; rows += 1
    if has:
        new = rd(p)
        if new != old or list(new) != list(old): bad('differs', f)
F = json.loads(raw(os.path.join(B, 'figures-v1.json')))
if v.hexdigest()[:12] != F['store_now'] or rows != F['rows']: bad('version or rows')
def walk(o):
    c = 0
    if isinstance(o, dict):
        if isinstance(o.get('row'), list) and o['row'][1] == 'M97': o['wy'] = '1848'; c = 1
        o = list(o.values())
    return c + sum(walk(x) for x in o if isinstance(x, (dict, list))) if isinstance(o, list) else c
ix, ox = json.loads(raw(os.path.join(B, 'witnessed-orders-v1.3', 'index.json'))), json.loads(raw(os.path.join(W, 'index.json')))
for f in sorted(x for x in os.listdir(W) if x.endswith('.bin')):
    p = os.path.join(B, 'witnessed-orders-v1.3', f); old = rd(os.path.join(W, f)); c = walk(old); n += c; b = f[:-4]
    if bool(c) != os.path.exists(p): bad('book', f); continue
    if not c: continue
    new = rd(p); ox['books'][b]['sha256'] = H(raw(p))
    for col, q in new['columns'].items():
        h = H(json.dumps(q['m_entries'], ensure_ascii=False, separators=(',', ':')).encode())
        if h != q['m_sha256']: bad('hash', f, col)
        old['columns'][col]['m_sha256'] = h; ox['books'][b]['columns'][col]['m_sha256'] = h
    if new != old: bad('book differs', f)
if ox != ix: bad('index')
print(f'{rows} rows, {n} second readings, store {v.hexdigest()[:12]}, {wrong} wrong'); sys.exit(1 if wrong else 0)
