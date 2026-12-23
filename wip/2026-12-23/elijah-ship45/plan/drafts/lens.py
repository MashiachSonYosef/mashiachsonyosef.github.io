import json,gzip,sys,glob,os,collections
S=sys.argv[1]; N=S+'/mo/moses-v249/v2/ledgers/all/witnessed-whole-v1.3/'; Z=S+'/s45/reader/data/zones/'
C=collections.defaultdict(collections.Counter)
for f in sorted(glob.glob(N+'*.bin')):
    b=os.path.basename(f)[:-4]; n=json.loads(gzip.open(f).read()); z=json.loads(gzip.open(Z+b+'.bin').read())
    w=collections.Counter()
    for s in z.get('sections',[]):
        for x in s.get('words',[]):
            if x.get('k'): w[x['k']]+=1
            for r in x.get('w') or []:
                if r.get('k'): w[r['k']]+=1
    for col,c in n['columns'].items():
        for k,t in c['entries'].items():
            m=c['m_entries'][k]; C[col]['entries']+=1; C[col]['words']+=w[k]
            for L in (200,1000,5000):
                if len(t)>L: C[col][f'>{L}']+=1; C[col][f'words >{L}']+=w[k]
            if len(t)>200: C[col]['>200 '+m['row'][1]]+=1
            if len(m['by'])>1 and len(m['works'])==1: C[col]['two editions, one work: words']+=w[k]
            if len(m['works'])>1: C[col]['more than one work: words']+=w[k]
for c,x in C.items(): print(c,dict(x))
