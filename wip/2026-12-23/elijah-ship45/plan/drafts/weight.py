import json,gzip,sys,collections,os,glob
S=sys.argv[1]; N=S+'/mo/moses-v249/v2/ledgers/all/witnessed-whole-v1.3/'; Z=S+'/s45/reader/data/zones/'
g=lambda o:len(gzip.compress(json.dumps(o,ensure_ascii=False,separators=(',',':')).encode(),9))
tot=collections.Counter()
for f in sorted(glob.glob(N+'*.bin')):
    b=os.path.basename(f)[:-4]; n=json.loads(gzip.open(f).read()); z=json.loads(gzip.open(Z+b+'.bin').read()); w=collections.Counter()
    for s in z.get('sections',[]):
        for x in s.get('words',[]):
            if x.get('k'): w[x['k']]+=1
            for r in x.get('w') or []:
                if r.get('k'): w[r['k']]+=1
    out=[b]
    for col,c in n['columns'].items():
        ch=sum(len(t)*w[k] for k,t in c['entries'].items()); tot[col]+=ch; out.append(f'{col[10:]} {ch/1e6:.1f}M')
        # a clipped column: first 200 characters and the row's rank and source
        clip={k:([t[:200],c['m_entries'][k]['row'][0],c['m_entries'][k]['row'][1]] if len(t)>200 else t) for k,t in c['entries'].items()}; tot['clip gz '+col]+=g(clip)
    if b in('amos','genesis','psalms','isaiah','obadiah'): print(*out)
print(dict(tot))
