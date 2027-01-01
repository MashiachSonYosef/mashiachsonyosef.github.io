# her STEP reading put right the same way as her Berean (be/again.py): the «oy» sound, and the names, said again phrase by phrase in place; every other phrase and every pause stays the
# recording's own. Each chapter opens with its book, «Esther, Chapter 2.», and a first chapter with the edition, «Esther, from the STEP Bible. Chapter 1.»
# step/again.py <i> <n> [<book>/<chapter> ...] [--dry], run in voice/. step/said/ keeps what each phrase was handed.
import json,re,sys
src=open('be/again.py').read(); exec(src[:src.index("args=[a for a")].replace("open('be/names-said.json')","open('step/list.json')"))
r=open('read_all.py').read(); exec(r[r.index('STEMS='):r.index('say=lambda')])
BOOKS=re.search(r"BOOKS='([^']+)'",r)[1].split(); end=lambda t: t; args=[a for a in sys.argv[1:] if a!='--dry']; dry='--dry' in sys.argv; tot=[0,0,0.]
def lines(b,c): T=title(b); return ([f'{"The Psalms" if b=="psalms" else T}, from the STEP Bible.',f'Psalm {c}.' if b=='psalms' else f'Chapter {c}.'] if c==1 else [f'Psalm {c}.' if b=='psalms' else f'{T}, Chapter {c}.'])
def raw(h):
    a=real(h,voice=voice,speed=1.0,is_phonemes=True)[0].astype(np.float32); f=int(.01*SR); q=np.linspace(0,1,f,dtype=np.float32); a[:f]*=q; a[-f:]*=q[::-1]; return a
if __name__=='__main__':
    TX={b:{} for b in BOOKS}
    for b in BOOKS:
        for l,cs in json.load(open(f'text/{b}.json'))['verses']: TX[b].setdefault(int(l.split(':')[0]),[]).append((l,[c[0] for c in cs]))
    jobs=[(b,c) for b in BOOKS for c in TX[b]]; F=['ruth','zechariah','i-samuel','esther','genesis']; jobs.sort(key=lambda j: F.index(j[0]) if j[0] in F else len(F)); jobs=[j for j in jobs if f'{j[0]}/{j[1]}' in args[2:]] if len(args)>2 else jobs[int(args[0])::int(args[1])]
    for b,c in jobs:
        f=f'au/{b}/{c:03d}'; g=f'step/said/{b}-{c:03d}.json'; d=json.load(open(f+'.json')); P=[p for v in d['verses'] for p in v['p']]; X=[t for l,ps in TX[b][c] for t in ps]; assert len(P)==len(X) and [v['l'] for v in d['verses']]==[l for l,_ in TX[b][c]],(b,c)
        mark=json.load(open(g)) if os.path.exists(g) else None; was=mark['handed'] if mark else [None]+[plain(aloud(t)) for t in X]; now=[' | '.join(handed(t) for t in lines(b,c))]+[handed(aloud(t)) for t in X]; I=[i for i,(x,y) in enumerate(zip(was,now)) if x!=y]
        tot[0]+=len(I); tot[1]+=len(P)+1; tot[2]+=sum(P[i-1][1]-P[i-1][0] for i in I if i)
        if dry or not I: continue
        t0=time.time(); x=sf.read(f+'.flac',dtype='int16')[0]; first=min(v['t'] for v in d['verses'] if v['p']); cut=int(round((first-.5)*SR)); assert np.max(np.abs(x[cut-2400:cut+2400]))<300,(b,c,'not quiet before the first verse')
        spans=[(0,cut)]+[(int(round(p[0]*SR)),int(round(p[1]*SR))) for p in P]; parts=[];at=0;s=0;T2=[]
        for i,(a,z) in enumerate(spans):
            if i in I:
                old=x[a:z].astype(np.float32)/32768; y=raw(now[i]) if i else np.concatenate([q for h in now[0].split(' | ') for q in (said_line(h),hush(.55))][:-1]+[hush(.6)]) if False else (raw(now[i]) if i else None)
                if not i:
                    L2=[raw(h) for h in now[0].split(' | ')]; y=np.concatenate([L2[0]]+[q for w in L2[1:] for q in (hush(.4),w)]+[hush(.5)])
                y=limit(y*(rms(old)/rms(y))); e=float(rms(y)/rms(old)); assert .72<e<1.25,(b,c,i,'loudness',e); n=np.round(y*32768).astype(np.int16); parts+=[x[at:a],n]; at=z; T2.append((a/SR+s,(a+len(n))/SR+s)); s+=(len(n)-(z-a))/SR
            else: T2.append((a/SR+s,z/SR+s))
        parts.append(x[at:]); y=np.concatenate(parts); k2=iter(T2[1:]); last=0
        for v in d['verses']:
            for p in v['p']: a,z=next(k2); p[0]=round(a,2); p[1]=round(z,2)
        for j in range(len(d['verses'])-1,-1,-1):   # an empty verse stands where the next one begins
            v=d['verses'][j]; v['t']=v['p'][0][0] if v['p'] else d['verses'][j+1]['t'] if j+1<len(d['verses']) else round(v['t']+s,2)
        d['seconds']=round(len(y)/SR,2); sf.write(f+'.new.flac',y,SR,subtype='PCM_16',format='FLAC'); assert np.array_equal(sf.read(f+'.new.flac',dtype='int16')[0],y); json.dump(d,open(f+'.new.json','w')); json.dump({'handed':now,'lines':I},open(g+'.new','w'),ensure_ascii=False)
        os.replace(f+'.new.flac',f+'.flac'); os.replace(f+'.new.json',f+'.json'); os.replace(g+'.new',g); print(time.strftime('%H:%M:%S'),b,c,len(I),'of',len(P)+1,'said again, moved',round(s,2),'in',round(time.time()-t0),flush=True)
    if dry: print('phrases to say again',tot[0],'of',tot[1],'·',round(tot[2]/3600,2),'hours · not found',len(missed),[(m[0],m[1],m[2],m[3][:60]) for m in missed[:6]])
