import gzip,json,sys
for p in sys.argv[1:]:
    z=json.loads(gzip.decompress(open(p,'rb').read()))
    print(p[-60:], 'gz',len(open(p,'rb').read()))
    for g in ('gloss_orders','gloss_m_orders'):
        print('  ',g,{k:(len(v),len(json.dumps(v,ensure_ascii=False)),max([len(x) for x in v.values() if isinstance(x,str)] or [0])) for k,v in z[g].items()})
    print('   gloss',len(z['gloss']),len(json.dumps(z['gloss'],ensure_ascii=False)),'gloss_m',len(json.dumps(z['gloss_m'],ensure_ascii=False)))
