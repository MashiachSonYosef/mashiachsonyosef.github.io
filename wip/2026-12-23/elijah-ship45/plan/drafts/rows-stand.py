# every row v2 names, found in the v246 store by key, rank, M, hash; whose row each pick names, by M and by `also`; words against the row's text
import gzip,json,sys,hashlib,collections,re
S=sys.argv[1]; D=S+'/mo/moses-v248/v2/ledgers/all/default-picks/default-picks-v2/'; ST=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store'
rows=[json.loads(l) for l in gzip.open(D+'rows-v2.jsonl.gz')]
sha=lambda t: hashlib.sha256(t.encode()).hexdigest()
by=collections.defaultdict(list)
for i,r in enumerate(rows): by[sha(r[0])[:2]].append(i)
found=[None]*len(rows); c=collections.Counter()
for sh in sorted(by):
    st=json.loads(gzip.open(f'{ST}/shards/{sh}.bin').read())
    for i in by[sh]:
        k,rk,m,h=rows[i]
        g=[x for x in st.get(k,[]) if x[0]==rk and x[3]==m and sha(x[1])[:16]==h]
        c['found %d'%len(g)]+=1
        if g: x=g[0]; f=x[10] if len(x)>10 and x[10] else {}; found[i]=(x[1],[a[0] for a in f.get('also',[])],f.get('shown'),x[7:10])
print(c, 'rows', len(rows))
norm=lambda t: re.sub(r'\s+',' ',t).strip()
P=collections.Counter(); ex=collections.defaultdict(list)
def judge(src,own,words,rs,where):
    P[src,'picks']+=1
    if not rs: P[src,'no row']+=1; return
    f=[(rows[r],found[r]) for r in rs]
    r0,f0=f[0]
    if any(r[2]==own for r,_ in f): P[src,'a row of its own M']+=1
    elif any(own in x[1] for _,x in f): P[src,'another M, `also` names it']+=1
    else:
        P[src,'another M, no `also`']+=1
        if len(ex[src,'noalso'])<6: ex[src,'noalso'].append((where,words,r0,f0[0][:60]))
    if words is not None:
        if any(norm(x[0])==norm(words) for _,x in f): P[src,'text is the words']+=1
        elif any(norm(x[0]).lower().rstrip('.')==norm(words).lower().rstrip('.') for _,x in f): P[src,'text is the words, fold']+=1
        else:
            P[src,'text otherwise']+=1
            if len(ex[src,'text'])<6: ex[src,'text'].append((where,words,r0,f0[0][:60]))
books=json.load(open(S+'/s45/reader/data/default-picks/index.json'))['books']
for b in books:
    for l in gzip.open(D+b+'.jsonl.gz'):
        d=json.loads(l); w=f"{b} {d['p']}"
        for x in d['step'] or []: judge('step_'+x[1],{'r':'M4'}.get(x[1],'M19'),x[4],x[5],w)
        if d['macula']:
            for pc in d['macula'][1]: judge('macula piece','M3',pc[2],pc[3],w)
        for pc in d['ubs'] or []:
            for x in pc[2]: judge('ubs','M18',None,x[3],w)
        for x in d['bdb'] or []: judge('bdb','M46',None,x[4],w)
for k,v in sorted(P.items()): print(k,v)
for k,v in ex.items(): print(k,json.dumps(v,ensure_ascii=False))
print('rows with slots 7-9 set', sum(1 for f in found if f and any(f[3])))
