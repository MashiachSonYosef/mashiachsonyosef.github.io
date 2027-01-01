# a made sound file held to what it was made from: its length, no long silence, and at each piece named the loudness of the piece itself, second by second
import subprocess,numpy as np,soundfile as sf
def load(ogg): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',ogg,'-f','s16le','-ar','24000','-ac','1','-'],capture_output=True,check=True).stdout,dtype=np.int16)
def level(x): n=len(x)//24000; return np.array([np.sqrt(np.mean((x[i*24000:(i+1)*24000].astype(np.float32)/32768)**2)) for i in range(n)]) if n else np.zeros(0)
def hold(ogg,total,pieces=()):
    x=load(ogg); assert abs(len(x)-total)<12000,(ogg,len(x),total); l=level(x); q=0; m=0
    for v in l<1e-4: q=q+1 if v else 0; m=max(m,q)
    assert m<5,(ogg,'seconds without a sound',m)
    for at,f in pieces:
        a=sf.read(f,dtype='int16')[0]; s=int(round(at*24000)); u,w=level(a),level(x[s:s+len(a)]); k=min(len(u),len(w)); assert k>=len(u)-1 and np.max(np.abs(u[:k]-w[:k]))<.045 and np.mean(np.abs(u[:k]-w[:k]))<.012,(ogg,f,float(np.max(np.abs(u[:k]-w[:k]))),float(np.mean(np.abs(u[:k]-w[:k]))))
# hold.py <mv|mb|mw> <book>: a mix held to itself (no seconds without a sound, its length), and the whole-book mix to the chapters it is made of
if __name__=='__main__':
    import sys,json,glob
    k,b=sys.argv[1:3]; W=json.load(open(f'{k}/{b}.json')); P=[]
    if k=='mb': P=list(zip(W['from'],sorted(glob.glob(f'ah/{b}/[0-9][0-9][0-9].flac'))+sorted(glob.glob(f'au/{b}/[0-9][0-9][0-9].flac'))))
    hold(f'{k}/{b}.ogg',int(W['seconds']*24000),P); print(k,b,'held',len(P))
