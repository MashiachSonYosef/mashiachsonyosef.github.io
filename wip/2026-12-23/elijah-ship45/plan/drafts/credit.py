import gzip,json,sys,collections,os
R=sys.argv[1]
ix=json.load(open(R+'/data/default-picks/index.json'))
tot=collections.Counter(); cls=collections.Counter(); ex=collections.defaultdict(list); lens=collections.Counter()
for b in ix['books']:
    z=json.load(gzip.open(f'{R}/data/zones/{b}.bin')); r=json.load(gzip.open(f'{R}/data/resting-lines/{b}.json.gz'))
    sw={x[0]:x for x in ix['books'][b]['step_words']}; lv={x[0] for x in ix['books'][b]['step_leaves']}
    n0=0
    for si,sec in enumerate(z['sections']):
        ws=sec['words']; over={}
        for u in r['sections'][si][1]:
            for e in range(u[0],u[0]+u[1]): over[e]=u
        k=0
        for ei,w in enumerate(ws):
            if w.get('mark'): continue
            k+=1; n=n0+ei+1; u=over.get(ei)
            cr=u[3] if u else 'NO LINE'
            pg=w.get('pg') or []
            ans=bool(pg) and all(str((p or {}).get('g') or '').strip() for p in pg)
            c=('pair' if w.get('kq') else 'word')+'|'+('run' if u and u[1]>1 else 'one')+'|'+('stands' if n in sw and len(sw[n])==3 else 'pg' if ans else 'step_words' if n in sw else 'leaf' if n in lv else 'neither')
            tot[cr]+=1; cls[(c,cr)]+=1
            if len(ex[(c,cr)])<3: ex[(c,cr)].append((b,sec['label'],k,u[2] if u else None, sw.get(n)))
        n0+=len(ws)
print(sum(tot.values())); print(tot.most_common(40))
for k,v in sorted(cls.items(), key=lambda x:-x[1]): print(v,k,ex[k])
