import json,gzip,glob
from collections import Counter
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
stems={}
for l in open(S+'/v42/stems/row-stems-v2.jsonl',encoding='utf8'):
    x=json.loads(l)
    if x['stems']: stems[(x['key'],x['m'],x['rank'],x['route'])]=x['stems']
P=sorted(glob.glob(S+'/mo-earlier/**/row-strikes-round-2[567]*',recursive=True))+[S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/row-strikes-round-28-v1.json.gz']
P=[S+'/mo-earlier/moses-v230.2/v2/ledgers/all/whole-units-v1.2/run-1/row-strikes-round-25-v1.json.gz',S+'/mo-earlier/moses-v230.3/v2/ledgers/all/whole-units-v1.3/part-a/row-strikes-round-26-v1.json.gz',S+'/mo-earlier/moses-v236/v2/ledgers/all/whole-entries-v1/store/row-strikes-round-27-v1.json.gz',P[-1]]
cur=dict(stems)
for p in P:
    j=json.load(gzip.open(p)); r=j['round']; c=Counter(); ex=[]; longer=0
    for x in r['rows']:
        if x['action']!='retext' or x.get('folded_into'): continue
        a=(x['key'],x['m'],x['rank'],x['route'])
        if a in cur:
            c[(x['m'],x.get('kind'))]+=1; s=cur.pop(a); cur[(x['key'],x['m'],x['rank'],x['to_text'])]=s
            if len(x['to_text'])>len(x['route'])*1.5: longer+=1
            if len(ex)<4: ex.append((x['key'],x['m'],s,x['route'][:60],'->',x['to_text'][:160],len(x['route']),len(x['to_text'])))
    print(j['round_number'],dict(c),'much longer',longer); 
    for e in ex: print('   ',e)
