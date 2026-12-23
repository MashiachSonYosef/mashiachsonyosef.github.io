import gzip,json,sys,hashlib,os
S=sys.argv[1]
OLD=S+'/s45/reader/data/route-store'
import glob
NEW=[p for p in glob.glob(S+'/mo/moses-v246/**/route-store',recursive=True)][0]
def sh(k): return hashlib.sha256(k.encode()).hexdigest()[:2]
def rows(store,k):
    p=f'{store}/shards/{sh(k)}.bin'
    return json.loads(gzip.open(p).read()).get(k,[])
def show(k,only=None,n=200):
    for nm,st in (('OLD',OLD),('NEW',NEW)):
        rs=rows(st,k); print(nm,k,len(rs))
        for r in rs:
            if only and r[3] not in only: continue
            f=r[10] if len(r)>10 else None
            print('  ',r[0],r[3],r[4],repr(r[1])[:n], '|', json.dumps(f,ensure_ascii=False)[:260] if f else '')
if __name__=='__main__':
    print(NEW)
    R=S+'/s45/reader'
    for b,lab in (('ii-samuel','7:22:5'),('ii-chronicles','20:35:1'),('ezra','3:5:1')):
        z=json.load(gzip.open(f'{R}/data/zones/{b}.bin'))
        l,n=lab.rsplit(':',1)
        for s in z['sections']:
            if s['label']==l:
                w=[x for x in s['words'] if not x.get('mark')][int(n)-1]
        print(b,lab,{k:v for k,v in w.items()})
        show(w['k'],n=120)
