# the Berean read aloud, a verse of theirs, or the part of one that stands under a verse of ours, a piece: be/read_be.py [<book> <chapter>], run in voice/ -> be/au/<book>/NNN.flac, NNN.json. Many may run; each takes the next chapter no one has.
import sys,json,os,re,time,subprocess,numpy as np,soundfile as sf,onnxruntime as ort
from kokoro_onnx import Kokoro
B=[l for l in open('be/order').read().split()] if os.path.exists('be/order') else []
o=ort.SessionOptions(); o.intra_op_num_threads=1; o.inter_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession('m/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),'m/voices-v1.0.bin'); SR=24000
voice=k.get_voice_style('af_heart')*.8+k.get_voice_style('af_bella')*.2; PAR=json.load(open('be/paragraphs.json')); hush=lambda s: np.zeros(int(SR*s),dtype=np.float32)
title=lambda b: re.sub(r'^Ii ','Second ',re.sub(r'^I ','First ',b.replace('-',' ').title())).replace(' Of ',' of ')
def say(t):
    # a verse that ends inside a sentence is said as going on; the quiet Kokoro leaves at both ends is taken off, so that the pause between verses is ours to set by how the verse ends
    a=k.create(t if t[-1] in '.?!,;:' else t+',',voice=voice,speed=1.0,lang='en-us')[0].astype(np.float32); q=np.where(np.abs(a)>.008)[0]; assert len(q)>2000,t; a=a[max(0,q[0]-int(.03*SR)):q[-1]+int(.09*SR)]; f=int(.012*SR); r=np.linspace(0,1,f,dtype=np.float32); a[:f]*=r; a[-f:]*=r[::-1]; l=a[np.abs(a)>.01]; return a*(.075/np.sqrt(np.mean(l**2)))
REST={'.':.5,'?':.5,'!':.5,';':.36,':':.4,',':.24}
def speak(b,ch,V,first):
    t0=time.time(); base=f'be/au/{b}/{ch:03d}'; os.makedirs(f'be/au/{b}',exist_ok=True); parts=[hush(.8),say(f'{title(b)}. Chapter {ch}.' if first else f'Chapter {ch}.'),hush(1.1)]; n=sum(map(len,parts)); out=[]; P=set(PAR[b])
    Q=[(l,ws,j,p) for l,ps,ws in V for j,p in enumerate(ps)]
    for i,(l,ws,j,(v,w,t)) in enumerate(Q):
        a=say(t); nx=Q[i+1] if i+1<len(Q) else None
        if not j: out.append({'l':l,'t':round(n/SR,2),'p':[]})
        out[-1]['p'].append([round(n/SR,2),round((n+len(a))/SR,2),w,ws,v]); g=hush(REST.get(t[-1],.1)+(.45 if nx and nx[3][0]!=v and nx[3][0] in P and t[-1] in '.?!:' else 0)); parts+=[a,g]; n+=len(a)+len(g)
    parts.append(hush(1.2)); a=np.clip(np.concatenate(parts),-1,1); w=f'{base}.{os.getpid()}.wav'; sf.write(w,a,SR); subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-af','loudnorm=I=-17:TP=-2:LRA=11','-ar','24000','-ac','1','-sample_fmt','s16','-c:a','flac',base+'.part.flac'],check=True); os.replace(base+'.part.flac',base+'.flac'); os.remove(w)
    json.dump({'book':b,'chapter':ch,'seconds':round(len(a)/SR,2),'verses':out},open(base+'.json','w')); print(time.strftime('%H:%M:%S'),b,ch,round(len(a)/SR),'s in',round(time.time()-t0),flush=True)
def chapters(b):
    by={}
    for x in json.load(open(f'be/text/{b}.json'))['verses']: by.setdefault(int(x[0].split(':')[0]),[]).append(x)
    return by
if len(sys.argv)>2: b,ch=sys.argv[1],int(sys.argv[2]); speak(b,ch,chapters(b)[ch],ch==1); sys.exit()
for b in B:
    by=chapters(b); os.makedirs(f'be/au/{b}',exist_ok=True)
    for ch in by:
        base=f'be/au/{b}/{ch:03d}'
        if os.path.exists(base+'.json'): continue
        if os.path.exists('be/stop'): sys.exit()
        try: os.close(os.open(base+'.lock',os.O_CREAT|os.O_EXCL))
        except FileExistsError: continue
        try: speak(b,ch,by[ch],ch==1)
        finally: os.remove(base+'.lock')
