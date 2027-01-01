# the lines of fix.json read anew: say.py <i> <n>. new/<who>/<book>-<verse>-<line>.npy, 24 kHz, not yet at the loudness of the place it goes to
import json,re,sys,os,numpy as np,onnxruntime as ort
from kokoro_onnx import Kokoro
SR=24000; o=ort.SessionOptions(); o.intra_op_num_threads=1; o.inter_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession('m/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),'m/voices-v1.0.bin'); voice=k.get_voice_style('af_heart')*.8+k.get_voice_style('af_bella')*.2; T=k.tokenizer; missed=[]
src=open('be/again.py').read(); a=src.index("plain=lambda t"); z=src.index("real=k.create"); LB={w:v['said'] for w,v in json.load(open('be/names-said.json')).items()}; LS={w:v['said'] for w,v in json.load(open('step/list.json')).items()}
def maker(L):
    g={'T':T,'L':L,'re':re,'missed':missed}; exec(src[a:z].replace('missed=[]\n',''),g); return g['handed']
HB,HS=maker(LB),maker(LS); STEMS='loyalt fur ivor antiquit flatter sanctuar propert securit dowr adulter bell prosperit majest treacher captivit'.split()
def aloud(t):   # STEP's text for the ear, as read_all.py had it
    t=re.sub(r'\bJob\b','Jobe',t).replace('sp it may be given','so it may be given'); t=re.sub(r'\b(?:masc|fem)\b|(?<=of)K:','',t); t=re.sub(r'\b('+'|'.join(STEMS)+r')i\b',r'\1y',t,flags=re.I); return re.sub(r'\s+',' ',t).replace(' ,',',').replace(' ;',';').replace(' .','.').strip()
W=json.load(open('w.json')); Z='a-zɑæɐəɚɛɜɪᵻɔʊʌθðʃʒŋɡɹɾː'
def line(who,t,ch):   # what she is handed: the line as before, and each listed word as it is said there
    h=HB(t if t.rstrip('”’')[-1:] in tuple('.?!,;:—') else t+',') if who=='be' else HS(aloud(t))
    for w in dict.fromkeys(c[0] for c in ch):
        M=list(re.finditer(rf'(?<![{Z}ˈˌ])[ˈˌ]?(?:{W[w]})(?![{Z}])',h)); want={c[1]:c[3] for c in ch if c[0]==w}; assert M and max(want)<len(M),(w,t,h)
        for i in sorted(want,reverse=True): m=M[i]; r='ɹ' if m[0].endswith('ɹɹ') else ''; h=h[:m.start()]+want[i]+r+h[m.end():]
    return h
def voiced(h,who):
    a=k.create(h,voice=voice,speed=1.0,is_phonemes=True)[0].astype(np.float32)
    if who=='be': q=np.where(np.abs(a)>.008)[0]; a=a[max(0,q[0]-int(.03*SR)):q[-1]+int(.09*SR)]; f=int(.012*SR)
    else: f=int(.01*SR)
    r=np.linspace(0,1,f,dtype=np.float32); a[:f]*=r; a[-f:]*=r[::-1]; return a
if __name__=='__main__':
    i,n=int(sys.argv[1]),int(sys.argv[2]); F=json.load(open('fix.json')) if len(sys.argv)<4 else [{**f,'who':'word','j':f['i']} for f in json.load(open('wfix.json'))]   # (a third word: the word mix's pieces)
    for f in F[i::n]:
        p=f"new/{f['who']}/{f['b']}-{f['l'].replace(':','.')}-{f['j']}"; os.makedirs(os.path.dirname(p),exist_ok=True)
        if os.path.exists(p+'.npy'): continue
        h=line(f['who'],f['t'],f['ch']); np.save(p+'.part.npy',voiced(h,f['who'])); open(p+'.txt','w').write(h); os.replace(p+'.part.npy',p+'.npy')
    print('done',i,missed[:3])
