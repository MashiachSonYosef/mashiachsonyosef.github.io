import gzip,json,os,collections,re
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
d=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store/shards/'
c=collections.Counter(); ex=collections.defaultdict(list)
def e(n,x):
    c[n]+=1
    if len(ex[n])<6: ex[n].append(x)
for f in sorted(os.listdir(d)):
    for k,rs in json.loads(gzip.decompress(open(d+f,'rb').read())).items():
        seen=collections.Counter((r[0],r[3]) for r in rs)
        for x,n in seen.items():
            if n>1: c['(rank,M) twice in a key '+x[1]]+=1
        t=collections.Counter()
        for r in rs:
            F=r[10] if len(r)>10 and isinstance(r[10],dict) else {}
            if r[3]=='M18':
                u=F.get('ubs'); 
                if len(u)>1: e('ubs row of several meanings',(k,r[0],r[1][:60],u))
                if any(not g for _,g in u): e('ubs meaning with no gloss',(k,r[0],r[1][:80],u))
                gl=[', '.join(g) for _,g in u]
                if r[1] in gl or r[1]==' / '.join(u[0][1]): e('ubs text is its gloss line',(k,r[0],r[1][:80],u))
                if any('/' in y for _,g in u for y in g): e('ubs gloss with a slash',(k,u))
                if re.search(r'\{[LSAND]:',r[1]): e('ubs text with a file code',(k,r[0],r[1][:100]))
                t[tuple(sorted(set(gl)))]+=1
            if r[3]=='M19' and '/' in r[1]: e('M19 with a slash',(k,r[1]))
            if r[3]=='M46' and re.search(r'&[#a-z0-9]+;|<[a-z]',r[1]): e('M46 with markup/entities',(k,r[0],re.search(r'.{0,20}(&[#a-z0-9]+;|<[a-z]).{0,30}',r[1]).group(0)))
            if r[3]=='M46' and 'checking' in r[1]: e('M46 «checking»',(k,r[0]))
            if r[3]=='M46' and re.match(r'^[:;,.\s]',r[1]): e('M46 opens on a mark',(k,r[0],r[1][:40]))
            if F.get('nothing_shown'): e('M4 nothing_shown',(k,r[1],F.get('shown')))
            if F.get('respelled'): e('M4 respelled',(k,r[1],F.get('shown'),F['respelled']))
            if F.get('moved'): e('M4 moved',(k,r[1]))
            if F.get('repeats') and r[3]=='M4': e('M4 repeats',(k,r[1],F.get('shown'),F['repeats']))
            if F.get('witness'): e('M4 witness',(k,r[1],F['witness']))
            if F.get('shown') and r[3] in('M33','M45'): e(r[3]+' shown',(k,r[1],F['shown'],F.get('repeats')))
            if F.get('plus'): e('M9 plus',(k,r[1][:60],str(F['plus'])[:80]))
            if F.get('strongs_definition'): e(r[3]+' strongs_definition',(k,r[0],r[1][:60],str(F['strongs_definition'])[:80]))
            if r[3]=='M9' and r[5]==1: e('M9 piece 1',(k,r[1][:50],(r[2] or '')[:50]))
            if '"' in r[1] and r[3] in('M5','M46'): c['bdb quotes']+=1
        for g,n in t.items():
            if n>1: e('several UBS rows of one key with the same glosses',(k,g,n))
for n in c: print(n,c[n]); [print('     ',json.dumps(x,ensure_ascii=False)[:260]) for x in ex[n][:5]]
