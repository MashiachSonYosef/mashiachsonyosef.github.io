# every one of v247's 342 doubts and every piece's line, held to the draft keys: by row (r/) and by entry (o/, u/)
import json,gzip,glob,hashlib
from collections import Counter
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'; D=S+'/v45/plan/legends-draft/'
A=S+'/mo/moses-v247/v2/ledgers/all/legends-v1/bdb-abbreviations/'
R={};E={}
for f in glob.glob(D+'legend-keys-v1/r/*.json'):
    for k,v in json.load(open(f)).items():
        assert hashlib.sha256(k.encode()).hexdigest()[:2]==f[-7:-5]
        for a,i in v.items(): R[(k,a)]=i
for f in glob.glob(D+'legend-keys-v1/[ou]/*.json'): E.update(json.load(open(f)))
ent={tuple(k):[e if isinstance(e,str) else e[0] for e in v] for k,v in json.load(open(D+'bdb-row-entries.tmp.json'))}
lines=lambda items:{n for x in items for n in ([x] if isinstance(x,int) else x[1] if isinstance(x[1],list) else [x[0]])}
c=Counter()
for l in gzip.open(A+'bdb-abbreviations-in-the-rows-v1.jsonl.gz'):
    k,rk,m,h,ps,ds=json.loads(l); it=R.get((k,h),[])
    want={p[0] for p in ps}|{n for d in ds for n in d[3]}
    c['rows']+=1; c['row lines wrong']+=lines(it)!=want
    ids=[i for i in ent[(k,rk,m,h)]]; es=[E[i][0] for i in ids if i in E]
    for d in ds:
        c['doubts']+=1; c['doubt with both lines, by row']+=[d[0],d[3]] in it; c['doubt with both lines, by entry']+=any([d[0],d[3]] in e for e in es); c['doubt whose entry is not on the card']+=not es
    for e in es: c['entries']+=1; c['entry lines wrong']+=lines(e)!=want
print(dict(c))
