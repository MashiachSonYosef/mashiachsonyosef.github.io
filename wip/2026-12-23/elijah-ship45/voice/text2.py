import json,gzip,re
R='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s47/reader/data/'
r=json.loads(gzip.open(R+'resting-lines/genesis.json.gz').read())
P=re.compile(r'^(my|your|his|her|its|our|their)$',re.I); out=[]
for lab,ls in r['sections'][:5]:
    ws=[]
    for l in ls:
        p=[x.strip() for x in l[2].split(' + ')]
        i=1
        while i<len(p):
            if P.match(p[i]): p[i-1],p[i]=p[i],p[i-1]
            i+=1
        p=[x for x in p if x!='[the]']; ws.append(re.sub(r'<[^>]*>|[\[\]]','',' '.join(p)).strip())
    out.append((lab,' '.join(x for x in ws if x))); print(lab,out[-1][1])
z=json.loads(gzip.open(R+'zones/genesis.bin').read()); heb=[]
for s in z['sections'][:5]:
    t=' '.join(w.get('s') or '' for w in s['words']); heb.append((s['label'],re.sub(r'[\u0591-\u05af\u05bd]','',t).replace('\u05be ','-').replace(' \u05c3','').strip()))
json.dump({'en':out,'he':heb},open('text.json','w'),ensure_ascii=False)
