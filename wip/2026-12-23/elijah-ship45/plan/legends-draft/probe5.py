import gzip,json,hashlib
from collections import Counter
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
V=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store/'
ix=json.load(open(V+'index.json'))
print([k for k in ix]); 
for m in ('M3','M4','M5','M7','M9','M14','M17','M18','M19','M33','M45','M46','M97'):
    s=ix['m_sources'][m]; print(m,json.dumps(s,ensure_ascii=False)[:500])
c=Counter(); shown=Counter(); fk=Counter(); lens={}
import glob
for f in sorted(glob.glob(V+'shards/*.bin'))[:40]:
    d=json.loads(gzip.decompress(open(f,'rb').read()))
    for k,rows in d.items():
        for r in rows:
            fk.update((r[3],x) for x in (r[10] or {}) ) if len(r)>10 else None
            if r[3] in('M5','M46','M33','M45','M97','M9','M14','M17','M19','M3','M4','M18') and shown[r[3]]<2 and (len(r[1])<200):
                shown[r[3]]+=1; print(k,json.dumps(r,ensure_ascii=False)[:600])
print(sorted(fk.items()))
