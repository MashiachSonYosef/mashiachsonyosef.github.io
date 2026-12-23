import json,gzip,glob,os,collections,sys
S=sys.argv[1]
N=S+'/mo/moses-v249/v2/ledgers/all/witnessed-whole-v1.3/'
O=S+'/s45/reader/data/witnessed-orders-v2.7/'
idx=json.load(open(S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store/index.json'))['m_sources']
C=collections.Counter
fields=C(); altf=C(); awf=C(); top=None; colk=C(); same=C(); by_shared=C(); keyvsworks=C(); tot=C(); shut=C()
ex=[]
for f in sorted(glob.glob(N+'*.bin')):
    b=os.path.basename(f)[:-4]
    n=json.loads(gzip.open(f).read()); o=json.loads(gzip.open(O+b+'.bin').read())
    if top is None:
        top={k:(v if not isinstance(v,(dict,list)) else type(v).__name__) for k,v in n.items()}
        print('TOP new',json.dumps(top,ensure_ascii=False)); print('TOP old',{k:(v if not isinstance(v,(dict,list)) else type(v).__name__) for k,v in o.items()})
        c=n['columns']['witnessed_entry']; print({k:(v if not isinstance(v,(dict,list)) else type(v).__name__) for k,v in c.items()})
        c=o['columns']['witnessed_entry']; print({k:(v if not isinstance(v,(dict,list)) else type(v).__name__) for k,v in c.items()})
    for col,c in n['columns'].items():
        oc=o['columns'][col]
        E=c['entries'];M=c['m_entries'];OE=oc['entries'];OM=oc['m_entries']
        tot[col+' new']+=len(E); tot[col+' old']+=len(OE)
        tot[col+' order_same_keyset']+= (list(E)==[k for k in OE if k in E])
        for k,t in E.items():
            m=M[k]
            fields[(col,tuple(m.keys()))]+=1
            if m.get('alt'): altf[tuple(m['alt'].keys())]+=1
            if 'alt_by_work' in m: awf[tuple(m['alt_by_work'].keys()) if m['alt_by_work'] else None]+=1
            if k in OE:
                same[(col,'value '+('same' if OE[k]==t else 'differs'))]+=1
            else: same[(col,'new key')]+=1
            ks={ (idx.get(x) or {}).get('work') or (idx.get(x) or {}).get('key') or x for x in m['by']}
            if len(ks)!=len(m['works']): keyvsworks[(col,tuple(m['works']),tuple(sorted(ks)))]+=1
        for k in OE:
            if k not in E: same[(col,'old key gone')]+=1
print(dict(tot))
for k,v in fields.most_common(): print(v,k)
print('ALT'); 
for k,v in altf.most_common(): print(v,k)
print('ABW'); 
for k,v in awf.most_common(): print(v,k)
for k,v in same.most_common(): print(v,k)
print('works vs page key'); 
for k,v in keyvsworks.most_common(20): print(v,k)
