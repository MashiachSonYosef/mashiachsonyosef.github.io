import statistics as st
src=open('/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/plan/legends-draft/probe3.py').read().split("# M5")[0]
exec(src)
byent=defaultdict(list)
for (k,rk,m,h),v in ent:
    for e in v: byent[(m,e if isinstance(e,str) else e[0])].append((k,rk,m,h))
ab={}
for l in gzip.open(A+'bdb-abbreviations-in-the-rows-v1.jsonl.gz'):
    r=json.loads(l); ab[(r[0],r[1],r[2],r[3])]=r
no5=[(i,tidy(e['text'])) for i,e in O.items() if ('M5',i) not in byent]
import random; random.seed(3)
print('M5 no row, lengths', st.quantiles([len(t) for _,t in no5],n=10))
for x in random.sample(no5,12): print('  ',x[0],x[1][:160])
no46=[(i,re.sub(r'\s+',' ',printable(ktext(e)))) for i,e in U.items() if ('M46',i) not in byent]
print('M46 no row, lengths', st.quantiles([len(t) for _,t in no46],n=10))
for x in random.sample(no46,12): print('  ',x[0],x[1][:260])
# an entry with several rows: do the pieces agree?
bad=0;multi=0
for (m,i),rs in byent.items():
    if len(rs)>1:
        multi+=1
        s=set(json.dumps(ab[r][4:]) for r in rs)
        if len(s)>1: bad+=1
print('entries with several rows',multi,'whose pieces differ',bad)
for m in('M5','M46'):
    ds=[len({p[0] for p in ab[r][4]}) for r in ab if r[2]==m]
    print(m,'distinct lines a row: mean',round(st.mean(ds),1),'deciles',st.quantiles(ds,n=10),'max',max(ds))
db=[r for r in ab.values() if r[5]]
print('rows with a doubt',len(db),'doubts',sum(len(r[5]) for r in db)); print(Counter((d[0],tuple(d[3])) for r in db for d in r[5]).most_common())
L={o['n']:o for o in json.load(open(A+'bdb-abbreviations-v1.json'))['lines']}
import collections
asis=Counter((p[0],p[1],r[2]) for r in ab.values() for p in r[4])
def plain(b,rz): return (b or '')+(rz or '')
sq=lambda s:re.sub(r'\s','',s)
forms={n:{sq(plain(*f)) for f in o['forms']} for n,o in L.items()}
un=Counter()
for (n,s,m),c in asis.items():
    if sq(s) not in forms[n]: un[(n,s,L[n]['line'][:60],m)]+=c
print('pieces whose letters are not a form of the line',sum(un.values()),'kinds',len(un))
for x in un.most_common(60): print(x)
