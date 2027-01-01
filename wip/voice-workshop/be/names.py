# every chapter opens with its book's name, and a book's first chapter with the edition: «Esther, from the Berean Standard Bible. Chapter 1.», then «Esther, Chapter 2.»
# (the owner, 29 December 2026: «id do it before chapter 1 only», «however you want to word that», «what if they open just chapter 2»). be/names.py <n of> <parts>, run in voice/.
# The opening alone is said again: from the quiet before the first verse on, the sound is the recording's own, sample for sample, and the times move by one step.
# The opening it had, and its times, are kept in be/open/, so the recording as it was can be put together again.
import sys,json,os,re,time,subprocess,numpy as np,soundfile as sf,onnxruntime as ort
from kokoro_onnx import Kokoro
SR=24000; src=open('be/read_be.py').read(); exec(src[src.index('o=ort.SessionOptions()'):src.index('REST=')])
def rms(x): l=x[np.abs(x)>.01]; return np.sqrt(np.mean(l**2))
def opening(b,c):
    T=title(b); first='The Psalms' if b=='psalms' else T; n=f'Psalm {c}.' if b=='psalms' else f'Chapter {c}.'
    if c>1: return [say(n if b=='psalms' else f'{T}, {n}')]
    return [say(f'{first}, from the Berean Standard Bible.'),hush(.55),say(n)]
def limit(x): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','alimiter=limit=0.79:level=0:attack=3:release=40','-f','f32le','-'],input=x.astype(np.float32).tobytes(),capture_output=True,check=True).stdout,dtype=np.float32).copy()
jobs=[(b,c) for b in open('be/order').read().split() for c in range(1,len({x[0].split(':')[0] for x in json.load(open(f'be/text/{b}.json'))['verses']})+1)]
if len(sys.argv)>3: jobs=[j for j in jobs if f'{j[0]}/{j[1]}' in sys.argv[3:]]
else: jobs=jobs[int(sys.argv[1])::int(sys.argv[2])]
for b,c in jobs:
    f=f'be/au/{b}/{c:03d}'; k0=f'be/open/{b}/{c:03d}'; os.makedirs(f'be/open/{b}',exist_ok=True)
    if os.path.exists(k0+'.json'): continue   # done
    x=sf.read(f+'.flac',dtype='int16')[0]; was=open(f+'.json').read(); d=json.loads(was); t=d['verses'][0]['t']; cut=int(round((t-.5)*SR)); assert np.max(np.abs(x[cut-2400:cut+2400]))<200,(b,c,'not quiet at the cut')
    old=x[:cut].astype(np.float32)/32768; new=np.concatenate([hush(.8),*opening(b,c),hush(.6)]); new=limit(new*(rms(old)/rms(new))); e=float(rms(new)/rms(old)); assert .8<e<1.15,(b,c,'loudness',e)
    n=np.round(new*32768).astype(np.int16); y=np.concatenate([n,x[cut:]]); s=(len(n)-cut)/SR
    for v in d['verses']:
        v['t']=round(v['t']+s,2)
        for p in v['p']: p[0]=round(p[0]+s,2); p[1]=round(p[1]+s,2)
    d['seconds']=round(len(y)/SR,2); sf.write(f+'.new.flac',y,SR,subtype='PCM_16',format='FLAC'); assert np.array_equal(sf.read(f+'.new.flac',dtype='int16')[0],y)
    sf.write(k0+'.flac',x[:cut],SR,subtype='PCM_16',format='FLAC'); json.dump(d,open(f+'.new.json','w')); os.replace(f+'.new.flac',f+'.flac'); os.replace(f+'.new.json',f+'.json'); open(k0+'.part','w').write(was); os.replace(k0+'.part',k0+'.json')
    print(time.strftime('%H:%M:%S'),b,c,'opening',round(len(n)/SR,2),'was',round(cut/SR,2),'loud',round(e,2),flush=True)
