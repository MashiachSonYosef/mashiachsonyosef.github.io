# the joined recording listened to from one end to the other: a voice in every line, quiet in every pause, and each line the same sound as in the reading it came from. heldbemix.py <dir> <book>...
import json,sys,subprocess,numpy as np
R=8000; D=sys.argv[1]
def snd(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-f','s16le','-ar',str(R),'-ac','1','-'],capture_output=True,check=True).stdout,dtype=np.int16).astype(np.float32)/32768
for b in sys.argv[2:]:
    B=json.load(open(f'{D}/{b}/.one')); x=snd(f'{D}/{b}/book.ogg'); src={}
    for k,r in (('he','audiohebrew'),('be','audioberean')):
        I=next(y for y in json.load(open(f'rec/{r}/index.json'))['books'] if y['id']==b); t={}
        for c,at in zip(I['chapters'],I['whole']['from']):
            for v in json.load(open(f"rec/{r}/{b}/{c['n']:03}.json"))['verses']: t[v['l']]=[(at+p[0],at+p[1],p[2]) for p in v['p']]
        src[k]=(snd(f'rec/{r}/{b}/book.ogg'),t)
    bad=[];n=0;low=1;r=lambda a,z: float(np.sqrt(np.mean(x[int(a*R):int(z*R)]**2))) if z-a>.02 else 0; said={'he':0,'be':0}
    for c,at in zip(B['chapters'],B['whole']['from']):
        last=0
        for v in json.load(open(f"{D}/{b}/{c['n']:03}.json"))['verses']:
            S,T=src[v['who']]; said[v['who']]+=1; assert len(T[v['l']])==len(v['p'])
            for p,o in zip(v['p'],T[v['l']]):
                n+=1; assert o[2]==p[2]; a=at+p[0]; i,j=int(a*R),int(o[0]*R); m=int((p[1]-p[0])*R); best=0
                for s in range(-90,91,6):
                    y=x[i+s:i+s+m]; z=S[j:j+m]; k=min(len(y),len(z)); g=float(np.dot(y[:k],z[:k])/(np.linalg.norm(y[:k])*np.linalg.norm(z[:k])+1e-9))
                    if g>best: best=g;bs=s
                for s in range(bs-5,bs+6):
                    y=x[i+s:i+s+m]; k=min(len(y),len(z)); best=max(best,float(np.dot(y[:k],z[:k])/(np.linalg.norm(y[:k])*np.linalg.norm(z[:k])+1e-9)))
                pass
                if best<.97:   # (a hissing line is missed by steps of six: every step is tried)
                    for s in range(-90,91):
                        y=x[i+s:i+s+m]; k=min(len(y),len(z)); best=max(best,float(np.dot(y[:k],z[:k])/(np.linalg.norm(y[:k])*np.linalg.norm(z[:k])+1e-9)))
                low=min(low,best)
                if best<.97: bad.append(('not the same sound',v['l'],v['who'],round(best,3)))
                if p[0]<last-.011: bad.append(('order',v['l']))
                if last and p[0]-last>.07 and r(at+last+.025,a-.025)>.012: bad.append(('sound in a pause',v['l'],v['who']))
                last=p[1]
    assert said['he']==len(src['he'][1]) and said['be']==len(src['be'][1]),said
    print(b,n,'lines · lowest likeness',round(low,4),'· off',len(bad),bad[:4],flush=True)
