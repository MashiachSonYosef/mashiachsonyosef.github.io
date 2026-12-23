import json,gzip,sys,glob,os,collections
S=sys.argv[1]
N=S+'/mo/moses-v249/v2/ledgers/all/witnessed-whole-v1.3/'; O=S+'/s45/reader/data/witnessed-orders-v2.7/'; Z=S+'/s45/reader/data/zones/'
g=lambda o:len(gzip.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9))
r=lambda o:len(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode())
for b in ['amos','genesis','psalms']:
    n=json.loads(gzip.open(N+b+'.bin').read()); o=json.loads(gzip.open(O+b+'.bin').read()); z=json.loads(gzip.open(Z+b+'.bin').read())
    print('==',b,'v1.3 file',os.path.getsize(N+b+'.bin'),'v2.7',os.path.getsize(O+b+'.bin'),'zone',os.path.getsize(Z+b+'.bin'))
    cols=n['columns']
    print(' entries gz',g({c:x['entries'] for c,x in cols.items()}),' m gz',g({c:x['m_entries'] for c,x in cols.items()}),'raw m',r({c:x['m_entries'] for c,x in cols.items()}))
    def strip(m,drop): return {k:v for k,v in m.items() if k not in drop}
    def sub(m,f):
        m=dict(m)
        for a in('alt','alt_by_work'):
            if m.get(a): m[a]=f(m[a])
        return m
    noalt={c:{k:strip(m,('alt','alt_by_work')) for k,m in x['m_entries'].items()} for c,x in cols.items()}
    print(' m without alts gz',g(noalt))
    print(' m without row,works,built gz',g({c:{k:sub(strip(m,('row','works','built_from_row')),lambda a:strip(a,('row','works'))) for k,m in x['m_entries'].items()} for c,x in cols.items()}))
    print(' m, alts without text gz',g({c:{k:sub(strip(m,('works','built_from_row')),lambda a:strip(a,('text','works'))) for k,m in x['m_entries'].items()} for c,x in cols.items()}))
    L=sorted((len(m['alt']['text']) for x in cols.values() for m in x['m_entries'].values() if m.get('alt')),reverse=True); print(' alt lengths max',L[:3],'median',L[len(L)//2],'sum',sum(L),'over 200:',sum(1 for x in L if x>200))
    who=collections.Counter()
    for x in cols.values():
        for m in x['m_entries'].values():
            for a in('alt','alt_by_work'):
                if m.get(a): who[(a,m[a]['row'][1])]+=len(m[a]['text'])
    print(' alt chars by source',who.most_common(8))
    L=sorted((len(t) for x in cols.values() for t in x['entries'].values()),reverse=True); print(' value lengths max',L[:3],'median',L[len(L)//2],'sum',sum(L),'over 200:',sum(1 for x in L if x>200))
    print(' zone: gloss',g(z['gloss']),'gloss_m',g(z['gloss_m']),'orders',{c:g(x) for c,x in z['gloss_orders'].items()},'m_orders',{c:g(x) for c,x in z['gloss_m_orders'].items()})
