import gzip,json,glob,collections,os
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
for kind in ('commentary','book'):
    c=collections.Counter(); L=[]; n=0; words=0; uses=collections.Counter(); by=collections.Counter()
    for p in sorted(glob.glob(S+'/s45/reader/data/zones/*.bin')):
        b=os.path.basename(p)
        if b.startswith('fixture') or '.lattice.' in b or '.volume.' in b or '.hoh.' in b: continue
        if ('.commentary.' in b)!=(kind=='commentary'): continue
        z=json.loads(gzip.decompress(open(p,'rb').read()))
        g=z.get('gloss') or {}; gm=z.get('gloss_m') or {}
        if kind=='commentary' and n==0: print(b,list(z)); 
        n+=1
        for k,t in g.items():
            m=gm.get(k) or {}
            ids=m.get('by') or [m.get('m')]
            c[m.get('m')]+=1; L.append((len(t),k,t[:80],b))
            if '/' in t: by['slash']+=1
    L.sort(reverse=True)
    print(kind,n,'zones; gloss keys',sum(c.values()),'len p50/p90/p99/max',L[len(L)//2][0],L[len(L)//10][0],L[len(L)//100][0],L[0][0])
    for k,v in c.most_common(14): print('   ',v,k)
    print(by)
