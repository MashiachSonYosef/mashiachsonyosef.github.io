import json,gzip,sys
g=lambda o:len(gzip.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9))
for b in ('amos','daniel'):
    z=json.loads(gzip.open(f'{sys.argv[1]}/sim/{b}.bin').read()); live=json.loads(gzip.open(f'{sys.argv[2]}/data/zones/{b}.bin').read())
    def forms(z,n):
        a=g(z); w=dict(z); w['gloss_orders']={'noname':z['gloss_orders'].get('noname',{})}; w['gloss_m_orders']={'noname':z['gloss_m_orders'].get('noname',{})}; b1=g(w)
        w['gloss_m']={k:{x:y for x,y in m.items() if x!='alt'} for k,m in z['gloss_m'].items()}; c=g(w)
        ix={};texts=[]
        def T(t):
            if t not in ix: ix[t]=len(texts); texts.append(t)
            return ix[t]
        cx={};cr=[]
        def K(m):
            j=json.dumps([m['m'],m.get('wy'),m.get('by')])
            if j not in cx: cx[j]=len(cr); cr.append([m['m'],m.get('wy'),m.get('by')])
            return cx[j]
        def side(cols,mc):
            return {o:{k:[T(t),K(mc[o][k])]+([T(mc[o][k]['alt']['text']),K(mc[o][k]['alt'])] if mc[o][k].get('alt') else []) for k,t in c.items()} for o,c in cols.items() if o!='noname'}
        s=side(z['gloss_orders'],z['gloss_m_orders']); s1=g({'t':texts,'c':cr,'o':s})
        s['table']={k:[T(m['alt']['text']),K(m['alt'])] for k,m in z['gloss_m'].items() if m.get('alt')}; s2=g({'t':texts,'c':cr,'o':s})
        print(b,n,'whole',a,'| without the orders',b1,'| and without the table alts',c,'| sidecar orders',s1,'with table alts',s2, '| texts', len(texts), 'max',max(map(len,texts)))
    forms(live,'today'); forms(z,'v246')
    for o,c in z['emitted_from']['witnessed_order']['columns'].items(): print('  ',o,'baked',c['baked'],'recredited at rest',len(c.get('rests_shut_recredited_keys',[])),'cut',c['cut_to_first_reading'],c['refused_why'])
