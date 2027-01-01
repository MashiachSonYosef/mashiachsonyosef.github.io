# lines said again where she said a sound or a name wrong, and no others: be/again.py <i> <n> [--dry], run in voice/.
# (the owner, 29 December 2026, of «boy»: «its just that o. it sounds off», «everything elae is so clear».) What the speller hands her for «oy» is two sounds, and she was
# taught it as one (Y); a name she reads off its spelling is said as be/names-said.json has it, each with where that comes from. A line is said again only if what she
# is handed for it changes. The new sound takes the old one's place, at its loudness; every other line and every pause stays the recording's own, sample for sample.
# be/said/ keeps what each line was handed and the sound and times that were taken out.
import sys,json,os,re,time,subprocess,hashlib,numpy as np,soundfile as sf,onnxruntime as ort
from kokoro_onnx import Kokoro
SR=24000; src=open('be/names.py').read(); exec(src[src.index('SR=24000'):src.index('jobs=[')]); T=k.tokenizer; L={w:v['said'] for w,v in json.load(open('be/names-said.json')).items()}
plain=lambda t: T.phonemize(t,lang='en-us'); ALONE={w:plain(w) for w in L}; NAME=re.compile(r'(?<![-\w])('+'|'.join(sorted(L,key=len,reverse=True))+r')\b(?!-)')
missed=[]
def handed(t):   # what she is handed for a line: the speller's own, the names and the one sound put right
    p=plain(t); H=NAME.findall(t)
    for w in sorted(dict.fromkeys(H),key=len,reverse=True):
        a=ALONE[w]; core=re.sub('[ˈˌ]','',a); pat=''.join('[ˈˌ]?'+re.escape(ch) for ch in core)+r'(?![a-zɑæɐəɚɛɜɪɔʊʌθðʃʒŋɡɹɾː])'; q,n=re.subn(r'(?<![a-zɑæɐəɚɛɜɪɔʊʌθðʃʒŋɡɹɾˈˌː])'+pat,L[w],p)
        if n<H.count(w):
            m=''.join('[ˈˌ]?'+re.escape(ch) for ch in core)+'(?=[zs](?![a-zɑæɐəɚɛɜɪɔʊʌ]))|'+''.join('[ˈˌ]?'+re.escape(ch) for ch in core)+'(?=[ᵻɪ]z)'; q,n2=re.subn(m,L[w],q); n+=n2
        if n<H.count(w):   # run on into a vowel, the speller lets an r be heard: Abner also, Joshua, returned
            m=''.join('[ˈˌ]?'+re.escape(ch) for ch in core[:-1])+('[əɚ]' if core[-1]=='ə' else re.escape(core[-1]))+'ɹ?(?= )'; q,n3=re.subn(m,L[w],q); n+=n3
        if n!=H.count(w): missed.append((w,n,H.count(w),t,p))
        p=q
    return p.replace('ɔɪ','Y')
real=k.create; said=say
def say2(t):   # as read_be.py says it, from what she is handed
    u=t if t[-1] in '.?!,;:' else t+','; h=handed(u); k.create=lambda x,**o: real(h,is_phonemes=True,**o)
    try: return said(t)
    finally: k.create=real
def whole(b,c):   # the opening, piece by piece, as names.py puts it together
    out=[]; globals()['say']=lambda t: (out.append(t),np.zeros(1,dtype=np.float32))[1]
    try: opening(b,c)
    finally: globals()['say']=said
    return out
args=[a for a in sys.argv[1:] if a!='--dry']; dry='--dry' in sys.argv
jobs=[(b,c) for b in open('be/order').read().split() for c in range(1,len({x[0].split(':')[0] for x in json.load(open(f'be/text/{b}.json'))['verses']})+1)]; tot=[0,0,0.]
F=['i-samuel','ruth','esther','job','joel','jeremiah']; jobs.sort(key=lambda j: F.index(j[0]) if j[0] in F else len(F))
if len(args)>2: jobs=[j for j in jobs if f'{j[0]}/{j[1]}' in args[2:]]
else: jobs=jobs[int(args[0])::int(args[1])]
for b,c in jobs:
    f=f'be/au/{b}/{c:03d}'; g=f'be/said/{b}/{c:03d}'; d=json.load(open(f+'.json')); mark=json.load(open(g+'.json')) if os.path.exists(g+'.json') else None
    P=[p for v in d['verses'] for p in v['p']]; O=whole(b,c); end=lambda t: t if t[-1] in '.?!,;:' else t+','
    was=mark['handed'] if mark else [' | '.join(plain(end(t)) for t in O)]+[plain(end(p[2])) for p in P]; now=[' | '.join(handed(end(t)) for t in O)]+[handed(end(p[2])) for p in P]; I=[i for i,(x,y) in enumerate(zip(was,now)) if x!=y]
    tot[0]+=len(I); tot[1]+=len(P)+1; tot[2]+=sum(P[i-1][1]-P[i-1][0] for i in I if i)
    if dry: continue
    if not I and mark: continue
    t0=time.time(); os.makedirs(os.path.dirname(g),exist_ok=True); x=sf.read(f+'.flac',dtype='int16')[0]; parts=[]; took=[]; at=0; s=0; new=[]
    first=d['verses'][0]['t']; spans=[(0,int(round((first-.5)*SR)))]+[(int(round(p[0]*SR)),int(round(p[1]*SR))) for p in P]; T2=[]
    for i,(a,z) in enumerate(spans):
        if i in I:
            old=x[a:z].astype(np.float32)/32768
            if i: y=say2(P[i-1][2])
            else:
                globals()['say']=say2
                try: y=np.concatenate([hush(.8),*opening(b,c),hush(.6)])
                finally: globals()['say']=said
            y=limit(y*(rms(old)/rms(y))); e=float(rms(y)/rms(old)); assert .75<e<1.2,(b,c,i,'loudness',e); n=np.round(y*32768).astype(np.int16); parts+=[x[at:a],n]; took.append(x[a:z]); at=z; T2.append((round(a/SR+s,4),round((a+len(n))/SR+s,4))); s+=(len(n)-(z-a))/SR
        else: T2.append((a/SR+s,z/SR+s))
    parts.append(x[at:]); y=np.concatenate(parts); j=json.dumps(d); 
    for p,(a,z) in zip(P,T2[1:]): p[0]=round(a,2); p[1]=round(z,2)
    for v in d['verses']: v['t']=v['p'][0][0]
    d['seconds']=round(len(y)/SR,2)
    if took: sf.write(g+f'.{len(mark["taken"]) if mark else 0}.flac',np.concatenate(took),SR,subtype='PCM_16',format='FLAC')
    sf.write(f+'.new.flac',y,SR,subtype='PCM_16',format='FLAC'); assert np.array_equal(sf.read(f+'.new.flac',dtype='int16')[0],y); json.dump(d,open(f+'.new.json','w')); m={'handed':now,'taken':(mark['taken'] if mark else [])+[{'lines':I,'samples':[len(q) for q in took],'times':json.loads(j)}]}; json.dump(m,open(g+'.new','w'),ensure_ascii=False)
    os.replace(f+'.new.flac',f+'.flac'); os.replace(f+'.new.json',f+'.json'); os.replace(g+'.new',g+'.json'); print(time.strftime('%H:%M:%S'),b,c,len(I),'of',len(P)+1,'said again, moved',round(s,2),'in',round(time.time()-t0),flush=True)
if dry: print('lines to say again',tot[0],'of',tot[1],'·',round(tot[2]/3600,2),'hours · names not found in what she is handed',len(missed),missed[:6])
