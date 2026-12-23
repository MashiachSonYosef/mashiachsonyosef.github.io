import gzip,json,sys
from collections import Counter,defaultdict
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
def rows(p):
    for l in gzip.open(p,'rt',encoding='utf8'): yield json.loads(l)
def flat(o,p='',out=None,skip=()):
    out={} if out is None else out
    if isinstance(o,dict):
        for k,v in o.items(): flat(v,p+'.'+k if p else k,out)
        if not o: out[p]='{}'
    elif isinstance(o,list) and o and isinstance(o[0],dict):
        for i,v in enumerate(o): flat(v,p+f'[{i}]',out)
    else: out[p]=json.dumps(o,ensure_ascii=False)
    return out
import re
gen=lambda p: re.sub(r'\[\d+\]','[]',p)
for b,only in (('ruth',None),('genesis','1:')):
    A=list(rows(f'{S}/v42/lattice-v12/positions-{b}-v12.jsonl.gz')); B=list(rows(f'{S}/mo/moses-v251/v2/ledgers/all/lattice-v13/positions-{b}-v13.jsonl.gz'))
    assert len(A)==len(B)
    n=0; gone=Counter(); new=Counter(); ch=Counter(); same=Counter(); ex=defaultdict(list)
    for a,c in zip(A,B):
        if only and not a['ref'].startswith(only): continue
        n+=1; x,y=flat(a),flat(c)
        for k in x:
            g=gen(k)
            if k not in y: gone[g]+=1
            elif x[k]!=y[k]:
                ch[g]+=1
                if len(ex[g])<2: ex[g].append((a['ref'],a['j'],x[k][:70],y[k][:70]))
            else: same[g]+=1
        for k in y:
            if k not in x: new[gen(k)]+=1
    print('=====',b,only,n,'positions'); print('GONE',dict(gone)); print('NEW',dict(new)); print('CHANGED'); 
    for g,v in ch.items(): print('  ',g,v,'same',same[g],ex[g])
    print('NEVER CHANGED:',[g for g in same if g not in ch])
