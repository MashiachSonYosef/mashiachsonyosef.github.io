import gzip,json,glob,collections
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
c=collections.Counter(); ex=collections.defaultdict(list); files=collections.Counter(); multi=0; longest=[]
for p in sorted(glob.glob(S+'/s45/reader/data/resting-lines/*.gz')):
    j=json.loads(gzip.decompress(open(p,'rb').read()))
    for f in j['read_off']['files']: files[f.split('/')[1] if '/' in f else f]+=1
    for ref,ls in j['sections']:
        for l in ls:
            c[l[3]]+=1; multi+= l[1]>1
            if l[3] not in('PIECE:TAHOT','M4'): ex[l[3]].append((j['work'],ref,l[0],l[2]))
            longest.append((len(l[2]),j['work'],ref,l[2],l[3]))
print(sum(c.values()),multi,c.most_common()); print(files)
for k,v in ex.items(): print(k,len(v),v[:12])
longest.sort(reverse=True); print(longest[:8])
