# which span BDB records have v247's pieces: joined by source and the hash of the text (v247's own join), and by entry id
exec(open('/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/plan/spans-lib.py').read())
import gzip,hashlib
from collections import Counter
P={}
for l in gzip.open(S+'mo/moses-v247/v2/ledgers/all/legends-v1/bdb-abbreviations/bdb-abbreviations-in-the-rows-v1.jsonl.gz','rt'):
    k,rank,m,h,pc,db=json.loads(l); P.setdefault((m,h),(k,rank,pc,db))
c=Counter();seen=set();miss=[]
for b in books():
    d=load(NEW+b+'.json')
    for k,rs in d['keys'].items():
        for r in rs:
            s=r['slots']
            if s[3] not in('M5','M46') or r['row_id'] in seen: continue
            seen.add(r['row_id']); h=hashlib.sha256(s[1].encode()).hexdigest()[:16]
            hit=P.get((s[3],h)); c[(s[3],'met' if hit else 'not met')]+=1
            if hit: c[(s[3],'with a piece' if hit[2] else 'no piece')]+=1
            else: miss.append((s[3],r['units'],k,s[1][:70]))
            if r['row_id'] in('5b8a6da4557ecd1f','03a3446ce2257b97'): print(k,s[3],hit and (hit[0],hit[1],hit[2],hit[3]))
print(c); print(len(miss)); print(miss[:12])
