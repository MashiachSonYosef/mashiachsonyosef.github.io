# v2 ledger's words against today's book files: every slot the page reads, for 39 books
import gzip,json,sys,re,collections
S=sys.argv[1]; R=S+'/s45/reader'; D=S+'/mo/moses-v248/v2/ledgers/all/default-picks/default-picks-v2/'
ix=json.load(open(R+'/data/default-picks/index.json'))
KIND={'r':0,'v':1,'a':2}
wordy=re.compile(r'[^\W_]',re.U)
def lp(s): return isinstance(s,str) and bool(wordy.search(s)) and s!='NO DATA YET'
P=re.compile(r'^point\d+:([^.:\s]+)\.$')
tot=collections.Counter(); ex=[]
for b in ix['books']:
    bf=json.load(gzip.open(f'{R}/data/default-picks/{b}.bin')); z=json.load(gzip.open(f'{R}/data/zones/{b}.bin'))
    labs=[]
    for s in z['sections']:
        k=0
        for w in s['words']:
            if w.get('mark'): labs.append(None)
            else: k+=1; labs.append(f"{s['label']}:{k}")
    lines=[json.loads(l) for l in gzip.open(D+b+'.jsonl.gz')]
    at=[i for i,l in enumerate(labs) if l]
    assert len(at)==len(lines),(b,len(at),len(lines))
    for i,d in zip(at,lines):
        assert d['p']==labs[i],(b,d['p'],labs[i])
        tot['places']+=1
        st=[]
        for x in d.get('step') or []:
            it=[KIND[x[1]], x[4] if x[4] else 0]
            if x[1]=='v': it.append(x[6][0])
            st.append(it)
        m=d.get('macula'); mac=m[0] if m and m[0] else 0
        ub=[];parts=[]
        for pi,pc in enumerate(d.get('ubs') or []):
            for x in pc[2]: ub.append([pi,x[2] or 0])
            if pc[2] and lp(pc[2][0][2]): parts.append(pc[2][0][2])
        u=[' + '.join(parts) or 0, ub] if ub else 0
        bd=[]
        for x in d.get('bdb') or []:
            sense='' if x[2]=='the entry' else P.match(x[2]).group(1)
            bd.append([sense, x[5] or 0])
        cur=bf['places'][i]
        cb=[[q[0], bf['bdb_words'][q[1]-1] if q[1] else 0] for q in cur[3]] if cur and cur[3] else 0
        curn=[cur[0],cur[1],cur[2],cb] if cur else [0,0,0,0]
        new=[st or 0,mac,u,bd or 0]
        for j,s in enumerate(['step','macula','ubs','bdb']):
            if new[j]!=curn[j]:
                tot['differ '+s]+=1
                if len(ex)<10: ex.append((b,d['p'],s,new[j],curn[j]))
print(tot); print(ex)
