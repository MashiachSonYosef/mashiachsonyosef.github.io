import gzip,json,os,collections
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
ds={'OLD':S+'/s45/reader/data/route-store','NEW':S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store'}
for n,d in ds.items():
    c=collections.defaultdict(collections.Counter); ex=collections.defaultdict(dict); lens=collections.Counter(); f11=collections.Counter(); facts=collections.Counter(); one=collections.Counter()
    for f in sorted(os.listdir(d+'/shards')):
        for k,rs in json.loads(gzip.decompress(open(d+'/shards/'+f,'rb').read())).items():
            for r in rs:
                lens[len(r)]+=1
                for i in (7,8,9):
                    if len(r)>i and r[i] is not None:
                        t='s%d'%i+('[]' if r[i]==[] else ''); c[t][r[3]]+=1; ex[t].setdefault(r[3],(k,r[0],r[1][:60],r[i]))
                if len(r)>9 and isinstance(r[9],list) and len(r[9])>2: c['note'][r[3]]+=1; ex['note'][r[3]]=(k,r[0],r[1][:80],r[9])
                if len(r)>11 and r[11] is not None: f11[(r[3],str(r[11]))]+=1
                if r[5]==1: one[r[3]]+=1
    print(n,'row lengths',dict(lens)); print('slot5==1',one.most_common(12))
    for t in c: print(' ',t,sum(c[t].values()),c[t].most_common(14)); 
    if n=='NEW':
        for t in ex: print(t,list(ex[t].items())[:4])
        print('labels',f11.most_common(60))
