# the new lines set into every finished recording that has them: lay.py <berean|step|verse|book|word> [<book>...]. Writes into the clones under rec/, a book at a time; rec/<..>/laid-<kind>.json (outside the clones) names what is done.
import json,sys,os,hashlib,collections,subprocess,numpy as np
from splice import *
K=sys.argv[1]; only=sys.argv[2:]; SR=24000
REPO={'berean':'rec/audioberean/','step':'rec/audio/','verse':'rec/audiomix-verse/','book':'rec/audiomix-book/','word':'rec/audiomix/'}[K]; RATE={'berean':'24k','step':'24k','verse':'18k','book':None,'word':'16k'}[K]
I=json.load(open(REPO+'index.json')); F=json.load(open('wfix.json' if K=='word' else 'fix.json')); F=[f for f in F if K=='word' or f['who']==('be' if K=='berean' else 'en')]; by=collections.defaultdict(list)
for f in F: by[f['b']].append(f)
sha=lambda p: hashlib.sha256(open(p,'rb').read()).hexdigest()
def limit(x): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','alimiter=limit=0.79:level=0:attack=3:release=40','-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,dtype=np.float32).copy()
name=lambda f: f"new/{'word' if K=='word' else f['who']}/{f['b']}-{f['l'].replace(':','.')}-{f['i' if K=='word' else 'j']}.npy"
os.makedirs('laid',exist_ok=True)
for B in I['books']:
    b=B['id']; L=f'laid/{K}-{b}.json'
    if b not in by or (only and b not in only) or os.path.exists(L): continue
    root=('rec'+B['at'] if B.get('at') else REPO)+b+'/'; W=B['whole']; path=root+'book.ogg'; assert sha(path)==W['sha256'],b
    rate=RATE or str(int(round(W['bytes']*8/W['seconds']/1000)))+'k'; cuts=[];where=[];docs=[]
    for c,at in zip(B['chapters'],W['from']):
        fn=root+(c.get('f') or '%03d'%c['n'])+'.json'; d=json.load(open(fn)); docs.append((fn,d,c,at))
        if K=='book' and (c.get('f') or '').endswith('-he'): continue
        fs={(f['l'],f['i' if K=='word' else 'j']):f for f in by[b] if int(f['l'].split(':')[0])==c['n']}
        if not fs: continue
        flat=[(v,i,p) for v in d['verses'] for i,p in enumerate(v['p'])]; got=set()
        for n,(v,i,p) in enumerate(flat):
            if v.get('who')=='he' or (v['l'],i) not in fs: continue
            f=fs[(v['l'],i)]; got.add((v['l'],i)); a,z=(p[4] if K=='word' else p[0]),p[1]
            before=(a-.2 if a>p[0]+.05 else flat[n-1][2][1] if n else a-.4) if K=='word' else (flat[n-1][2][1] if n else a-.4); after=flat[n+1][2][0] if n+1<len(flat) else min(z+.6,d['seconds'])
            old=heard(path,at+a,at+z); x=np.load(name(f)); x=limit(x*(loud(old)/loud(x))); e=loud(x)/loud(old); assert .7<e<1.3,(b,v['l'],i,'loudness',e); cuts.append((at+before,at+a,at+z,at+after,x)); where.append((len(docs)-1,n))
        assert got==set(fs),(b,c['n'],set(fs)-got)
    R=lay(path,path+'.new',cuts,rate); total=R[-1][2]; per=collections.defaultdict(list)
    for (dn,n),r,cu in zip(where,R,cuts): per[dn].append((n,r,cu))
    moved=0; fr=[]
    for dn,(fn,d,c,at) in enumerate(docs):
        new=round(at+moved,3); fr.append(new); flat=[(v,p) for v in d['verses'] for p in v['p']]; here=0; todo={n:(r,cu) for n,r,cu in per.get(dn,[])}; base=moved
        if todo:
            for n,(v,p) in enumerate(flat):
                old=list(p)
                if n in todo:
                    r,cu=todo[n]; s,e=round(r[0]-new,2),round(r[1]-new,2)
                    if K=='word': p[0]=round(p[0]+here,2); p[4]=s
                    else: p[0]=s
                    p[1]=e; here=round(r[2]-base,2)
                else:
                    p[0]=round(p[0]+here,2); p[1]=round(p[1]+here,2)
                    if K=='word': p[4]=round(p[4]+here,2)
            V=d['verses']
            for j in range(len(V)-1,-1,-1): V[j]['t']=V[j]['p'][0][0] if V[j]['p'] else V[j+1]['t'] if j+1<len(V) else round(V[j]['t']+here,2)
            d['seconds']=round(d['seconds']+here,2); c['seconds']=d['seconds']; json.dump(d,open(fn,'w'),ensure_ascii=False,separators=(',',':')); moved=round(moved+here,2)
    os.replace(path+'.new',path); W.update(seconds=round(W['seconds']+total,3),bytes=os.path.getsize(path),sha256=sha(path)); W['from']=fr
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path],capture_output=True,text=True).stdout); assert abs(dur-W['seconds'])<.25,(b,dur,W['seconds'])
    # each new line is heard where its time says, and is the line that was read
    low=1
    for (dn,n),r,cu in zip(where,R,cuts):
        y=heard(path,r[0],r[1]); x=cu[4]; m=min(len(x),len(y)); E=lambda q: np.array([np.sqrt(np.mean(q[i:i+480]**2)) for i in range(0,m-480,480)]); low=min(low,float(np.corrcoef(E(x),E(y))[0,1]))
    assert low>.93,(b,'a line is not where it should be',low); json.dump(I,open(REPO+'index.json','w'),ensure_ascii=False,indent=1); json.dump({'lines':len(cuts),'moved':total,'rate':rate},open(L,'w')); print(K,b,len(cuts),'lines, moved',total,'s, at',rate,'· held',round(low,3),flush=True)
