import gzip,json,os,collections,re
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
old=S+'/s45/reader/data/route-store'; new=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store'
ix=json.load(open(new+'/index.json'))['m_sources']
def rd(d):
    o={}
    for f in os.listdir(d+'/shards'): o.update(json.loads(gzip.decompress(open(d+'/shards/'+f,'rb').read())))
    return o
A=rd(old);B=rd(new)
st=collections.defaultdict(lambda:[0]*12)
def add(D,i):
    for k,rs in D.items():
        for r in rs:
            s=st[r[3]]; t=r[1] or ''; s[i]+=1; s[i+1]+=len(t); s[i+2]=max(s[i+2],len(t)); s[i+3]+= '/' in t; s[i+4]+= len(t)>120
add(A,0);add(B,5)
same=collections.Counter()
for k,rs in B.items():
    o={(r[0],r[3],r[1]) for r in A.get(k,[])}
    for r in rs: same[r[3]]+= (r[0],r[3],r[1]) in o
print('M | rows old new same | mean len old new | max old new | with / old new | >120ch old new | label')
for m,s in sorted(st.items(),key=lambda x:-x[1][5]):
    print(m,'|',s[0],s[5],same[m],'|',round(s[1]/max(1,s[0])),round(s[6]/max(1,s[5])),'|',s[2],s[7],'|',s[3],s[8],'|',s[4],s[9],'|',ix.get(m,{}).get('label','?')[:70],'|',ix.get(m,{}).get('ledger') and 'ledger')
print('keys only old',len(set(A)-set(B)),'only new',len(set(B)-set(A)))
