# every word's pieces in lattice v12 (the served) against v13: the pg the line reads comes from these
import gzip,json,sys,os,collections
S=sys.argv[1]; A=S+'/v42/lattice-v12/'; B=S+'/mo/moses-v251/v2/ledgers/all/lattice-v13/'
F=["role","hebrew","consonants","english_tahot","english_macula","tag","macula_class","source"]
c=collections.Counter(); ex=[]
for b in json.load(open(S+'/s45/reader/data/default-picks/index.json'))['books']:
    pa=[p for p in (A+f'positions-{b}-v12.jsonl',A+f'positions-{b}-v12.jsonl.gz') if os.path.exists(p)][0]
    op=gzip.open if pa.endswith('.gz') else open
    with op(pa,'rt') as fa, gzip.open(B+f'positions-{b}-v13.jsonl.gz','rt') as fb:
        for la,lb in zip(fa,fb):
            x=json.loads(la); y=json.loads(lb); c['lines']+=1
            if (x.get('ref'),x.get('i'),x.get('j'),x.get('surface'))!=(y.get('ref'),y.get('i'),y.get('j'),y.get('surface')): c['order']+=1
            px=[[p.get(k) for k in F] for p in x.get('pieces') or []]; py=[[p.get(k) for k in F] for p in y.get('pieces') or []]
            if px!=py:
                c['pieces differ']+=1
                if len(ex)<20: ex.append((b,x['ref'],x['j'],[p[3] for p in px],[p[3] for p in py]))
print(c); print(ex)
