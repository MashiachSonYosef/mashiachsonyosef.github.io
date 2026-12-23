import gzip,json,glob,re,unicodedata
from collections import Counter
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
R=S+'/s45/reader/data/place-answers-v1/page/entries/'
c=Counter(); ex=[]; inopen=Counter()
for f in sorted(glob.glob(R+'u/*.json.gz')):
    for i,e in json.load(gzip.open(f))['entries'].items():
        hk=((e.get('blocks') or [{}])[0].get('head') or {}).get('k')
        for x,p in enumerate(e['k']):
            if isinstance(p,str): c['str']+=1; continue
            c[(p[0],len(p),tuple(type(q).__name__ for q in p[1:]))]+=1
            if len(p)>2 and sum(isinstance(q,str) for q in p[1:])>1:
                if hk and hk[0]<=x<=hk[1]: inopen[(p[0])]+=1; ex.append((i,p)) 
print(c.most_common(40)); print('in the opening, runs with a second string',inopen); print(ex[:12])
