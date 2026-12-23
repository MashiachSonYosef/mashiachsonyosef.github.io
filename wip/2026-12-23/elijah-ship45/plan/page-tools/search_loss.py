import gzip,json,glob,collections,sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
def load(d):
    o={}
    for p in glob.glob(d+'/en/*.bin'): o.update(json.loads(gzip.decompress(open(p,'rb').read())))
    return o
a=load(S+'/s45/reader/data/search-index'); b=load(S+'/v45/plan/page-tools/sim/data/search-index')
lost=collections.Counter(); ex=[]; n=0; lostf=0; big=0; bigb=0
for f,l in a.items():
    kb={x[0] for x in b.get(f,[])}
    if f not in b: lostf+=1
    for L,by,e,per in l:
        if L not in kb:
            n+=1; lost[' '.join(by)]+=1
            if len(f.split())<=2 and len(ex)<0: ex.append((f,L,by))
for f in b:
    if len(f)>80: big+=1; bigb+=len(f)
print('pairs lost',n,'readings lost whole',lostf,'new keys over 80 chars',big,'chars',bigb,'of',sum(len(f) for f in b)); print(lost.most_common(20))
for q in ['kindness','loyalty','mercy','to create','create','created','house','father','to eat','light','shepherd','king','love','steadfast love','grace','covenant','disgrace','lion','to abhor','vineyard']:
    print(q, 'old',[(x[0],' '.join(x[1]),x[2]) for x in a.get(q,[])][:0], len(a.get(q,[])),'new',len(b.get(q,[])), 'lost', [ (x[0],' '.join(x[1])) for x in a.get(q,[]) if x[0] not in {y[0] for y in b.get(q,[])}][:6])
