# he reads a verse in Hebrew, then she reads it from the Berean: both out of the finished recordings, packet for packet, so nothing is said or packed again. bemix.py <out dir> <book>...
# A Hebrew verse the Berean has no verse of its own for (it stands inside the one before) is read by him with the one before it, and she reads the two after him. Her opening of each chapter stands as it is.
import json,sys,os,math,hashlib
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from splice import read,write,toc,pack
import numpy as np
R=os.path.dirname(os.path.abspath(__file__))+'/rec/'; OUT=sys.argv[1]; TURN,NEXT,Q=.52,.97,.14
sha=lambda b: hashlib.sha256(b).hexdigest(); ix=lambda t: int(math.ceil((t*48000+312)/960-1e-6)); HUSH=pack(np.zeros(24000),'24k')[20:30]
IX={k:{b['id']:b for b in json.load(open(R+r+'/index.json'))['books']} for k,r in (('he','audiohebrew'),('be','audioberean'))}; ROOT={'he':R+'audiohebrew/','be':R+'audioberean/'}
def book(b):
    P={};C={}
    for k in ('he','be'):
        raw=open(f'{ROOT[k]}{b}/book.ogg','rb').read(); assert sha(raw)==IX[k][b]['whole']['sha256'],(b,k); p,_,ser=read(raw); assert p[0][:8]==b'OpusHead'; P[k]=p; [toc(x) for x in p[2:]]
        C[k]=[(at,c['n'],json.load(open(f"{ROOT[k]}{b}/{c['n']:03}.json"))) for c,at in zip(IX[k][b]['chapters'],IX[k][b]['whole']['from'])]
    assert [c[1] for c in C['he']]==[c[1] for c in C['be']]; D={k:P[k][2:] for k in P}; o=[]; now=lambda: (len(o)*960-312)/48000; docs=[];fr=[];odd=[];src=[]
    def quiet(t): n=max(0,int(round(t/.02))); o.extend(HUSH[i%10] for i in range(n))
    def put(k,i0,i1): s=(len(o)-i0)*.02; src.append((k,i0,i1,len(o))); o.extend(D[k][i0:i1]); return s
    for (ha,n,H),(ba,_,B) in zip(C['he'],C['be']):
        start=round(max(0,now()),3) if o else 0.0; fr.append(start); hv=H['verses'];bv=B['verses'];bl={v['l']:v for v in bv}; groups=[]
        for v in hv:
            if v['l'] in bl or not groups: groups.append([[v],v['l'] if v['l'] in bl else None])
            elif groups[-1][1] is None: groups[-1][0].append(v)
            else: groups[-1][0].append(v); odd.append(v['l'])
        m=[]   # (a first verse with no Berean of its own goes with the next)
        for g in groups:
            if m and m[-1][1] is None: m[-1]=[m[-1][0]+g[0],g[1]]; odd.append(g[0][0]['l'])
            else: m.append(g)
        assert [g[1] for g in m]==[v['l'] for v in bv],(b,n); first=next(v['p'][0][0] for v in bv if v['p']); i0,i1=ix(ba) if ba else 0,ix(ba+first-Q); put('be',i0,i1); end=None; V=[]
        edge=lambda vs,i,at,tot: (next((v['p'][-1][1] for v in reversed(vs[:i]) if v['p']),None) if any(v['p'] for v in vs[:i]) else max(0,vs[0]['p'][0][0]-.4), next((v['p'][0][0] for v in vs[i+1:] if v['p']),tot))
        def say(k,vs,at,tot,a,z,gap,who):   # verses a..z of one voice, in one piece
            nonlocal end
            live=[i for i in range(a,z+1) if vs[i]['p']]
            if not live: V.extend({'l':v['l'],'who':who,'t':None,'p':[]} for v in vs[a:z+1]); return
            A,Z=a,z; a,z=live[0],live[-1]
            s,e=vs[a]['p'][0][0],vs[z]['p'][-1][1]; before=edge(vs,a,at,tot)[0]; after=edge(vs,z,at,tot)[1]; lead=min(Q,(s-before)/2); tail=min(Q,max(.02,(after-e)/2)); j0,j1=ix(at+s-lead),min(len(D[k]),ix(at+e+tail))
            if end is not None: quiet(gap-((now()-end)+(at+s-((j0*960-312)/48000))))
            mv=put(k,j0,j1)+at-start
            for v in vs[A:Z+1]: V.append({'l':v['l'],'who':who,'t':round(v['p'][0][0]+mv,2) if v['p'] else None,'p':[[round(p[0]+mv,2),round(p[1]+mv,2),*p[2:]] for p in v['p']]})
            end=e+mv+start
        hi={v['l']:i for i,v in enumerate(hv)}
        for g,l in m:
            say('he',hv,ha,H['seconds'],hi[g[0]['l']],hi[g[-1]['l']],NEXT,'he'); i=next(i for i,v in enumerate(bv) if v['l']==l); say('be',bv,ba,B['seconds'],i,i,TURN,'en')
        for i in range(len(V)-1,-1,-1):
            if V[i]['t'] is None: V[i]['t']=V[i+1]['t'] if i+1<len(V) else V[i-1]['t']
        quiet(.8); docs.append((n,V,start))
    fr2=fr[1:]+[now()]; total=len(o)*.02-312/48000; os.makedirs(f'{OUT}/{b}',exist_ok=True); ch=[]
    for (n,V,s),e in zip(docs,fr2):
        d={'book':b,'chapter':n,'seconds':round(e-s,2),'verses':V}; json.dump(d,open(f'{OUT}/{b}/{n:03}.json','w'),ensure_ascii=False,separators=(',',':')); reads='\n'.join(f"{v['l']} {' '.join(p[2] for p in v['p'])}" for v in V); ch.append({'n':n,'seconds':d['seconds'],'reads_sha256':sha(reads.encode())})
    raw=write(P['be'][:2]+o,len(o)*960,(sum(map(ord,b))*7919)&0xffffffff); open(f'{OUT}/{b}/book.ogg','wb').write(raw); i=IX['be'][b]
    json.dump({'id':b,'title':i['title'],'of':i['of'],'chapters':ch,'whole':{'seconds':round(total,3),'bytes':len(raw),'sha256':sha(raw),'from':fr}},open(f'{OUT}/{b}/.one','w'),ensure_ascii=False)
    # every packet of a voice is the published one, where it is said to be
    q,_,_=read(raw); q=q[2:]; assert all(q[at:at+j1-j0]==D[k][j0:j1] for k,j0,j1,at in src); print(b,len(ch),'chapters',round(total/3600,2),'h',round(len(raw)/1e6,1),'MB · joined',odd,flush=True)
for b in sys.argv[2:]: book(b)
