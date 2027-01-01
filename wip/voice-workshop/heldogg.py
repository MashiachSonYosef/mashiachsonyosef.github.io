# a finished book with new lines held to its own times, all of it: a voice in every line, quiet in every pause, chapters where the index says. heldogg.py <kind> <book>
import json,sys,subprocess,numpy as np
K,b=sys.argv[1:3]; REPO={'berean':'rec/audioberean/','step':'rec/audio/','verse':'rec/audiomix-verse/','book':'rec/audiomix-book/','word':'rec/audiomix/'}[K]; B=next(x for x in json.load(open(REPO+'index.json'))['books'] if x['id']==b); root=('rec'+B['at'] if B.get('at') else REPO)+b+'/'; R=8000
x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',root+'book.ogg','-f','s16le','-ar',str(R),'-ac','1','-'],capture_output=True,check=True).stdout,dtype=np.int16); r=lambda a,z: float(np.sqrt(np.mean((x[int(a*R):int(z*R)].astype(np.float32)/32768)**2))) if z-a>.02 else 0; bad=[];n=0
for c,at in zip(B['chapters'],B['whole']['from']):
    d=json.load(open(root+(c.get('f') or '%03d'%c['n'])+'.json')); P=[p for v in d['verses'] for p in v['p']]; last=0
    for p in P:
        n+=1; a=at+p[0]
        if r(a,at+p[1])<.015: bad.append(('no voice',c['n'],p[0]))
        if p[0]<last-.011: bad.append(('order',c['n'],p[0]))
        if p[0]-last>.07 and last and r(at+last+.025,a-.025)>.012: bad.append(('sound in a pause',c['n'],last))
        last=p[1]
    if last>d['seconds']+.02: bad.append(('past its end',c['n']))
print(K,b,n,'lines · off',len(bad),bad[:4],flush=True)
