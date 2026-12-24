# the English under each word, in the page's order, broken where the word's own accent divides: 3 the verse's half, 2 a clause, 1 a phrase
import json,gzip,re
R='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/s47/reader/data/'
RANK={**dict.fromkeys('\u0591',3),**dict.fromkeys('\u0592\u0594\u0595',2),**dict.fromkeys('\u0596\u0597\u0599',1)}
P=re.compile(r'^(my|your|his|her|its|our|their)$',re.I)
r=json.loads(gzip.open(R+'resting-lines/genesis.json.gz').read()); z=json.loads(gzip.open(R+'zones/genesis.bin').read()); W={s['label']:s['words'] for s in z['sections'][:5]}
out=[]
for lab,ls in r['sections'][:5]:
    parts=[]
    for l in ls:
        p=[x.strip() for x in l[2].split(' + ')]
        for i in range(1,len(p)):
            if P.match(p[i]): p[i-1],p[i]=p[i],p[i-1]
        t=re.sub(r'<[^>]*>|[\[\]]','',' '.join(x for x in p if x!='[the]')).strip()
        parts.append([t,max([RANK.get(c,0) for c in (W[lab][l[0]].get('s') or '')] or [0])])
    chunks=['']
    for i,(t,k) in enumerate(parts):
        if t: chunks[-1]+=(' ' if chunks[-1] else '')+t
        last=i==len(parts)-1
        if last: chunks[-1]+='.'
        elif k==3: chunks[-1]+=','; chunks.append('')
        elif k: chunks[-1]+=';' if k==2 else ','
    out.append(chunks); print(lab,chunks)
json.dump(out,open('phrases.json','w'))
