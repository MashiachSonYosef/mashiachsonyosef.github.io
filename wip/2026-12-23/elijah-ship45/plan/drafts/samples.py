import gzip,json,sys
S=sys.argv[1]; R=S+'/s45/reader'; D=S+'/mo/moses-v248/v2/ledgers/all/default-picks/default-picks-v2/'; ST=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store'
import hashlib
P=["genesis 1:1:1","genesis 1:1:2","genesis 1:1:3","genesis 1:1:4","genesis 1:7:1","genesis 4:9:6","genesis 8:20:8","genesis 14:17:9","exodus 4:2:4","leviticus 1:1:1","leviticus 1:1:2","leviticus 1:1:3","deuteronomy 10:6:4","ruth 1:8:7","ruth 1:8:13","ii-samuel 6:10:15","ii-samuel 6:10:16","ii-samuel 7:22:4","ii-samuel 7:22:5","ii-kings 6:25:16","ii-kings 6:25:17","isaiah 30:29:1","isaiah 30:29:5","isaiah 30:29:9","isaiah 30:29:11","psalms 10:5:2","psalms 23:1:1","psalms 23:1:3","psalms 23:1:4","psalms 23:1:6","psalms 44:15:6","ezra 3:5:1","ii-chronicles 20:35:1","amos 1:5:10","amos 1:4:6","daniel 2:43:1","judges 1:27:14","daniel 3:31:12"]
rows=[json.loads(l) for l in gzip.open(D+'rows-v2.jsonl.gz')]
cache={}
def row(i):
    k,rk,m,h=rows[i]; s=hashlib.sha256(k.encode()).hexdigest()[:2]
    if s not in cache: cache[s]=json.loads(gzip.open(f'{ST}/shards/{s}.bin').read())
    g=[x for x in cache[s][k] if x[0]==rk and x[3]==m and hashlib.sha256(x[1].encode()).hexdigest()[:16]==h][0]
    also=[a[0] for a in ((g[10] or {}).get('also') or [])] if len(g)>10 and g[10] else []
    return f"{m} r{rk} «{g[1][:46]}{'…' if len(g[1])>46 else ''}»{' also '+','.join(also) if also else ''}"
want={}
for p in P:
    b,l=p.split(' '); want.setdefault(b,[]).append(l)
out={}
for b,ls in want.items():
    z=json.load(gzip.open(f'{R}/data/zones/{b}.bin')); rec=json.load(gzip.open(f'{R}/data/resting-lines/{b}.json.gz'))
    bf=json.load(gzip.open(f'{R}/data/default-picks/{b}.bin'))
    led={json.loads(l)['p']:json.loads(l) for l in gzip.open(D+b+'.jsonl.gz')}
    n=0
    for si,s in enumerate(z['sections']):
        k=0
        for ei,w in enumerate(s['words']):
            n+=1
            if w.get('mark'): continue
            k+=1; lab=f"{s['label']}:{k}"
            if lab not in ls: continue
            u=[u for u in rec['sections'][si][1] if u[0]<=ei<u[0]+u[1]]
            d=led[lab]; at=bf['places'][n-1]
            o={'he':w.get('s'),'kq':bool(w.get('kq')),'line':u[0][2] if u else None,'cr':u[0][3] if u else None}
            if u and u[0][1]>1: o['run']=u[0][1]
            o['step']=[[x[1],x[4],[row(i) for i in x[5]]] for x in d['step']]
            o['macula']=[d['macula'][0],[[pc[2],[row(i) for i in pc[3]]] for pc in d['macula'][1]]] if d['macula'] else None
            o['ubs']=[[x[2],[row(i) for i in x[3]]] for pc in d['ubs'] for x in pc[2]]
            o['bdb']=[[x[2],x[5],[row(i) for i in x[4]]] for x in d['bdb']]
            out[b+' '+lab]=o
for p in P:
    o=out[p]; print('##',p,o['he'],'pair' if o['kq'] else ''); print('  LINE',repr(o['line']),o['cr'],o.get('run',''))
    for x in o['step']: print('  STEP',x)
    print('  MACULA',o['macula'])
    for x in o['ubs']: print('  UBS',x)
    for x in o['bdb']: print('  BDB',x)
