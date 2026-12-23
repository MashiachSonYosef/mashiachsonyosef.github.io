import gzip,json,sys
a=json.loads(gzip.decompress(open(sys.argv[1],'rb').read())); b=json.loads(gzip.decompress(open(sys.argv[2],'rb').read()))
for k in ('gloss','gloss_m','gloss_orders','gloss_m_orders'):
    print(k,len(json.dumps(a.get(k),ensure_ascii=False)),'->',len(json.dumps(b.get(k),ensure_ascii=False)))
L=sorted(len(t) for t in b['gloss'].values()); O=sorted(len(t) for t in a['gloss'].values())
print('old p50/p90/max',O[len(O)//2],O[len(O)*9//10],O[-1],'new',L[len(L)//2],L[len(L)*9//10],L[-1], '>60 chars old',sum(x>60 for x in O),'new',sum(x>60 for x in L),'of',len(L))
n=0
for k,t in b['gloss'].items():
    if a['gloss'].get(k)!=t and n<int(sys.argv[3]):
        n+=1; print('--',k,'|',a['gloss'].get(k),'=>',t[:160].replace('\n',' '),'|',len(t),b['gloss_m'][k].get('m'))
