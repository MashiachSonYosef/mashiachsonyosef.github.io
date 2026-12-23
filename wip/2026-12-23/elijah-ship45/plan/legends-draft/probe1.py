import gzip,json,hashlib,glob,re,sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
R=S+'/s45/reader/data/place-answers-v1/page/entries/'
rows=[json.loads(l) for l in gzip.open(S+'/mo/moses-v247/v2/ledgers/all/legends-v1/bdb-abbreviations/bdb-abbreviations-in-the-rows-v1.jsonl.gz')]
H={}
for r in rows: H.setdefault((r[2],r[3]),[]).append((r[0],r[1]))
print('rows',len(rows),'distinct hashes', len(H))
from collections import Counter
sha=lambda t:hashlib.sha256(t.encode()).hexdigest()[:16]
c=Counter(); ex=[]
seen=set()
for f in sorted(glob.glob(R+'t/*.json.gz')):
    F=json.load(gzip.open(f))
    if f.endswith('000.json.gz'): print(F.keys(), list(F['entries'].keys()))
    for i,e in F['entries'].get('openscriptures_bdb_1906',{}).items():
        if i in seen: continue
        seen.add(i); t=e['text']
        for name,fn in (('raw',lambda t:t),('strip',str.strip),('ws',lambda t:re.sub(r'\s+',' ',t).strip())):
            if ('M5',sha(fn(t))) in H: c[name]+=1; break
        else:
            c['none']+=1
            if len(ex)<4: ex.append((i,t[:200]))
print(len(seen),c); print(ex)
