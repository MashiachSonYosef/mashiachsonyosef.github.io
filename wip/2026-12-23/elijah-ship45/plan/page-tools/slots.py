import gzip,json,os,sys,collections
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
old=S+'/s45/reader/data/route-store/shards'
new=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store/shards'
T12=['M3','M4','M5','M7','M9','M14','M17','M18','M19','M33','M45','M46','M97']
def scan(d):
    st=dict(rows=0,keys=0,gz=0,raw=0,sz=[],per=collections.defaultdict(lambda:collections.Counter()),facts=collections.defaultdict(collections.Counter),lens=collections.defaultdict(list),keyrows=[],keybytes=[],textlen=[])
    for f in sorted(os.listdir(d)):
        b=open(d+'/'+f,'rb').read(); r=gzip.decompress(b); j=json.loads(r)
        st['gz']+=len(b); st['raw']+=len(r); st['sz'].append((len(b),len(r),f)); st['keys']+=len(j)
        for k,rows in j.items():
            st['rows']+=len(rows); st['keyrows'].append((len(rows),k)); 
            tot=0
            for w in rows:
                m=w[3]; c=st['per'][m]; c['rows']+=1; c['len%d'%len(w)]+=1
                t=w[1] or ''; tot+=len(t)
                if len(w)>2 and w[2] is not None and w[2]!=w[1]: c['2!=1']+=1
                if len(w)>2 and w[2] is None: c['2null']+=1
                if w[5] is not None: c['piece']+=1
                for i in (7,8,9):
                    if len(w)>i and w[i] is not None: c['s%d'%i]+=1
                if len(w)>8 and w[8]==[]: c['s8empty']+=1
                if len(w)>9 and isinstance(w[9],list):
                    c['9route']+= w[9][0] is not None
                    c['9def']+= len(w[9])>1 and w[9][1] is not None
                    c['9note']+= len(w[9])>2 and w[9][2] is not None
                if len(w)>10 and isinstance(w[10],dict):
                    for x in w[10]: st['facts'][m][x]+=1
                if len(w)>11: c['label']+= w[11] is not None
                st['lens'][m].append(len(t))
            st['keybytes'].append((tot,k,len(rows)))
    return st
for name,d in (('OLD',old),('NEW',new)):
    s=scan(d)
    print(name,'rows',s['rows'],'keys',s['keys'],'gz',s['gz'],'raw',s['raw'])
    s['sz'].sort(); n=len(s['sz'])
    print(' gz min/med/max',s['sz'][0],s['sz'][n//2],s['sz'][-3:])
    print(' raw max',sorted((x[1],x[2]) for x in s['sz'])[-3:], 'raw med', sorted(x[1] for x in s['sz'])[n//2])
    s['keyrows'].sort(); print(' most rows',s['keyrows'][-6:])
    s['keybytes'].sort(); print(' most text chars',s['keybytes'][-6:], 'p99',s['keybytes'][int(.99*len(s['keybytes']))][0],'p50',s['keybytes'][len(s['keybytes'])//2][0])
    for m in T12:
        l=sorted(s['lens'][m]) or [0]
        print(' ',m,dict(s['per'][m]),'len med/p90/p99/max',l[len(l)//2],l[int(.9*len(l))],l[int(.99*len(l))],l[-1],'facts',dict(s['facts'][m]))
